import React from 'react'
import hero from '../assets/hero.jpg'
import './button.css'
import { FaTachometerAlt, FaLayerGroup, FaSyncAlt } from "react-icons/fa";
export default function Home() {
  const services = [
  {
    icon: <FaTachometerAlt className="text-4xl text-blue-600" />,
    title: "Speed Optimized",
    description:
      "Lorem ipsum dolor sit amet, adipiscing elitr, sed diam nonumy eirmod tempor invidunt labor dolore magna.",
  },
  {
    icon: <FaLayerGroup className="text-4xl text-blue-600" />,
    title: "Fully Customizable",
    description:
      "Lorem ipsum dolor sit amet, adipiscing elitr, sed diam nonumy eirmod tempor invidunt labor dolore magna.",
  },
  {
    icon: <FaSyncAlt className="text-4xl text-blue-600" />,
    title: "Regular Updates",
    description:
      "Lorem ipsum dolor sit amet, adipiscing elitr, sed diam nonumy eirmod tempor invidunt labor dolore magna.",
  },
];
  return (
    <>
      <section className="flex flex-col md:flex-row items-center justify-between bg-blue-700 text-white px-10 py-20">
        <div className="md:w-1/2">
          <h2 className="text-4xl font-bold mb-4">
            Corporate & Business Site Template By Ayro UI.
          </h2>
          <p className="text-lg mb-6">
            We are a digital agency that helps brands to achieve their business
            outcomes. We see technology as a tool to create amazing things.
          </p>
          <div className="flex space-x-4">
            <button className="bg-white text-blue-700 px-6 py-3 rounded-md font-semibold">
              Get Started
            </button>
            <button className="flex items-center gap-2 border border-white px-6 py-3 rounded-md">
              ▶ Watch Intro
            </button>
          </div>
        </div>
        <div className="md:w-1/2 mt-10 md:mt-0">
          <img
            src={hero}
            alt="Business"
            className="rounded-lg shadow-lg"
          />
        </div>
      </section>
      <section className="flex flex-col md:flex-row items-center px-10 py-20">
        <div className="md:w-1/2">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Team working"
            className="rounded-lg shadow-lg"
          />
        </div>
        <div className="md:w-1/2 md:pl-12 mt-10 md:mt-0">
          <h4 className="text-blue-600 font-semibold mb-2">OUR STORY</h4>
          <h2 className="text-3xl font-bold mb-4">
            Our team comes with the experience and knowledge
          </h2>
          <div className="flex space-x-4 mb-6">
            <button className="bg-blue-700 text-white px-4 py-2 rounded-md">Who We Are</button>
            <button className="bg-gray-200 px-4 py-2 rounded-md">Our Vision</button>
            <button className="bg-gray-200 px-4 py-2 rounded-md">Our History</button>
          </div>
          <p className="text-gray-600">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The
            point of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, making it look like readable English.
          </p>
        </div>
      </section>
      <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="border rounded-xl p-8 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}
