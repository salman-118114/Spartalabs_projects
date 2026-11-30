"use client";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Photo from "./Photo";
import Reveal from "./Reveal";
import { photos } from "@/lib/img";

/* ---------------- Signatures: pinned horizontal scroll ---------------- */
const signatures = [
  { n: "01", name: "Kacchi dum biryani", note: "Raw-marinated goat and aged basmati, sealed in dough, four hours on embers.", price: 745, photo: photos.biryani, alt: "A bowl of saffron biryani with a chicken leg, fried onions and cashews" },
  { n: "02", name: "Shikampuri kebab", note: "Minced lamb with a hung-curd and mint heart, seared on a flat iron.", price: 545, photo: photos.kebabNaan, alt: "Grilled skewers served with rice and naan" },
  { n: "03", name: "Murgh malai tikka", note: "Chicken thigh in cream, cardamom and cheese, kissed by charcoal.", price: 495, photo: photos.skewers, alt: "Four kebab skewers on a wooden stand" },
  { n: "04", name: "Nizami makhani", note: "Tandoori chicken folded into a slow tomato and butter gravy.", price: 565, photo: photos.tikka, alt: "A bowl of creamy chicken curry garnished with mint" },
  { n: "05", name: "Lukhmi & samosa", note: "Old City tea-time pastries, mince and potato, with green chutney.", price: 325, photo: photos.samosa, alt: "Golden samosas with green chilli and pomegranate" },
  { n: "06", name: "The Dawat platter", note: "For the table: kebabs, salan, raita, sheermal and a pot of biryani.", price: 2450, photo: photos.spread, alt: "A table covered with many shared dishes" },
];

export function Signatures() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-78%"]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={ref} id="signatures" className="relative h-[380vh] bg-night">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="mx-auto mb-10 flex w-full max-w-[1440px] items-end justify-between px-5 md:px-10">
          <h2 className="display font-serif text-5xl font-light leading-none md:text-8xl">
            The <span className="italic text-saffron">signatures</span>
          </h2>
          <p className="hidden max-w-xs text-sm text-cream/60 md:block">Six dishes regulars order without opening the menu. Keep scrolling.</p>
        </div>
        <motion.div style={{ x }} className="flex gap-6 pl-5 md:gap-10 md:pl-10">
          {signatures.map((s) => (
            <article key={s.n} className="group w-[78vw] shrink-0 sm:w-[46vw] lg:w-[30vw]">
              <div className="relative overflow-hidden rounded-[1.75rem]">
                <Photo id={s.photo} alt={s.alt} sizes="(min-width:1024px) 30vw, (min-width:640px) 46vw, 78vw" width={1000}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                <span className="absolute left-5 top-5 font-serif text-lg italic text-cream drop-shadow">{s.n}</span>
              </div>
              <div className="mt-5 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl">{s.name}</h3>
                  <p className="mt-2 text-sm text-cream/60">{s.note}</p>
                </div>
                <span className="shrink-0 font-serif text-xl text-saffron">₹{s.price.toLocaleString("en-IN")}</span>
              </div>
            </article>
          ))}
        </motion.div>
        <div className="mx-auto mt-10 h-px w-full max-w-[1440px] px-5 md:px-10">
          <div className="h-px w-full bg-cream/15">
            <motion.div style={{ width: bar }} className="h-px bg-saffron" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Menu ---------------- */
