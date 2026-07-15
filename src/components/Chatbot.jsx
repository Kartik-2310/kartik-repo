import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SUGGESTIONS = [
  'What projects has Kartik built?',
  'What tech stack does he use?',
  'Is he open to internships?',
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text:
        "Hi! I'm Kartik's portfolio assistant. Ask me about his projects, skills, or how to get in touch.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, open]);

  async function sendMessage(text) {
    const userText = text ?? input;
    if (!userText.trim()) return;

    const nextMessages = [...messages, { role: 'user', text: userText }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      // This calls YOUR backend (see /server folder), which securely
      // calls the Anthropic API. Never call the API directly from the
      // browser with your API key.
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role === 'user' ? 'user' : 'assistant',
            content: m.text,
          })),
        }),
      });

      if (!res.ok) throw new Error('Server error');
      const data = await res.json();

      setMessages((prev) => [...prev, { role: 'assistant', text: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text:
            "I couldn't reach the backend. Make sure the /server is running (see README) — for now, feel free to reach Kartik directly via the Contact section.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[var(--color-gold)] text-black flex items-center justify-center shadow-lg shadow-black/40"
        aria-label="Toggle chat"
      >
        {open ? '✕' : '💬'}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[92vw] max-w-sm h-[480px] bg-[var(--color-panel)] border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/10 bg-black/30">
              <p className="font-semibold text-[var(--color-gold-light)]">
                Ask about Kartik
              </p>
              <p className="text-xs text-[var(--color-muted)]">
                Usually replies instantly
              </p>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`text-sm max-w-[85%] px-3 py-2 rounded-xl ${
                    m.role === 'user'
                      ? 'ml-auto bg-[var(--color-gold)] text-black'
                      : 'bg-white/5 text-[var(--color-text)]'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {loading && (
                <div className="bg-white/5 text-[var(--color-muted)] text-sm px-3 py-2 rounded-xl w-fit">
                  Typing…
                </div>
              )}
            </div>

            {messages.length < 3 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-xs px-2.5 py-1 rounded-full border border-white/10 text-[var(--color-muted)] hover:border-[var(--color-gold)] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2 p-3 border-t border-white/10"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="flex-1 bg-white/5 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-[var(--color-gold)]"
              />
              <button
                type="submit"
                className="bg-[var(--color-gold)] text-black rounded-full px-4 py-2 text-sm font-medium"
              >
                Send
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
