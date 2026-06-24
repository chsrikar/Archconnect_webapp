// FILE: src/pages/portfolio/Portfolio.jsx
import React from 'react';
import { projects } from '../../data';

const Portfolio = () => {
  return (
    <div className="min-h-screen bg-surface py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-text-base mb-8">
          Portfolio Showcase
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 12).map((project) => (
            <div key={project.id} className="card-hover">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="font-semibold text-text-base mb-2">{project.title}</h3>
                <p className="text-sm text-text-muted">{project.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
