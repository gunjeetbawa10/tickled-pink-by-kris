"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const SPREADS = [
  {
    num: "01",
    title: "Curated Couture Wardrobe",
    caption: "OVER 40 SILK GOWNS & NEUTRALS INCLUDED",
    desc: "Skip the stress of shopping while expecting. Every maternity session includes full styling access to our Miracle Mile studio closet.",
    img: "/images/tickledpink-hero.jpg",
  },
  {
    num: "02",
    title: "Unhurried Newborn Mornings",
    caption: "PRIVATE SUITE #230 · CORAL GABLES",
    desc: "Warm, calm lighting paced entirely around feeds and sleep, capturing tiny lashes and quiet family connection.",
    img: "/images/tickledpink-editorial.jpg",
  },
  {
    num: "03",
    title: "Hand-Bound Linen Albums",
    caption: "ARCHIVAL HEIRLOOM ARTWORK",
    desc: "Museum-grade Italian linen albums and custom framed wall galleries designed during your private viewing appointment.",
    img: "/images/tickledpink-editorial.jpg",
  },
];

export default function TickledPinkSplitSticky() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", due: "" });

  return (
    <div className="min-h-screen bg-[#FAF8F6] text-[#252120] selection:bg-[#C48B84] selection:text-white">
      {/* Split Sticky Atelier Architecture (Completely different from Capture Me!) */}
      <div className="grid lg:grid-cols-12">
        {/* LEFT COLUMN: Permanently Pinned Editorial Monograph Sidebar */}
        <aside className="flex flex-col justify-between border-b border-[#252120]/10 bg-[#FAF8F6] px-6 py-12 lg:sticky lg:top-0 lg:col-span-5 lg:h-screen lg:border-r lg:border-b-0 lg:px-14 lg:py-16">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.26em] text-[#252120]/55">
            <span>TICKLED PINK BY KRIS</span>
            <span>CORAL GABLES, FL</span>
          </div>

          <div className="my-12">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#C48B84]">
              AS SEEN IN VOYAGE MIA · 5.0★ GOOGLE
            </p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: EASE }}
              className="font-serif mt-4 text-5xl leading-[0.98] font-normal sm:text-6xl"
            >
              Styled fine-art portraiture on{" "}
              <span className="italic text-[#C48B84]">Miracle Mile</span>.
            </motion.h1>
            <p className="mt-6 max-w-md text-sm leading-[1.85] text-[#252120]/70">
              Kristel Martinez welcomes Miami &amp; Coral Gables families into
              Suite #230 for white-glove maternity, newborn, and heirloom
              portrait sessions — wardrobe, styling, and museum albums handled
              from start to finish.
            </p>
          </div>

          <div className="space-y-4 border-t border-[#252120]/12 pt-6 text-[11px] uppercase tracking-[0.22em]">
            <div className="flex flex-wrap gap-6">
              <a href="#reserve" className="border-b border-[#252120] pb-1 font-medium hover:border-[#C48B84] hover:text-[#C48B84]">
                Reserve Studio
              </a>
              <a href="https://instagram.com/tickledpinkbykris" target="_blank" rel="noreferrer" className="text-[#252120]/55 hover:text-[#252120]">
                @tickledpinkbykris (2.9K)
              </a>
            </div>
            <p className="text-[10px] text-[#252120]/45">
              130 MIRACLE MILE SUITE #230 · (786) 310-2724
            </p>
          </div>
        </aside>

        {/* RIGHT COLUMN: Scrolling Editorial Lookbook Spreads */}
        <main className="bg-[#F2EDE8] lg:col-span-7">
          {SPREADS.map((s) => (
            <motion.article
              key={s.num}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="border-b border-[#252120]/10 p-6 sm:p-12 lg:p-16"
            >
              <div className="overflow-hidden bg-white p-3 shadow-xl shadow-[#252120]/5">
                <img
                  src={s.img}
                  alt={s.title}
                  className="aspect-[4/3] w-full object-cover transition duration-1000 hover:scale-[1.03]"
                />
              </div>
              <div className="mt-7 flex items-baseline justify-between gap-4">
                <span className="font-serif text-sm italic text-[#C48B84]">{s.num}</span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#252120]/50">{s.caption}</span>
              </div>
              <h2 className="font-serif mt-2 text-3xl sm:text-4xl">{s.title}</h2>
              <p className="mt-3 max-w-xl text-sm leading-[1.85] text-[#252120]/70">{s.desc}</p>
            </motion.article>
          ))}

          {/* Embedded Stationery Reservation at End of Lookbook */}
          <section id="reserve" className="bg-[#FAF8F6] p-8 sm:p-14 lg:p-20">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C48B84]">INFO@TICKLEDPINKBYKRIS.COM</p>
            <h2 className="font-serif mt-3 text-4xl">Reserve Your Session with Kristel</h2>
            {sent ? (
              <p className="font-serif mt-8 border-t border-[#252120] pt-6 text-2xl italic">
                Thank you, {form.name}. Kristel will reply to {form.email} with our Miracle Mile styling guide.
              </p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-8 grid gap-7 sm:grid-cols-2">
                <input required type="text" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84]" />
                <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84]" />
                <input type="text" placeholder="Due date or preferred session month" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} className="border-b border-[#252120]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#C48B84] sm:col-span-2" />
                <button type="submit" className="w-fit border border-[#252120] bg-[#252120] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#FAF8F6] transition hover:bg-transparent hover:text-[#252120]">
                  Request Studio Guide
                </button>
              </form>
            )}
          </section>
        </main>
      </div>
    </div>
  );
}
