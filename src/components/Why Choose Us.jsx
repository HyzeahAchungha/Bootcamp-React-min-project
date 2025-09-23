import React from "react";
import { FiAperture, FiTarget, FiUsers, FiGrid } from "react-icons/fi";
import why from "../assets/why-choose-image.png";

export function WhyChooseUs({
  eyebrow = "Why Choose Us",
  title = "Your partner in lasting wellness",
  blurb =
    "With a personalized approach and unwavering support, we guide you toward sustainable health and lasting well–being. Trust us to help you achieve your wellness goals.",
  items = [
    { icon: <FiAperture className="h-6 w-6" />, title: "Nutrition counseling", desc: "Receive personalized nutrition guidance to create balanced, sustainable eating." },
    { icon: <FiTarget className="h-6 w-6" />, title: "Holistic approach", desc: "Receive personalized nutrition guidance to create balanced, sustainable eating." },
    { icon: <FiUsers className="h-6 w-6" />, title: "Supportive coaching", desc: "Receive personalized nutrition guidance to create balanced, sustainable eating." },
    { icon: <FiGrid className="h-6 w-6" />, title: "Focus on sustainable", desc: "Receive personalized nutrition guidance to create balanced, sustainable eating." },
  ],
}) {
  return (
    <section id="why"className="pt-20 pb-0 sm:pt-24 sm:pb-0 rounded-[2rem] bg-[#014D4E]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ">
        <div className="relative overflow-hidden px-10 pt-10 pb-0 sm:px-14 sm:pt-14 sm:pb-0 text-white">
          <div className="relative">
            <div className="mb-10 gap-20">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#fad67a]" />
                </span>
                <span className="text-sm font-semibold text-amber-300">{eyebrow}</span>
              </div>
              <div className=" flex flex-row ">
                
                 <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-teal-100 pl-5">{blurb}</p>
              </div>
             
            </div>

            
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center ">
              {/* left column  */}
              <div className="flex flex-col gap-12 lg:mt-16">
                {items.slice(0, 2).map((it) => (
                  <div key={it.title} >
                    <div className="mb-4 flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-teal-500/40">
                        {it.icon}
                      </span>
                      <h3 className="text-lg font-semibold">{it.title}</h3>
                    </div>
                    <p className="text-sm text-teal-100">{it.desc}</p>
                  </div>
                ))}
              </div>

              {/* center image*/}
              <div className="flex flex-1 justify-center">
                <img
                  src={why}
                  alt="Coach"
                      className="block h-auto w-[48rem] lg:w-[26rem] max-w-none"

                />
              </div>

              {/* right column */}
              <div className="flex flex-col gap-12 lg:mt-16">
                {items.slice(2).map((it) => (
                  <div key={it.title}>
                    <div className="mb-4 flex items-center gap-3">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-teal-500/40">
                        {it.icon}
                      </span>
                      <h3 className="text-lg font-semibold">{it.title}</h3>
                    </div>
                    <p className="text-sm text-teal-100">{it.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
