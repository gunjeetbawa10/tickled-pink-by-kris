"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const EXPERIENCES = [
  {
    num: "01",
    name: "Editorial Maternity",
    note: "Full access to our curated Miracle Mile studio wardrobe — silk gowns, tailored neutrals, and soft architectural light designed to celebrate motherhood without clutter.",
    image: "/images/tickledpink-hero.jpg",
    plate: "ATELIER 01 — MIRACLE MILE DAYLIGHT",
  },
  {
    num: "02",
    name: "Heirloom Newborn & Family",
    note: "Calm, white-glove sessions in our private Coral Gables suite with museum-grade linen albums and framed fine-art prints crafted to be passed down.",
    image: "/images/tickledpink-editorial.jpg",
    plate: "ATELIER 02 — HAND-BOUND LINEN ALBUMS",
  },
];

export default function TickledPinkAtelier() {
  const [idx, setIdx] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", due: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  return (
    <div className="min-h-screen bg-[#FAF8F6] text-[#252120] selection:bg-[#C48B84] selection:text-[#FAF8F6]">
      <header className="sticky top-0 z-50 border-b border-[#252120]/10 bg-[#FAF8F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">
            Tickled Pink by Kris
          </a>
          <span className="hidden text-[#252120]/50 md:block">
            130 MIRACLE MILE SUITE #230 · CORAL GABLES, FL
          </span>
          <a
            href="#reserve"
            className="border-b border-[#252120] pb-0.5 hover:border-[#C48B84] hover:text-[#C48B84]"
          >
            Book Studio
          </a>
        </div>
      </header>

      {/* Split Editorial Atelier Hero */}
      <section ref={heroRef} className="grid min-h-[88vh] lg:grid-cols-12">
        <div className="flex flex-col justify-between border-b border-[#252120]/10 px-6 py-14 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-12 lg:py-20">
          <div className="text-[10px] uppercase tracking-[0.28em] text-[#C48B84]">
            AS SEEN IN VOYAGE MIA · 5.0★ GOOGLE
          </div>

          <div className="my-12">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="font-serif text-5xl leading-[0.98] font-normal sm:text-6xl lg:text-[4.4rem]"
            >
              Styled fine-art portraiture on{" "}
              <span className="italic text-[#C48B84]">Miracle Mile</span>.
            </motion.h1>
            <p className="mt-6 max-w-md text-sm leading-[1.85] text-[#252120]/70">
              Led by Kristel Martinez in Coral Gables. White-glove wardrobe
              styling, luminous studio portraiture, and hand-bound heirloom
              albums for Miami families.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em]">
            <a
              href="#reserve"
              className="border-b border-[#252120] pb-1 font-medium hover:border-[#C48B84] hover:text-[#C48B84]"
            >
              Reserve Your Session
            </a>
            <a
              href="https://instagram.com/tickledpinkbykris"
              target="_blank"
              rel="noreferrer"
              className="text-[#252120]/55 hover:text-[#252120]"
            >
              @tickledpinkbykris
            </a>
          </div>
        </div>

        <div className="relative min-h-[55vh] overflow-hidden bg-[#EFEAE4] lg:col-span-7">
          <motion.img
            style={{ y: imgY }}
            src="/images/tickledpink-hero.jpg"
            alt="Sunlit luxury editorial maternity portrait in Coral Gables studio"
            className="h-full w-full scale-105 object-cover"
          />
          <span className="absolute right-6 bottom-5 bg-[#FAF8F6]/85 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.24em] text-[#252120] backdrop-blur-sm">
            CORAL GABLES STUDIO · CLIENT WARDROBE INCLUDED
          </span>
        </div>
      </section>

      {/* Atelier Experience Switcher */}
      <section className="border-t border-[#252120]/10 bg-[#F2EDE8] py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] overflow-hidden bg-[#E5DDD5]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={EXPERIENCES[idx].num}
                    src={EXPERIENCES[idx].image}
                    alt={EXPERIENCES[idx].name}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#252120]/50">
                {EXPERIENCES[idx].plate}
              </p>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48B84]">
                THE CORAL GABLES EXPERIENCE
              </p>
              <div className="mt-8 border-t border-[#252120]/15">
                {EXPERIENCES.map((item, i) => (
                  <button
                    key={item.num}
                    type="button"
                    onMouseEnter={() => setIdx(i)}
                    onClick={() => setIdx(i)}
                    className="block w-full border-b border-[#252120]/15 py-8 text-left transition"
                  >
                    <div className="flex items-baseline gap-6">
                      <span className="font-serif text-sm italic text-[#C48B84]">
                        {item.num}
                      </span>
                      <span
                        className={`font-serif text-3xl sm:text-4xl ${
                          idx === i
                            ? "text-[#252120]"
                            : "text-[#252120]/40 hover:text-[#252120]"
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <p className="mt-4 pl-10 text-sm leading-[1.8] text-[#252120]/70">
                      {item.note}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Reservation */}
      <section id="reserve" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48B84]">
            130 MIRACLE MILE SUITE #230 · (786) 310-2724
          </p>
          <h2 className="font-serif mt-3 text-4xl font-normal sm:text-5xl">
            Inquire with Kristel.
          </h2>

          {sent ? (
            <p className="font-serif mt-8 border-t border-[#252120] pt-6 text-2xl italic">
              Thank you, {form.name}. Kristel will reply to {form.email} with studio dates and our wardrobe guide.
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
                placeholder="Due date or preferred session month"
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

      <footer className="border-t border-[#252120]/10 py-8 text-[10px] uppercase tracking-[0.24em] text-[#252120]/50">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} TICKLED PINK PHOTOGRAPHY BY KRIS</span>
          <span>INFO@TICKLEDPINKBYKRIS.COM · CORAL GABLES, FL</span>
        </div>
      </footer>
    </div>
  );
}
