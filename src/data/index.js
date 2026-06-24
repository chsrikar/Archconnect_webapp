// FILE: src/data/index.js
import architects from './architects';
import designers from './designers';
import firms from './firms';
import projects from './projects';
import reviews from './reviews';
import conversations from './messages';
import blogPosts from './blogPosts';

// Combine all professionals
export const professionals = [...architects, ...designers, ...firms];

export {
  architects,
  designers,
  firms,
  projects,
  reviews,
  conversations,
  blogPosts,
};

// Helper functions to get data
export const getProfessionalById = (id) => {
  return professionals.find(p => p.id === id);
};

export const getProjectById = (id) => {
  return projects.find(p => p.id === id);
};

export const getReviewsByProfessionalId = (professionalId) => {
  return reviews.filter(r => r.professionalId === professionalId);
};

export const getBlogPostBySlug = (slug) => {
  return blogPosts.find(p => p.slug === slug);
};

export const getConversationById = (id) => {
  return conversations.find(c => c.id === id);
};
