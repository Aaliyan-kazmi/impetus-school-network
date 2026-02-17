
import React, { useState } from 'react';

const Admissions: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubmitted(true), 800);
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-6 text-center">
        <div className="bg-white p-12 rounded-3xl shadow-xl max-w-lg w-full">
          <div className="text-6xl mb-6">✅</div>
          <h2 className="text-3xl font-serif font-bold text-[#002147] mb-4">Application Received!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for choosing Impetus School Network. Our admissions team will review your application and contact you within 48 hours.
          </p>
          <button 
            onClick={() => setSubmitted(false)}
            className="bg-[#002147] text-white px-8 py-3 rounded-full font-bold"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-blue-600 font-bold tracking-widest text-xs uppercase">Enrollment Open</span>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#002147] mt-2 mb-4">Apply for Admission</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Fill out the form below to begin your child's application process. Our team is here to support you at every step.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          <div className="bg-[#002147] p-10 text-white md:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-8">Admission Steps</h3>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                <div>
                  <h4 className="font-bold">Online Application</h4>
                  <p className="text-sm text-gray-400">Complete the digital form with required details.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                <div>
                  <h4 className="font-bold">Campus Visit</h4>
                  <p className="text-sm text-gray-400">Scheduled tour and interview with the principal.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                <div>
                  <h4 className="font-bold">Assessment</h4>
                  <p className="text-sm text-gray-400">A light academic placement assessment.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-800 flex items-center justify-center text-sm font-bold flex-shrink-0">4</div>
                <div>
                  <h4 className="font-bold">Confirmation</h4>
                  <p className="text-sm text-gray-400">Official offer letter and fee submission.</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-10 md:col-span-2 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Student Full Name</label>
                <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Grade Applying For</label>
                <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none">
                  <option>Pre-Primary</option>
                  <option>Primary</option>
                  <option>O-Levels</option>
                  <option>A-Levels</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Parent/Guardian Name</label>
                <input required type="text" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input required type="tel" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input required type="email" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Additional Comments (Optional)</label>
              <textarea className="w-full px-4 py-3 border border-gray-200 rounded-xl h-32 focus:ring-2 focus:ring-blue-500 focus:outline-none"></textarea>
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg transform active:scale-[0.98]">
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Admissions;
