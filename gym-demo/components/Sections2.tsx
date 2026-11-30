"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { photos } from "@/lib/img";

/* ---------------- Weekly schedule ---------------- */
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const coachNames = ["Arjun", "Meera", "Kabir", "Zoya", "Rohan"];
const classTypes = [
  { name: "Strength: Lower", level: 3 },
  { name: "Conditioning", level: 3 },
  { name: "HYROX Engine", level: 3 },
  { name: "Strength: Upper", level: 2 },
  { name: "Mobility Flow", level: 1 },
  { name: "Boxing Fundamentals", level: 2 },
  { name: "Olympic Lifting", level: 3 },
];
const times = ["06:00", "07:15", "08:30", "12:30", "17:30", "18:45", "20:00"];

type Slot = { time: string; name: string; level: number; coach: string; spots: number; cap: number };

function scheduleFor(day: number): Slot[] {
  const count = day === 6 ? 4 : day === 5 ? 5 : 7;
  return Array.from({ length: count }, (_, i) => {
    const t = classTypes[(i * 3 + day * 2) % classTypes.length];
    const cap = t.level === 1 ? 14 : 10;
    return {
      time: times[day >= 5 ? i + 1 : i],
      name: t.name,
      level: t.level,
      coach: coachNames[(i + day) % coachNames.length],
      spots: (i * 7 + day * 5) % (cap + 1),
      cap,
    };
  });
}

