"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { photos } from "@/lib/img";

const ease = [0.22, 1, 0.36, 1] as const;

/* ---------------- Nav ---------------- */
const links = [
  { href: "#story", label: "Story" },
  { href: "#signatures", label: "Signatures" },
  { href: "#menu", label: "Menu" },
  { href: "#visit", label: "Visit" },
];

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 60));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-night/85 py-3 backdrop-blur-xl" : "py-6"
      }`}
    >
      <nav className="mx-auto grid max-w-[1440px] grid-cols-3 items-center px-5 md:px-10">
        <ul className="hidden gap-8 text-[13px] uppercase tracking-[0.2em] text-cream/70 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-saffron">{l.label}</a>
            </li>
          ))}
        </ul>
        <button
          className="text-left text-[13px] uppercase tracking-[0.2em] md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-panel"
        >
          {open ? "Close" : "Menu"}
        </button>
        <a href="#top" className="text-center font-serif text-3xl italic display md:text-4xl">
          Saanjh
        </a>
        <div className="text-right">
          <a
            href="#reserve"
            className="inline-block rounded-full border border-saffron/60 px-4 py-2 text-[12px] uppercase tracking-[0.18em] text-saffron transition-colors hover:bg-saffron hover:text-night md:px-6 md:py-2.5 md:text-[13px]"
          >
            Reserve
          </a>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-panel"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-3 bg-night px-5 pb-8 pt-6 md:hidden"
          >
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="font-serif text-4xl italic">
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Rise({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "105%", rotate: 3 }}
        animate={{ y: "0%", rotate: 0 }}
        transition={{ duration: 1.3, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "18%"]);
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[40rem] w-[40rem] rounded-full bg-clay/20 blur-[140px]" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 md:px-10 lg:grid-cols-12">
        <motion.div style={{ y: textY }} className="relative z-10 lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 1 }}
            className="mb-8 flex items-center gap-4 text-[12px] uppercase tracking-[0.3em] text-cream/60"
          >
            <span className="h-px w-10 bg-saffron" /> A Hyderabadi supper house · Jubilee Hills
          </motion.p>
          <h1 className="display font-serif text-[17vw] font-light leading-[0.88] tracking-[-0.03em] lg:text-[9.5vw]">
            <Rise delay={0.25}>Slow fire,</Rise>
            <Rise delay={0.45}>
              <span className="italic text-saffron">long</span>
            </Rise>
            <Rise delay={0.65}>
              <span className="italic text-saffron">evenings.</span>
            </Rise>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.9, ease }}
            className="mt-10 flex flex-col gap-8 md:flex-row md:items-center"
          >
            <p className="max-w-sm text-cream/70">
              Charcoal kebabs, sealed-pot dum biryani and the slow cooking of old Hyderabad, served late, the way
              dinner here always was.
            </p>
            <div className="flex gap-3">
              <a href="#reserve" className="rounded-full bg-saffron px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-night transition-transform hover:scale-[1.03]">
                Book a table
              </a>
              <a href="#menu" className="rounded-full border border-cream/25 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition-colors hover:border-saffron hover:text-saffron">
                Menu
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: archY }} className="relative lg:col-span-5">
          <motion.div
            initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 0 0)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 0 0)" }}
            transition={{ duration: 1.6, delay: 0.3, ease }}
            className="relative mx-auto aspect-[3/4] w-[85%] overflow-hidden rounded-t-full lg:w-full"
          >
            <motion.div style={{ y: imgY }} className="absolute inset-[-10%_0]">
              <Photo
                id={photos.grill}
                alt="A charcoal grill platter of kebabs, roasted peppers and dips on a dark wooden table"
                priority
                sizes="(min-width:1024px) 40vw, 85vw"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.8, ease }}
            className="absolute -bottom-6 left-0 h-32 w-32 md:-left-10 md:h-40 md:w-40"
          >
            <a href="#reserve" aria-label="Reserve a table" className="group relative block h-full w-full rounded-full bg-oxblood">
              <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full text-cream" aria-hidden="true">
                <defs>
                  <path id="circ" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text fontSize="9.2" letterSpacing="3.2" fill="currentColor" style={{ textTransform: "uppercase" }}>
                  <textPath href="#circ">Reserve a table · Dinner from 7 pm ·</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-serif text-3xl italic text-saffron transition-transform duration-500 group-hover:rotate-45">
                ↗
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- Ticker ---------------- */
const dishes = ["Pathar ka gosht", "Kacchi dum biryani", "Haleem", "Shikampuri kebab", "Mirchi ka salan", "Double ka meetha", "Irani chai"];
export function Ticker() {
  const row = (
    <div className="flex shrink-0">
      {dishes.map((d) => (
        <span key={d} className="flex items-center gap-10 px-10 font-serif text-4xl italic md:text-6xl">
          {d}
          <span className="text-2xl not-italic text-saffron">✺</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className="mt-24 overflow-hidden border-y border-cream/10 py-6 text-cream/80" aria-hidden="true">
      <div className="marquee flex w-max">{row}{row}</div>
    </div>
  );
}

/* ---------------- Story ---------------- */
export function Story() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const a = useTransform(scrollYProgress, [0, 1], ["12%", "-18%"]);
  const b = useTransform(scrollYProgress, [0, 1], ["-5%", "22%"]);

  return (
    <section ref={ref} id="story" className="relative bg-cream py-28 text-night md:py-40">
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="mb-8 text-[12px] uppercase tracking-[0.3em] text-oxblood">Our story</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="display font-serif text-4xl font-light leading-[1.12] md:text-[3.4rem]">
              <span className="float-left mr-3 mt-2 font-serif text-[6.5rem] italic leading-[0.7] text-oxblood">S</span>
              aanjh means dusk, the hour when the lanes around Charminar fill with smoke from a hundred grills.
              We cook for that hour.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 grid gap-8 text-night/70 md:grid-cols-2">
              <p>
                Our biryani is sealed in dough and cooked on embers for four hours. Our kebabs go over Indian
                charcoal, never gas. The recipes come from three families in the Old City who let us into their
                kitchens.
              </p>
              <p>
                The room seats sixty-four. The kitchen closes late. Come with people you love, order more than you
                need, and stay for the chai.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-12 font-serif text-2xl italic">Farhan Qureshi</p>
            <p className="text-sm text-night/50">Chef and co-founder</p>
          </Reveal>
        </div>
        <div className="relative h-[34rem] lg:col-span-6 lg:h-auto">
          <motion.div style={{ y: a }} className="absolute right-0 top-0 w-[68%] overflow-hidden rounded-[2rem]">
            <Photo id={photos.dining} alt="Guests sharing dinner in a warmly lit dining room" sizes="(min-width:1024px) 30vw, 68vw" width={1200} className="aspect-[4/5] w-full object-cover" />
          </motion.div>
          <motion.div style={{ y: b }} className="absolute bottom-0 left-0 w-[52%] overflow-hidden rounded-t-full border-[10px] border-cream">
            <Photo id={photos.spices} alt="Heaped whole spices in a market" sizes="(min-width:1024px) 24vw, 52vw" width={900} className="aspect-[3/4] w-full object-cover" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
