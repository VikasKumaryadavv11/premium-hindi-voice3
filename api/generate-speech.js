export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, x-goog-api-key'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return;
  }

  try {
    const {
      text,
      voice = 'Fenrir',
      gender = 'male',
    } = req.body || {};

    if (!text || !text.trim()) {
      res.status(400).json({ error: 'Text prompt is required for speech generation.' });
      return;
    }

    const DEFAULT_API_KEY = process.env.VOICE_SPEAK_API_KEY || '';
    const apiKey = DEFAULT_API_KEY;

    if (!apiKey) {
      res.status(500).json({ error: 'Voice Speak API key is missing. Please configure it in your environment.' });
      return;
    }

    const exactCleanText = text.trim();

    let prebuiltVoice = voice;
    if (!['Fenrir', 'Charon', 'Puck', 'Aoede', 'Kore'].includes(voice)) {
      if (gender === 'female') {
        prebuiltVoice = 'Aoede';
      } else {
        prebuiltVoice = 'Fenrir';
      }
    }

    const modelsToTry = [
      'gemini-2.5-flash-preview-tts',
      'gemini-3.8-flash-tts',
      'gemini-3.1-flash-tts-preview'
    ];

    let lastError = null;
    let audioData = null;
    let mimeType = 'audio/wav';
    let successfulModel = '';

    for (const modelName of modelsToTry) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent`;
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'x-goog-api-key': apiKey,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: exactCleanText }]
            }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: prebuiltVoice
                  }
                }
              }
            }
          })
        });

        if (!response.ok) {
          const errText = await response.text();
          lastError = new Error(`Model ${modelName} returned HTTP ${response.status}: ${errText}`);
          continue;
        }

        const data = await response.json();
        const part = data?.candidates?.[0]?.content?.parts?.[0];
        if (part?.inlineData?.data) {
          audioData = part.inlineData.data;
          mimeType = part.inlineData.mimeType || 'audio/wav';
          successfulModel = modelName;
          break;
        } else {
          lastError = new Error(`Model ${modelName} returned no audio data: ${JSON.stringify(data).slice(0, 150)}`);
        }
      } catch (err) {
        lastError = err;
      }
    }

    if (!audioData) {
      console.error('All TTS models failed:', lastError?.message);
      res.status(502).json({
        error: 'Voice Speak model speech generation failed.',
        details: lastError?.message || 'Unknown provider error.'
      });
      return;
    }

    res.status(200).json({
      success: true,
      audioBase64: audioData,
      mimeType,
      modelUsed: successfulModel,
      voice: prebuiltVoice,
      textLength: text.length,
      sampleRate: mimeType.includes('24000') ? 24000 : 44100
    });
  } catch (error) {
    console.error('Serverless function error:', error);
    res.status(500).json({
      error: 'Internal server error while generating voice.',
      details: error.message
    });
  }
}
