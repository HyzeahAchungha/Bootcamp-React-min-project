import React from "react";

// --- inline icons
const PhoneIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.31 1.77.57 2.61a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.47-1.09a2 2 0 0 1 2.11-.45c.84.26 1.71.45 2.61.57A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
    <path d="M4 4h16v16H4z"/> <path d="M22 6 12 13 2 6"/>
  </svg>
);
const Pinterest = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden {...props}>
    <path d="M12 2a10 10 0 0 0-3.5 19.39c-.05-.82-.1-2.08.02-2.98.11-.77.74-4.89.74-4.89s-.19-.39-.19-.96c0-.9.52-1.57 1.17-1.57.55 0 .81.41.81.9 0 .55-.35 1.37-.53 2.13-.15.63.31 1.14.93 1.14 1.12 0 1.98-1.18 1.98-2.88 0-1.51-1.08-2.57-2.62-2.57-1.79 0-2.84 1.34-2.84 2.73 0 .54.21 1.12.47 1.44a.19.19 0 0 1 .04.18c-.05.2-.16.63-.18.72-.03.11-.1.13-.24.08-.89-.36-1.45-1.5-1.45-2.42 0-1.96 1.43-3.76 4.13-3.76 2.17 0 3.86 1.54 3.86 3.6 0 2.16-1.36 3.9-3.24 3.9-.63 0-1.23-.33-1.43-.71l-.39 1.48c-.14.55-.52 1.24-.77 1.66A10 10 0 1 0 12 2Z"/>
  </svg>
);
const XIcon = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden {...props}>
    <path d="M18.9 2H21l-6.5 7.43L22 22h-6.8l-4.3-5.6L5 22H3l7.1-8.13L2 2h6.9l4 5.33L18.9 2Zm-2.4 18h1.3L7.6 4H6.2l10.3 16Z"/>
  </svg>
);
const Facebook = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden {...props}>
    <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.7V12h2.7V9.7c0-2.7 1.6-4.2 4-4.2 1.2 0 2.5.2 2.5.2v2.7h-1.4c-1.4 0-1.8.9-1.8 1.8V12h3l-.5 2.9h-2.5v7A10 10 0 0 0 22 12Z"/>
  </svg>
);
const Instagram = (props) => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden {...props}>
    <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6.5-.75a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z"/>
  </svg>
);

const defaultNav = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Services", href: "#" },
  { label: "Contact", href: "#" },
];

const defaultServices = [
  "Chronic Management",
  "Group Coaching Sessions",
  "Mindfulness Coaching",
];

const defaultHours = [
  { label: "Mon - Fri", time: "9:00am - 18:00pm" },
  { label: "Saturday", time: "9:00am - 16:00pm" },
  { label: "Sunday", time: "Closed" },
];

export default function SiteFooter({
  brand = { name: "Healix.", tagline: "Healix – Your Path to Better Health. Personalized Coaching for a Stronger, Healthier You!" },
  phone = "(256) 123 - 4568",
  email = "info@domainname.com",
  nav = defaultNav,
  services = defaultServices,
  hours = defaultHours,
  year = new Date().getFullYear(),
}) {
  return (
    <footer className="mt-16  bg-emerald-900 rounded-[32px]">
      <div className="mx-auto max-w-7xl px-6">
       
        <div className="relative rounded-[28px] bg-emerald-900 px-6 py-10 text-emerald-50 sm:px-10">
        
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 rounded-[28px]"
            style={{
              backgroundImage:
                "repeating-linear-gradient(135deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 2px, transparent 2px, transparent 14px)",
            }}
          />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Left brand column */}
            <div>
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-amber-300 text-emerald-900">
                  {/* leaf icon */}
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
                    <path d="M21 3c-9 0-15 6-15 15 0 1.7.3 3.3.9 4.8C9 17 13 13 18.8 9.9 17.3 10.5 15.7 10.8 14 10.8c-5.2 0-9.4-2.5-11.7-6.8C4.6 7.9 8.8 10 14 10c3.9 0 7.3-1 9-2.3C22.6 5.7 22 3 21 3Z"/>
                  </svg>
                </span>
                <span className="text-2xl font-extrabold">{brand.name}</span>
              </div>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-emerald-100/90">{brand.tagline}</p>

              <div className="mt-6 flex items-center  gap-2 ">
                <div className="inline-flex items-center gap-2   text-emerald-20">
                  <PhoneIcon /> <span className="tracking-wide">{phone}</span>
                </div>
                <div className="inline-flex items-center gap-2    text-emerald-20">
                  <MailIcon /> <span className="tracking-wide">{email}</span>
                </div>
              </div>

              <nav className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-semibold text-emerald-50/95">
                {nav.map((n) => (
                  <a key={n.label} href={n.href} className="hover:text-white">{n.label}</a>
                ))}
              </nav>
            </div>

            {/* Middle services */}
            <div className="md:border-l md:border-emerald-700/40 md:pl-10">
              <h4 className="text-lg font-bold">Services</h4>
              <ul className="mt-4 space-y-3 text-emerald-100/90">
                {services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-4">
                <span className="text-emerald-100/80">Follow on:</span>
                <div className="flex items-center gap-3">
                  <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-emerald-700/50 text-emerald-50/90 hover:bg-emerald-800"><Pinterest /></a>
                  <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-emerald-700/50 text-emerald-50/90 hover:bg-emerald-800"><XIcon /></a>
                  <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-emerald-700/50 text-emerald-50/90 hover:bg-emerald-800"><Facebook /></a>
                  <a href="#" className="grid h-9 w-9 place-items-center rounded-full border border-emerald-700/50 text-emerald-50/90 hover:bg-emerald-800"><Instagram /></a>
                </div>
              </div>
            </div>

            {/* Right working hours */}
            <div>
              <h4 className="text-lg font-bold">Working Hours</h4>
              <ul className="mt-4 space-y-3 text-emerald-100/90">
                {hours.map((h) => (
                  <li key={h.label} className="flex items-center justify-between gap-6">
                    <span>{h.label} :</span> <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* divider */}
          <div className="mt-10 h-px w-full bg-emerald-800/60" />

          {/* bottom row */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-sm text-emerald-100/80 sm:flex-row sm:items-center">
            <p>Copyright © {year} All Rights Reserved.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <span className="opacity-40">–</span>
              <a href="#" className="hover:text-white">Term & Conditions</a>
              <span className="opacity-40">–</span>
              <a href="#" className="hover:text-white">Help</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


