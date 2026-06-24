// FILE: src/pages/Landing.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import FadeIn from '../components/animations/FadeIn';
import AnimatedHeading from '../components/animations/AnimatedHeading';

const Landing = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white flex flex-col justify-between select-none">
      {/* Video Background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Navbar (positioned over video) */}
      <Navbar />

      {/* Hero Content (Bottom of viewport) */}
      <div className="relative z-10 flex-1 flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-12 lg:pb-16">
        <div className="w-full lg:grid lg:grid-cols-2 lg:items-end gap-12">
          {/* Left Column - Main content */}
          <div className="flex flex-col items-start max-w-2xl">
            {/* Animated Heading */}
            <AnimatedHeading
              text="Your Dream Space,\nBuilt by the Right Mind."
              initialDelay={200}
              charDelay={30}
              transitionDuration={500}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal mb-4 tracking-tight leading-tight text-white animate-fade-in"
              style={{ letterSpacing: '-0.04em' }}
            />

            {/* Subheading */}
            <FadeIn delay={800} duration={1000}>
              <p className="text-base md:text-lg text-gray-300 mb-5 leading-relaxed font-sans">
                Skip the middlemen. Find, hire, and collaborate with verified architects and interior designers — directly.
              </p>
            </FadeIn>

            {/* Buttons Row */}
            <FadeIn delay={1200} duration={1000}>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/chat"
                  className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
                >
                  Start a Chat
                </Link>
                <Link
                  to="/discover"
                  className="liquid-glass border border-white/20 text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-black transition-colors duration-200"
                >
                  Explore Now
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Right Column - Tag */}
          <div className="mt-8 lg:mt-0 flex items-end justify-start lg:justify-end">
            <FadeIn delay={1400} duration={1000}>
              <div className="liquid-glass border border-white/20 px-6 py-3 rounded-xl">
                <span className="text-lg md:text-xl lg:text-2xl font-light text-white tracking-wide">
                  Architects. Designers. Firms.
                </span>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
