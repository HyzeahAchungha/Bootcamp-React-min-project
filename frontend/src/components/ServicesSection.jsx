import React from "react";
import post3 from "../assets/post3.jpg"
import { ArrowRight } from "lucide-react";

const services = [
  {
    title: "Nutrition Counseling",
    desc: "Receive personalized nutrition guidance to create balanced, sustainable eating habits that support your health.",
    icon: "📑",
  },
  {
    title: "Group Coaching Sessions",
    desc: "Join engaging sessions to learn and grow together with guided support.",
    icon: "👥",
  },
  {
    title: "Work-Life Coaching",
    desc: "Balance your personal and professional life with proven coaching methods.",
    icon: "⚖️",
  },
  {
    title: "Chronic Management",
    desc: "Get strategies to manage chronic health issues and improve lifestyle.",
    icon: "💊",
  },
];

const ServicesSection = () => {
  return (
    <section className="py-16 bg-gray-100 rounded-[2rem]  ">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {/* Left - Text */}
        <div>
          <h4 className="text-yellow-500 font-semibold flex items-center gap-2">
            <span className="text-lg">★</span> Services
          </h4>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            We provide services for you
          </h2>
          <p className="text-gray-600 mt-4">
            We offer personalized health coaching services to support your
            wellness journey and empower you to life.
          </p>
          <button className="mt-6 bg-[#fad67a] px-6 py-3 rounded-lg font-semibold text-black ">
            All Services
          </button>
        </div>

        {/* Top row - 2 cards */}
        {services.slice(0, 2).map((service, idx) => (
          <div
            key={idx}
            className={`p-6 rounded-xl shadow-lg ${
              service
                ? "hover:bg-[#fad67a] text-gray-900"
                : "bg-white text-gray-800"
            }`}
          >
            <div className="text-3xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-2">{service.desc}</p>
            <a
              href="#"
              className="mt-4 inline-flex items-center text-green-900 font-medium"
            >
              Read More <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        ))}
      </div>

      {/* Bottom Row */}
      <div className="max-w-6xl mx-auto px-6 mt-8 grid md:grid-cols-3 gap-8">
        {services.slice(2, 4).map((service, idx) => (
          <div
            key={idx}
             className={`p-6 rounded-xl shadow-lg ${
              service
                ? "hover:bg-[#fad67a] text-gray-900"
                : "bg-white text-gray-800"
            }`}
          >
            <div className="text-3xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-semibold">{service.title}</h3>
            <p className="mt-2">{service.desc}</p>
            <a
              href="#"
              className="mt-4 inline-flex items-center text-green-900 font-medium"
            >
              Read More <ArrowRight className="ml-2 w-4 h-4" />
            </a>
          </div>
        ))}

        {/* Image with overlay */}
        <div className="relative rounded-xl overflow-hidden shadow-lg justify-center">
          <img
            src={post3}
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent flex flex-col justify-center p-6 text-white">
            <p className="text-sm">Have You any question</p>
            <h3 className="text-xl font-bold mt-2">
              Don’t waste your time call us!
            </h3>
            <button className="mt-4  text-white px-4 py-2 rounded-lg font-semibold justify-center">
              Call Us 24/7
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