export function Schedule() {
  const [day, setDay] = useState(0);
  const [booked, setBooked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const d = new Date().getDay(); // 0 = Sunday
    setDay(d === 0 ? 6 : d - 1);
  }, []);

  const slots = scheduleFor(day);

  return (
    <section id="schedule" className="bg-bone py-28 text-ink">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="mb-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-ink/50">( This week )</p>
            <h2 className="font-display text-6xl uppercase leading-none md:text-8xl">Class schedule</h2>
          </Reveal>
          <div role="tablist" aria-label="Day of the week" className="flex flex-wrap gap-2">
            {days.map((d, i) => (
              <button
                key={d}
                role="tab"
                aria-selected={day === i}
                onClick={() => setDay(i)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-colors ${
                  day === i ? "text-volt" : "text-ink/60 hover:text-ink"
                }`}
              >
                {day === i && (
                  <motion.span
                    layoutId="dayPill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{d}</span>
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" className="divide-y divide-ink/10 border-y border-ink/10">
          <AnimatePresence mode="popLayout">
            {slots.map((s, i) => {
              const key = `${day}-${i}`;
              const full = s.spots === 0;
              const isBooked = booked[key];
              const left = isBooked ? s.spots - 1 : s.spots;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-12 items-center gap-3 py-5"
                >
                  <span className="col-span-3 font-display text-3xl md:col-span-2 md:text-4xl">{s.time}</span>
                  <div className="col-span-9 md:col-span-4">
                    <p className="text-lg font-semibold">{s.name}</p>
                    <p className="text-sm text-ink/50">Coach {s.coach}</p>
                  </div>
                  <div className="col-span-6 flex items-center gap-1 md:col-span-2" aria-label={`Intensity ${s.level} of 3`}>
                    {[1, 2, 3].map((n) => (
                      <span key={n} className={`h-2 w-6 rounded-full ${n <= s.level ? "bg-ink" : "bg-ink/15"}`} />
                    ))}
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                      <motion.div
                        className="h-full rounded-full bg-ink"
                        initial={{ width: 0 }}
                        animate={{ width: `${((s.cap - left) / s.cap) * 100}%` }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                    <p className="mt-1 text-xs text-ink/50">{full ? "Waitlist open" : `${left} of ${s.cap} spots left`}</p>
                  </div>
                  <div className="col-span-12 md:col-span-2 md:text-right">
                    <button
                      onClick={() => setBooked((b) => ({ ...b, [key]: !b[key] }))}
                      className={`w-full rounded-full px-5 py-2.5 text-sm font-semibold uppercase tracking-wider transition-all md:w-auto ${
                        isBooked
                          ? "bg-volt text-ink"
                          : full
                            ? "border border-ink/30 text-ink/70 hover:border-ink"
                            : "bg-ink text-bone hover:bg-ink/80"
                      }`}
                    >
                      {isBooked ? "Booked ✓" : full ? "Join waitlist" : "Book"}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Coaches ---------------- */
const coaches = [
  { name: "Arjun Rao", role: "Head of Strength", cred: "Ex-national powerlifter, 11 years coaching", photo: photos.mono, alt: "Coach Arjun, portrait in black and white" },
  { name: "Meera Iyer", role: "HYROX Lead", cred: "Top-10 age group finish, HYROX Mumbai", photo: photos.womanBar, alt: "Coach Meera setting up under a barbell" },
  { name: "Kabir Shah", role: "Conditioning", cred: "Former state-level boxer", photo: photos.hoodie, alt: "Coach Kabir in a grey hoodie" },
  { name: "Zoya Khan", role: "Olympic Lifting", cred: "Certified weightlifting coach, L2", photo: photos.lift, alt: "Coach Zoya lifting weights" },
];

export function Coaches() {
  return (
    <section id="coaches" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10">
      <Reveal>
        <h2 className="mb-14 font-display text-6xl uppercase leading-none md:text-8xl">
          The people <span className="text-volt">in your corner</span>
        </h2>
      </Reveal>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {coaches.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.08} y={60}>
            <article className="group">
              <div className="relative overflow-hidden rounded-2xl">
                <Photo
                  id={c.photo}
                  alt={c.alt}
                  sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                  width={800}
                  className="aspect-[3/4] w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-volt px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink">
                  {c.role}
                </span>
                <div className="absolute inset-x-4 bottom-4">
                  <h3 className="font-display text-3xl uppercase">{c.name}</h3>
                  <p className="mt-1 max-h-0 overflow-hidden text-sm text-bone/70 transition-all duration-500 group-hover:max-h-12 md:max-h-0">
                    {c.cred}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
const quotes = [
  { q: "I'd been to four gyms in five years. VOLTA is the first one where someone noticed when I didn't show up.", who: "Priya S.", what: "Member since 2024 · Deadlift 60 → 110 kg" },
  { q: "The programming is serious but nobody is showing off. I finished my first HYROX in under 90 minutes.", who: "Aditya M.", what: "HYROX Hyderabad finisher" },
  { q: "Forty-two, two kids, bad back. Eighteen months in and I'm stronger than I was at twenty-five.", who: "Ravi K.", what: "Member since 2023" },
];

export function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), 6500);
    return () => clearInterval(t);
  }, [i]);
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-coal py-28" aria-roledescription="carousel" aria-label="Member stories">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-4">
          <div className="overflow-hidden rounded-2xl">
            <Photo id={photos.dumbbell} alt="A member carrying a heavy dumbbell across the gym floor" sizes="(min-width:768px) 33vw, 100vw" width={900} className="aspect-[4/5] w-full object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-between md:col-span-8">
          <p className="text-xs uppercase tracking-[0.3em] text-volt">( Member stories )</p>
          <div className="relative min-h-[16rem] md:min-h-[18rem]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pt-8"
              >
                <p className="text-3xl font-medium leading-tight md:text-5xl">&ldquo;{quotes[i].q}&rdquo;</p>
                <footer className="mt-8">
                  <span className="font-semibold">{quotes[i].who}</span>
                  <span className="text-bone/50"> · {quotes[i].what}</span>
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>
          <div className="mt-10 flex gap-3">
            {quotes.map((_, n) => (
              <button
                key={n}
                onClick={() => setI(n)}
                aria-label={`Show story ${n + 1}`}
                className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/15"
              >
                {n === i && (
                  <motion.span
                    className="absolute inset-y-0 left-0 bg-volt"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 6.5, ease: "linear" }}
                  />
                )}
                {n < i && <span className="absolute inset-0 bg-bone/50" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
