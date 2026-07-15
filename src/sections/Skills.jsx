import { motion } from 'framer-motion';

const skills = [
  'Java', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express',
  'MongoDB', 'Firebase', 'Android (Java)', 'Git & GitHub', 'REST APIs',
  'Cashfree Payments',
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-24">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[var(--color-gold-light)] text-sm tracking-widest mb-2"
      >
        SKILLS
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl font-bold mb-10"
      >
        Tools I <span className="gold-gradient-text">work with</span>
      </motion.h2>

      <div className="flex flex-wrap gap-3">
        {skills.map((skill, i) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
            whileHover={{ scale: 1.08, borderColor: '#d4af37' }}
            className="px-4 py-2 rounded-full border border-white/10 bg-[var(--color-panel)] text-sm text-[var(--color-text)] cursor-default"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </section>
  );
}
