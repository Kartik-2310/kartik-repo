import { motion } from 'framer-motion';
import AvatarScene from '../components/AvatarScene';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center justify-center px-6 pt-24 md:pt-0 max-w-6xl mx-auto"
    >
      {/* Text side */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="flex-1 text-center md:text-left"
      >
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-2 border border-[var(--color-gold)]/30 bg-[var(--color-gold)]/5 rounded-full px-4 py-1.5 mb-5"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-xs text-[var(--color-gold-light)] tracking-wide">
            Open to Full Stack Java roles
          </span>
        </motion.div>

        <p className="text-[var(--color-gold-light)] tracking-widest text-sm mb-3">
          FULL STACK JAVA DEVELOPER
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          Hi, I'm <span className="gold-gradient-text">Kartik Patil</span>
        </h1>
        <p className="text-[var(--color-muted)] max-w-md mx-auto md:mx-0 mb-8">
          Computer Engineering student building full-stack apps, Android
          projects, and AI-powered tools. Ask my assistant below anything
          about my work.
        </p>
        <div className="flex gap-4 justify-center md:justify-start">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(212,175,55,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="bg-[var(--color-gold)] text-black px-6 py-3 rounded-full font-medium transition-colors"
          >
            View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, borderColor: '#d4af37' }}
            whileTap={{ scale: 0.97 }}
            className="border border-white/20 px-6 py-3 rounded-full font-medium transition-colors"
          >
            Contact Me
          </motion.a>
        </div>

        {/* Quick stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex gap-8 mt-12 justify-center md:justify-start"
        >
          {[
            ['6+', 'Projects'],
            ['2', 'Hackathons'],
            ['2027', 'Graduating'],
          ].map(([value, label]) => (
            <div key={label} className="text-center md:text-left">
              <div className="text-xl font-bold gold-gradient-text">{value}</div>
              <div className="text-xs text-[var(--color-muted)]">{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* 3D Avatar side */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        className="relative flex-1 w-full h-[420px] md:h-[560px]"
      >
        <div className="absolute inset-0 bg-[var(--color-gold)]/10 rounded-full blur-[100px] scale-75" />
        <AvatarScene />
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest text-[var(--color-muted)]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1"
        >
          <div className="w-1 h-1.5 bg-[var(--color-gold)] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
