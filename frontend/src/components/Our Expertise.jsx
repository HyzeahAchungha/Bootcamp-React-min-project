import React from "react";
import { FiArrowRight } from "react-icons/fi";
import expertise from "../assets/expertise-image.jpg";

export function OurExpertise({
  eyebrow = "Our Expertise",
  title = "Mastering wellness for your success",
  blurb =
    "We specialize in personalized health strategies designed to help you achieve balance, energy, and lasting success. With expert guidance and a holistic approach, we empower you to embrace healthier habits.",
  cards = [
    {
      title: "Chronic Management",
      desc:
        "Receive personalized nutrition guidance to create balanced, sustainable eating habits that support your health receive personalized nutrition guidance to create balanced.",
      cta: "Read More",
      href: "#",
    },
    {
      title: "Personalized Health Solutions",
      desc:
        "Receive personalized nutrition guidance to create balanced, sustainable eating habits that support your health receive personalized nutrition guidance to create balanced.",
      cta: "Read More",
      href: "#",
    },
  ],
}) {
  return (
    <section id="expertise" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              </span>
              <span className="text-sm font-semibold text-emerald-700">{eyebrow}</span>
            </div>
            <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
              {title}
            </h2>
          </div>
          <p className="lg:col-span-5 text-gray-600 lg:pt-8">{blurb}</p>
        </div>

        {/* Content */}
        <div className="mt-12 grid lg:grid-cols-12 lg:gap-8">
          {/* Image left */}
          <div className="relative lg:col-span-12">
            <div className="lg:w-3/4 overflow-hidden rounded-[2rem]">
              <img
                src={expertise}
                alt="Expertise"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Cards overlapping image on lg+; stack on mobile */}
            <div className="
              mt-6
              lg:mt-0 lg:absolute
              lg:left-[65%] lg:top-8
              lg:w-[520px] w-full max-w-md
            ">
              <div className="space-y-6">
                {cards.map((c, idx) => (
                  <div
                    key={c.title}
                    className={
                      "rounded-3xl bg-white p-6 shadow-lg ring-1 ring-black/5" +
                      (idx === 1 ? " lg:translate-y-6" : "")
                    }
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{c.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-gray-600">{c.desc}</p>
                    <a
                      href={c.href}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800"
                    >
                      {c.cta} <FiArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Optional spacer to mimic demo rhythm */}
          {/* <div className="hidden lg:block lg:col-span-5" /> */}
        </div>
      </div>
    </section>
  );
}
