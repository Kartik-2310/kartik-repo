import { useState, useEffect } from 'react';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-semibold tracking-wide gold-gradient-text">
          KARTIK PATIL
        </a>
        <div className="hidden md:flex gap-8 text-sm text-[var(--color-muted)]">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className="hover:text-[var(--color-gold-light)] transition-colors"
            >
              {l.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="text-sm border border-[var(--color-gold)] text-[var(--color-gold-light)] px-4 py-1.5 rounded-full hover:bg-[var(--color-gold)] hover:text-black transition-colors"
        >
          Hire Me
        </a>
      </div>
    </nav>
  );
}