type Item = { name: string; desc: string; price: number; veg?: boolean; pick?: boolean };
const menu: Record<string, Item[]> = {
  "Small plates": [
    { name: "Shikampuri kebab", desc: "Lamb, hung curd, mint", price: 545, pick: true },
    { name: "Lukhmi", desc: "Mince-filled pastry squares", price: 325 },
    { name: "Paneer tikka angaar", desc: "Smoked chilli marinade", price: 445, veg: true },
    { name: "Apollo fish", desc: "Hyderabad's favourite bar snack, done properly", price: 495 },
    { name: "Mirchi bajji", desc: "Stuffed green chillies, tamarind", price: 275, veg: true },
  ],
  "Charcoal & tandoor": [
    { name: "Pathar ka gosht", desc: "Lamb seared on a heated granite stone", price: 695, pick: true },
    { name: "Murgh malai tikka", desc: "Cream, cardamom, cheese", price: 495 },
    { name: "Tandoori jhinga", desc: "Tiger prawns, ajwain, lemon", price: 895 },
    { name: "Bhutta dum", desc: "Charred corn, spiced butter", price: 325, veg: true },
  ],
  "Dum & curries": [
    { name: "Kacchi dum biryani", desc: "Goat, aged basmati, four hours on embers", price: 745, pick: true },
    { name: "Subz dum biryani", desc: "Seasonal vegetables, saffron, mint", price: 545, veg: true },
    { name: "Haleem", desc: "Wheat, lentils and lamb, stirred for eight hours", price: 495 },
    { name: "Mirchi ka salan", desc: "Chillies in peanut, sesame and tamarind", price: 345, veg: true },
    { name: "Nizami makhani", desc: "Charcoal chicken, slow tomato butter", price: 565 },
  ],
  Sweets: [
    { name: "Double ka meetha", desc: "Bread pudding, saffron milk, nuts", price: 295, veg: true, pick: true },
    { name: "Qubani ka meetha", desc: "Stewed apricots, fresh cream", price: 325, veg: true },
    { name: "Sheer khurma", desc: "Vermicelli, dates, milk", price: 275, veg: true },
  ],
  "Chai & sharbat": [
    { name: "Irani chai & Osmania biscuit", desc: "The way it should end", price: 145, veg: true, pick: true },
    { name: "Gulab sharbat", desc: "Rose, basil seeds, lime", price: 195, veg: true },
    { name: "Kesar thandai", desc: "Saffron, almond, fennel", price: 245, veg: true },
  ],
};

function Dot({ veg }: { veg?: boolean }) {
  return (
    <span
      className={`mt-2 inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border ${veg ? "border-emerald-500" : "border-red-500"}`}
      aria-label={veg ? "Vegetarian" : "Non-vegetarian"}
      role="img"
    >
      <span className={`h-1.5 w-1.5 rounded-full ${veg ? "bg-emerald-500" : "bg-red-500"}`} />
    </span>
  );
}

