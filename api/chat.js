// Vercel Serverless Function — this runs automatically when deployed to
// Vercel, no separate backend hosting needed. It keeps your Anthropic
// API key safe on the server side.
//
// Setup: In your Vercel project dashboard, go to
// Settings -> Environment Variables and add:
//   ANTHROPIC_API_KEY = your_key_here
// (Get a key from https://console.anthropic.com)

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

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { messages } = req.body;

    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({ error: 'Missing ANTHROPIC_API_KEY environment variable' });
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
    res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
