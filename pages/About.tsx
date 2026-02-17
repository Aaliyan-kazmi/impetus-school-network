
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* Header */}
      <section className="bg-[#002147] py-24 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">Our Heritage of Excellence</h1>
          <p className="text-xl text-gray-300 font-light italic">"Mentoring the scholars of tomorrow, today."</p>
        </div>
      </section>

      {/* Mission/Vision Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-blue-50 p-12 rounded-[3rem] border border-blue-100">
              <div className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center rounded-2xl text-3xl mb-8 shadow-lg">🎯</div>
              <h2 className="text-3xl font-serif font-bold text-[#002147] mb-6">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                To provide a high-performance educational environment that fosters critical thinking, academic brilliance, and global citizenship. 
                We aim to bridge the gap between secondary education and the world's most prestigious universities through elite mentorship.
              </p>
            </div>
            <div className="bg-gray-50 p-12 rounded-[3rem] border border-gray-100">
              <div className="w-16 h-16 bg-indigo-600 text-white flex items-center justify-center rounded-2xl text-3xl mb-8 shadow-lg">👁️</div>
              <h2 className="text-3xl font-serif font-bold text-[#002147] mb-6">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                To be recognized globally as a center of academic excellence where innovation meets tradition. 
                We envision an institution that consistently produces world-changers who are academically robust and ethically sound.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#002147]">Institutional Values</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Academic Rigour", desc: "No compromises on depth of understanding and consistent performance.", icon: "📚" },
              { title: "Bespoke Mentorship", desc: "Every student has a unique path; we provide the unique guide.", icon: "🤝" },
              { title: "Digital Literacy", desc: "Integrating advanced technology into every aspect of learning.", icon: "💻" }
            ].map((v, i) => (
              <div key={i} className="text-center group">
                <div className="text-5xl mb-6 group-hover:scale-125 transition-transform duration-300">{v.icon}</div>
                <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-20 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
              <img src="https://picsum.photos/seed/founder/600/800" className="rounded-[4rem] shadow-2xl relative z-10" alt="Founder" />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-3xl z-20 shadow-xl max-w-xs">
                <p className="font-bold text-xl italic">"We don't just teach, we inspire."</p>
                <p className="mt-2 text-blue-200">- Founder & CEO</p>
              </div>
            </div>
            <div className="lg:w-1/2">
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">A Note from the Principal</span>
              <h2 className="text-4xl font-serif font-bold text-[#002147] mt-4 mb-8">Nurturing Excellence, One Student at a Time</h2>
              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  Education is the most powerful tool which you can use to change the world. At Impetus, we take this responsibility seriously. 
                  Our campus is designed to be a safe haven for intellectual curiosity.
                </p>
                <p>
                  From our Oxbridge interview preparation sessions to our dedicated science labs, 
                  every brick of this institution is laid with the future of our students in mind. 
                  We invite you to join us on this extraordinary journey.
                </p>
              </div>
              <button className="mt-10 border-2 border-[#002147] text-[#002147] px-8 py-3 rounded-full font-bold hover:bg-[#002147] hover:text-white transition-all">
                Download School Prospectus
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
