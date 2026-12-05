// Voice Speak AI Service Client
// Calls the server-side proxy only. The provider API key never reaches the browser.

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
  public async generateSpeech(options: GenerateSpeechOptions): Promise<GeneratedSpeechResult> {
    const { text } = options;

    if (!text || !text.trim()) {
      throw new Error('Please enter text to generate speech.');
    }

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
    } catch (error) {
      throw new Error(
        error instanceof Error
          ? `Speech service unavailable: ${error.message}`
          : 'Speech service unavailable. Please try again.'
      );
    }
  }

  // Verify the server-side configuration without sending a key from the browser.
  public async testConnection(): Promise<{ success: boolean; message: string; model: string }> {
    try {
      const response = await fetch('/api/health');
      const data = await response.json();

      if (!response.ok || !data.keyConfigured) {
        return {
          success: false,
          message: 'Backend is reachable, but the server-side API key is not configured.',
          model: data.model || 'Unknown',
        };
      }

      return {
        success: true,
        message: 'Backend is online and the server-side API key is configured.',
        model: data.model || 'Voice Speak',
      };
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Backend health check failed.',
        model: 'Unknown',
      };
    }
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

}

export const voiceSpeakApi = new VoiceSpeakApiService();
