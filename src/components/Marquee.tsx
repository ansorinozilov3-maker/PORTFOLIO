const ITEMS = [
  'python',
  'aiogram',
  'fastapi',
  'html/css',
  'javascript',
  'react',
  'telegram bot api',
  'rest api',
  'webhooks',
  'postgres',
  'git',
  'linux',
];

export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative border-y border-ink-700/60 bg-ink-900/60 overflow-hidden">
      <div className="flex w-max animate-marquee whitespace-nowrap py-3.5">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 flex items-center gap-2 text-xs text-paper-faint"
          >
            <span className="text-term-green/70">◆</span>
            {item}
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
    </div>
  );
}
