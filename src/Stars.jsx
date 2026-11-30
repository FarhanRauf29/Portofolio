import { useEffect, useRef } from "react";

// Background luar angkasa: bintang berkelip, parallax (scroll + mouse), shooting star, nebula
export default function Stars() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let w,
      h,
      raf,
      stars = [],
      shooters = [];
    const mouse = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const init = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 768 ? 90 : 220;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.2,
        depth: Math.random() * 0.9 + 0.1,
        tw: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.02 + 0.005,
        blue: Math.random() > 0.8,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.tw += reduce ? 0 : s.sp;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(s.tw));
        const px = (s.x + mouse.x * 25 * s.depth + w) % w;
        const py =
          (((s.y - scrollY * 0.08 * s.depth + mouse.y * 25 * s.depth) % h) +
            h) %
          h;
        ctx.beginPath();
        ctx.fillStyle = s.blue
          ? `rgba(120,160,255,${a})`
          : `rgba(255,255,255,${a})`;
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduce) {
        if (Math.random() < 0.004 && shooters.length < 2) {
          shooters.push({
            x: Math.random() * w,
            y: Math.random() * h * 0.5,
            vx: 9 + Math.random() * 5,
            vy: 4 + Math.random() * 3,
            life: 1,
          });
        }
        shooters = shooters.filter((s) => s.life > 0);
        for (const s of shooters) {
          const g = ctx.createLinearGradient(
            s.x,
            s.y,
            s.x - s.vx * 9,
            s.y - s.vy * 9,
          );
          g.addColorStop(0, `rgba(160,190,255,${s.life})`);
          g.addColorStop(1, "rgba(44,103,237,0)");
          ctx.strokeStyle = g;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x - s.vx * 9, s.y - s.vy * 9);
          ctx.stroke();
          s.x += s.vx;
          s.y += s.vy;
          s.life -= 0.018;
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mouse.x = e.clientX / w - 0.5;
      mouse.y = e.clientY / h - 0.5;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    init();
    draw();
    window.addEventListener("resize", init);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", init);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      className="stars-background pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-space"
      aria-hidden="true"
    >
      <div className="absolute -left-40 top-10 h-[480px] w-[480px] animate-pulse rounded-full bg-accent/20 blur-[120px]" />
      <div className="absolute -right-40 top-1/2 h-[520px] w-[520px] rounded-full bg-purple-700/20 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[380px] w-[380px] animate-pulse rounded-full bg-blue-500/10 blur-[120px]" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
