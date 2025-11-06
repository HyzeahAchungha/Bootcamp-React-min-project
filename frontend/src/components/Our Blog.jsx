import React from "react";
import Blog1 from "../assets/post.jpg"
import Blog2 from "../assets/post2.jpg"
import Blog3 from "../assets/post3.jpg"
import { ArrowRight } from "lucide-react";
const Dot = () => (
  <svg viewBox="0 0 8 8" className="h-2 w-2 text-amber-400" fill="currentColor" aria-hidden>
    <circle cx="4" cy="4" r="4" />
  </svg>
);

const defaultPosts = [
  {
    title: "The Power Of Self‑Care In Your Wellness Journey",
    href: "#",
    image:
      Blog1,
  },
  {
    title: "Understanding The Impact Of Sleep On Health",
    href: "#",
    image:
      Blog2,
  },
  {
    title: "Overcoming Common Fitness Challenges",
    href: "#",
    image:
     Blog3,
  },
];

export default function OurBlog({
  subtitle = "Our Blog",
  title = "Expert tips for better health and wellness",
  posts = defaultPosts,
  viewAllText = "View All Blog",
  onViewAll = () => {},
}) {
  return (
    <section className="relative bg-white py-16 sm:py-24">
      {/* decorative subtle dotted background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px), radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "18px 18px, 18px 18px",
          backgroundPosition: "-12px -12px, 6px 6px",
          color: "#f4f4f5",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header row */}
        <div className="mb-10 flex items-start justify-between gap-6">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-sm font-medium text-zinc-700 shadow-sm">
              <Dot />
              {subtitle}
            </div>
            <h2 className="max-w-3xl text-3xl font-extrabold leading-tight text-zinc-900 sm:text-5xl">
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="mt-1 inline-flex shrink-0 items-center justify-center rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-300/40"
          >
            {viewAllText}
          </button>
        </div>

        {/* Posts grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <article key={idx} className="group">
              <a href={post.href} className="block overflow-hidden rounded-3xl shadow-sm ring-1 ring-zinc-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-64 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </a>
              <h3 className="mt-4 line-clamp-2 text-lg font-semibold leading-snug text-zinc-900">
                <a href={post.href} className="hover:underline">
                  {post.title}
                </a>
              </h3>
              <a
              href="#"
              className="mt-4 inline-flex items-center text-green-900 font-medium"
            >
              Read More <ArrowRight className="ml-2 w-4 h-4" />
            </a>
            </article>
            
          ))}
        </div>
      </div>
    </section>
  );
}

