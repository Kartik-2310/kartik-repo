# Kartik Patil — 3D Animated Portfolio

React + Three.js (React Three Fiber) portfolio with a 3D avatar, scroll
animations (Framer Motion), aur ek AI chatbot jo visitors ke sawaalon ka
jawab deta hai.

---

## 1. Apna Avatar Add Kar

1. Apni exported `.glb` file (jo tune Ready Player Me + Blender se banayi
   thi) ka naam **`avatar.glb`** rakh
2. Usse yahan copy kar:
   ```
   public/models/avatar.glb
   ```
3. Bas — `Avatar.jsx` component automatically isi path se model load
   karta hai.

Agar tere model mein Mixamo se koi animation (idle/wave) rigged hai, to
wo automatically play ho jayegi. Agar nahi hai, avatar ke paas already
ek halki "breathing + sway" motion hai jo `Avatar.jsx` mein code se ban
rahi hai — koi extra kaam nahi karna padega.

## 2. Frontend Install & Run Kar

```bash
npm install
npm run dev
```

Browser mein `http://localhost:5173` khol — portfolio dikhega.

> **Note**: Agar avatar screen pe nahi dikhe, to browser console (F12)
> khol ke error dekh — usually galat file path (`avatar.glb` naam ya
> location match nahi hua) ki wajah se hota hai.

## 3. Chatbot Backend Setup Kar (Zaroori)

Chatbot ko kaam karne ke liye ek chhota backend chahiye — isse tera AI
API key safe rehta hai (frontend mein daalna security risk hai).

```bash
cd server
npm install
cp .env.example .env
```

Ab `server/.env` file khol aur apni Anthropic API key daal:

```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxx
```

API key `console.anthropic.com` se milegi (free credits milte hain
signup pe).

Backend start kar:

```bash
npm start
```

Ye `http://localhost:3001` pe chalega. Ab dono terminal open rakh:
- Terminal 1: `npm run dev` (frontend, root folder mein)
- Terminal 2: `npm start` (backend, `server/` folder mein)

Chatbot ab live ho jayega — bottom-right corner mein chat button dikhega.

## 3.5 Avatar Intro (Naya Feature)

Ab jab koi visitor site kholta hai, pehle ek **intro screen** aata hai —
avatar center mein khada hota hai aur **browser ki built-in voice se
bolta hai** (bilkul free, koi API key nahi chahiye) apna intro, saath
mein text bhi type ho ke screen pe aata hai. 3 lines ke baad
automatically main portfolio khul jata hai. "Skip intro" button bhi hai
top-right mein agar visitor jaldi mein ho.

Intro ki lines change karni ho to:
`src/components/IntroSequence.jsx` mein `INTRO_LINES` array edit kar.

> **Voice**: Intro ab ek **free Microsoft Edge neural voice**
> (`en-IN-PrabhatNeural` — Indian male voice) use karta hai `/api/tts`
> ke through. Isliye laptop ho ya mobile, **har device pe exact same,
> natural-sounding voice** aayegi — koi API key nahi chahiye, koi cost
> nahi, koi character limit nahi. (Pehle browser ki apni built-in voice
> use ho rahi thi, jo device/OS ke hisaab se badal jati thi.)
>
> Dusra voice try karna ho to `server/index.js` **aur** `api/tts.js`
> dono mein `VOICE` variable change kar — options: `en-US-GuyNeural`,
> `en-US-ChristopherNeural`, `en-GB-RyanNeural`.
>
> Ye service unofficial hai (Microsoft ke Edge browser wale "Read Aloud"
> feature ko reuse karta hai), isliye kabhi kabhi Microsoft ki taraf se
> chhote changes aane pe temporarily break ho sakta hai — agar kabhi
> audio na aaye, `npm update msedge-tts` try karna (dono `server/` aur
> root folder mein).

> **Note**: Ye asli "lip-sync" nahi hai (avatar ka muh actual words ke
> hisaab se nahi hilta) — us level ka lip-sync bahut complex hota hai
> (viseme blending, alag AI model chahiye). Abhi avatar halka sa
> "pulse/breathe" karta hai jab bol raha hota hai, jo kaafi natural
> lagta hai. Agar future mein real lip-sync chahiye, wo agla phase ho
> sakta hai.

## 4. Content Customize Kar

- `src/sections/Hero.jsx` — naam, tagline, intro text
- `src/sections/About.jsx` — about paragraph, stats
- `src/sections/Skills.jsx` — skills list
- `src/sections/Projects.jsx` — apne projects add/edit kar
- `src/sections/Contact.jsx` — email, LinkedIn, GitHub links daal
- `server/index.js` mein `SYSTEM_PROMPT` — chatbot ko tere baare mein
  jo info pata honi chahiye, wo yahan update kar (jitni detailed utna
  behtar jawab dega)

## 5. Deploy Kar (Netlify — tu already familiar hai)

**Frontend:**
```bash
npm run build
```
`dist/` folder Netlify pe drag-drop kar ya GitHub se connect kar.

**Backend:** Netlify sirf static frontend hosts karta hai, backend ke
liye alag se free hosting use kar:
- Render.com (free tier available)
- Railway.app

Backend deploy hone ke baad, `vite.config.js` mein proxy URL ko apne
live backend URL se replace karna hoga (ya frontend fetch call mein
full URL daal dena — `Chatbot.jsx` mein `/api/chat` ki jagah).

---

## Tech Stack

- React 19 + Vite
- React Three Fiber + Drei (3D avatar rendering)
- Tailwind CSS v4
- Framer Motion (scroll animations)
- Express backend (chatbot proxy)
- Anthropic Claude API (chatbot brain)
