"use client";

import { useEffect, useRef, useState } from "react";
import { Landmark, Building2, GraduationCap, Globe2, Award, CheckCircle2 } from "lucide-react";

type Slide = { slug: string; title: string; desc: string; points: string[] };

const icons = [Landmark, Building2, GraduationCap, Globe2, Award];
const INTERVAL = 5500;

// Five partner categories: a deep-green stage (no photos) with a large gold emblem, the category
// and what EFFORT offers it; auto-advancing tabs with a gold progress bar. Pauses on hover/focus
// and when scrolled out of view.
export default function PartnershipShowcase({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !paused;

  useEffect(() => {
    if (!running || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % slides.length), INTERVAL);
    return () => clearTimeout(id);
  }, [active, running, slides.length]);

  const current = slides[active];
  const CurrentIcon = icons[active] ?? Landmark;

  return (
    <div
      ref={ref}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Category stage — no photos */}
      <div className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0b3d2a] via-[#062619] to-[#03140d] text-white shadow-[0_40px_80px_-35px_rgba(6,38,25,0.8)] ring-1 ring-amber-500/30 min-h-[22rem] sm:min-h-[25rem]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] bg-[radial-gradient(#f7d774_1px,transparent_1px)] [background-size:22px_22px]" />
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 w-80 aspect-square -z-10 rounded-full bg-[radial-gradient(circle,rgba(212,160,23,0.28),transparent_65%)] lux-drift-b" />
        <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 w-72 aspect-square -z-10 rounded-full bg-[radial-gradient(circle,rgba(16,120,80,0.35),transparent_65%)] lux-drift-a" />
        <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />

        {/* Large faded emblem */}
        <CurrentIcon key={`bg-${current.slug}`} aria-hidden className="lux-rise pointer-events-none absolute -right-6 bottom-0 sm:right-6 sm:bottom-6 w-44 h-44 sm:w-60 sm:h-60 -z-10 text-amber-300/10" strokeWidth={1} />

        <div className="absolute top-5 right-5 inline-flex items-center gap-2 rounded-full bg-[#03140d]/70 border border-amber-300/40 px-3 py-1.5 text-xs font-bold text-amber-200">
          {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
        </div>

        <div key={current.slug} className="relative p-6 sm:p-10">
          <span className="lux-rise inline-flex w-14 h-14 sm:w-16 sm:h-16 rounded-2xl p-[2px] bg-gradient-to-br from-[#fff3c4] via-[#d4a017] to-[#7a5a12]">
            <span className="w-full h-full rounded-[14px] bg-[#062619] flex items-center justify-center">
              <CurrentIcon className="w-7 h-7 sm:w-8 sm:h-8 text-amber-300" />
            </span>
          </span>
          <p className="lux-rise mt-5 text-xs font-extrabold uppercase tracking-[0.2em] text-amber-300/90" style={{ animationDelay: "60ms" }}>
            Partner with EFFORT
          </p>
          <h3 className="lux-rise mt-2 text-2xl sm:text-4xl font-extrabold leading-tight" style={{ animationDelay: "100ms" }}>
            {current.title}
          </h3>
          <p className="lux-rise mt-3 max-w-xl text-sm sm:text-base text-emerald-50/85 leading-relaxed" style={{ animationDelay: "160ms" }}>
            {current.desc}
          </p>
          <ul className="mt-6 grid gap-2.5 sm:gap-3 max-w-xl">
            {current.points.map((p, i) => (
              <li
                key={p}
                className="lux-rise flex items-start gap-3 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 text-sm sm:text-[15px] font-semibold text-emerald-50"
                style={{ animationDelay: `${220 + i * 80}ms` }}
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 text-amber-300" /> {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Category tabs with progress */}
      <div role="tablist" aria-label="Partner categories" className="mt-4 -mx-4 px-4 sm:mx-0 sm:px-0 flex sm:grid sm:grid-cols-5 gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s, i) => {
          const Icon = icons[i] ?? Landmark;
          const on = i === active;
          return (
            <button
              key={s.slug}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`relative shrink-0 overflow-hidden rounded-xl border px-3 py-3 text-left transition-colors cursor-pointer ${
                on ? "bg-[#062619] border-amber-400/70 text-amber-100" : "bg-white border-[#e5d7b0] text-[#3d3420] hover:border-amber-500"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon className={`w-4 h-4 shrink-0 ${on ? "text-amber-300" : "text-[#a1781e]"}`} />
                <span className="text-xs sm:text-[13px] font-bold leading-tight whitespace-nowrap sm:whitespace-normal">{s.title}</span>
              </span>
              {on && (
                <span
                  key={`${active}-${running}`}
                  aria-hidden
                  className="absolute left-0 bottom-0 h-[3px] bg-gradient-to-r from-[#f7d774] to-[#d4a017]"
                  style={running ? { animation: `lux-progress ${INTERVAL}ms linear forwards` } : { width: "100%" }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
