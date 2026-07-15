import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-[var(--color-gold-light)] text-sm tracking-widest mb-2">
          GET IN TOUCH
        </p>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Let's build something{' '}
          <span className="gold-gradient-text">together</span>
        </h2>
        <p className="text-[var(--color-muted)] max-w-md mx-auto mb-8">
          Open to Full Stack Java Developer roles and internships. Reach out
          directly or use the chat assistant in the corner.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:kartikpatilxyz5@gmail.com"
            className="bg-[var(--color-gold)] text-black px-6 py-3 rounded-full font-medium hover:bg-[var(--color-gold-light)] transition-colors"
          >
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/kartik-patil-171454333?utm_source=share_via&utm_content=profile&utm_medium=member_android"
            className="border border-white/20 px-6 py-3 rounded-full font-medium hover:border-[var(--color-gold)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://share.google/7Zuhv2JSqj8j8eqwn"
            className="border border-white/20 px-6 py-3 rounded-full font-medium hover:border-[var(--color-gold)] transition-colors"
          >
            GitHub
          </a>
        </div>
      </motion.div>

      <footer className="mt-24 text-xs text-[var(--color-muted)]">
        © {new Date().getFullYear()} Kartik Patil. Built with React, Three.js & Tailwind.
      </footer>
    </section>
  );
}
