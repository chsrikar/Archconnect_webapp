// FILE: src/pages/About.jsx
import React from 'react';
import { FiLinkedin } from 'react-icons/fi';
import Navbar from '../components/layout/Navbar';
import FadeIn from '../components/animations/FadeIn';

const About = () => {
  const founders = [
    { name: 'Durga Chandrika', role: 'Founder & CEO', linkedin: '#' },
  ];

  return (
    <div className="relative min-h-screen w-full bg-black text-white flex flex-col justify-between select-none">
      {/* Background radial glow */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0) 70%)' }}
        />
      </div>

      <Navbar />

      <div className="relative z-10 flex-1 max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-32 pb-16 w-full">
        <div className="text-center mb-16">
          <FadeIn delay={200} duration={800}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-6">
              Building the Future of Design Collaboration
            </h1>
          </FadeIn>
          <FadeIn delay={400} duration={1000}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-sans">
              ArchConnect was founded with a simple mission: eliminate intermediaries and enable direct collaboration between clients and design professionals.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <FadeIn delay={600} duration={1000}>
            <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-normal text-white mb-4">The Problem</h2>
                <p className="text-gray-300 leading-relaxed font-sans text-sm md:text-base">
                  Finding the right architect or designer was unnecessarily complex, expensive, and opaque. Clients struggled with high commissions, lack of transparency, and limited choice. Professionals faced barriers to reaching clients directly.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={800} duration={1000}>
            <div className="liquid-glass border border-white/20 rounded-xl p-8 h-full flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-normal text-white mb-4">Our Solution</h2>
                <p className="text-gray-300 leading-relaxed font-sans text-sm md:text-base">
                  A direct-to-professional marketplace powered by AI matching, transparent pricing, and verified credentials. We connect vision with design, making quality architectural and interior design services accessible to everyone.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="text-center mb-12">
          <FadeIn delay={1000} duration={1000}>
            <h2 className="text-3xl font-normal text-white mb-6">
              Meet Our Founder
            </h2>
          </FadeIn>
        </div>

        <div className="flex justify-center mb-16">
          {founders.map((founder, i) => (
            <FadeIn key={founder.name} delay={1200 + i * 200} duration={1000}>
              <div className="liquid-glass border border-white/20 rounded-xl p-8 text-center min-w-[280px]">
                <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-4 border border-white/10 flex items-center justify-center text-white text-3xl font-light select-none">
                  DC
                </div>
                <h3 className="text-xl font-medium text-white mb-1">
                  {founder.name}
                </h3>
                <p className="text-gray-400 mb-4 text-sm font-sans">{founder.role}</p>
                <a
                  href={founder.linkedin}
                  className="text-white hover:text-gray-300 transition-colors inline-flex items-center text-sm font-medium font-sans"
                >
                  <FiLinkedin className="mr-2" />
                  Connect
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      <div className="py-6 text-center text-xs text-gray-500 relative z-10">
        &copy; {new Date().getFullYear()} ArchConnect. All rights reserved.
      </div>
    </div>
  );
};

export default About;
