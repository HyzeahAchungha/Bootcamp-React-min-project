import React from "react";
import { Star, Phone } from "lucide-react";
import './button.css'
import hero from "../assets/hero.png"
import post from "../assets/post.jpg"
import post2 from "../assets/post2.jpg"
import post3 from "../assets/post3.jpg"
import WellnessSection from "./WellnessSection";
import ServicesSection from "./ServicesSection";
import WhatWeDo from "./We Do Section";
import { WhyChooseUs } from "./Why Choose Us";
import { OurExpertise } from "./Our Expertise";
import { OurVideo } from "./Our Video";
import { Programs } from "./Our Programs";
import { HowItWorks } from "./How It Works";
import FaqSection from "./Frequently Asked Questions";
import OurTestimonials from "./Our Testimonials";
import OurBlog from "./Our Blog";
import SiteFooter from "./Footer";
export default function HealixLanding() {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-15 py-4 bg-[#014D4E] text-white">
        <div className="text-2xl font-bold">Healix ✨</div>
        <ul className="hidden md:flex gap-6 text-lg">
          <li className="cursor-pointer">Home</li>
          <li className="cursor-pointer">About Us</li>
          <li className="cursor-pointer">Services</li>
          <li className="cursor-pointer">Blog</li>
          <li className="cursor-pointer">Contact Us</li>
        </ul>
        <button className="bg-[#fad67a] text-black px-4 py-2 rounded-full font-semibold">
          Book Appointment
        </button>
      </nav>

      {/* Hero Section */}
      <section className="bg-[#014D4E] text-white px-15 pt-8 md:pt-12  flex flex-col md:flex-row items-start " >

       
        <div className="flex-1 space-y-6 md:pr-6 mt-25">
          <p className="text-yellow-400">✨ Welcome To Healix</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Transform your <br /> health embrace <br /> life today!
          </h1>
          <p className="text-gray-300 max-w-lg space-y-6">
            Achieve your wellness goals with personalized guidance, expert
            support, and sustainable habits for a healthier, happier you.
          </p>

          {/* Call + Button */}
          <div className="flex items-center gap-6 mt-6 space-y-6">
            <button className="bg-[#fad67a]  text-black px-6 py-3 rounded-lg font-semibold hover:bg-white">
              Know More
            </button>
            <div className="flex items-center gap-2">
              <Phone className="w-10 h-10   rounded-full  bg-green-900 p-4 " color="white" />
              <div>
                <p className="text-sm">Call Us 24/7</p>
                <p className="font-bold">(123) 456 789</p>
              </div>
            </div>
          </div>

          {/* Reviews */}
          <div className="flex items-center gap-3 mt-6">
            <div className="flex -space-x-3">
              <img
                src={post}
                alt="user"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <img
                src={post2}
                alt="user"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <img
                src={post3}
                alt="user"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
              <img
                src={hero}
                alt="user"
                className="w-10 h-10 rounded-full border-2 border-white"
              />
            </div>
            <p className="flex items-center text-yellow-400 font-semibold">
              <Star className="w-5 h-5 mr-1" /> 5.0 (15.5k reviews)
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex-1 relative flex justify-center items-start">
          <img
            src={hero}
            alt="Hero Woman"
            className=" w-120 h-auto rounded-lg "

          />

          <div className="absolute top-1/2 left-1/2 bg-[#fad67a] hover:bg-[#014f4f]
           text-black px-6 py-3 rounded-xl shadow-lg font-bold animate-bounce hover:text-white">
            <span className="text-2xl">25</span>
            <p className="text-sm font-medium">Years of experience</p>
          </div>

        </div>
      </section>



      <WellnessSection />
      <ServicesSection />
      <WhatWeDo />
      <WhyChooseUs/>
      <OurExpertise/>
      <OurVideo/>
      <Programs/>
      <HowItWorks/>
      <FaqSection/>
      <OurTestimonials/>
      <OurBlog/>
      <SiteFooter/>
    </div>
  );
}
