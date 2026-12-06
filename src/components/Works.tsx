import { FileCode2, LayoutDashboard, Bot } from 'lucide-react';
import { useState } from 'react';

const WORKS = [
  {
    name: 'Анонимные сообщения',
    desc: 'Бот для анонимок в канал или чат. Антиспам, лимиты, модерация админом, кнопка «ответить анонимно».',
    tags: ['aiogram', 'бот'],
    kind: 'bot' as const,
  },
  {
    name: 'Бот записи к мастеру',
    desc: 'Выбор услуги и слота, напоминания за день и за час, отмена записи, админ-меню с календарём.',
    tags: ['aiogram', 'бот'],
    kind: 'bot' as const,
  },
  {
    name: 'Тикет-система для сервера',
    desc: 'Игроки пишут боту — тикеты попадают в веб-панель для админов. Статусы, приоритеты, история.',
    tags: ['бот', 'панель'],
    kind: 'panel' as const,
  },
  {
    name: 'Лендинг под FunPay и услуги',
    desc: 'Тёмный одностраничник с тарифами, FAQ и кнопкой в Telegram. Под продажу услуг и аккаунтов.',
    tags: ['сайт'],
    kind: 'site' as const,
  },
  {
    name: 'Мониторинг цен и наличия',
    desc: 'Бот следит за товаром на сайте и пишет, когда цена упала или товар появился в наличии.',
    tags: ['бот', 'парсинг'],
    kind: 'bot' as const,
  },
  {
    name: 'Мультичат поддержки',
    desc: 'Несколько операторов, очередь, кнопка «взять тикет», шаблоны ответов. Упрощённый Support Desk.',
    tags: ['панель'],
    kind: 'panel' as const,
  },
  {
    name: 'Сайт-визитка под нишу',
    desc: 'Лендинг для репетитора, фотографа или мастера: услуги, отзывы, форма записи в Telegram.',
    tags: ['сайт'],
    kind: 'site' as const,
  },
  {
    name: 'Бот розыгрышей',
    desc: 'Условия участия (подписка, репост), сбор участников, честный рандом, публикация победителя.',
    tags: ['бот'],
    kind: 'bot' as const,
  },
  {
    name: 'Форма с сайта в Telegram',
    desc: 'Заявка с лендинга сразу приходит боту и в чат менеджеру. Антиспам и проверка полей.',
    tags: ['сайт', 'бот'],
    kind: 'site' as const,
  },
  {
    name: 'Бот напоминаний и задач',
    desc: 'Личные и групповые напоминания по времени, повтор, кнопки «готово» и «отложить».',
    tags: ['бот'],
    kind: 'bot' as const,
  },
];

const KIND_ICON = { bot: Bot, panel: LayoutDashboard, site: FileCode2 };

const FILTERS = [
  { key: 'all', label: 'все' },
  { key: 'bot', label: 'боты' },
  { key: 'panel', label: 'панели' },
  { key: 'site', label: 'сайты' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function Works() {
  const [filter, setFilter] = useState<FilterKey>('all');
  const visible = WORKS.filter((w) => filter === 'all' || w.kind === filter);

  return (
    <section id="works" className="relative border-t border-ink-700/60">
      <div className="mx-auto max-w-5xl px-5 py-24 sm:py-32">
        <p className="text-xs text-paper-faint mb-4">
          <span className="text-term-amber">~/works</span>
          <span className="text-paper-faint"> $ ls -la</span>
        </p>
        <h2 className="text-2xl sm:text-4xl text-paper">Боты, сайты и панели</h2>
        <p className="mt-5 max-w-2xl text-paper-dim text-sm leading-relaxed">
          Реальные и учебные работы. На каждой из них я учился делать быстрее,
          чище и удобнее.
        </p>

        <div className="mt-12 border border-ink-700 bg-ink-900/90 terminal-shadow">
          <div className="flex items-center gap-1 border-b border-ink-700 px-4 py-2.5 overflow-x-auto">
            <span className="text-[11px] text-paper-faint mr-3 hidden sm:inline">
              filter:
            </span>
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-3 py-1 text-[11px] border transition-colors ${
                  filter === f.key
                    ? 'border-term-green/50 bg-term-green/10 text-term-green'
                    : 'border-transparent text-paper-faint hover:text-paper'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2">
            {visible.map((w, i) => {
              const Icon = KIND_ICON[w.kind];
              return (
                <article
                  key={w.name}
                  className={`group relative p-6 sm:p-7 hover:bg-ink-850 transition-colors ${
                    i % 2 === 1 ? 'sm:border-l' : ''
                  } border-b border-ink-700`}
                  style={{ animation: 'fade-up 0.45s ease both', animationDelay: `${i * 45}ms` }}
                >
                  <span
                    className="absolute left-0 top-0 h-full w-0.5 bg-term-green scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300"
                    aria-hidden
                  />
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-sm text-paper group-hover:text-term-green transition-colors">
                      <span className="text-paper-faint mr-2">&gt;</span>
                      {w.name}
                    </h3>
                    <Icon
                      size={16}
                      className="shrink-0 text-paper-faint group-hover:text-term-green transition-colors"
                    />
                  </div>
                  <p className="mt-3 text-[13px] text-paper-dim leading-relaxed">
                    {w.desc}
                  </p>
                  <div className="mt-4 flex gap-2 text-[11px] text-paper-faint">
                    {w.tags.map((t) => (
                      <span key={t} className="border border-ink-600 px-2 py-0.5">
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>

          <a
            href="#contact"
            className="group flex items-center justify-between border-t border-ink-700 bg-ink-800/50 p-6 sm:p-7 hover:bg-ink-850 transition-colors"
          >
            <div>
              <h3 className="text-sm text-paper-dim group-hover:text-term-amber transition-colors">
                <span className="text-paper-faint mr-2">&gt;</span>
                Здесь может быть ваш проект
              </h3>
              <p className="mt-2 text-[13px] text-paper-faint leading-relaxed">
                Опишите задачу в Telegram — подскажу, как сделать проще и дешевле.
              </p>
            </div>
            <Bot
              size={20}
              className="shrink-0 text-paper-faint group-hover:text-term-amber transition-colors"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
