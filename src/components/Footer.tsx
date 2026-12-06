import { useEffect, useState } from 'react';

const NAV = [
  { href: '#project', label: 'проект' },
  { href: '#works', label: 'работы' },
  { href: '#contact', label: 'контакт' },
];

export function Footer() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md transition-colors duration-300 ${
          scrolled
            ? 'bg-ink-950/85 border-b border-ink-700/70'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-5xl px-5 h-14 flex items-center justify-between text-xs">
          <a href="#" className="text-paper">
            <span className="text-term-green">ansori</span>
            <span className="text-paper-faint">~$</span>
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="px-3 py-1.5 text-paper-dim hover:text-term-green transition-colors"
              >
                {n.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <footer className="border-t border-ink-700/60">
        <div className="mx-auto max-w-5xl px-5 py-10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-xs text-paper-faint">
          <p>
            <span className="text-term-green">ansori</span>
            <span className="text-paper-faint">@portfolio:~$</span> exit
            <span className="text-term-green ml-1">0</span>
          </p>
          <p>© {new Date().getFullYear()} · сделано руками, не шаблоном</p>
        </div>
      </footer>
    </>
  );
}
