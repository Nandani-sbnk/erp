import Navbar from "./Navbar"
import {Link} from "react-router-dom"
import { useState, useEffect } from 'react';

export default function LandingPage() {
  const bgShades = [
  'bg-blue-900',
  'bg-amber-400',
  'bg-purple-700',
  'bg-pink-600',
  'bg-green-100',
  'bg-red-700',
  'bg-yellow-300',
  'bg-green-400',
];

const BackgroundCycler = ({ shades, interval = 4000 }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % shades.length);
    }, interval);
    return () => clearInterval(timer);
  }, [shades.length, interval]);

  return (
  <div className={`absolute inset-0 transition-all duration-1000 z-0 ${shades[current]}`}></div>
);
};
  return (
    <div className="bg-[#F9F6F1] text-gray-800 scroll-smooth">
      <Navbar />
      {/* Hero Section */}
<section
  id="get-started"
  className="relative h-screen flex flex-col justify-center items-center text-center px-6 pt-20 overflow-hidden"
>
  <BackgroundCycler shades={bgShades} />
  <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10"></div>

  <div className="relative z-20 flex flex-col items-center">
    <h1 className="text-5xl font-bold text-blue-900">College ERP Portal</h1>
    <p className="mt-4 text-lg text-gray-600">
      Streamline academics, admin, and student life—all in one place.
    </p>
    <a href="#home">
      <button className="mt-6 px-6 py-3 bg-blue-900 text-white rounded hover:bg-blue-700 transition">
        Get Started
      </button>
    </a>
  </div>
</section>

      {/* Home Section */}
      <section id="home" className="py-16 px-6 md:px-20 bg-white">
        <h2 className="text-3xl font-semibold text-blue-800 mb-4">Home</h2>
        <p className="text-gray-700 max-w-3xl">Welcome to the ERP portal. Access student records, faculty schedules, and more.</p>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 md:px-10 lg:px-20 bg-[#F9F6F1]">
  <h2 className="text-3xl font-semibold text-blue-800 mb-10 text-center">About Our College</h2>

  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    {/* Card 1 */}
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-blue-700 mb-2">Events</h3>
      <p className="text-gray-600"></p>
    </div>

    {/* Card 2 */}
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-blue-700 mb-2">Clubs</h3>
      <p className="text-gray-600"></p>
    </div>

    {/* Card 3 */}
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-blue-700 mb-2">Trips</h3>
      <p className="text-gray-600"></p>
    </div>

    {/* Card 4 */}
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-blue-700 mb-2">Placements</h3>
      <p className="text-gray-600"></p>
    </div>
  </div>
</section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-6 md:px-20 bg-white">
        <h2 className="text-3xl font-semibold text-blue-800 mb-4">Contact</h2>
        <p className="text-gray-700 max-w-3xl">Reach us at erp-support@college.edu or visit the admin office for assistance.</p>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p>&copy; 2025 College ERP. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link to ="contact" className="hover:underline">Contact</Link>
            <Link to="/" className="hover:underline">Privacy</Link>
            <Link to="/" className="hover:underline">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}