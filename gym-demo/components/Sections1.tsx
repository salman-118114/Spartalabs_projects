"use client";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { Bolt } from "./Nav";
import { photos } from "@/lib/img";

/* ---------------- Marquee bands ---------------- */
const words = ["Strength", "Conditioning", "HYROX", "Mobility", "Boxing", "Olympic lifting", "Recovery"];

export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-8 px-8 font-display text-5xl uppercase md:text-7xl">
          {w}
          <Bolt className="h-8 w-6 md:h-10 md:w-8" />
        </span>
      ))}
    </div>
  );
  return (
    <div className="relative -my-6 overflow-hidden py-16" aria-hidden="true">
      <div className="-rotate-2 bg-volt py-4 text-ink">
        <div className="marquee flex w-max" style={{ ["--speed" as string]: "34s" }}>
          {row}
          {row}
        </div>
      </div>
      <div className="mt-[-1.25rem] rotate-1 border-y border-white/10 bg-coal py-4 text-bone/40">
        <div className="marquee-rev flex w-max" style={{ ["--speed" as string]: "40s" }}>
          {row}
          {row}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Manifesto: words light up as you scroll ---------------- */
const manifesto =
  "We don't sell memberships. We coach people. Every session at VOLTA is written by a coach, run by a coach and tracked, so the work you put in this month shows up on the bar next month.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const list = manifesto.split(" ");
  return (
    <section className="mx-auto max-w-[1400px] px-5 py-32 md:px-10 md:py-48">
      <p className="mb-10 text-xs uppercase tracking-[0.3em] text-volt">( Our approach )</p>
      <p ref={ref} className="text-[8.5vw] font-medium leading-[1.05] tracking-tight md:text-[4.6vw]">
        <span className="sr-only">{manifesto}</span>
        <span aria-hidden="true">
          {list.map((w, i) => (
            <Word key={i} word={w} progress={scrollYProgress} range={[i / list.length, (i + 1) / list.length]} />
          ))}
        </span>
      </p>
    </section>
  );
}

/* ---------------- Programs index with cursor-follow image ---------------- */
const programs = [
  {
    name: "Strength",
    tag: "Barbell · 60 min",
    copy: "Squat, press, pull and carry on a 12-week block. Small groups of eight, one coach, every lift logged.",
    photo: photos.womanHeavy,
    alt: "A woman lifting a heavy barbell overhead",
  },
  {
    name: "Conditioning",
    tag: "Engine · 45 min",
    copy: "Ropes, sleds, rowers and assault bikes. Short, honest intervals that build an engine you can feel on the stairs.",
    photo: photos.ropes,
    alt: "Two athletes working battle ropes side by side",
  },
  {
    name: "HYROX",
    tag: "Race prep · 75 min",
    copy: "Eight stations, eight kilometres. Race-specific blocks, timed simulations and pacing that gets you to the finish strong.",
    photo: photos.rope,
    alt: "An athlete holding a heavy training rope",
  },
  {
    name: "Mobility",
    tag: "Recovery · 40 min",
    copy: "Hips, shoulders, spine. The unglamorous work that keeps you training for the next twenty years.",
    photo: photos.womanBar,
    alt: "A woman setting up under a barbell",
  },
];

export function Programs() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="programs" className="relative mx-auto max-w-[1400px] px-5 py-24 md:px-10">
      <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <h2 className="font-display text-6xl uppercase leading-none md:text-8xl">
            Four ways
            <br />
            <span className="text-outline">to get strong</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-bone/60">
            Pick one or mix them. Every membership includes all four, plus a monthly check-in with your coach.
          </p>
        </Reveal>
      </div>

      <div
        ref={ref}
        className="relative"
        onMouseMove={(e) => {
          const r = ref.current?.getBoundingClientRect();
          if (!r) return;
          x.set(e.clientX - r.left);
          y.set(e.clientY - r.top);
        }}
        onMouseLeave={() => setActive(null)}
      >
        {programs.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.05}>
            <div
              onMouseEnter={() => setActive(i)}
              className="group relative grid grid-cols-12 items-center gap-4 border-t border-white/10 py-8 md:py-10"
            >
              <span className="col-span-2 text-sm text-bone/40 md:col-span-1">0{i + 1}</span>
              <h3 className="col-span-10 font-display text-5xl uppercase transition-colors duration-300 group-hover:text-volt md:col-span-5 md:text-8xl">
                {p.name}
              </h3>
              <p className="col-span-12 text-bone/60 md:col-span-4">{p.copy}</p>
              <span className="col-span-12 text-xs uppercase tracking-[0.2em] text-bone/50 md:col-span-2 md:text-right">
                {p.tag}
              </span>
              <div className="col-span-12 mt-2 overflow-hidden rounded-2xl md:hidden">
                <Photo id={p.photo} alt={p.alt} sizes="100vw" width={900} className="aspect-[4/3] w-full object-cover" />
              </div>
            </div>
          </Reveal>
        ))}
        <div className="border-t border-white/10" />

        <motion.div
          style={{ x: sx, y: sy }}
          className="pointer-events-none absolute left-0 top-0 z-20 hidden md:block"
          aria-hidden="true"
        >
          <AnimatePresence>
            {active !== null && (
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -left-40 -top-52 h-[22rem] w-80 overflow-hidden rounded-2xl shadow-2xl shadow-black/60"
              >
                <Photo id={programs[active].photo} alt="" sizes="320px" width={700} className="h-full w-full object-cover" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Numbers ---------------- */
function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 2, ease: [0.22, 1, 0.36, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val.toLocaleString("en-IN", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  );
}

export function Numbers() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const stats = [
    { n: 1200, s: "+", label: "Members training every week" },
    { n: 92, s: "%", label: "Renew after their first quarter" },
    { n: 18, s: " kg", label: "Average squat gain in 12 weeks" },
    { n: 4.9, s: "★", label: "From 1,100 Google reviews", d: 1 },
  ];
  return (
    <section ref={ref} className="relative overflow-hidden py-32">
      <motion.div style={{ y }} className="absolute inset-[-15%_0]">
        <Photo id={photos.floor} alt="" width={2000} className="h-full w-full object-cover opacity-40" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/60 to-ink" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-16 px-5 md:grid-cols-4 md:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="border-l border-volt/60 pl-5">
              <div className="font-display text-6xl text-bone md:text-8xl">
                <Counter to={s.n} suffix={s.s} decimals={s.d ?? 0} />
              </div>
              <p className="mt-3 max-w-[14rem] text-sm text-bone/60">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
