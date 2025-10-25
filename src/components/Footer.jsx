import React from 'react'
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-white border-t-4 border-red-700 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-gray-700 text-sm sm:text-base">
        {/* First Row: Company, Support, Connect */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-10">
          {/* Company */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-xl sm:text-2xl cursor-pointer">Company</h4>
            <ul className="space-y-2 cursor-pointer text-sm sm:text-base">
              <li><a href="#">About</a></li>
              <li><a href="#">Blogs</a></li>
              <li><a href="#">Enterprise</a></li>
              <li><a href="#">Lejhro Recruiter</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-xl sm:text-2xl cursor-pointer">Support</h4>
            <ul className="space-y-2 cursor-pointer text-sm sm:text-base">
              <li><a href="#">Contact</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Privacy Statement</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4 text-xl sm:text-2xl cursor-pointer">Connect with us</h4>
            <ul className="space-y-2 mb-4 text-sm sm:text-base">
              <li><a href="#">Refer and Earn</a></li>
            </ul>
            <div className="flex items-center gap-4 text-gray-600 cursor-pointer">
              <a href="#" className="hover:text-blue-600"><FaFacebookF size={18} /></a>
              <a href="#" className="hover:text-sky-500"><FaTwitter size={18} /></a>
              <a href="#" className="hover:text-blue-700"><FaLinkedinIn size={18} /></a>
              <a href="#" className="hover:text-pink-500"><FaInstagram size={18} /></a>
            </div>
          </div>
        </div>

        {/* Second Row: Bootcamp */}
        <div className="border-t pt-6 mb-10">
          <h4 className="font-semibold text-xl sm:text-3xl text-gray-900 mb-4">Bootcamp</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm sm:text-base">
            <ul className="space-y-2">
              <li><a href="#">Data Science Bootcamp</a></li>
            </ul>
            <ul className="space-y-2">
              <li><a href="#">Data Analyst Bootcamp</a></li>
            </ul>
            <ul className="space-y-2">
              <li><a href="#">Full Stack Development Bootcamp</a></li>
            </ul>
            <ul className="space-y-2">
              <li><a href="#">Digital Marketing Bootcamp</a></li>
            </ul>
          </div>
        </div>

        {/* Third Row: Bottom Copyright */}
        <div className="pt-4 text-center text-gray-600 text-xs sm:text-sm">
          © 2025 LEJHRO. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
