import React from "react";
import testimonial from "../assets/testimonial-image-1.jpg"
import testimonial2 from "../assets/testimonial-image-2.jpg"
import testimonial3 from "../assets/testimonial-image-3.jpg"
 import trusted1 from"../assets/trusted-client-img-1.jpg"
  import trusted2 from "../assets/trusted-client-img-2.jpg"
   import trusted3 from"../assets/trusted-client-img-3.jpg"
const Stars = ({ count = 5 }) => (
  <div className="flex items-center gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={`h-4 w-4 ${i < count ? "fill-yellow-400 text-yellow-500" : "fill-zinc-200 text-zinc-300"}`}
      >
        <path
          stroke="currentColor"
          strokeWidth="1.15"
          d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        />
      </svg>
    ))}
  </div>
);

// ---------- Review badge (bottom-right)
const ReviewBadge = ({ rating = "4.8", count = "15k reviews", avatars = [
  trusted1,
  trusted2,
   trusted3,
] }) => (
  <div className="absolute right-0 bottom-3 translate-x-6 sm:translate-x-10 md:translate-x-12 z-40">
    <div className="flex items-center gap-3 rounded-2xl bg-emerald-900 px-4 py-3 text-white shadow-xl ring-1 ring-emerald-800/60">
      <div className="flex -space-x-2">
        {avatars.map((src, i) => (
          <img key={i} src={src} alt="reviewer" className="h-7 w-7 rounded-full object-cover ring-2 ring-emerald-700" />
        ))}
      </div>
      <div className="flex items-center gap-2 text-sm font-semibold">
        <span>{count}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-800 px-2 py-0.5 text-xs">
          {rating}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        </span>
      </div>
    </div>
  </div>
);

// ---------- Default data
const defaultTestimonials = [
  {
    name: "Bessie Cooper",
    role: "Co-Founder",
    quote:
      "I've struggled with chronic pain for years, but health coaching gave me the tools and support.",
    avatar:  trusted1,
    rating: 4,
  },
  {
    name: "Floyd Miles",
    role: "Chairman",
    quote:
      "I've struggled with chronic pain for years, but health coaching gave me the tools and support.",
    avatar:
       trusted2,
    rating: 5,
    highlighted: true,
  },
  {
    name: "Kathryn Murphy",
    role: "CEO",
    quote:
      "I've struggled with chronic pain for years, but health coaching gave me the tools and support.",
    avatar:
      trusted3,
    rating: 4,
  },
  {
    name: "Jerome Bell",
    role: "Finance Director",
    quote:
      "I've struggled with chronic pain for years, but health coaching gave me the tools and support.",
    avatar:
      testimonial3,
    rating: 5,
  },
];



export default function OurTestimonials({
  title = "Success stories from our clients",
  subtitle = "Our Testimonials",
  testimonials = defaultTestimonials,

}) {
  return (
    <section className="relative overflow-visible bg-[#f7f8f7] rounded-[32px] sm:py-24  px-20 py-26 shadow-[inset_0_1px_0_0_rgba(0,0,0,0.03)] backdrop-blur ">

      <div className="mx-auto max-w-7xl ">
        {/* dotted background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage:
              "radial-gradient(currentColor 1px, transparent 1px), radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "18px 18px, 18px 18px",
            backgroundPosition: "0 0, 9px 9px",
            color: "#e9ecef",
          }}
        />

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm font-medium text-zinc-700 shadow-sm">
              <svg viewBox="0 0 12 12" className="h-3 w-3 text-amber-400" fill="currentColor"><circle cx="6" cy="6" r="6" /></svg>
              {subtitle}
            </div>
            <h2 className="text-3xl font-extrabold leading-tight text-zinc-900 sm:text-5xl">
              {title}
            </h2>

            {/* Cards grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {/* Card 1 */}
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
                <Stars count={4} />
                <p className="mt-3 text-zinc-700">“I've struggled with chronic pain for years, but health coaching gave me the tools and support.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <img src={testimonials[0].avatar} alt="avatar" className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-zinc-900">Bessie Cooper</p>
                    <p className="text-sm text-zinc-500">Co‑Founder</p>
                  </div>
                </div>
              </div>

              {/* Highlight card */}
              <div className="rounded-2xl bg-amber-200/70 p-6 shadow-sm ring-1 ring-amber-300">
                <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 24 24" className={`h-4 w-4 ${i < 5 ? "fill-emerald-700 text-emerald-700" : "fill-zinc-200"}`}><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                ))}</div>
                <p className="mt-3 text-zinc-800">“I've struggled with chronic pain for years, but health coaching gave me the tools and support.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <img src={testimonials[1].avatar} alt="avatar" className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-zinc-900">Floyd Miles</p>
                    <p className="text-sm text-zinc-600">Chairman</p>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
                <Stars count={4} />
                <p className="mt-3 text-zinc-700">“I've struggled with chronic pain for years, but health coaching gave me the tools and support.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <img src={testimonials[2].avatar} alt="avatar" className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-zinc-900">Kathryn Murphy</p>
                    <p className="text-sm text-zinc-500">CEO</p>
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
                <Stars count={5} />
                <p className="mt-3 text-zinc-700">“I've struggled with chronic pain for years, but health coaching gave me the tools and support.”</p>
                <div className="mt-4 flex items-center gap-3">
                  <img src={testimonials[3].avatar} alt="avatar" className="h-9 w-9 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-zinc-900">Jerome Bell</p>
                    <p className="text-sm text-zinc-500">Finance Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>


          <div className="relative -mx-2 grid place-items-center md:mx-0">

            <div className="relative z-10 overflow-hidden rounded-[26px] shadow-xl">
              <img src={testimonial} alt="main" className="h-[380px] w-[310px] object-cover sm:h-[420px] sm:w-[330px]" />
              <div className="pointer-events-none absolute inset-0 rounded-[26px] ring-2 ring-white/80" />
            </div>

            <div className="absolute bottom-2 right-5 z-20 rotate-6 overflow-hidden rounded-2xl shadow-lg">
              <img src={testimonial3} alt="secondary" className="h-40 w-64 object-cover" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-white/90" />
            </div>
            {/* Top-right image */}
            <div className="absolute right-2 top-4 z-20 -rotate-6 overflow-hidden rounded-2xl shadow-lg">
              <img src={testimonial2} alt="side" className="h-56 w-48 object-cover" />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-white/90" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


