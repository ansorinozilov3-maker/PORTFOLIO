import { Send, Clock, Zap, ShieldCheck } from 'lucide-react';
import { Reveal } from './Reveal';

const POINTS = [
  { icon: Clock, text: 'ответ в течение дня' },
  { icon: Zap, text: 'без предоплаты за консультацию' },
  { icon: ShieldCheck, text: 'проверяю всё перед сдачей' },
];

export function Contact() {
  return (
    <section id="contact" className="relative border-t border-ink-700/60 overflow-hidden">
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-80 w-[40rem] rounded-full bg-term-green/[0.07] blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <Reveal>
          <p className="text-xs text-paper-faint mb-4">
            <span className="text-term-amber">~/contact</span>
            <span className="text-paper-faint"> $ ./new_task.sh</span>
          </p>
        </Reveal>

        <Reveal delay={120}>
        <div className="terminal-shadow border border-ink-700 bg-ink-900/90">
          <div className="flex items-center gap-2 border-b border-ink-700 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-term-red/80" />
            <span className="h-3 w-3 rounded-full bg-term-amber/80" />
            <span className="h-3 w-3 rounded-full bg-term-green/80" />
            <span className="ml-3 text-xs text-paper-faint">new_task.sh</span>
          </div>

          <div className="p-6 sm:p-12">
            <h2 className="text-2xl sm:text-4xl text-paper">
              Есть задача<span className="text-term-green text-glow-green">?</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm text-paper-dim leading-relaxed">
              Напишите в Telegram — обсудим, что нужно, и я подскажу, как
              сделать проще и дешевле.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 max-w-2xl">
              <a href="https://t.me/ansori727" target="_blank" rel="noopener noreferrer" className="inline-flex flex-col gap-1.5 text-sm border border-ink-600 bg-ink-950/60 px-6 py-5 hover:border-term-green/60 transition-colors">
                <span className="text-paper-faint text-[11px]">$ telegram</span>
                <span className="text-term-green text-lg hover:text-paper transition-colors w-fit">@ansori727</span>
              </a>
              <a href="https://discord.com/users/1467041584607658046" target="_blank" rel="noopener noreferrer" className="inline-flex flex-col gap-1.5 text-sm border border-ink-600 bg-ink-950/60 px-6 py-5 hover:border-term-green/60 transition-colors">
                <span className="text-paper-faint text-[11px] font-semibold tracking-wider uppercase">Discord</span>
                <span className="text-paper text-lg hover:text-term-green transition-colors w-fit">Ansori</span>
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {POINTS.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.text} className="flex items-center gap-3 text-xs text-paper-dim">
                    <Icon size={15} className="shrink-0 text-term-green" />
                    {p.text}
                  </div>
                );
              })}
            </div>

            <a
              href="https://t.me/ansori727"
              className="mt-10 inline-flex items-center gap-2 border border-term-green/60 bg-term-green/10 px-7 py-3.5 text-sm text-term-green hover:bg-term-green/20 transition-all"
            >
              <Send size={15} />
              написать в telegram
            </a>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
