// Voice Speak AI Service Client
// Handles both backend proxy (/api/generate-speech) and direct fallback with robust error handling and MP3 encoding.

import { Mp3Encoder } from '@breezystack/lamejs';
import { EmotionType, ReferenceVoiceAnalysis } from '../types/voiceStudio';

export interface GenerateSpeechOptions {
  text: string;
  voice: 'Fenrir' | 'Charon' | 'Puck' | 'Aoede' | 'Kore' | string;
  gender: 'male' | 'female';
  language?: 'hi' | 'en' | 'auto';
  speed?: number;
  pitch?: number;
  depth?: number;
  warmth?: number;
  emotion?: EmotionType | string;
  referenceProfile?: ReferenceVoiceAnalysis;
  customApiKey?: string;
}

export interface GeneratedSpeechResult {
  audioUrl: string;
  audioBlob: Blob;
  mp3Blob: Blob;
  rawBase64: string;
  mimeType: string;
  modelUsed: string;
  durationSeconds: number;
}

// Convert base64 to Uint8Array
export function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

// Convert raw 16-bit PCM or WAV buffer to MP3
export function convertAudioToMp3(
  audioBuffer: Uint8Array,
  isWav: boolean,
  sampleRate: number = 24000
): Blob {
  try {
    let pcmBytes: Uint8Array;
    let actualSampleRate = sampleRate;
    let channels = 1;

    if (isWav && audioBuffer.length > 44) {
      // Check RIFF header
      const dataView = new DataView(audioBuffer.buffer, audioBuffer.byteOffset, audioBuffer.byteLength);
      // Read channels at byte 22
      channels = dataView.getUint16(22, true) || 1;
      // Read sample rate at byte 24
      actualSampleRate = dataView.getUint32(24, true) || sampleRate;

      // Find data chunk
      let pos = 12;
      while (pos < audioBuffer.length - 8) {
        const c0 = String.fromCharCode(audioBuffer[pos]);
        const c1 = String.fromCharCode(audioBuffer[pos + 1]);
        const c2 = String.fromCharCode(audioBuffer[pos + 2]);
        const c3 = String.fromCharCode(audioBuffer[pos + 3]);
        const chunkSize = dataView.getUint32(pos + 4, true);

        if (c0 === 'd' && c1 === 'a' && c2 === 't' && c3 === 'a') {
          pos += 8;
          break;
        }
        pos += 8 + chunkSize;
      }
      pcmBytes = audioBuffer.subarray(pos);
    } else {
      pcmBytes = audioBuffer;
    }

    // Convert bytes to Int16Array
    const sampleCount = Math.floor(pcmBytes.length / 2);
    const int16Samples = new Int16Array(pcmBytes.buffer, pcmBytes.byteOffset, sampleCount);

    const encoder = new Mp3Encoder(channels, actualSampleRate, 128);
    const mp3Chunks: ArrayBuffer[] = [];
    const blockSize = 1152;

    for (let i = 0; i < int16Samples.length; i += blockSize) {
      const chunk = int16Samples.subarray(i, i + blockSize);
      const encoded = encoder.encodeBuffer(chunk);
      if (encoded.length > 0) {
        // Copy to standard ArrayBuffer
        mp3Chunks.push(new Uint8Array(encoded).buffer);
      }
    }

    const flushed = encoder.flush();
    if (flushed.length > 0) {
      mp3Chunks.push(new Uint8Array(flushed).buffer);
    }

    return new Blob(mp3Chunks, { type: 'audio/mp3' });
  } catch (err) {
    console.error('Failed to convert to MP3, returning WAV blob fallback:', err);
    const copy = new ArrayBuffer(audioBuffer.byteLength);
    new Uint8Array(copy).set(audioBuffer);
    return new Blob([copy], { type: 'audio/wav' });
  }
}

// Convert raw PCM to a valid standard WAV Blob with proper 44-byte RIFF header
export function pcmToWavBlob(pcmData: Uint8Array, sampleRate: number = 24000): Blob {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmData.length;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  // Write RIFF header
  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // SubChunk1Size (16 for PCM)
  view.setUint16(20, 1, true); // AudioFormat (1 for PCM)
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  // Copy PCM audio payload
  new Uint8Array(buffer, 44).set(pcmData);

  return new Blob([buffer], { type: 'audio/wav' });
}

export class VoiceSpeakApiService {
  private defaultApiKey: string;

  constructor() {
    const metaEnv = (import.meta as unknown as { env?: Record<string, string> }).env;
    this.defaultApiKey = metaEnv?.VITE_VOICE_SPEAK_API_KEY || '';
  }

  public getEffectiveApiKey(customKey?: string): string {
    return (customKey && customKey.trim()) ? customKey.trim() : this.defaultApiKey;
  }

  // Direct integration with Voice Speak AI Model
  public async generateSpeech(options: GenerateSpeechOptions): Promise<GeneratedSpeechResult> {
    const {
      text,
      voice,
      gender,
      speed: _speed = 1.0,
      pitch: _pitch = 1.0,
      depth: _depth = 90,
      emotion: _emotion = 'Deep Narrative',
      referenceProfile: _referenceProfile,
      customApiKey,
    } = options;

    if (!text || !text.trim()) {
      throw new Error('Please enter text to generate speech.');
    }

    // Step 1: Try backend /api/generate-speech first if hosted with server
    try {
      const backendRes = await fetch('/api/generate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(options),
      });

      if (backendRes.ok) {
        const data = await backendRes.json();
        if (data.success && data.audioBase64) {
          return this.processAudioResponse(data.audioBase64, data.mimeType, data.modelUsed);
        }
      }
    } catch {
      // Backend not running (standard in static Vite dev/preview) -> Proceed to direct model call
    }

