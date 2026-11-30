"use client";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, type FormEvent } from "react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { Bolt } from "./Nav";
import { photos } from "@/lib/img";

/* ---------------- Membership ---------------- */
const tiers = [
  {
    name: "Off-peak",
    monthly: 3999,
    blurb: "For early birds and lunch-breakers.",
    perks: ["Classes 10am – 4pm", "Open gym access", "Quarterly progress check"],
  },
  {
    name: "Unlimited",
    monthly: 5999,
    blurb: "Most members start here.",
    perks: ["Unlimited classes, all four programs", "Open gym 5am – 11pm", "Monthly coach check-in", "InBody scan every 6 weeks"],
    featured: true,
  },
  {
    name: "Personal",
    monthly: 14999,
    blurb: "One-to-one, built around you.",
    perks: ["8 personal sessions a month", "Unlimited classes", "Nutrition plan and reviews", "Priority booking"],
  },
];

export function Membership() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="membership" className="mx-auto max-w-[1400px] px-5 py-28 md:px-10">
      <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <Reveal>
          <h2 className="font-display text-6xl uppercase leading-none md:text-8xl">Membership</h2>
          <p className="mt-4 max-w-md text-bone/60">No joining fee. Pause anytime for travel or injury. First session is on us.</p>
        </Reveal>
        <div className="flex items-center gap-4 text-sm uppercase tracking-wider">
          <span className={annual ? "text-bone/50" : "text-bone"}>Monthly</span>
          <button
            role="switch"
            aria-checked={annual}
            aria-label="Bill annually"
            onClick={() => setAnnual((a) => !a)}
            className="relative h-8 w-16 rounded-full bg-ash p-1"
          >
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className={`block h-6 w-6 rounded-full bg-volt ${annual ? "ml-auto" : ""}`}
            />
          </button>
          <span className={annual ? "text-bone" : "text-bone/50"}>
            Annual <span className="ml-1 rounded-full bg-volt/15 px-2 py-0.5 text-[11px] text-volt">2 months free</span>
          </span>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {tiers.map((t, i) => {
          const price = annual ? Math.round((t.monthly * 10) / 12) : t.monthly;
          return (
            <Reveal key={t.name} delay={i * 0.08} y={60}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-2 ${
                  t.featured ? "bg-volt text-ink" : "border border-white/10 bg-coal"
                }`}
              >
                {t.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-ink px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-volt">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-4xl uppercase">{t.name}</h3>
                <p className={`mt-2 text-sm ${t.featured ? "text-ink/70" : "text-bone/60"}`}>{t.blurb}</p>
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-display text-6xl">
                    ₹
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={price}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="inline-block"
                      >
                        {price.toLocaleString("en-IN")}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className={t.featured ? "text-ink/60" : "text-bone/50"}>/ month</span>
                </div>
                <p className={`mt-1 h-5 text-xs ${t.featured ? "text-ink/60" : "text-bone/40"}`}>
                  {annual ? `Billed ₹${(t.monthly * 10).toLocaleString("en-IN")} yearly` : "Billed monthly"}
                </p>
                <ul className="my-8 flex-1 space-y-3">
                  {t.perks.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Bolt className={`mt-1 h-4 w-3 shrink-0 ${t.featured ? "text-ink" : "text-volt"}`} />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#trial"
                  className={`rounded-full py-4 text-center font-semibold uppercase tracking-wider transition-colors ${
                    t.featured ? "bg-ink text-volt hover:bg-ink/85" : "bg-bone text-ink hover:bg-volt"
                  }`}
                >
                  Start with a free session
                </a>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Free trial form ---------------- */
const goals = ["Get stronger", "Lose fat", "Train for HYROX", "Move without pain", "Just start"];
const slots = ["Early morning", "Lunchtime", "Evening", "Weekend"];

export function Trial() {
  const [goal, setGoal] = useState<string[]>(["Get stronger"]);
  const [slot, setSlot] = useState("Evening");
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section id="trial" ref={ref} className="relative overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-[-10%_0]">
        <Photo id={photos.setup} alt="" width={2000} className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-ink/80" />
      <div className="relative mx-auto grid max-w-[1400px] gap-14 px-5 py-28 md:px-10 lg:grid-cols-2">
        <Reveal>
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-volt">( Your first session is free )</p>
          <h2 className="font-display text-7xl uppercase leading-[0.85] md:text-9xl">
            Come
            <br />
            train
            <br />
            <span className="text-volt">with us.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg text-bone/70">
            Tell us what you&apos;re after. A coach will call within a day to book your session and talk through where
            you&apos;re starting from.
          </p>
        </Reveal>

        <div className="rounded-3xl border border-white/10 bg-ink/70 p-6 backdrop-blur-xl md:p-10">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                role="status"
              >
                <svg viewBox="0 0 52 52" className="h-20 w-20 text-volt" aria-hidden="true">
                  <motion.circle cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7 }} />
                  <motion.path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 }} />
                </svg>
                <h3 className="mt-6 font-display text-5xl uppercase">You&apos;re in{name ? `, ${name.split(" ")[0]}` : ""}.</h3>
                <p className="mt-3 max-w-xs text-bone/60">A coach will call you within 24 hours to lock in your {slot.toLowerCase()} session.</p>
                <button onClick={() => setDone(false)} className="mt-8 text-sm uppercase tracking-wider text-bone/50 underline-offset-4 hover:underline">
                  Book another
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="space-y-7">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.2em] text-bone/50">Name</span>
                    <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name"
                      className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-lg outline-none transition-colors placeholder:text-bone/25 focus:border-volt"
                      placeholder="Your name" />
                  </label>
                  <label className="block">
                    <span className="text-xs uppercase tracking-[0.2em] text-bone/50">Phone</span>
                    <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,14}"
                      className="mt-2 w-full border-b border-white/20 bg-transparent pb-3 text-lg outline-none transition-colors placeholder:text-bone/25 focus:border-volt"
                      placeholder="+91 98xxx xxxxx" />
                  </label>
                </div>
                <fieldset>
                  <legend className="text-xs uppercase tracking-[0.2em] text-bone/50">What brings you in?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {goals.map((g) => {
                      const on = goal.includes(g);
                      return (
                        <button type="button" key={g} aria-pressed={on}
                          onClick={() => setGoal((cur) => (on ? cur.filter((x) => x !== g) : [...cur, g]))}
                          className={`rounded-full border px-4 py-2 text-sm transition-all ${
                            on ? "border-volt bg-volt text-ink" : "border-white/20 text-bone/70 hover:border-bone/60"
                          }`}>
                          {g}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="text-xs uppercase tracking-[0.2em] text-bone/50">Best time to train</legend>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {slots.map((s) => (
                      <button type="button" key={s} aria-pressed={slot === s} onClick={() => setSlot(s)}
                        className={`rounded-xl border px-3 py-3 text-sm transition-all ${
                          slot === s ? "border-volt text-volt" : "border-white/15 text-bone/60 hover:border-bone/50"
                        }`}>
                        {s}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <button type="submit"
                  className="group relative w-full overflow-hidden rounded-full bg-volt py-5 font-semibold uppercase tracking-wider text-ink">
                  <span className="relative z-10">Claim my free session →</span>
                  <span className="absolute inset-0 -translate-x-full bg-bone transition-transform duration-500 group-hover:translate-x-0" />
                </button>
                <p className="text-center text-xs text-bone/40">Demo site: this form doesn&apos;t send anything.</p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
const faqs = [
  { q: "I've never lifted before. Is VOLTA for me?", a: "Yes. Most members hadn't touched a barbell before joining. Your first two weeks are a foundations block where a coach teaches every movement and sets your starting weights." },
  { q: "How big are the classes?", a: "Eight to ten people per coach for strength and conditioning, fourteen for mobility. Small enough that the coach knows your name, your numbers and your injuries." },
  { q: "Can I pause my membership?", a: "Pause for up to eight weeks a year for travel, exams or injury, at no cost. Just tell the front desk or message us on WhatsApp." },
  { q: "Is there parking?", a: "Yes, free basement parking for cars and two-wheelers, plus showers, lockers and towels included with every membership." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-28 md:px-10 lg:grid-cols-12">
      <Reveal className="lg:col-span-4">
        <h2 className="font-display text-6xl uppercase leading-none md:text-7xl">Questions</h2>
        <p className="mt-4 text-bone/60">Still unsure? Message us on WhatsApp and a coach will reply.</p>
      </Reveal>
      <div className="lg:col-span-8">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={f.q} className="border-t border-white/10 last:border-b">
              <h3>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-xl font-medium md:text-2xl"
                >
                  {f.q}
                  <motion.span animate={{ rotate: isOpen ? 45 : 0 }} className="text-3xl text-volt" aria-hidden="true">+</motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-2xl pb-6 text-bone/65">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-20">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-4 md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/40">Visit</p>
          <p className="mt-3 text-bone/80">Road No. 36, Jubilee Hills<br />Hyderabad 500033</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/40">Hours</p>
          <p className="mt-3 text-bone/80">Mon – Sat · 5am – 11pm<br />Sunday · 7am – 1pm</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/40">Talk to us</p>
          <p className="mt-3 text-bone/80">hello@volta.example<br />WhatsApp · +91 90000 00000</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-bone/40">Follow</p>
          <ul className="mt-3 space-y-1 text-bone/80">
            <li><a href="#top" className="hover:text-volt">Instagram</a></li>
            <li><a href="#top" className="hover:text-volt">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 flex max-w-[1400px] flex-col gap-2 px-5 text-xs text-bone/40 md:flex-row md:justify-between md:px-10">
        <p>
          VOLTA is a fictional brand. Demo site designed and built by{" "}
          <a href="https://spartalabs.in" className="text-bone/70 underline-offset-4 hover:text-volt hover:underline">Sparta Labs</a>.
        </p>
        <p>Photography via <a href="https://unsplash.com" className="underline-offset-4 hover:underline">Unsplash</a>.</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none mt-6 select-none whitespace-nowrap text-center font-display text-[31vw] leading-[0.75] text-white/[0.04]">
        VOLTA
      </div>
    </footer>
  );
}
