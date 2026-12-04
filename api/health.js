export default function handler(req, res) {
  const DEFAULT_API_KEY = process.env.VOICE_SPEAK_API_KEY || '';
  res.status(200).json({
    status: 'online',
    model: 'Voice Speak (gemini-3.8-flash-tts)',
    keyConfigured: Boolean(DEFAULT_API_KEY),
    timestamp: new Date().toISOString()
  });
}
