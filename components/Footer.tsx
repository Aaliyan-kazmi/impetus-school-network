import React from "react"
import FooterLogo from "../assets/Logo.jpg"

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#002147] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center">
              <img
                src={FooterLogo}
                alt="Impetus Schools Logo"
                className="h-[100px] mb-4 w-auto object-contain"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Unlocking doors to top universities worldwide through academic
              excellence and bespoke mentorship models.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">
              Explore
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <a
                  href="#/about"
                  className="hover:text-white transition-colors">
                  Our Mission
                </a>
              </li>
              <li>
                <a
                  href="#/programs"
                  className="hover:text-white transition-colors">
                  Academic Programs
                </a>
              </li>
              <li>
                <a
                  href="#/faculty"
                  className="hover:text-white transition-colors">
                  Faculty
                </a>
              </li>
              <li>
                <a
                  href="#/admissions"
                  className="hover:text-white transition-colors">
                  Admissions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <span className="text-blue-400">📍</span>
                <span>Karachi Campus, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-400">📞</span>
                <span>335 2345432</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-400">✉️</span>
                <span>impetus.schools@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-800 pb-2">
              Stay Updated
            </h4>
            <p className="text-sm text-gray-400 mb-4">
              Subscribe for latest academic updates.
            </p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email address"
                className="bg-blue-900/50 text-white px-4 py-2 rounded-l-md focus:outline-none border border-blue-800 w-full"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r-md font-semibold hover:bg-blue-500 transition-colors">
                Go
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-blue-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 Impetus School Network. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
