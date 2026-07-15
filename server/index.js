// Backend for the portfolio chatbot + text-to-speech.
// TTS uses Microsoft Edge's free neural voice service (via the
// `msedge-tts` package) — no API key, no cost, no character limits.
// This keeps your Anthropic API key on the server too — never put it
// in frontend code, or anyone can steal and use it.
//
// Setup:
//   1. cd server
//   2. npm install
//   3. Create a .env file here with: ANTHROPIC_API_KEY=your_key_here
//   4. npm start

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// Indian-English male neural voice — free, no API key needed.
// Other good male options: "en-US-GuyNeural", "en-US-ChristopherNeural",
// "en-GB-RyanNeural". Browse more at:
// https://github.com/Migushthe2nd/MsEdgeTTS (voice list)
const VOICE = 'en-IN-PrabhatNeural';

const SYSTEM_PROMPT = `You are a friendly assistant embedded in Kartik Patil's portfolio website.
Kartik is a 3rd-year Computer Engineering student at College of Engineering and Technology,
NMKC Jalgaon (DBATU University), graduating in 2027. He is targeting Full Stack Java Developer
roles (6-10 LPA range).

His key projects:
- DriveEase: Android car/bike rental app (Java, Firebase, Node/Express, MongoDB, Cashfree payments, 18 screens)
- OnePlay: Esports tournament platform for BGMI/Free Fire (Firebase Auth, Firestore, custom JavaMail OTP)
- CinePlay: Netflix-style Android streaming app (YouTube API, AdMob, Firebase)
- BotLeague: Frontend landing page for a client internship (React 19, TypeScript, Tailwind v4)
- AI Crop Health Diagnostics: built in 36 hours at CodeSphere 2.0 hackathon with Team Nexora Tech

His skills: Java, React, TypeScript, Tailwind, Node.js, Express, MongoDB, Firebase, Android dev, Git.
He's also an avid BGMI player.

Answer visitor questions about Kartik's background, projects, and skills in a friendly, concise way
(2-4 sentences). If asked something you don't know, suggest they use the Contact section to reach him
directly. Do not make up information not listed above.`;

// ---------------------------------------------------------------------
// POST /api/chat — text chatbot (Anthropic Claude)
// ---------------------------------------------------------------------
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: 'Missing ANTHROPIC_API_KEY in server/.env' });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Anthropic API error:', data);
      return res.status(500).json({ error: 'Upstream API error' });
    }

    const reply = data.content?.find((c) => c.type === 'text')?.text ?? '...';
    res.json({ reply });
  } catch (err) {
    console.error('Chat error:', err.message);
    res.status(500).json({ error: 'Server error' });
  }
});

// ---------------------------------------------------------------------
// POST /api/tts — text-to-speech (free, Microsoft Edge neural voice)
// Returns raw MP3 audio bytes. Same voice on every device, since the
// audio is generated here on the server, not by each device's own
// (inconsistent) built-in voices.
// ---------------------------------------------------------------------
app.post('/api/tts', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'text is required' });
    }

    const tts = new MsEdgeTTS();
    await tts.setMetadata(VOICE, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = await tts.toStream(text);

    res.setHeader('Content-Type', 'audio/mpeg');

    audioStream.on('error', (err) => {
      console.error('TTS stream error:', err.message);
      if (!res.headersSent) res.status(500).json({ error: 'TTS generation failed' });
    });

    audioStream.pipe(res);
  } catch (err) {
    console.error('TTS error:', err.message);
    if (!res.headersSent) {
      res.status(500).json({ error: 'TTS generation failed', details: err.message });
    }
  }
});

app.listen(PORT, () => console.log(`Chatbot backend running on http://localhost:${PORT}`));
