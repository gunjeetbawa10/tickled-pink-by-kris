"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function TickledPinkScrollChoreography() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", due: "" });

  // Sticky Scroll-Pinned Expanding Portrait Frame
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProg } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const smoothHero = useSpring(heroProg, { stiffness: 95, damping: 26 });
  const frameW = useTransform(smoothHero, [0, 0.72], ["38vw", "100vw"]);
  const frameH = useTransform(smoothHero, [0, 0.72], ["58vh", "100vh"]);
  const imgScale = useTransform(smoothHero, [0, 1], [1.2, 1]);
  const titleOpacity = useTransform(smoothHero, [0, 0.4], [1, 0]);
  const overlayOpacity = useTransform(smoothHero, [0.58, 0.86], [0, 1]);

  // Scattered Atelier Prints Coming Together on Scroll
  const collageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: colProg } = useScroll({
    target: collageRef,
    offset: ["start end", "end start"],
  });
  const smoothCol = useSpring(colProg, { stiffness: 85, damping: 24 });
  const leftX = useTransform(smoothCol, [0.08, 0.55], [-240, 0]);
  const leftRot = useTransform(smoothCol, [0.08, 0.55], [-14, 0]);
  const rightX = useTransform(smoothCol, [0.08, 0.55], [240, 0]);
  const rightRot = useTransform(smoothCol, [0.08, 0.55], [14, 0]);

  return (
    <div className="min-h-screen bg-[#FAF8F6] text-[#252120] selection:bg-[#C48B84] selection:text-[#FAF8F6]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.24em] text-white lg:px-12">
          <a href="#">Tickled Pink by Kris</a>
          <a href="#reserve" className="underline underline-offset-4">
            Miracle Mile Studio
          </a>
        </div>
      </header>

      {/* Sticky Expanding Atelier Portrait Hero */}
      <section ref={heroRef} className="relative h-[240vh] bg-[#FAF8F6]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute top-24 z-20 text-center"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48B84]">
              130 MIRACLE MILE · CORAL GABLES · VOYAGE MIA FEATURED
            </p>
            <h1 className="font-serif mt-2 text-4xl font-normal sm:text-6xl">
              Tickled Pink Photography
            </h1>
          </motion.div>

          <motion.div
            style={{ width: frameW, height: frameH }}
            className="relative z-10 min-w-[290px] overflow-hidden bg-[#EFEAE4] shadow-2xl"
          >
            <motion.img
              style={{ scale: imgScale }}
              src="/images/tickledpink-hero.jpg"
              alt="Coral Gables editorial maternity portrait in sunlit studio"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#252120]/60 via-transparent to-transparent" />

            <motion.div
              style={{ opacity: overlayOpacity }}
              className="absolute right-8 bottom-12 left-8 flex flex-col justify-between gap-4 text-[#FAF8F6] sm:flex-row sm:items-end lg:right-14 lg:left-14"
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.3em] text-[#F1D5D1]">
                  BOUTIQUE MATERNITY &amp; NEWBORN ATELIER
                </p>
                <p className="font-serif mt-2 text-4xl sm:text-6xl">
                  White-glove styling on Miracle Mile.
                </p>
              </div>
              <a
                href="#reserve"
                className="w-fit border border-white/70 px-7 py-3.5 text-[10px] uppercase tracking-[0.24em] transition hover:bg-white hover:text-[#252120]"
              >
                Book Studio
              </a>
            </motion.div>
          </motion.div>

          <motion.p
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-[#252120]/55"
          >
            SCROLL TO ENTER STUDIO ↓
          </motion.p>
        </div>
      </section>

      {/* Scattered-to-Assembled Heirloom Prints */}
      <section
        ref={collageRef}
        className="overflow-hidden border-y border-[#252120]/10 bg-[#F2EDE8] py-28 lg:py-40"
      >
        <div className="mx-auto max-w-[1300px] px-6 lg:px-12">
          <div className="mb-16 max-w-xl">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48B84]">
              CURATED WARDROBE &amp; LINEN ALBUMS
            </p>
            <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
              Designed to live on your walls, not just a phone screen.
            </h2>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <motion.div
              style={{ x: leftX, rotate: leftRot }}
              className="overflow-hidden bg-white p-3 shadow-2xl shadow-[#252120]/10"
            >
              <img
                src="/images/tickledpink-editorial.jpg"
                alt="Hand-bound linen album and newborn studio portrait"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#252120]/60">
                01 / HEIRLOOM NEWBORN &amp; HAND-BOUND ALBUMS
              </p>
            </motion.div>

            <motion.div
              style={{ x: rightX, rotate: rightRot }}
              className="overflow-hidden bg-white p-3 shadow-2xl shadow-[#252120]/10"
            >
              <img
                src="/images/tickledpink-hero.jpg"
                alt="Couture maternity wardrobe session in Coral Gables"
                className="aspect-[4/3] w-full object-cover"
              />
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#252120]/60">
                02 / BESPOKE CLIENT GOWN WARDROBE · SUITE #230
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reservation */}
      <section id="reserve" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48B84]">
            INFO@TICKLEDPINKBYKRIS.COM · (786) 310-2724
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Reserve with Kristel Martinez.
          </h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#252120] pt-6 text-2xl italic">
              Thank you, {form.name}. Kristel will reply to {form.email} shortly.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mt-10 grid gap-8 sm:grid-cols-2"
            >
              <input
                required
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84]"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84]"
              />
              <input
                type="text"
                placeholder="Due date or preferred month"
                value={form.due}
                onChange={(e) => setForm({ ...form, due: e.target.value })}
                className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84] sm:col-span-2"
              />
              <button
                type="submit"
                className="w-fit border border-[#252120] bg-[#252120] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F6] transition hover:bg-transparent hover:text-[#252120]"
              >
                Request Studio Guide
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
