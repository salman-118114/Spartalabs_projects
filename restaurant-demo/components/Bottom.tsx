"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import Reveal from "./Reveal";

/* ---------------- Reservation ---------------- */
const times = ["7:00", "7:30", "8:00", "8:30", "9:00", "9:30", "10:00", "10:30"];
const occasions = ["Just dinner", "Birthday", "Anniversary", "Business", "Celebration"];

function nextDays(n: number) {
  const out: Date[] = [];
  const now = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    out.push(d);
  }
  return out;
}

// Deterministic "sold out" slots so the demo feels alive.
const soldOut = (dayIdx: number, t: string) => (dayIdx * 3 + times.indexOf(t) * 5) % 7 === 0;

export function Reserve() {
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState("8:00");
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState(occasions[0]);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => setDays(nextDays(10)), []);
  const sel = days[day];
  const dateLabel = useMemo(
    () => (sel ? sel.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : "…"),
    [sel]
  );
  const code = useMemo(() => `SJ-${(guests * 7919 + day * 131 + times.indexOf(time) * 17).toString(36).toUpperCase()}`, [guests, day, time]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  return (
    <section id="reserve" className="bg-cream py-28 text-night md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="mb-6 text-[12px] uppercase tracking-[0.3em] text-oxblood">Reservations</p>
            <h2 className="display font-serif text-6xl font-light leading-[0.95] md:text-8xl">
              Keep a<br />
              <span className="italic text-oxblood">table</span> for us
            </h2>
            <p className="mt-8 max-w-sm text-night/65">
              We hold tables for fifteen minutes. For groups larger than eight, or to book the whole room, call us and
              we&apos;ll plan the evening with you.
            </p>
          </Reveal>
          <AnimatePresence>
            {!done && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-12 rounded-[1.5rem] bg-night p-7 text-cream"
                aria-live="polite"
              >
                <p className="text-[11px] uppercase tracking-[0.3em] text-saffron">Your table</p>
                <p className="mt-4 font-serif text-3xl">{dateLabel}</p>
                <p className="mt-1 font-serif text-xl italic text-cream/70">
                  {time} pm · {guests} {guests === 1 ? "guest" : "guests"} · {occasion.toLowerCase()}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div
                key="ticket"
                initial={{ opacity: 0, rotateX: -60, y: 40 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 1200 }}
                className="relative overflow-hidden rounded-[2rem] bg-night p-10 text-cream md:p-14"
                role="status"
              >
                <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-saffron/20 blur-3xl" />
                <p className="text-[11px] uppercase tracking-[0.3em] text-saffron">Table held</p>
                <h3 className="display mt-4 font-serif text-5xl font-light md:text-6xl">
                  See you at <span className="italic text-saffron">{time} pm</span>
                  {name ? `, ${name.split(" ")[0]}` : ""}.
                </h3>
                <div className="my-10 border-t border-dashed border-cream/20" />
                <dl className="grid grid-cols-2 gap-6 text-sm md:grid-cols-4">
                  <div><dt className="text-cream/45">Date</dt><dd className="mt-1 font-serif text-lg">{sel?.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</dd></div>
                  <div><dt className="text-cream/45">Guests</dt><dd className="mt-1 font-serif text-lg">{guests}</dd></div>
                  <div><dt className="text-cream/45">Occasion</dt><dd className="mt-1 font-serif text-lg">{occasion}</dd></div>
                  <div><dt className="text-cream/45">Ref</dt><dd className="mt-1 font-serif text-lg">{code}</dd></div>
                </dl>
                <button onClick={() => setDone(false)} className="mt-10 text-sm uppercase tracking-[0.2em] text-cream/55 underline-offset-4 hover:text-saffron hover:underline">
                  Change booking
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} exit={{ opacity: 0, y: -20 }} className="space-y-10">
                <fieldset>
                  <legend className="mb-4 text-[12px] uppercase tracking-[0.25em] text-night/55">Date</legend>
                  <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
                    {days.map((d, i) => (
                      <button
                        type="button"
                        key={i}
                        aria-pressed={day === i}
                        onClick={() => setDay(i)}
                        className={`flex w-[4.5rem] shrink-0 flex-col items-center rounded-2xl border py-3 transition-all ${
                          day === i ? "border-night bg-night text-cream" : "border-night/15 hover:border-night/50"
                        }`}
                      >
                        <span className="text-[11px] uppercase tracking-wider opacity-60">
                          {i === 0 ? "Today" : d.toLocaleDateString("en-IN", { weekday: "short" })}
                        </span>
                        <span className="font-serif text-2xl">{d.getDate()}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="mb-4 text-[12px] uppercase tracking-[0.25em] text-night/55">Time</legend>
                  <div className="grid grid-cols-4 gap-2">
                    {times.map((t) => {
                      const off = soldOut(day, t);
                      return (
                        <button
                          type="button"
                          key={t}
                          disabled={off}
                          aria-pressed={time === t}
                          onClick={() => setTime(t)}
                          className={`rounded-xl border py-3 font-serif text-lg transition-all ${
                            off
                              ? "cursor-not-allowed border-night/10 text-night/25 line-through"
                              : time === t
                                ? "border-oxblood bg-oxblood text-cream"
                                : "border-night/15 hover:border-night/50"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-10 md:grid-cols-2">
                  <fieldset>
                    <legend className="mb-4 text-[12px] uppercase tracking-[0.25em] text-night/55">Guests</legend>
                    <div className="flex items-center gap-6">
                      <button type="button" aria-label="Fewer guests" onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="h-12 w-12 rounded-full border border-night/20 text-2xl transition-colors hover:bg-night hover:text-cream">−</button>
                      <span className="w-10 text-center font-serif text-5xl" aria-live="polite">{guests}</span>
                      <button type="button" aria-label="More guests" onClick={() => setGuests((g) => Math.min(8, g + 1))}
                        className="h-12 w-12 rounded-full border border-night/20 text-2xl transition-colors hover:bg-night hover:text-cream">+</button>
                    </div>
                  </fieldset>
                  <label className="block">
                    <span className="mb-4 block text-[12px] uppercase tracking-[0.25em] text-night/55">Occasion</span>
                    <select value={occasion} onChange={(e) => setOccasion(e.target.value)}
                      className="w-full appearance-none border-b border-night/25 bg-transparent pb-3 font-serif text-2xl outline-none focus:border-oxblood">
                      {occasions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </label>
                </div>

                <div className="grid gap-10 md:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] uppercase tracking-[0.25em] text-night/55">Name</span>
                    <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Your name"
                      className="mt-3 w-full border-b border-night/25 bg-transparent pb-3 font-serif text-2xl outline-none placeholder:text-night/25 focus:border-oxblood" />
                  </label>
                  <label className="block">
                    <span className="text-[12px] uppercase tracking-[0.25em] text-night/55">Phone</span>
                    <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9+ ]{10,14}" placeholder="+91 98xxx xxxxx"
                      className="mt-3 w-full border-b border-night/25 bg-transparent pb-3 font-serif text-2xl outline-none placeholder:text-night/25 focus:border-oxblood" />
                  </label>
                </div>

                <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
                  <button type="submit" className="group relative overflow-hidden rounded-full bg-night px-10 py-5 text-sm font-semibold uppercase tracking-[0.2em] text-cream">
                    <span className="relative z-10 transition-colors duration-500 group-hover:text-night">Hold my table</span>
                    <span className="absolute inset-0 translate-y-full rounded-full bg-saffron transition-transform duration-500 group-hover:translate-y-0" />
                  </button>
                  <p className="text-xs text-night/45">Demo site: no booking is sent.</p>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Visit ---------------- */
export function Visit() {
  return (
    <section id="visit" className="bg-night py-28 md:py-36">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="display font-serif text-5xl font-light md:text-7xl">
              Find <span className="italic text-saffron">us</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-12 space-y-8">
              <div>
                <dt className="text-[12px] uppercase tracking-[0.25em] text-cream/45">Address</dt>
                <dd className="mt-2 font-serif text-2xl">Plot 14, Road No. 10<br />Jubilee Hills, Hyderabad 500033</dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.25em] text-cream/45">Dinner</dt>
                <dd className="mt-2 font-serif text-2xl">Tuesday – Sunday · 7 pm – 12:30 am</dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.25em] text-cream/45">Weekend lunch</dt>
                <dd className="mt-2 font-serif text-2xl">Saturday & Sunday · 12:30 – 3:30 pm</dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-[0.25em] text-cream/45">Call</dt>
                <dd className="mt-2 font-serif text-2xl">+91 40 0000 0000</dd>
              </div>
            </dl>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="lg:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-umber">
            <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" role="img" aria-label="Stylised map showing Saanjh near Road No. 10, Jubilee Hills">
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M20 0H0V20" fill="none" stroke="#f4ecdf" strokeOpacity="0.04" />
                </pattern>
              </defs>
              <rect width="400" height="300" fill="url(#grid)" />
              <path d="M-10 210 C80 190 140 230 220 180 S340 120 420 140" stroke="#f4ecdf" strokeOpacity="0.18" strokeWidth="14" fill="none" />
              <path d="M120 -10 C130 80 100 160 150 310" stroke="#f4ecdf" strokeOpacity="0.12" strokeWidth="9" fill="none" />
              <path d="M260 -10 L240 120 L300 310" stroke="#f4ecdf" strokeOpacity="0.12" strokeWidth="7" fill="none" />
              <path d="M-10 90 L400 60" stroke="#f4ecdf" strokeOpacity="0.08" strokeWidth="6" fill="none" />
              <circle cx="300" cy="230" r="34" fill="#4a6b3a" fillOpacity="0.25" />
              <text x="282" y="234" fontSize="8" fill="#f4ecdf" fillOpacity="0.35">KBR Park</text>
              <text x="20" y="200" fontSize="8" fill="#f4ecdf" fillOpacity="0.35" transform="rotate(-6 20 200)">Road No. 10</text>
              <text x="160" y="40" fontSize="8" fill="#f4ecdf" fillOpacity="0.35">Road No. 36</text>
              <motion.circle cx="216" cy="182" r="18" fill="#e3a33b" fillOpacity="0.25"
                animate={{ r: [12, 26, 12], fillOpacity: [0.35, 0, 0.35] }} transition={{ duration: 2.4, repeat: Infinity }} />
              <circle cx="216" cy="182" r="7" fill="#e3a33b" />
              <text x="228" y="170" fontSize="13" fill="#f4ecdf" fontStyle="italic" fontFamily="Fraunces Variable, serif">Saanjh</text>
            </svg>
            <a href="#visit" className="absolute bottom-5 right-5 rounded-full bg-cream px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-night transition-colors hover:bg-saffron">
              Get directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-cream/10 bg-night pt-16">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 text-sm text-cream/55 md:flex-row md:justify-between md:px-10">
        <p>hello@saanjh.example · Instagram · WhatsApp</p>
        <p>
          Saanjh is a fictional restaurant. Demo site designed and built by{" "}
          <a href="https://spartalabs.in" className="text-cream underline-offset-4 hover:text-saffron hover:underline">Sparta Labs</a>.
          Photography via <a href="https://unsplash.com" className="underline-offset-4 hover:underline">Unsplash</a>.
        </p>
      </div>
      <div aria-hidden="true" className="display select-none whitespace-nowrap text-center font-serif text-[30vw] font-light italic leading-[0.8] text-cream/[0.05]">
        Saanjh
      </div>
    </footer>
  );
}
