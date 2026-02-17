
import React from 'react';
import { FACULTY } from '../constants';

const Faculty: React.FC = () => {
  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-xs">Academic Leadership</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#002147] mt-2 mb-6">Meet Our Mentors</h1>
          <p className="text-gray-500 max-w-3xl mx-auto">
            Our educators are more than teachers; they are mentors who have navigated the halls of top global universities 
            and are dedicated to guiding your child through the same path.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {FACULTY.map((member) => (
            <div key={member.id} className="group">
              <div className="relative overflow-hidden rounded-3xl aspect-square mb-6">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002147] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-bold text-lg">{member.name}</p>
                  <p className="text-sm text-blue-300">{member.role}</p>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{member.qualification}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {member.experience}
                </p>
                <div className="flex gap-4">
                  <button className="text-blue-600 hover:text-blue-800">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </button>
                  <button className="text-blue-600 hover:text-blue-800">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guest Mentors Section */}
        <div className="mt-24 p-12 bg-blue-50 rounded-3xl border border-blue-100 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h2 className="text-2xl font-serif font-bold text-blue-900 mb-4">Oxbridge Visiting Mentors</h2>
            <p className="text-gray-600 leading-relaxed">
              We periodically invite alumni and researchers from University of Oxford and University of Cambridge 
              to provide guest lectures, mock interviews, and specialized academic counseling to our A-Level students.
            </p>
          </div>
          <div className="flex -space-x-4">
            {[1,2,3,4].map(i => (
              <img key={i} src={`https://picsum.photos/seed/guest${i}/100/100`} className="w-16 h-16 rounded-full border-4 border-white shadow-md" alt="Guest Mentor" />
            ))}
            <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold border-4 border-white shadow-md">
              +5 More
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Faculty;