export function Menu() {
  const cats = Object.keys(menu);
  const [cat, setCat] = useState(cats[2]);
  return (
    <section id="menu" className="relative bg-umber py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="mb-6 text-[12px] uppercase tracking-[0.3em] text-saffron">The menu</p>
              <h2 className="display font-serif text-5xl font-light leading-[1] md:text-7xl">
                Made for <span className="italic">sharing</span>
              </h2>
              <p className="mt-6 max-w-sm text-cream/60">
                Order four or five plates for two, more for a table. Everything arrives as it&apos;s ready.
              </p>
            </Reveal>
            <div role="tablist" aria-label="Menu sections" className="mt-10 flex flex-wrap gap-2 lg:flex-col lg:items-start">
              {cats.map((c) => (
                <button
                  key={c}
                  role="tab"
                  aria-selected={cat === c}
                  onClick={() => setCat(c)}
                  className={`group flex items-center gap-3 rounded-full px-4 py-2 font-serif text-xl transition-colors lg:px-0 lg:text-3xl ${
                    cat === c ? "bg-saffron text-night lg:bg-transparent lg:text-saffron" : "text-cream/45 hover:text-cream"
                  }`}
                >
                  <span className={`hidden h-px bg-saffron transition-all duration-500 lg:block ${cat === c ? "w-10" : "w-0"}`} />
                  <span className={cat === c ? "italic" : ""}>{c}</span>
                </button>
              ))}
            </div>
          </div>
          <div role="tabpanel" className="lg:col-span-7 lg:col-start-6">
            <AnimatePresence mode="wait">
              <motion.ul
                key={cat}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                className="divide-y divide-cream/10"
              >
                {menu[cat].map((it) => (
                  <motion.li
                    key={it.name}
                    variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}
                    className="flex gap-4 py-6"
                  >
                    <Dot veg={it.veg} />
                    <div className="flex-1">
                      <div className="flex items-baseline">
                        <h3 className="font-serif text-2xl md:text-[1.75rem]">{it.name}</h3>
                        {it.pick && (
                          <span className="ml-3 rounded-full border border-saffron/50 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-saffron">
                            Chef&apos;s pick
                          </span>
                        )}
                        <span className="leader" />
                        <span className="font-serif text-xl text-cream/90">₹{it.price}</span>
                      </div>
                      <p className="mt-1 text-sm text-cream/55">{it.desc}</p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
            <p className="mt-8 text-xs text-cream/40">Prices include GST. Please tell us about allergies when you order.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Tasting table ---------------- */
export function Tasting() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.5], ["3rem", "0rem"]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <section ref={ref} className="bg-umber">
      <motion.div style={{ scale, borderRadius: radius }} className="relative h-[90svh] overflow-hidden">
        <motion.div style={{ y }} className="absolute inset-[-10%_0]">
          <Photo id={photos.room} alt="The dining room set for evening service" width={2000} className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-night/20" />
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 md:px-10 md:pb-24">
          <Reveal>
            <p className="mb-6 text-[12px] uppercase tracking-[0.3em] text-saffron">Thursday to Sunday · 12 seats</p>
            <h2 className="display max-w-4xl font-serif text-5xl font-light leading-[1] md:text-8xl">
              The Saanjh <span className="italic">Table</span>
            </h2>
            <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-lg text-lg text-cream/75">
                Nine courses at the kitchen counter, cooked and explained by Chef Farhan. A dinner about the food of the
                Nizams&apos; Hyderabad, one plate at a time.
              </p>
              <div className="flex items-center gap-6">
                <p className="font-serif text-3xl">₹3,400 <span className="text-base text-cream/60">per guest</span></p>
                <a href="#reserve" className="rounded-full bg-cream px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-night transition-colors hover:bg-saffron">
                  Request seats
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Guest words ---------------- */
const reviews = [
  { q: "The biryani arrived sealed, and they broke the crust at the table. The whole room turned to look. Best in the city, and I grew up here.", who: "Ayesha R.", src: "Google review" },
  { q: "We came for an anniversary and stayed until they stacked the chairs. The pathar ka gosht alone is worth the drive.", who: "Vikram & Neha", src: "Google review" },
  { q: "Feels like being fed by someone's grandmother, if she also had a sommelier's eye for detail.", who: "Sana M.", src: "Zomato review" },
];

export function Reviews() {
  return (
    <section className="bg-night py-28 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal>
          <div className="mb-16 flex items-end justify-between">
            <h2 className="display font-serif text-5xl font-light md:text-7xl">
              Guests, <span className="italic text-saffron">in their words</span>
            </h2>
            <p className="hidden text-right text-sm text-cream/60 md:block">
              <span className="font-serif text-4xl text-cream">4.8</span> / 5
              <br />from 2,300 reviews
            </p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.who} delay={i * 0.12} y={50}>
              <figure className="flex h-full flex-col justify-between rounded-[1.75rem] border border-cream/10 bg-umber p-8 transition-colors duration-500 hover:border-saffron/40">
                <div>
                  <div className="mb-6 tracking-[0.3em] text-saffron" aria-label="5 out of 5 stars">★★★★★</div>
                  <blockquote className="font-serif text-2xl leading-snug">&ldquo;{r.q}&rdquo;</blockquote>
                </div>
                <figcaption className="mt-10 text-sm">
                  <span className="text-cream">{r.who}</span>
                  <span className="text-cream/45"> · {r.src}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
