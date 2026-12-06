import { useEffect, useRef } from 'react';

const CHARS = '01アイウエオカキクケコサシスセソ<>{}[]();=/*#$';

export function CodeRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let cols: number[] = [];
    const fontSize = 14;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      cols = Array.from(
        { length: Math.floor(canvas.width / fontSize) },
        () => Math.floor(Math.random() * -40),
      );
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 14, 18, 0.14)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize} "JetBrains Mono", monospace`;

      cols.forEach((y, i) => {
        const ch = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * fontSize;
        ctx.fillStyle = Math.random() > 0.975 ? 'rgba(200,255,220,0.5)' : 'rgba(74, 222, 128, 0.28)';
        ctx.fillText(ch, x, y * fontSize);
        cols[i] = y * fontSize > canvas.height && Math.random() > 0.975 ? 0 : y + 1;
      });

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-40 [mask-image:linear-gradient(to_bottom,black_30%,transparent_90%)]"
      aria-hidden
    />
  );
}
