import React, { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";
import faqTop from "../assets/faq-image-1.jpg";
import faqBottom from "../assets/faq-image-2.jpg";

export default function FaqSection({
    eyebrow = "Frequently Asked Questions",
    title = "Common questions\nabout health coaching",
    faqs = [
        { q: "What is health coaching?", a: "Health coaching is a goal-oriented partnership that helps you develop sustainable habits around nutrition, movement, sleep, and stress management." },
        {
            q: "How does health coaching work?",
            a: "Health coaching is a personalized and structured service designed to guide you toward achieving your health and wellness goals. Through tailored strategies, ongoing support, and motivation.",
            open: true,
        },
        { q: "Who can benefit from health coaching?", a: "Anyone seeking accountability, structure, and expert guidance for healthier habits—from beginners to seasoned athletes." },
        { q: "Can I do health coaching online?", a: "Yes. Sessions can be fully remote by video with messaging support between check-ins." },
    ],
}) {
    // slow rotate util (keeps it self-contained)
    const style = `
    @keyframes spin-slow-360 { to { transform: rotate(360deg); } }
    .spin-slow { animation: spin-slow-360 12s linear infinite; transform-origin: 50% 50%; }
  `;

    const [openIndex, setOpenIndex] = useState(
        Math.max(0, faqs.findIndex((f) => f.open))
    );
    const toggle = (i) => setOpenIndex((p) => (p === i ? -1 : i));

    return (
        <section id="faq" className="py-20 sm:py-24">
            <style>{style}</style>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                <div className="grid items-start gap-10 md:gap-12 lg:grid-cols-12 lg:gap-20 xl:gap-24">

                    <div className="relative hidden md:block lg:col-span-5 lg:pr-8 xl:pr-12">

                        <img
                            src={faqTop}
                            alt=""
                            className="w-[420px] max-w-full rounded-[1.5rem] object-cover"
                        />

                        {/* rotating dotted ring */}
                        <svg
                            width="66"
                            height="66"
                            viewBox="0 0 66 66"
                            className="spin-slow absolute right-[-40px] md:right-[-48px] lg:right-[-56px] xl:right-[-64px] top-[88px] pointer-events-none z-10"
                        >
                            <circle
                                cx="33"
                                cy="33"
                                r="30"
                                fill="none"
                                stroke="rgb(4 120 87 / 0.8)"
                                strokeWidth="2"
                                strokeDasharray="2 8"
                            />
                        </svg>

                       
                        <img
                            src={faqBottom}
                            alt=""
                            className="absolute left-[120px] top-[250px] w-[420px] max-w-full rounded-[1.5rem] object-cover shadow-sm"
                        />
                    </div>

                    <div className="lg:col-span-7 lg:pl-4 xl:pl-8">
                        {/* eyebrow */}
                        <div className="mb-3 inline-flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                            </span>
                            <span className="text-sm font-semibold text-emerald-700">
                                {eyebrow}
                            </span>
                        </div>

                        {/* title */}
                        <h2 className="whitespace-pre-line text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                            {title}
                        </h2>


                        <div className="mt-8 space-y-4">
                            {faqs.map((item, i) => {
                                const active = i === openIndex;
                                return (
                                    <div key={item.q}>
                                        {/* header row */}
                                        <button
                                            type="button"
                                            onClick={() => toggle(i)}
                                            className={`flex w-full items-center justify-between rounded-xl border border-black/5 px-5 py-4 text-left text-gray-900 transition ${active ? "bg-amber-300" : "bg-white hover:bg-gray-50"
                                                }`}
                                        >
                                            <span className="text-base font-semibold">
                                                {item.q}
                                            </span>
                                            <span
                                                className={`inline-flex items-center justify-center rounded-md p-1.5 ${active ? "bg-white/70 text-gray-900" : "bg-amber-300 text-gray-900"
                                                    }`}
                                            >
                                                {active ? <FiMinus className="h-5 w-5" /> : <FiPlus className="h-5 w-5" />}
                                            </span>
                                        </button>

                                        {/* panel */}
                                        {active && (
                                            <div className="mt-3 rounded-xl bg-slate-100 px-5 py-4 text-sm leading-6 text-slate-700">
                                                {item.a}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
