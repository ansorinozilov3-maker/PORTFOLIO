import { useEffect, useState } from 'react';
import { Bot, Monitor, MessageSquareReply } from 'lucide-react';
import { Reveal } from './Reveal';

const STEPS = [
  {
    icon: Bot,
    label: 'telegram_bot.py',
    title: 'Клиент пишет боту',
    text: 'Клиент пишет в Telegram-бота — тот создаёт тикет.',
    color: 'text-term-cyan',
    glow: 'bg-term-cyan',
  },
  {
    icon: Monitor,
    label: 'web_panel/',
    title: 'Тикет в панели',
    text: 'Обращение сразу появляется в веб-панели у сотрудников.',
    color: 'text-term-amber',
    glow: 'bg-term-amber',
  },
  {
    icon: MessageSquareReply,
    label: 'reply.py',
    title: 'Ответ приходит в чат',
    text: 'Сотрудник отвечает с сайта — клиент получает ответ в том же чате.',
    color: 'text-term-green',
    glow: 'bg-term-green',
  },
];

export function Project() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % STEPS.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="project" className="relative border-t border-ink-700/60">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <Reveal>
          <p className="text-xs text-paper-faint mb-4">
            <span className="text-term-amber">~/projects/support-desk</span>
            <span className="text-paper-faint"> $ tree</span>
          </p>
          <h2 className="text-2xl sm:text-4xl text-paper max-w-2xl">
            Бот и панель, которые говорят друг с другом
          </h2>
          <p className="mt-5 max-w-2xl text-paper-dim text-sm leading-relaxed">
            Реальный проект, который я собрал от начала до конца: от
            Telegram-бота до веб-интерфейса для сотрудников.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-12 terminal-shadow border border-ink-700 bg-ink-900/90">
          <div className="flex items-center gap-2 border-b border-ink-700 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-term-red/80" />
            <span className="h-3 w-3 rounded-full bg-term-amber/80" />
            <span className="h-3 w-3 rounded-full bg-term-green/80" />
            <span className="ml-3 text-xs text-paper-faint">
              support_desk — как это работает
            </span>
            <span className="ml-auto hidden sm:flex items-center gap-1.5 text-[11px] text-term-green">
              <span className="h-1.5 w-1.5 rounded-full bg-term-green animate-pulse" />
              live
            </span>
          </div>

          <div className="grid sm:grid-cols-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = active === i;
              return (
                <div
                  key={s.label}
                  className={`relative p-6 sm:p-7 transition-colors duration-500 ${
                    i > 0 ? 'border-t sm:border-t-0 sm:border-l border-ink-700' : ''
                  } ${isActive ? 'bg-ink-850' : ''}`}
                >
                  <span
                    className={`absolute top-0 left-0 h-0.5 w-full transition-opacity duration-500 ${
                      s.glow
                    } ${isActive ? 'opacity-70' : 'opacity-0'}`}
                    aria-hidden
                  />
                  <div className="flex items-center justify-between mb-5">
                    <Icon
                      size={22}
                      className={`${s.color} transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-40'
                      }`}
                    />
                    <span className="text-[11px] text-paper-faint">0{i + 1}</span>
                  </div>
                  <p className={`text-xs mb-2 ${s.color}`}>{s.label}</p>
                  <h3 className="text-sm text-paper">{s.title}</h3>
                  <p className="mt-2 text-[13px] text-paper-dim leading-relaxed">
                    {s.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="border-t border-ink-700 px-4 py-3 text-[11px] text-paper-faint">
            схема-иллюстрация · данные условные
          </div>
          </div>
        </Reveal>

        <Reveal delay={220}>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://ansorinozilov3-maker.github.io/support-desk-demo/?v=4b45fb1" target="_blank" rel="noopener noreferrer" className="border border-term-green/60 bg-term-green/10 px-5 py-3 text-sm text-term-green hover:bg-term-green/20 transition-colors">Открыть демо Support Desk ↗</a>
            <a href="https://ansorinozilov3-maker.github.io/support-desk-demo/portfolio/support-desk-landing.html" target="_blank" rel="noopener noreferrer" className="border border-ink-600 px-5 py-3 text-sm text-paper-dim hover:border-term-green/50 hover:text-paper transition-colors">Лендинг проекта ↗</a>
          </div>
        </Reveal>

        <Reveal delay={250}>
          <div className="mt-8 flex flex-wrap gap-2 text-xs">
            {['python', 'aiogram', 'fastapi', 'html/css', 'js'].map((t) => (
              <span
                key={t}
                className="border border-ink-600 bg-ink-900/60 px-3 py-1.5 text-paper-dim hover:border-term-green/40 hover:text-term-green transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
