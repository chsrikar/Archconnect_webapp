// FILE: src/pages/ComingSoon.jsx
import React from 'react';
import Navbar from '../components/layout/Navbar';
import FadeIn from '../components/animations/FadeIn';

const ComingSoon = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col justify-between select-none">
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(0,0,0,0) 70%)' }}
        />
      </div>

      <Navbar />

      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="text-center max-w-lg">
          <FadeIn delay={200} duration={800}>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase border border-white/10 bg-white/5 mb-6 text-gray-300">
              Under Construction
            </span>
          </FadeIn>

          <FadeIn delay={400} duration={1000}>
            <h1 className="text-4xl md:text-5xl font-normal tracking-tight text-white mb-4 leading-tight">
              Coming Soon
            </h1>
          </FadeIn>

          <FadeIn delay={600} duration={1000}>
            <p className="text-base text-gray-300 mb-8">
              We are backing visionaries and crafting ventures that define what comes next. This section is under development.
            </p>
          </FadeIn>

          <FadeIn delay={800} duration={1000}>
            <div className="flex justify-center gap-4">
              <a
                href="/"
                className="bg-white text-black px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
              >
                Back to Home
              </a>
              <a
                href="/about"
                className="liquid-glass border border-white/20 text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-white hover:text-black transition-colors"
              >
                Our Story
              </a>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Footer info */}
      <div className="py-6 text-center text-xs text-gray-500 relative z-10">
        &copy; {new Date().getFullYear()} ArchConnect. All rights reserved.
      </div>
    </div>
  );
};

export default ComingSoon;
