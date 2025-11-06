import React from "react";
import { FiChevronDown, FiCalendar } from "react-icons/fi";
import apptImg from "../assets/book-appointment-image.jpg";


export function AppointmentCard({
  eyebrow = "Appointment",
  title = "Make appointment",
  blurb = "Easy scheduling for a personalized health coaching session. Take the first step towards better health today!",
  onSubmit = (e) => e.preventDefault(),
  className = "",           
}) {
  return (
    <div className={`relative z-10 overflow-hidden rounded-[1.5rem] bg-white p-6 shadow-xl ring-1 ring-black/5 sm:p-10 lg:p-12 ${className}`}>
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        
        <div className="lg:col-span-6">
          <div className="mb-6 inline-flex items-center gap-2">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            </span>
            <span className="text-sm font-semibold text-emerald-700">{eyebrow}</span>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            {title}
          </h2>
          <p className="mt-3 max-w-xl text-gray-600">{blurb}</p>

          <div className="mt-8 overflow-hidden rounded-2xl">
            <img src={apptImg} alt="Client booking a session" className="h-64 w-full object-cover" />
          </div>
        </div>

        {/* Right: form */}
        <form onSubmit={onSubmit} className="lg:col-span-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <input
              type="text"
              placeholder="First Name"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-emerald-400"
              required
            />
            <input
              type="text"
              placeholder="Last Name"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-emerald-400"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="sm:col-span-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-emerald-400"
              required
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="sm:col-span-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none placeholder:text-gray-400 focus:border-emerald-400"
              required
            />

            <div className="relative">
              <select className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-sm outline-none focus:border-emerald-400" defaultValue="" required>
                <option value="" disabled>Service</option>
                <option value="nutrition">Nutrition Coaching</option>
                <option value="fitness">Fitness Coaching</option>
                <option value="chronic">Chronic Management</option>
              </select>
              <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            </div>

            <div className="relative">
              <input type="date" placeholder="mm/dd/yyyy" className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 pr-10 text-sm outline-none focus:border-emerald-400" required />
              <FiCalendar className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <button type="submit" className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-amber-300 sm:w-auto">
            Book An Appointment
          </button>
        </form>
      </div>
    </div>
  );
}



