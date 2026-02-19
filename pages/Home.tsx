import React from "react"
import { PROGRAMS } from "../constants"
import bg_overlay_img from "../assets/bg-overlay-img.jpg"
import Our_Learning_Approach from "../assets/Our-Learning-Approach.jpg"
import Our_Learning_Class from "../assets/Our-Learning-Class.jpg"

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={bg_overlay_img}
            alt="Campus"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-white">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-in slide-in-from-bottom-10 duration-1000">
              {/* Building Strong Foundations for a Bright Future */}
              Where Little Learners Begin
              <span className="text-blue-400"> Big Journeys</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 font-light animate-in slide-in-from-bottom-20 duration-1000">
              Where young minds grow with confidence, creativity, and care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in slide-in-from-bottom-32 duration-1000">
              <a
                href="#/admissions"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-bold transition-all text-center">
                Apply Now
              </a>
              <a
                href="#/contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold transition-all text-center">
                Book a Campus Tour
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Snapshot */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <h2 className="text-blue-900 font-serif text-4xl font-bold mb-6">
                Our Learning Approach
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                At Impetus Schools Network, we believe every child is unique and
                full of potential. Our classrooms combine strong foundational
                learning with creative activities and modern teaching methods.
                We focus on building confidence, curiosity, and good character —
                so our students grow academically, socially, and emotionally..
              </p>
              <div className="flex items-center gap-4 text-blue-800 font-bold">
                <span className="w-12 h-[2px] bg-blue-800"></span>
                <a href="#/about" className="hover:underline">
                  Learn More
                </a>
              </div>
            </div>
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              <img
                src={Our_Learning_Approach}
                className="rounded-2xl shadow-lg hover:scale-105 transition-transform"
                alt="Class"
              />
              <img
                src={Our_Learning_Class}
                className="rounded-2xl shadow-lg mt-8 hover:scale-105 transition-transform"
                alt="Student"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Programs Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#002147] mb-4">
              World-Class Programs
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              From foundation to university entrance, we provide the structured
              pathway your child needs to succeed.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROGRAMS.map((prog) => (
              <div
                key={prog.id}
                className="bg-white border border-gray-100 p-8 rounded-3xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="text-4xl mb-6">{prog.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {prog.title}
                </h3>
                <span className="text-blue-600 text-sm font-semibold mb-4 block">
                  {prog.level}
                </span>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {prog.description}
                </p>
                <a
                  href="#/programs"
                  className="text-[#002147] font-bold text-sm hover:text-blue-600 flex items-center gap-2">
                  EXPLORE{" "}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Mentorship */}
      <section className="py-20 bg-[#002147] text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-serif mb-12">A School Parents Trust</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <div className="text-5xl font-bold text-blue-400 mb-2">95%</div>
              <p className="text-gray-300">Parent Satisfaction</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400 mb-2">1:8</div>
              <p className="text-gray-300">Teacher-Student Ratio</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400 mb-2">10+</div>
              <p className="text-gray-300">Qualified & Caring Teachers</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-blue-400 mb-2">100%</div>
              <p className="text-gray-300">Focus on Child Development</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-3xl -ml-32 -mb-32"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 text-white">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Start Your Child’s Journey Today
          </h2>
          <p className="text-xl mb-10 opacity-90">
            Admissions for 2024-2025 Academic Session are now open. Join the
            Impetus family.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a
              href="#/admissions"
              className="bg-white text-blue-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg">
              Enroll Now
            </a>
            <a
              href="#/contact"
              className="border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-colors">
              Request a Prospectus
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
