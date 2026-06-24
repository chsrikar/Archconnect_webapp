// FILE: src/services/aiMatch.js
import { professionals } from '../data';

/**
 * AI Match Engine - Pure JS scoring algorithm
 * Inputs: { budget, city, propertyType, style, urgency }
 * Returns: Top 5 professionals sorted by score
 */

const normalizeString = (str) => {
  return str?.toLowerCase().trim() || '';
};

const calculateMatchScore = (professional, criteria) => {
  let score = 0;
  
  // City match (+30 points)
  if (criteria.city && normalizeString(professional.city) === normalizeString(criteria.city)) {
    score += 30;
  }
  
  // Budget overlap (+25 points)
  if (criteria.budget) {
    const budget = Number(criteria.budget);
    const proRate = professional.startingRate;
    
    // Rough estimation based on rate type
    if (professional.rateType === 'sqft' && criteria.area) {
      const estimatedCost = proRate * criteria.area;
      const budgetRange = budget * 0.3; // 30% tolerance
      if (Math.abs(estimatedCost - budget) <= budgetRange) {
        score += 25;
      } else if (Math.abs(estimatedCost - budget) <= budgetRange * 2) {
        score += 15;
      }
    } else if (professional.rateType === 'project') {
      const budgetRange = budget * 0.4; // 40% tolerance for project-based
      if (Math.abs(proRate - budget) <= budgetRange) {
        score += 25;
      } else if (Math.abs(proRate - budget) <= budgetRange * 2) {
        score += 15;
      }
    }
  }
  
  // Style match (+20 points)
  if (criteria.style) {
    const hasStyleMatch = professional.styles.some(
      style => normalizeString(style) === normalizeString(criteria.style)
    );
    if (hasStyleMatch) {
      score += 20;
    }
  }
  
  // Property type / specialization match (+15 points)
  if (criteria.propertyType) {
    const propertyType = normalizeString(criteria.propertyType);
    const hasSpecMatch = professional.specializations.some(spec => {
      const specNorm = normalizeString(spec);
      return specNorm.includes(propertyType) || propertyType.includes(specNorm);
    });
    if (hasSpecMatch) {
      score += 15;
    }
  }
  
  // Rating weight (+15 points max, normalized 0-5)
  const ratingScore = (professional.rating / 5) * 15;
  score += ratingScore;
  
  // Availability score (+10 points)
  if (professional.availability === 'Available Now') {
    score += 10;
  } else if (professional.availability === 'In 2 weeks') {
    score += 5;
  }
  
  // Verification bonus (+8 points)
  if (professional.isVerified) {
    score += 8;
  }
  
  // Experience weight (+7 points max)
  const expScore = Math.min((professional.yearsExperience / 25) * 7, 7);
  score += expScore;
  
  // Project count bonus (+5 points max)
  const projectScore = Math.min((professional.projectsCompleted / 100) * 5, 5);
  score += projectScore;
  
  // Response time bonus (+5 points max, inverse)
  const responseScore = Math.max(5 - (professional.responseTime / 10) * 5, 0);
  score += responseScore;
  
  return Math.round(score);
};

export const findMatches = (criteria) => {
  // Calculate scores for all professionals
  const scoredProfessionals = professionals.map(professional => ({
    ...professional,
    matchScore: calculateMatchScore(professional, criteria),
  }));
  
  // Sort by score descending
  const sorted = scoredProfessionals.sort((a, b) => b.matchScore - a.matchScore);
  
  // Return top 5
  return sorted.slice(0, 5);
};

export const findTopMatches = (criteria, limit = 10) => {
  const scoredProfessionals = professionals.map(professional => ({
    ...professional,
    matchScore: calculateMatchScore(professional, criteria),
  }));
  
  return scoredProfessionals
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);
};

export const getRecommendedProfessionals = (userPreferences, limit = 5) => {
  // Simple recommendation based on user preferences
  const criteria = {
    city: userPreferences.city,
    budget: userPreferences.budget,
    style: userPreferences.preferredStyle,
  };
  
  return findMatches(criteria).slice(0, limit);
};
