// Voice Speak AI Backend Server
// Provides /api/generate-speech, /api/health, and /api/verify-key endpoints
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env if present
try {
  const envPath = path.resolve(__dirname, '.env');
  if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    envContent.split('\n').forEach(line => {
      const match = line.match(/^\s*([\w_]+)\s*=\s*(.*)?\s*$/);
      if (match && !process.env[match[1]]) {
        process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, '');
      }
    });
  }
} catch (e) {
  console.warn('Could not load .env file:', e.message);
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '25mb' }));

const DEFAULT_API_KEY = process.env.VOICE_SPEAK_API_KEY || '';

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    model: 'Voice Speak (gemini-3.8-flash-tts)',
    keyConfigured: Boolean(DEFAULT_API_KEY),
    timestamp: new Date().toISOString()
  });
});

// Voice Speak Speech Generation Endpoint
app.post('/api/generate-speech', async (req, res) => {
  try {
    const {
      text,
      voice = 'Fenrir',
      gender = 'male',
      language = 'auto',
      speed = 1.0,
      pitch = 1.0,
      depth = 90,
      emotion = 'Deep Narrative',
      referenceProfile,
      customApiKey
    } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: 'Text prompt is required for speech generation.' });
    }

    const apiKey = customApiKey || DEFAULT_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Voice Speak API key is missing. Please configure it in your environment.' });
    }

    // Exact text entered by user - speak ONLY the exact text entered by the user, word for word.
    const exactCleanText = text.trim();

    // Map voice selection to Gemini TTS prebuilts:
    // Male options: Fenrir (deep baritone), Charon (authoritative broadcaster), Puck (conversational/upbeat)
    // Female options: Aoede (warm storyteller), Kore (calm assistant)
    let prebuiltVoice = voice;
    if (!['Fenrir', 'Charon', 'Puck', 'Aoede', 'Kore'].includes(voice)) {
      if (gender === 'female') {
        prebuiltVoice = 'Aoede';
      } else {
        prebuiltVoice = 'Fenrir';
      }
    }

    // Call models with fallback:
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
      return res.status(502).json({
        error: 'Voice Speak model speech generation failed.',
        details: lastError?.message || 'Unknown provider error. Please check network and API key validity.'
      });
    }

    res.json({
      success: true,
      audioBase64: audioData,
      mimeType,
      modelUsed: successfulModel,
      voice: prebuiltVoice,
      textLength: text.length,
      sampleRate: mimeType.includes('24000') ? 24000 : 44100
    });
  } catch (error) {
    console.error('Server error generating speech:', error);
    res.status(500).json({
      error: 'Internal server error while generating voice.',
      details: error.message
    });
  }
});

// Serve frontend if static dist folder exists
const distPath = path.resolve(__dirname, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Voice Speak AI Server running on port ${PORT}`);
});