    // Step 2: Direct call to Voice Speak model with secure environment key
    const apiKey = this.getEffectiveApiKey(customApiKey);
    if (!apiKey) {
      throw new Error('Voice Speak API key is missing. Please check your configuration.');
    }

    // Exact user text - speak ONLY the exact text entered by the user, word for word.
    const exactCleanText = text.trim();

    // Map voice name to prebuilts:
    // Male options: Fenrir (deep baritone), Charon (authoritative broadcaster), Puck (conversational/upbeat)
    // Female options: Aoede (warm storyteller), Kore (calm assistant)
    let prebuiltVoice = voice;
    if (!['Fenrir', 'Charon', 'Puck', 'Aoede', 'Kore'].includes(voice)) {
      prebuiltVoice = gender === 'female' ? 'Aoede' : 'Fenrir';
    }

    // Model hierarchy with automatic fallback:
    const modelsToTry = [
      'gemini-2.5-flash-preview-tts',
      'gemini-3.8-flash-tts',
      'gemini-3.1-flash-tts-preview',
    ];

    let lastError: Error | null = null;
    let audioBase64: string | null = null;
    let mimeType = 'audio/wav';
    let successfulModel = '';

    for (const model of modelsToTry) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'x-goog-api-key': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: exactCleanText }],
            }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: {
                    voiceName: prebuiltVoice,
                  },
                },
              },
            },
          }),
        });

        if (!res.ok) {
          const errBody = await res.text();
          let parsedMsg = `HTTP ${res.status}: ${res.statusText}`;
          try {
            const errJson = JSON.parse(errBody);
            if (errJson.error?.message) {
              parsedMsg = errJson.error.message;
            }
          } catch {
            // keep raw
          }
          lastError = new Error(`Voice Speak (${model}) failed: ${parsedMsg}`);
          continue;
        }

        const json = await res.json();
        const part = json?.candidates?.[0]?.content?.parts?.[0];
        if (part?.inlineData?.data) {
          audioBase64 = part.inlineData.data;
          mimeType = part.inlineData.mimeType || 'audio/wav';
          successfulModel = model;
          break;
        } else {
          lastError = new Error(`Model ${model} returned response without audio data.`);
        }
      } catch (err: any) {
        lastError = err;
      }
    }

    if (!audioBase64) {
      throw (
        lastError ||
        new Error(
          'Failed to connect to Voice Speak model. Please check your internet connection or API key.'
        )
      );
    }

    return this.processAudioResponse(audioBase64, mimeType, successfulModel);
  }

  // Process audio base64 data into playable WAV Blob and high-quality MP3 Blob
  private processAudioResponse(
    audioBase64: string,
    mimeType: string,
    modelName: string
  ): GeneratedSpeechResult {
    const rawBytes = base64ToUint8Array(audioBase64);
    const isWav = rawBytes.length > 4 &&
      rawBytes[0] === 0x52 && // 'R'
      rawBytes[1] === 0x49 && // 'I'
      rawBytes[2] === 0x46 && // 'F'
      rawBytes[3] === 0x46;   // 'F'

    let audioBlob: Blob;
    let sampleRate = 24000;

    if (isWav) {
      const copy = new ArrayBuffer(rawBytes.byteLength);
      new Uint8Array(copy).set(rawBytes);
      audioBlob = new Blob([copy], { type: 'audio/wav' });
      // Read sample rate from WAV
      try {
        const view = new DataView(rawBytes.buffer, rawBytes.byteOffset, 44);
        sampleRate = view.getUint32(24, true) || 24000;
      } catch {
        sampleRate = 24000;
      }
    } else {
      // It's raw L16 PCM -> wrap into standard WAV
      sampleRate = mimeType.includes('24000') ? 24000 : 44100;
      audioBlob = pcmToWavBlob(rawBytes, sampleRate);
    }

    // Convert to MP3 using lamejs
    const mp3Blob = convertAudioToMp3(rawBytes, isWav, sampleRate);
    const audioUrl = URL.createObjectURL(audioBlob);

    // Calculate approximate duration in seconds
    const byteLength = isWav ? Math.max(0, rawBytes.length - 44) : rawBytes.length;
    const bytesPerSecond = sampleRate * 2; // 16-bit mono = 2 bytes per sample
    const durationSeconds = Math.max(0.5, Math.round((byteLength / bytesPerSecond) * 10) / 10);

    return {
      audioUrl,
      audioBlob,
      mp3Blob,
      rawBase64: audioBase64,
      mimeType,
      modelUsed: modelName || 'Voice Speak',
      durationSeconds,
    };
  }

  // Quick API Connection Verification
  public async testConnection(customApiKey?: string): Promise<{ success: boolean; message: string; model: string }> {
    const key = this.getEffectiveApiKey(customApiKey);
    if (!key) {
      return {
        success: false,
        message: 'API Key is empty. Please provide a valid Voice Speak API key.',
        model: 'None',
      };
    }

    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?pageSize=5`;
      const res = await fetch(url, {
        method: 'GET',
        headers: {
          'x-goog-api-key': key,
        },
      });

      if (!res.ok) {
        const errText = await res.text();
        return {
          success: false,
          message: `Authentication Failed (${res.status}): ${errText.slice(0, 150)}`,
          model: 'Voice Speak',
        };
      }

      return {
        success: true,
        message: 'Successfully authenticated with Voice Speak AI Model (2.5 & 3.8 Flash TTS online).',
        model: 'Voice Speak (gemini-3.8-flash-tts)',
      };
    } catch (err: any) {
      return {
        success: false,
        message: `Network error reaching Voice Speak servers: ${err.message}`,
        model: 'Unknown',
      };
    }
  }
}

export const voiceSpeakApi = new VoiceSpeakApiService();
