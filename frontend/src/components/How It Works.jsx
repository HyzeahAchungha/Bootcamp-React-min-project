import React from "react";
import { FiGitMerge, FiHeadphones, FiTool, FiGrid } from "react-icons/fi";
import { AppointmentCard } from "./Appointment";

export function HowItWorks({
    eyebrow = "How It Work",
    title = "Step-by-step guide to\nbetter health",
    blurb = "Achieving your health goals has never been easier. Our step–by–step approach provides personalized guidance, actionable strategies, and ongoing support.",
    showStripes = false,
    items = [
        { icon: <FiGitMerge className="h-7 w-7" />, title: "Custom Coaching Plan", desc: "Begin with a comprehensive health assessment to understand." },
        { icon: <FiHeadphones className="h-7 w-7" />, title: "Ongoing Support", desc: "Begin with a comprehensive health assessment to understand." },
        { icon: <FiTool className="h-7 w-7" />, title: "Practical Tools", desc: "Begin with a comprehensive health assessment to understand." },
        { icon: <FiGrid className="h-7 w-7" />, title: "Flexible Engagement", desc: "Begin with a comprehensive health assessment to understand." },
    ],
}) {
    return (
        <section id="how-it-works" className="py-20 sm:py-24 ">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-24 rounded-[2rem]">
             
                <div className="relative overflow-hidden rounded-[2rem] bg-teal-900 p-10 sm:p-14 text-white ">
                    {showStripes && (
                        <div
                            aria-hidden
                            className="pointer-events-none absolute inset-0"
                            style={{
                                backgroundImage:
                                    "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 24px)",
                            }}
                        />
                    )}

                    <div className="relative">
                        {/* Header row */}
                        <div className="grid gap-6 lg:grid-cols-12">
                            <div className="lg:col-span-7">
                                <div className="mb-3 inline-flex items-center gap-2">
                                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#fad67a]" />
                                    </span>
                                    <span className="text-sm font-semibold text-amber-300">{eyebrow}</span>
                                </div>
                                <h2 className="whitespace-pre-line text-4xl font-extrabold tracking-tight sm:text-5xl">
                                    {title}
                                </h2>
                            </div>
                            <p className="lg:col-span-5 text-teal-100 lg:pt-10">{blurb}</p>
                        </div>

                        {/* Steps */}
                        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
                            {items.map((it, i) => (
                                <div key={it.title}>
                                    <div className="relative mb-6">
                                        <span className="inline-flex h-24 w-24 items-center justify-center rounded-full border border-teal-400/40">
                                            {it.icon}
                                        </span>
                                        <span className="absolute left-[74px] top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#fad67a] text-xs font-bold text-teal-900 shadow">
                                            {i + 1}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-semibold">{it.title}</h3>
                                    <p className="mt-2 text-sm text-teal-100">{it.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                
                <div className="relative">
                    <AppointmentCard className="-mt-10 sm:-mt-14 md:-mt-16" />
                </div>
            </div>
        </section>
    );
}
