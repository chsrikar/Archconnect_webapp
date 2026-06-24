// FILE: src/data/firms.js
import { INDIAN_CITIES, INDIAN_STATES, SPECIALIZATIONS, SOFTWARE_SKILLS, DESIGN_STYLES, AVAILABILITY_STATUS } from '../utils/constants';
import { randomBetween, randomFromArray, getImagePlaceholder, getAvatarPlaceholder } from '../utils/helpers';

const firmNames = [
  'Studio Axis Design',
  'Urban Canvas Architects',
  'Design Atelier India',
  'Blueprint Collective',
  'Space Matrix Design',
  'Morphogenesis Studios',
  'Ar. Associates',
  'Design Forum International',
  'Creative Architects & Planners',
  'Edifice Consultants',
  'Paradigm Design Studio',
  'Horizon Architecture Group',
  'Infinity Design Studio',
  'Aspire Architects',
  'Elevation Design Studio',
  'Concept Architecture',
  'Studio Synthesis',
  'Design Workshop India',
  'Architecture + Design',
  'The Design Loft',
];

const bioTemplates = [
  'Multi-disciplinary design firm specializing in architecture, interiors, and urban planning projects across India.',
  'Award-winning architectural practice committed to excellence in design and sustainable building solutions.',
  'Established design firm with portfolio spanning residential, commercial, and institutional projects.',
  'Full-service architecture and design firm bringing innovative solutions to complex spatial challenges.',
  'Leading design consultancy known for creating landmark projects with a focus on sustainability.',
];

const generateFirm = (id) => {
  const name = firmNames[id - 1];
  const city = randomFromArray(INDIAN_CITIES);
  const state = randomFromArray(INDIAN_STATES);
  const rating = (randomBetween(38, 50) / 10).toFixed(1);
  const reviewCount = randomBetween(25, 300);
  const projectsCompleted = randomBetween(50, 500);
  const yearsExperience = randomBetween(8, 35);
  const teamSize = randomBetween(10, 150);
  const isVerified = Math.random() > 0.15;
  
  const allSpecs = [...SPECIALIZATIONS.ARCHITECTS, ...SPECIALIZATIONS.DESIGNERS];
  const numSpecializations = randomBetween(5, 8);
  const specializations = [];
  const tempSpecs = [...allSpecs];
  for (let i = 0; i < numSpecializations; i++) {
    const idx = randomBetween(0, tempSpecs.length - 1);
    specializations.push(tempSpecs.splice(idx, 1)[0]);
  }
  
  const stylesList = Object.values(DESIGN_STYLES);
  const numStyles = randomBetween(3, 6);
  const styles = [];
  const tempStyles = [...stylesList];
  for (let i = 0; i < numStyles; i++) {
    const idx = randomBetween(0, tempStyles.length - 1);
    styles.push(tempStyles.splice(idx, 1)[0]);
  }
  
  return {
    id: `firm-${id}`,
    name,
    type: 'firm',
    avatar: getAvatarPlaceholder(name),
    bannerImage: getImagePlaceholder(1200, 400, `firm-banner-${id}`),
    city,
    state,
    bio: randomFromArray(bioTemplates),
    rating: parseFloat(rating),
    reviewCount,
    projectsCompleted,
    yearsExperience,
    teamSize,
    startingRate: randomBetween(5000000, 50000000),
    rateType: 'project',
    specializations,
    styles,
    software: SOFTWARE_SKILLS,
    isVerified,
    languages: ['English', 'Hindi'],
    services: [
      'Architecture',
      'Interior Design',
      'Urban Planning',
      'Project Management',
      '3D Visualization',
      'Landscape Design',
    ],
    certifications: [
      'ISO 9001:2015 Certified',
      'GRIHA Certified Firm',
      'Council of Architecture Registered',
    ],
    availability: randomFromArray(Object.values(AVAILABILITY_STATUS)),
    responseTime: randomBetween(2, 12),
    socialLinks: {
      linkedin: `https://linkedin.com/company/${name.toLowerCase().replace(/\s+/g, '-')}`,
      instagram: `https://instagram.com/${name.toLowerCase().replace(/\s+/g, '_')}`,
      website: `https://${name.toLowerCase().replace(/\s+/g, '')}.com`,
    },
    portfolio: [],
    gstNumber: `29ABCDE${randomBetween(1000, 9999)}F1Z5`,
    foundedYear: 2025 - yearsExperience,
    joinedDate: new Date(2020 + randomBetween(0, 3), randomBetween(0, 11), randomBetween(1, 28)).toISOString(),
  };
};

const firms = Array.from({ length: 20 }, (_, i) => generateFirm(i + 1));

export default firms;
