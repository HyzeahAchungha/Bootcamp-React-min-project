import React from "react";
import what from '../assets/what-we-do-image-1.jpg'
import what2 from '../assets/what-we-do-image-2.jpg'
// function WhatWeDo() {
//   return (
//     <section className="py-16 bg-white">
//       <div className="max-w-6xl mx-auto px-6  gap-16 items-center flex  ">

//         <div>
//           <img
//             src={what}
//             alt="Cooking"
//             className="rounded-2xl shadow-lg"
//           />
//         </div>


//         <div>
//           <h4 className="text-yellow-500 font-semibold flex items-center gap-2">
//             <span className="text-lg">★</span> What We Do
//           </h4>
//           <h2 className="text-4xl font-bold text-gray-900 mt-2">
//             Guiding your health wellness
//           </h2>


//           {/* Features */}
//           <div className="mt-6 space-y-4">
//             <div className="flex items-start gap-4">
//               <span className="text-[#014f4f] text-xl">📅</span>
//               <div>
//                 <h3 className="font-semibold">Stress reduction techniques</h3>
//                 <p className="text-gray-600">
//                   Personalized guidance for balanced, sustainable eating.
//                 </p>
//               </div>
//             </div>
//             <div className="flex items-start gap-4">
//               <span className="text-[#014f4f] text-xl">📑</span>
//               <div>
//                 <h3 className="font-semibold">Goal-oriented wellness plan</h3>
//                 <p className="text-gray-600">
//                   Receive coaching to help you achieve long-term health goals.
//                 </p>
//               </div>
//             </div>
//             <div className="flex items-start gap-4">
//               <span className="text-[#014f4f] text-xl">⚕️</span>
//               <div>
//                 <h3 className="font-semibold">Weight loss strategies</h3>
//                 <p className="text-gray-600">
//                   Practical advice for healthy and sustainable weight
//                   management.
//                 </p>
//               </div>
//             </div>
//           </div>


//         </div>

//         {/* Extra Right Image */}
//         <div className="hidden md:block">
//              <p className="text-gray-600 mt-4">
//             Empowering you to achieve optimal health and wellness with
//             personalized coaching and support.
//           </p>
//            <button className="m-6 bg-[#fad67a] hover:bg-[#014f4f]  px-6 py-3 rounded-lg font-semibold text-black hover:text-white">
//             Contact Us
//           </button>
//           <img
//             src={what2}
//             alt="Health Coaching"
//             className="rounded-2xl shadow-lg"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default WhatWeDo;


import { FiCalendar, FiLayers, FiCpu } from "react-icons/fi";


export default function WhatWeDo({
    eyebrow = "What We Do",
    heading = "Guiding your health wellness",
    intro = "Empowering you to achieve optimal health and wellness with personalized coaching, support.",
    ctaText = "Contact Us",
    items = [
        {
            icon: <FiCalendar className="h-5 w-5" />,
            title: "Stress reduction techniques",
            desc: "Receive personalized nutrition guidance to create balanced, sustainable eating.",
        },
        {
            icon: <FiLayers className="h-5 w-5" />,
            title: "Goal‑oriented wellness plan",
            desc: "Receive personalized nutrition guidance to create balanced, sustainable eating.",
        },
        {
            icon: <FiCpu className="h-5 w-5" />,
            title: "Weight loss strategies",
            desc: "Receive personalized nutrition guidance to create balanced, sustainable eating.",
        },
    ],
}) {
    return (
        <section id="what-we-do" className="py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
                    {/* Left image */}
                    <div className="lg:col-span-4">
                        <div className="overflow-hidden rounded-3xl shadow-sm ring-1 ring-black/5">
                            <img
                                src={what}
                                alt="Preparing healthy drink"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Center content */}
                    <div className="lg:col-span-5">
                        <div className="mb-3 inline-flex items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/30">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                            </span>
                            <span className="text-sm font-semibold text-emerald-700">{eyebrow}</span>
                        </div>
                        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                            {heading}
                        </h2>

                        <ul className="mt-8 space-y-6">
                            {items.map((it) => (
                                <li key={it.title} className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ring-1 ring-emerald-200">
                                        <div className="text-emerald-700">{it.icon}</div>
                                    </div>
                                    <div>
                                        <p className="text-lg font-semibold text-gray-900">{it.title}</p>
                                        <p className="mt-1 text-sm leading-6 text-gray-600">{it.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>


                    <div className="lg:col-span-3 lg:pl-2">
                        <p className="text-gray-600">
                            {intro}
                        </p>
                        <button
                            className="mt-5 inline-flex items-center justify-center rounded-full bg-[#fad67a] px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-[#014f4f] hover:text-white"
                        >
                            {ctaText}
                        </button>

                        <div className="mt-8 overflow-hidden rounded-3xl shadow-sm ring-1 ring-black/5">
                            <img
                                src={what2}
                                alt="Wellness tablet"
                                className="h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
