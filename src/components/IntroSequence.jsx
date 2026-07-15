import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AvatarScene from './AvatarScene';

const INTRO_LINES = [
 "Hey, I'm Kartik Patil — welcome to my little corner of  internet.",
 "I'm twenty years old, in my third year of Computer Engineering at C O E T, Jalgaon.",
  "I build full stack web apps and Android projects — Java, React, Node dot J S, Firebase, you name it.",
  "Some of my favorites — DriveEase, OnePlay, and CinePlay — real apps, with real backends and payments, not just demos",
  "I'm currently looking for Full Stack Java Developer opportunities, so if you're hiring, I'd love to chat",
  "Scroll down to explore my work, or chat with my assistant anytime.",
];

const MS_PER_CHAR_FALLBACK = 40;
const MIN_LINE_MS = 1700;

export default function IntroSequence({ onFinish }) {
  const [started, setStarted] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [speaking, setSpeaking] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);

  const advancedRef = useRef(false);
  const fallbackTimer = useRef(null);
  const audioRef = useRef(null);
  const typeIntervalRef = useRef(null);
  const audioCache = useRef({});

 async function prefetchLine(line, index) {
    try {
      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: line }),
      });
      if (!res.ok) throw new Error('TTS failed');
      const blob = await res.blob();
      audioCache.current[index] = URL.createObjectURL(blob);
    } catch {
      audioCache.current[index] = null; // this line falls back to captions-only
    }
  }

  async function beginIntro() {
    setPreparing(true);
    await Promise.all(INTRO_LINES.map((line, i) => prefetchLine(line, i)));
    setPreparing(false);
    setStarted(true);
  }

  function advanceLine() {
    if (advancedRef.current) return;
    advancedRef.current = true;
    clearTimeout(fallbackTimer.current);
    setSpeaking(false);
    setTimeout(() => setLineIndex((i) => i + 1), 350);
  }

  function startTyping(line) {
    let charIndex = 0;
    setDisplayedText('');
    clearInterval(typeIntervalRef.current);
    typeIntervalRef.current = setInterval(() => {
      charIndex++;
      setDisplayedText(line.slice(0, charIndex));
      if (charIndex >= line.length) clearInterval(typeIntervalRef.current);
    }, 26);
  }

  // Same AI voice on every device — fetches generated audio from the
  // backend (/api/tts) instead of relying on the OS's built-in voices,
  // which differ between laptop and mobile.
// Uses pre-fetched audio (no per-line fetch delay = no pause between lines)
  function playLineWithAiVoice(line, index) {
    const cachedUrl = audioCache.current[index];

    if (!cachedUrl) {
      setAudioFailed(true);
      startTyping(line);
      const fallbackMs = Math.max(MIN_LINE_MS, line.length * MS_PER_CHAR_FALLBACK);
      fallbackTimer.current = setTimeout(advanceLine, fallbackMs);
      return;
    }

    const audio = new Audio(cachedUrl);
    audioRef.current = audio;

    audio.onplay = () => {
      setSpeaking(true);
      startTyping(line);
    };
    audio.onended = () => advanceLine();
    audio.onerror = () => {
      setAudioFailed(true);
      startTyping(line);
      const fallbackMs = Math.max(MIN_LINE_MS, line.length * MS_PER_CHAR_FALLBACK);
      fallbackTimer.current = setTimeout(advanceLine, fallbackMs);
    };

    audio.play().catch(() => audio.onerror());
  }

  useEffect(() => {
    if (!started) return;

    if (lineIndex >= INTRO_LINES.length) {
      const t = setTimeout(() => finish(), 500);
      return () => clearTimeout(t);
    }

    advancedRef.current = false;
    playLineWithAiVoice(INTRO_LINES[lineIndex], lineIndex);

    return () => {
      clearInterval(typeIntervalRef.current);
      clearTimeout(fallbackTimer.current);
      audioRef.current?.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIndex, started]);

  function finish() {
    audioRef.current?.pause();
    onFinish();
  }

  function skip() {
    audioRef.current?.pause();
    finish();
  }

  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] bg-[#0a0a0f] flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-gold)]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[var(--color-gold)]/5 rounded-full blur-[120px]" />
      </div>

      {started && (
        <button
          onClick={skip}
          className="absolute top-6 right-6 text-xs text-[var(--color-muted)] border border-white/10 rounded-full px-4 py-2 hover:border-[var(--color-gold)] hover:text-[var(--color-gold-light)] transition-colors z-10"
        >
          Skip intro →
        </button>
      )}

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="gate"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <div className="w-56 h-56 md:w-72 md:h-72 mb-6">
              <AvatarScene />
            </div>
            <h1 className="text-2xl md:text-3xl font-semibold mb-2">
              Welcome to <span className="gold-gradient-text">Kartik's</span> world
            </h1>
            <p className="text-[var(--color-muted)] text-sm mb-8 max-w-xs">
              Tap below — turn your sound on to hear him introduce himself.
            </p>
             <motion.button
              onClick={beginIntro}
              disabled={preparing}
              whileHover={{ scale: preparing ? 1 : 1.05 }}
              whileTap={{ scale: preparing ? 1 : 0.97 }}
              className="bg-[var(--color-gold)] text-black px-8 py-3 rounded-full font-medium shadow-lg shadow-[var(--color-gold)]/20 flex items-center gap-2 disabled:opacity-70"
            >
              {preparing ? 'Preparing voice…' : '🔊 Enter Portfolio'}
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 flex flex-col items-center"
          >
            <motion.div
              animate={speaking ? { scale: [1, 1.02, 1] } : { scale: 1 }}
              transition={{ duration: 0.6, repeat: speaking ? Infinity : 0 }}
              className="w-full max-w-xs h-72 md:h-96"
            >
              <AvatarScene />
            </motion.div>

            <div className="flex gap-1.5 h-4 mb-4">
              {speaking &&
                [0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-1.5 bg-[var(--color-gold)] rounded-full"
                    animate={{ height: ['6px', '16px', '6px'] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
            </div>

            {audioFailed && (
              <p className="text-xs text-[var(--color-muted)] mb-2">
                (Voice server unreachable — captions still follow along.)
              </p>
            )}

            <div className="max-w-lg text-center min-h-[4rem]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={lineIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-lg md:text-xl text-[var(--color-text)]"
                >
                  {displayedText}
                  <span className="opacity-50 animate-pulse">|</span>
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex gap-2 mt-8">
              {INTRO_LINES.map((_, i) => (
                <div
                  key={i}
                  className={`h-1 w-8 rounded-full transition-colors ${
                    i <= lineIndex ? 'bg-[var(--color-gold)]' : 'bg-white/10'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
