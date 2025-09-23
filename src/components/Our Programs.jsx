import React from "react";
import program from '../assets/program-1.jpg'
import program2 from '../assets/program-2.jpg'
import program3 from '../assets/program-3.jpg'
export function Programs({
  eyebrow = "Our Programs",
  title = "Tailored programs for your wellness",
  ctaText = "All Programs",
  onCta = () => {},
  cards = [
    {
      title: "Weight Management",
      img: program
    },
    {
      title: "Stress Reduction & Mindfulness",
      img: program2
    },
    {
      title: "Fitness And Movement",
      img: program3
    },
  ],
}) {
  return (
    <section id="programs" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <div className="mb-2 inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              </span>
              <span className="text-sm font-semibold text-emerald-700">{eyebrow}</span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">{title}</h2>
          </div>
          <button onClick={onCta} className="hidden rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 md:inline-flex">
            {ctaText}
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <article key={c.title} className="group overflow-hidden rounded-[2rem] ring-1 ring-black/5">
              <div className="relative aspect-[4/5] w-full">
                <img src={c.img} alt={c.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <h3 className="absolute bottom-4 left-5 text-xl font-semibold text-white drop-shadow">{c.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
