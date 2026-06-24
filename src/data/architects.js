// FILE: src/data/architects.js
import { INDIAN_CITIES, INDIAN_STATES, SPECIALIZATIONS, SOFTWARE_SKILLS, DESIGN_STYLES, AVAILABILITY_STATUS } from '../utils/constants';
import { randomBetween, randomFromArray, getImagePlaceholder, getAvatarPlaceholder } from '../utils/helpers';

const firstNames = ['Arjun', 'Priya', 'Rahul', 'Ananya', 'Vikram', 'Meera', 'Karthik', 'Divya', 'Rohan', 'Sneha', 'Aditya', 'Kavya', 'Siddharth', 'Nisha', 'Akash', 'Pooja', 'Varun', 'Isha', 'Nikhil', 'Riya'];
const lastNames = ['Sharma', 'Patel', 'Kumar', 'Reddy', 'Iyer', 'Nair', 'Singh', 'Gupta', 'Mehta', 'Desai', 'Chatterjee', 'Krishnan', 'Malhotra', 'Kapoor', 'Agarwal', 'Verma', 'Joshi', 'Rao', 'Shah', 'Bose'];

const bioTemplates = [
  'Award-winning architect with a passion for sustainable design and innovative spatial solutions.',
  'Specialized in creating contemporary spaces that blend functionality with aesthetic excellence.',
  'Expert in luxury residential projects with a focus on timeless design principles.',
  'Creative architect dedicated to transforming visions into built reality through thoughtful design.',
  'Experienced in large-scale commercial projects with emphasis on sustainable practices.',
];

const generateArchitect = (id) => {
  const firstName = randomFromArray(firstNames);
  const lastName = randomFromArray(lastNames);
  const name = `${firstName} ${lastName}`;
  const city = randomFromArray(INDIAN_CITIES);
  const state = randomFromArray(INDIAN_STATES);
  const rating = (randomBetween(35, 50) / 10).toFixed(1);
  const reviewCount = randomBetween(15, 250);
  const projectsCompleted = randomBetween(20, 150);
  const yearsExperience = randomBetween(5, 25);
  const isVerified = Math.random() > 0.3;
  
  const specializationsList = SPECIALIZATIONS.ARCHITECTS;
  const numSpecializations = randomBetween(3, 5);
  const specializations = [];
  const tempSpecs = [...specializationsList];
  for (let i = 0; i < numSpecializations; i++) {
    const idx = randomBetween(0, tempSpecs.length - 1);
    specializations.push(tempSpecs.splice(idx, 1)[0]);
  }
  
  const stylesList = Object.values(DESIGN_STYLES);
  const numStyles = randomBetween(2, 4);
  const styles = [];
  const tempStyles = [...stylesList];
  for (let i = 0; i < numStyles; i++) {
    const idx = randomBetween(0, tempStyles.length - 1);
    styles.push(tempStyles.splice(idx, 1)[0]);
  }
  
  const numSoftware = randomBetween(4, 7);
  const software = [];
  const tempSoftware = [...SOFTWARE_SKILLS];
  for (let i = 0; i < numSoftware; i++) {
    const idx = randomBetween(0, tempSoftware.length - 1);
    software.push(tempSoftware.splice(idx, 1)[0]);
  }
  
  return {
    id: `arch-${id}`,
    name,
    type: 'architect',
    avatar: getAvatarPlaceholder(name),
    bannerImage: getImagePlaceholder(1200, 400, `arch-banner-${id}`),
    city,
    state,
    bio: randomFromArray(bioTemplates),
    rating: parseFloat(rating),
    reviewCount,
    projectsCompleted,
    yearsExperience,
    startingRate: randomBetween(150, 500),
    rateType: 'sqft',
    specializations,
    styles,
    software,
    isVerified,
    languages: ['English', 'Hindi', randomFromArray(['Tamil', 'Telugu', 'Marathi', 'Gujarati', 'Bengali'])],
    education: randomFromArray([
      'B.Arch, IIT Kharagpur',
      'B.Arch, CEPT University',
      'B.Arch, SPA Delhi',
      'M.Arch, IIT Roorkee',
      'B.Arch, NIT Trichy',
    ]),
    certifications: randomFromArray([
      ['LEED AP', 'GRIHA Certified'],
      ['Council of Architecture Registered'],
      ['IGBC AP', 'COA Registered'],
      ['RIBA Member', 'COA Registered'],
    ]),
    availability: randomFromArray(Object.values(AVAILABILITY_STATUS)),
    responseTime: randomBetween(1, 8),
    socialLinks: {
      linkedin: `https://linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      instagram: `https://instagram.com/${firstName.toLowerCase()}_architecture`,
      website: `https://${firstName.toLowerCase()}${lastName.toLowerCase()}.com`,
    },
    portfolio: [],
    joinedDate: new Date(2020 + randomBetween(0, 4), randomBetween(0, 11), randomBetween(1, 28)).toISOString(),
  };
};

const architects = Array.from({ length: 50 }, (_, i) => generateArchitect(i + 1));

export default architects;
