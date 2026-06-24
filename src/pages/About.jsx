// FILE: src/pages/About.jsx
import React from 'react';
import { FiLinkedin } from 'react-icons/fi';

const About = () => {
  const founders = [
    { name: 'Durga Chandrika', role: 'Founder & CEO', linkedin: '#' },
  ];

  return (
    <div className="min-h-screen bg-surface py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-display font-bold text-text-base mb-6">
            Building the Future of Design Collaboration
          </h1>
          <p className="text-xl text-text-muted max-w-3xl mx-auto">
            ArchConnect was founded with a simple mission: eliminate intermediaries
            and enable direct collaboration between clients and design professionals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="card-base">
            <h2 className="text-3xl font-bold text-text-base mb-4">The Problem</h2>
            <p className="text-text-muted">
              Finding the right architect or designer was unnecessarily complex,
              expensive, and opaque. Clients struggled with high commissions, lack
              of transparency, and limited choice. Professionals faced barriers to
              reaching clients directly.
            </p>
          </div>

          <div className="card-base">
            <h2 className="text-3xl font-bold text-text-base mb-4">Our Solution</h2>
            <p className="text-text-muted">
              A direct-to-professional marketplace powered by AI matching, transparent
              pricing, and verified credentials. We connect vision with design,
              making quality architectural and interior design services accessible
              to everyone.
            </p>
          </div>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-text-base mb-6">
            Meet Our Founder
          </h2>
        </div>

        <div className="flex justify-center mb-16">
          {founders.map((founder) => (
            <div key={founder.name} className="text-center">
              <div className="w-32 h-32 bg-primary/10 rounded-full mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-base mb-1">
                {founder.name}
              </h3>
              <p className="text-text-muted mb-3">{founder.role}</p>
              <a
                href={founder.linkedin}
                className="text-primary hover:text-primary-dark inline-flex items-center"
              >
                <FiLinkedin className="mr-2" />
                LinkedIn
              </a>
            </div>
          ))}
        </div>

        <div className="text-center bg-gradient-to-r from-primary to-secondary text-white rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-lg mb-6 opacity-90">
            We're always looking for talented people to join our mission
          </p>
          <button className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-opacity-90 transition-all">
            View Open Positions
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
