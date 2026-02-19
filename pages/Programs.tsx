import React from "react"
import { PROGRAMS } from "../constants"

const Programs: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Page Title */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-serif font-bold text-[#002147] mb-6">
            Our Academic Programs
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            Tailored learning paths designed to meet international standards and
            prepare students for competitive higher education.
          </p>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 space-y-32">
          {PROGRAMS.map((prog, index) => (
            <div
              key={prog.id}
              className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-16`}>
              <div className="lg:w-1/2">
                <div className="text-6xl mb-8">{prog.icon}</div>
                <h2 className="text-4xl font-serif font-bold text-[#002147] mb-4">
                  {prog.title}
                </h2>
                <div className="flex items-center gap-2 mb-6">
                  <span className="bg-blue-100 text-blue-800 px-4 py-1 rounded-full text-sm font-bold">
                    {prog.level}
                  </span>
                  <span className="w-10 h-[1px] bg-gray-300"></span>
                  <span className="text-gray-500 text-sm">
                    International Curriculum
                  </span>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {prog.description} We focus on deep conceptual understanding
                  rather than rote learning. Our students are encouraged to ask
                  the "Why" behind every "What", building a solid foundation for
                  advanced studies.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700 font-medium">
                      Small Class Sizes
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700 font-medium">
                      Modern Labs & Facilities
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700 font-medium">
                      Certified Educators
                    </span>
                  </div>
                  <div className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl">
                    <span className="text-green-500 font-bold">✓</span>
                    <span className="text-gray-700 font-medium">
                      Progress Tracking
                    </span>
                  </div>
                </div>
                <a
                  href="#/admissions"
                  className="inline-block bg-[#002147] text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-blue-900 transition-all">
                  Register Interest
                </a>
              </div>
              <div className="lg:w-1/2">
                <img
                  src={prog.image}
                  className="rounded-[3rem] shadow-2xl w-full h-[400px] object-cover"
                  alt={prog.title}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* University Prep Special Section */}
      <section className="py-24 bg-blue-50 border-y border-blue-100 overflow-hidden relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-xs font-bold uppercase tracking-widest mb-6 shadow-md">
              Special Highlight
            </div>
            <h2 className="text-4xl font-serif font-bold text-[#002147] mb-6">
              World-Class University Support
            </h2>
            <p className="text-xl text-gray-700 mb-12">
              Our unique <strong>"Oxbridge Fast-Track"</strong> program provides
              1-on-1 counseling for applications to Oxford, Cambridge, and Top
              Tier Ivy League institutions. We help with personal statements,
              entry tests (MAT, STEP, TSA), and mock interviews.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {["Oxford", "Cambridge", "Harvard", "MIT"].map((uni) => (
                <div
                  key={uni}
                  className="bg-white p-6 rounded-2xl shadow-sm font-bold text-blue-900 border border-blue-100">
                  {uni}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -ml-48 -mt-48"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl -mr-48 -mb-48"></div>
      </section>
    </div>
  )
}

export default Programs
