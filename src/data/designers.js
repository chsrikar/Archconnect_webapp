// FILE: src/data/designers.js
import { INDIAN_CITIES, INDIAN_STATES, SPECIALIZATIONS, SOFTWARE_SKILLS, DESIGN_STYLES, AVAILABILITY_STATUS } from '../utils/constants';
import { randomBetween, randomFromArray, getImagePlaceholder, getAvatarPlaceholder } from '../utils/helpers';

const firstNames = ['Anjali', 'Rajesh', 'Shreya', 'Manish', 'Neha', 'Amit', 'Tanvi', 'Sanjay', 'Preeti', 'Deepak', 'Swati', 'Vivek', 'Ritika', 'Gaurav', 'Pallavi', 'Harsh', 'Simran', 'Arun', 'Kiran', 'Mohit'];
const lastNames = ['Kumar', 'Singh', 'Menon', 'Banerjee', 'Pillai', 'Kulkarni', 'Saxena', 'Naik', 'Choudhury', 'Pandey', 'Shetty', 'Bhatt', 'Rane', 'Dixit', 'Chopra', 'Ghosh', 'Tiwari', 'Dutta', 'Yadav', 'Mishra'];

const bioTemplates = [
  'Interior designer with expertise in creating stunning residential and commercial spaces.',
  'Passionate about transforming spaces through color, texture, and innovative design solutions.',
  'Specialist in luxury interiors with a keen eye for detail and contemporary aesthetics.',
  'Creating beautiful, functional spaces that reflect clients\' personalities and lifestyles.',
  'Expert in sustainable interior design with focus on eco-friendly materials and practices.',
];

const generateDesigner = (id) => {
  const firstName = randomFromArray(firstNames);
  const lastName = randomFromArray(lastNames);
  const name = `${firstName} ${lastName}`;
  const city = randomFromArray(INDIAN_CITIES);
  const state = randomFromArray(INDIAN_STATES);
  const rating = (randomBetween(35, 50) / 10).toFixed(1);
  const reviewCount = randomBetween(10, 200);
  const projectsCompleted = randomBetween(15, 120);
  const yearsExperience = randomBetween(3, 20);
  const isVerified = Math.random() > 0.25;
  
  const specializationsList = SPECIALIZATIONS.DESIGNERS;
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
  
  const numSoftware = randomBetween(3, 6);
  const software = [];
  const softwareList = ['SketchUp', '3ds Max', 'AutoCAD', 'Photoshop', 'Illustrator', 'V-Ray', 'Lumion'];
  const tempSoftware = [...softwareList];
  for (let i = 0; i < numSoftware; i++) {
    const idx = randomBetween(0, tempSoftware.length - 1);
    software.push(tempSoftware.splice(idx, 1)[0]);
  }
  
  return {
    id: `designer-${id}`,
    name,
    type: 'designer',
    avatar: getAvatarPlaceholder(name),
    bannerImage: getImagePlaceholder(1200, 400, `designer-banner-${id}`),
    city,
    state,
    bio: randomFromArray(bioTemplates),
    rating: parseFloat(rating),
    reviewCount,
    projectsCompleted,
    yearsExperience,
    startingRate: randomBetween(1000, 3500),
    rateType: 'sqft',
    specializations,
    styles,
    software,
    isVerified,
    languages: ['English', 'Hindi', randomFromArray(['Tamil', 'Telugu', 'Marathi', 'Gujarati', 'Bengali'])],
    education: randomFromArray([
      'B.Des Interior Design, NID Ahmedabad',
      'Interior Design Diploma, JJ School of Art',
      'B.Sc Interior Design, Pearl Academy',
      'M.Des Interior Design, CEPT University',
      'Interior Design, Rachana Sansad',
    ]),
    certifications: randomFromArray([
      ['NCIDQ Certified'],
      ['IIID Member'],
      ['Certified Interior Designer'],
      ['Vastu Consultant Certified'],
    ]),
    availability: randomFromArray(Object.values(AVAILABILITY_STATUS)),
    responseTime: randomBetween(1, 6),
    socialLinks: {
      linkedin: `https://linkedin.com/in/${firstName.toLowerCase()}-${lastName.toLowerCase()}`,
      instagram: `https://instagram.com/${firstName.toLowerCase()}_interiors`,
      website: `https://${firstName.toLowerCase()}${lastName.toLowerCase()}interiors.com`,
    },
    portfolio: [],
    joinedDate: new Date(2020 + randomBetween(0, 4), randomBetween(0, 11), randomBetween(1, 28)).toISOString(),
  };
};

const designers = Array.from({ length: 50 }, (_, i) => generateDesigner(i + 1));

export default designers;
