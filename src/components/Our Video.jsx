import React, { useEffect, useRef, useState } from "react";
import { FiPlay } from "react-icons/fi";
import hero from "../assets/hero.png"

function CountUp({ end = 0, duration = 1200, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const animate = (t) => {
              const p = Math.min(1, (t - start) / duration);
              setVal(Math.floor(p * end));
              if (p < 1) requestAnimationFrame(animate);
              else setVal(end);
            };
            requestAnimationFrame(animate);
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function OurVideo({
  eyebrow = "Our Video",
  title = "Lives through wellness video stories",
  blurb =
    "Explore inspiring stories of transformation and growth through our wellness videos, showcasing real journeys toward healthier, happier lives.",
  ctaText = "Explore More",
  onCta = () => {},
  stats = [
    { end: 25, label: "Year of experience" },
    { end: 260, label: "Hours of coaching" },
    { end: 550, label: "Complete courses" },
    { end: 20000, label: "Happy customer" },
    { end: 359, label: "Awards win" },
  ],
}) {
  return (
   
    <section id="video" className="relative w-full bg-black/40 rounded-[2rem] "> 
      <style>{`
        @keyframes rotate360 { to { transform: rotate(360deg); } }
        .rotate-slow { animation: rotate360 12s linear infinite; transform-origin: 50% 50%; }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="relative overflow-hidden rounded-[2rem] min-h-[100svh] md:h-screen ">
          {/* Background image */}
          <img
            src={hero}
            alt="Video background"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 z-20 flex items-center">
       
            <div className="w-full p-6 sm:p-10 md:p-14 lg:p-16">
              <div className="max-w-3xl">
                <div className="mb-3 inline-flex items-center gap-2">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                  </span>
                  <span className="text-sm font-semibold text-amber-300">
                    {eyebrow}
                  </span>
                </div>
                <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                  {title}
                </h2>
                <p className="mt-4 max-w-xl text-gray-100">{blurb}</p>
                <button
                  onClick={onCta}
                  className="mt-8 inline-flex items-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300"
                >
                  {ctaText}
                </button>
              </div>
            </div>
          </div>

         
          <button
            aria-label="Play video"
            className="group absolute right-[12%] top-1/2 -translate-y-1/2 z-20"
          >
            <div className="relative w-[200px] h-[200px]">
              {/* Rotating text ring */}
              <svg width="200" height="200" viewBox="0 0 200 200" className="rotate-slow">
                <defs>
                  <path id="ringPath" d="M100,12 a88,88 0 1,1 0,176 a88,88 0 1,1 0,-176" />
                </defs>
                <text fill="white" fontSize="12" style={{ letterSpacing: 2 }}>
                  <textPath href="#ringPath" startOffset="0%">
                    • Health Coaching Video • Health Coaching Video • Health Coaching Video •
                  </textPath>
                </text>
                <circle cx="100" cy="100" r="84" className="fill-none" />
              </svg>

           
              <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-400 p-7 text-gray-900 shadow-lg transition group-hover:bg-amber-300">
                <FiPlay className="h-8 w-8" />
              </span>
            </div>
          </button>

          {/* Bottom stats */}
          <div className="absolute inset-x-0 bottom-0 z-20">
            <div className="mx-6 mb-6 rounded-3xl  backdrop-blur-md px-6 py-5 text-white sm:mx-8 md:mx-12 lg:mx-20">
              <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {stats.map((s, i) => (
                  <div key={i} className="text-left">
                    <div className="text-3xl font-extrabold leading-tight">
                      {s.end >= 10000 ? (
                        <CountUp end={Math.round(s.end / 1000)} suffix="K+" />
                      ) : (
                        <CountUp end={s.end} suffix="+" />
                      )}
                    </div>
                    <div className="mt-1 text-sm opacity-90">{s.label}</div>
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
