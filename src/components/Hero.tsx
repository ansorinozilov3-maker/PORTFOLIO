import { useEffect, useState } from 'react';
import { ArrowDown, Send } from 'lucide-react';
import { CodeRain } from './CodeRain';
import { Marquee } from './Marquee';

const OUTPUT = [
  'Пишу сайты, веб-панели и Telegram-ботов,',
  'которые просто работают.',
];

const STATS = [
  ['10+', 'собранных проектов'],
  ['3', 'направления: сайты · панели · боты'],
  ['< 24ч', 'отвечаю в telegram'],
];

export function Hero() {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (typed >= OUTPUT[0].length + OUTPUT[1].length + 1) return;
    const t = setTimeout(() => setTyped((c) => c + 1), 22);
    return () => clearTimeout(t);
  }, [typed]);

  const line1 = OUTPUT[0].slice(0, Math.min(typed, OUTPUT[0].length));
  const rest = Math.max(0, typed - OUTPUT[0].length - 1);
  const line2 = OUTPUT[1].slice(0, rest);
  const done = typed >= OUTPUT[0].length + OUTPUT[1].length + 1;

  return (
    <header className="relative overflow-hidden">
      <CodeRain />
      <div
        className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden
      />
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 h-72 w-[36rem] rounded-full bg-term-green/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-5xl px-5 pt-28 pb-24 sm:pt-36 sm:pb-32">
        <p className="text-xs sm:text-sm text-paper-faint mb-10 animate-fade-up">
          <span className="text-term-green">ansori</span>
          <span className="text-paper-faint">@portfolio</span>:~${' '}
          <span className="text-paper">whoami</span>
        </p>

        <h1 className="text-[2rem] leading-[1.25] sm:text-5xl sm:leading-[1.2] text-paper min-h-[5rem] sm:min-h-[7.5rem]">
          <span className="block">{line1}</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-term-green to-term-cyan text-glow-green">
            {line2}
            {!done && <span className="text-term-green animate-blink">▍</span>}
          </span>
          {done && <span className="text-term-green animate-blink">▍</span>}
        </h1>

        <p className="mt-10 max-w-xl text-paper-dim text-sm sm:text-base leading-relaxed animate-fade-up">
          Делаю на совесть и стараюсь предложить цену ниже, чем у конкурентов.
          Главный проект — система поддержки{' '}
          <span className="text-paper">Support Desk</span>, её можно потрогать
          прямо сейчас.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 animate-fade-up">
          <a
            href="#project"
            className="group border border-term-green/60 bg-term-green/10 text-term-green px-6 py-3 text-sm hover:bg-term-green/20 transition-all"
          >
            смотреть главный проект
            <ArrowDown
              size={14}
              className="inline ml-2 -mt-0.5 group-hover:translate-y-0.5 transition-transform"
            />
          </a>
          <a
            href="#contact"
            className="border border-ink-600 text-paper-dim px-6 py-3 text-sm hover:border-term-green/50 hover:text-paper transition-colors"
          >
            <Send size={14} className="inline mr-2 -mt-0.5" />
            связаться в telegram
          </a>
        </div>

        <dl className="mt-16 grid grid-cols-3 gap-px bg-ink-700 border border-ink-700 max-w-2xl animate-fade-up">
          {STATS.map(([num, label]) => (
            <div key={label} className="bg-ink-900/80 px-4 py-4 sm:px-6">
              <dt className="order-2 mt-1 text-[11px] sm:text-xs text-paper-faint leading-snug">
                {label}
              </dt>
              <dd className="order-1 text-xl sm:text-2xl text-term-green">{num}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex items-center gap-2.5 text-xs text-paper-faint animate-fade-up">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-term-green opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-term-green" />
          </span>
          свободен для новых задач
        </div>
      </div>
      <Marquee />
    </header>
  );
}
