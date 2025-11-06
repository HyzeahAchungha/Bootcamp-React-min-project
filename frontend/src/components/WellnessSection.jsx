import React from "react";
import { CheckCircle } from "lucide-react";
import About1 from '../assets/about1.jpg'
import About from '../assets/about.jpg'

const WellnessSection = () => {
  return (
    <section className=" mt-16 py-16 bg-white ">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-start px-16 pt-8 md:pt-16">
        {/* Left - Images */}
        <div className="relative w-full flex justify-center">
          <img
            src={About1}
            alt="Wellness"
            className="w-94 rounded-2xl shadow-lg transform rotate-[-3deg] relative z-10 right-45"
          />
          <img
            src={About}
            alt="Fitness"
            className="w-64 rounded-2xl shadow-lg transform -rotate-[-10deg] absolute -top-10 left-1/2 z-40"
          />

          {/* Badge */}
          <div className="absolute bottom-6 left-6 z-50 bg-[#fad67a] text-black px-6 py-3 rounded-xl shadow-lg font-bold hover:bg-[#014f4f] hover:text-white">
            <span className="text-2xl">25</span>
            <p className="text-sm font-medium">Years of experience</p>
          </div>
        </div>

        {/* Right - Text */}
        <div>
          <h4 className="text-yellow-500 font-semibold"> ✨ About Us</h4>
          <h2 className="text-4xl font-bold text-gray-900 mt-2">
            Your wellness journey starts here
          </h2>
          <p className="text-gray-600 mt-4">
            Discover a holistic approach to health and wellness, tailored to help
            you achieve balance, vitality, and lasting transformation.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-4 bg-gray-100 p-6 rounded-xl hover:bg-[#014f4f]">
            <p className="flex items-center gap-2 text-gray-800">
              <CheckCircle className="text-[#014f4f] w-5 h-5" />
              Holistic Health Approach
            </p>
            <p className="flex items-center gap-2 text-gray-800">
              <CheckCircle className="text-[#014f4f] w-5 h-5" />
              One-on-One Coaching
            </p>
            <p className="flex items-center gap-2 text-gray-800">
              <CheckCircle className="text-[#014f4f] w-5 h-5" />
              Sustainable Life Strategies
            </p>
            <p className="flex items-center gap-2 text-gray-800">
              <CheckCircle className="text-[#014f4f] w-5 h-5" />
              Nutrition and Meal Guidance
            </p>
          </div>

          <div className="mt-6 flex items-center gap-6">
            <button className="bg-[#fad67a] px-6 py-3 rounded-lg font-semibold text-black hover:bg-[#014f4f] hover:text-white ">
              More About Us
            </button>
            <div>
              <img src={About} alt="" className="w-10 h-10 rounded-full border-2 border-amber-400" />
            </div>
            <div>
              <p className="font-bold">Bessie Cooper</p>
              <p className="text-gray-600 text-sm">Co-founder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WellnessSection;
