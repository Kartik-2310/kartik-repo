import { motion } from 'framer-motion';

const stats = [
  { label: 'Projects Built', value: '6+' },
  { label: 'Hackathons', value: '2' },
  { label: 'Years Coding', value: '3' },
];

export default function About() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[var(--color-gold-light)] text-sm tracking-widest mb-2">
          ABOUT ME
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Building things that actually{' '}
          <span className="gold-gradient-text">work</span>
        </h2>
        <p className="text-[var(--color-muted)] max-w-2xl leading-relaxed mb-10">
          I'm a 3rd-year Computer Engineering student at College of
          Engineering and Technology, NMKC Jalgaon (DBATU University),
          graduating in 2027. I build full-stack web apps and Android
          projects end-to-end — from Firebase backends to payment
          integrations — and I'm currently focused on landing a Full Stack
          Java Developer role. Outside of code, you'll usually find me
          playing BGMI or exploring new project ideas.
        </p>

        <div className="grid grid-cols-3 gap-6 max-w-lg">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[var(--color-panel)] border border-white/5 rounded-xl p-5 text-center"
            >
              <div className="text-2xl font-bold gold-gradient-text">
                {s.value}
              </div>
              <div className="text-xs text-[var(--color-muted)] mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
