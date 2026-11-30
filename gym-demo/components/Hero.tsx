"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Photo from "./Photo";
import { photos } from "@/lib/img";

const ease = [0.22, 1, 0.36, 1] as const;

function Line({ text, delay, className = "" }: { text: string; delay: number; className?: string }) {
  return (
    <span className={`block overflow-hidden ${className}`} aria-hidden="true">
      <span className="flex">
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1, delay: delay + i * 0.04, ease }}
          >
            {ch === " " ? " " : ch}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1.22]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
        <Photo
          id={photos.hero}
          alt="An athlete gripping a loaded barbell before a deadlift, lit from above in a dark gym"
          priority
          width={2000}
          className="h-full w-full object-cover object-[50%_35%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(10,10,10,0.75)_100%)]" />

      <motion.div
        style={{ y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-28 md:px-10 md:pb-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-bone/70"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-volt" />
          Strength club · Jubilee Hills, Hyderabad
        </motion.p>
        <h1 className="font-display uppercase leading-[0.82] tracking-tight">
          <span className="sr-only">Built, not born.</span>
          <Line text="BUILT," delay={0.3} className="text-[22vw] md:text-[15vw]" />
          <Line text="NOT BORN." delay={0.55} className="text-[22vw] text-volt md:text-[15vw]" />
        </h1>
        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="max-w-md text-lg text-bone/80"
          >
            Coached strength, conditioning and HYROX training in small groups. Every session programmed. Every rep
            counted.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.35, ease }}
            className="flex flex-wrap gap-3"
          >
            <a
              href="#trial"
              className="group relative overflow-hidden rounded-full bg-volt px-8 py-4 font-semibold uppercase tracking-wider text-ink"
            >
              <span className="relative z-10">Book a free session</span>
              <span className="absolute inset-0 translate-y-full bg-bone transition-transform duration-500 group-hover:translate-y-0" />
            </a>
            <a
              href="#schedule"
              className="rounded-full border border-bone/30 px-8 py-4 font-semibold uppercase tracking-wider transition-colors hover:border-volt hover:text-volt"
            >
              See schedule
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-0 inset-x-0 z-10 border-t border-white/10 bg-ink/40 backdrop-blur-md"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-3 px-5 py-4 text-xs uppercase tracking-[0.2em] text-bone/70 md:px-10">
          <span>Open 5am – 11pm</span>
          <span className="text-center">38 coaches</span>
          <span className="text-right">
            <span className="text-volt">★ 4.9</span> · 1,100 reviews
          </span>
        </div>
      </motion.div>
    </section>
  );
}
