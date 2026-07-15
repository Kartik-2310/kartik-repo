import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const projects = [
  {
    title: 'DriveEase',
    desc: 'Android car & bike rental app with Firebase, Node/Express + MongoDB backend, Cashfree payments, and an 18-screen booking flow with a custom loading animation.',
    tags: ['Java', 'Firebase', 'Node.js', 'MongoDB', 'Cashfree'],
  },
  {
    title: 'OnePlay',
    desc: 'Esports tournament platform for BGMI/Free Fire with Firebase Auth, Firestore, Realtime Database, and a custom JavaMail OTP login system.',
    tags: ['Firebase', 'JavaMail', 'Firestore', 'Cashfree'],
  },
  {
    title: 'CinePlay',
    desc: 'Netflix-style Android streaming app using the YouTube API, AdMob monetization, Gmail SMTP OTP auth, and Firebase Firestore.',
    tags: ['Android', 'YouTube API', 'AdMob', 'Firebase'],
  },
  {
    title: 'BotLeague',
    desc: 'Frontend landing page built for a client internship assignment — modern, responsive UI using the latest React and Tailwind tooling.',
    tags: ['React 19', 'TypeScript', 'Tailwind v4'],
  },
  {
    title: 'Crop Health Diagnostics',
    desc: 'AI-powered crop disease detection system built in 36 hours at CodeSphere 2.0 national hackathon with Team Nexora Tech.',
    tags: ['AI/ML', 'Hackathon', 'Team Project'],
  },
];

function TiltCard({ p, i }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-50, 50], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-50, 50], [-6, 6]), { stiffness: 200, damping: 20 });

  function handleMouseMove(e) {
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left - rect.width / 2);
    y.set(e.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (i % 2) * 0.15 }}
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative bg-[var(--color-panel)] border border-white/5 rounded-2xl p-6 hover:border-[var(--color-gold)]/40 transition-colors overflow-hidden group"
      >
        {/* glow following cursor */}
        <div className="absolute -inset-1 bg-gradient-to-br from-[var(--color-gold)]/0 via-[var(--color-gold)]/0 to-[var(--color-gold)]/0 group-hover:from-[var(--color-gold)]/10 group-hover:via-transparent group-hover:to-transparent transition-all duration-500 pointer-events-none" />

        <h3 className="text-xl font-semibold mb-2 text-[var(--color-gold-light)] relative">
          {p.title}
        </h3>
        <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-4 relative">
          {p.desc}
        </p>
        <div className="flex flex-wrap gap-2 relative">
          {p.tags.map((t) => (
            <span
              key={t}
              className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-[var(--color-muted)]"
            >
              {t}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-24">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[var(--color-gold-light)] text-sm tracking-widest mb-2"
      >
        PROJECTS
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mb-10"
      >
        Things I've <span className="gold-gradient-text">built</span>
      </motion.h2>

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <TiltCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
