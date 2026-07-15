// Vercel Serverless Function — free text-to-speech using Microsoft
// Edge's neural voice service (via `msedge-tts`). No API key, no cost.
//
// Ensures the SAME AI voice plays on every device (laptop, mobile, any
// browser) since the audio is generated on the server, not by each
// device's own (inconsistent) built-in voices.

import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

// Indian-English male neural voice. Other good male options:
// "en-US-GuyNeural", "en-US-ChristopherNeural", "en-GB-RyanNeural".
const VOICE = 'en-IN-PrabhatNeural';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'text is required' });
    }

    const tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = await tts.toStream(text);

    res.setHeader('Content-Type', 'audio/mpeg');

    // Collect the stream into a buffer (simplest & most reliable across
    // Vercel's Node runtime) instead of piping directly.
    const chunks = [];
    for await (const chunk of audioStream) chunks.push(chunk);
    res.status(200).send(Buffer.concat(chunks));
  } catch (err) {
    console.error('TTS handler error:', err.message);
    res.status(500).json({ error: 'TTS generation failed', details: err.message });
  }
}
