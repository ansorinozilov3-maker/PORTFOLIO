import { Globe, LayoutDashboard, Bot, Check } from 'lucide-react';
import { Reveal } from './Reveal';

const SKILLS = [
  {
    icon: Globe,
    file: 'sites.md',
    title: 'Сайты и лендинги',
    desc: 'Одностраничники и небольшие сайты: адаптив под телефон, быстрая загрузка, аккуратные анимации.',
    level: 85,
    stack: ['html/css', 'js', 'react'],
  },
  {
    icon: LayoutDashboard,
    file: 'panels.md',
    title: 'Веб-панели',
    desc: 'Админки и рабочие интерфейсы на FastAPI и чистом HTML, CSS, JavaScript — без лишней тяжести.',
    level: 80,
    stack: ['fastapi', 'html/css', 'js'],
  },
  {
    icon: Bot,
    file: 'bots.md',
    title: 'Telegram-боты',
    desc: 'Боты на aiogram: заявки, поддержка, уведомления, меню. Могу связать бота с сайтом или панелью.',
    level: 90,
    stack: ['python', 'aiogram'],
  },
];

const PRINCIPLES = [
  {
    title: 'Честно о себе',
    desc: 'Я начинающий, поэтому не завышаю цену. Но к каждой задаче отношусь так, будто делаю для себя.',
  },
  {
    title: 'Без воды',
    desc: 'Объясняю простыми словами, что делаю и зачем. Показываю промежуточный результат.',
  },
  {
    title: 'Довожу до конца',
    desc: 'Не бросаю на полпути: проверяю, правлю и отдаю то, что действительно работает.',
  },
];

export function Skills() {
  return (
    <section className="relative border-t border-ink-700/60">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:py-32 grid gap-16 lg:grid-cols-[3fr_2fr]">
        <div>
          <p className="text-xs text-paper-faint mb-4">
            <span className="text-term-amber">~/skills</span>
          </p>
          <Reveal>
            <h2 className="text-2xl sm:text-4xl text-paper">
              Три вещи, в которых я силён
            </h2>
          </Reveal>

          <div className="mt-10 space-y-4">
            {SKILLS.map((s, i) => {
              const Icon = s.icon;
              return (
                <Reveal key={s.file} delay={i * 100}>
                  <div className="group flex gap-5 border border-ink-700 bg-ink-900/80 p-6 hover:border-term-green/30 transition-colors">
                    <div className="flex flex-col items-center gap-2 shrink-0">
                      <Icon
                        size={20}
                        className="text-term-cyan group-hover:text-term-green transition-colors"
                      />
                      <span className="text-[10px] text-paper-faint">0{i + 1}</span>
                    </div>
                    <div className="w-full">
                      <div className="flex items-baseline justify-between gap-4">
                        <p className="text-[11px] text-paper-faint mb-1.5">{s.file}</p>
                        <span className="text-[11px] text-term-green">{s.level}%</span>
                      </div>
                      <h3 className="text-paper text-sm">{s.title}</h3>
                      <p className="mt-2 text-[13px] text-paper-dim leading-relaxed">{s.desc}</p>
                      <div className="mt-4 h-1 w-full bg-ink-700 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-term-green/70 to-term-cyan transition-[width] duration-1000 ease-out"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                      <div className="mt-3 flex gap-2 text-[11px] text-paper-faint">
                        {s.stack.map((t) => (
                          <span key={t} className="border border-ink-600 px-2 py-0.5">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={200}>
            <p className="mt-8 text-xs text-term-green">
              $ работаю на совесть. Цену стараюсь сделать ниже, чем у конкурентов.
            </p>
          </Reveal>
        </div>

        <div>
          <p className="text-xs text-paper-faint mb-4">
            <span className="text-term-amber">~/about</span>
            <span className="text-paper-faint"> $ cat principles.txt</span>
          </p>
          <div className="space-y-6">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.title} delay={i * 120}>
                <div className="border border-ink-700 bg-ink-900/80 p-5 flex gap-4 hover:border-term-green/30 transition-colors">
                  <Check size={16} className="shrink-0 mt-0.5 text-term-green" />
                  <div>
                    <h3 className="text-paper text-sm">{p.title}</h3>
                    <p className="mt-2 text-[13px] text-paper-dim leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
