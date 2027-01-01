"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Cursor glow, scroll progress, card spotlight, scroll reveals and count-ups.
export default function Fx() {
  const path = usePathname();
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement.style;
    const move = (e: PointerEvent) => {
      root.setProperty("--gx", `${e.clientX}px`);
      root.setProperty("--gy", `${e.clientY}px`);
      const card = (e.target as Element).closest<HTMLElement>(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    const scroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      root.setProperty("--p", `${max > 0 ? scrollY / max : 0}`);
    };
    const io = new IntersectionObserver((entries) =>
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        io.unobserve(target);
        target.classList.add("in");
        const end = Number((target as HTMLElement).dataset.count);
        if (!end || calm) return;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min((now - start) / 1200, 1);
          target.textContent = String(Math.round(end * (1 - (1 - t) ** 3)));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      })
    );
    document.querySelectorAll("[data-reveal], [data-count]").forEach((el) => io.observe(el));
    addEventListener("pointermove", move);
    addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => {
      io.disconnect();
      removeEventListener("pointermove", move);
      removeEventListener("scroll", scroll);
    };
  }, [path]);

  return (
    <div aria-hidden className="no-print">
      <div className="glow" />
      <div className="progress" />
    </div>
  );
}
