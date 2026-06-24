// FILE: src/data/projects.js
import { INDIAN_CITIES, INDIAN_STATES, PROJECT_TYPES, DESIGN_STYLES, PROJECT_STATUS } from '../utils/constants';
import { randomBetween, randomFromArray, getImagePlaceholder } from '../utils/helpers';

const projectTitles = [
  '3BHK Modern Apartment Interior', 'Villa Renovation in Goa', 'Office Space Design',
  'Luxury Farmhouse Design', 'Studio Apartment Makeover', 'Restaurant Interior Design',
  'Penthouse Interior Redesign', 'Co-working Space Design', 'Boutique Hotel Lobby',
  'Modern Kitchen Renovation', 'Terrace Garden Design', 'Smart Home Integration',
  'Heritage Bungalow Restoration', 'Minimalist Living Room', 'Corporate Office Redesign',
  'Retail Store Design', 'Spa & Wellness Center', 'Art Gallery Interior',
  'Duplex Villa Architecture', 'Beach House Design', 'Mountain Retreat Design',
  'Urban Loft Conversion', 'Wedding Venue Design', 'Library Redesign',
  'Medical Clinic Interior', 'Cafe & Bakery Design', 'Gym & Fitness Center',
  'School Campus Architecture', 'Temple Architecture', 'Cinema Hall Design',
  'Warehouse Conversion', 'Rooftop Lounge Design', 'Eco-Friendly Housing',
  'Children\'s Play Area', 'Swimming Pool Complex', 'Community Center Design',
  'Startup Office Space', 'Luxury Bathroom Design', 'Walk-in Closet Design',
  'Home Theater Room', 'Pet-Friendly Home Design', 'Senior Living Apartment',
  'Artist Studio Design', 'Photography Studio', 'Music Room Design',
  'Wine Cellar Design', 'Home Office Setup', 'Balcony Garden Design',
  'Pooja Room Design', 'Guest House Architecture',
];

const descriptions = [
  'Looking for a talented professional to transform this space into a modern, functional environment with clean lines and natural light.',
  'Need an experienced architect to redesign the entire space with focus on sustainability and energy efficiency.',
  'Seeking a creative designer who can bring warmth and character to this project while maintaining practical functionality.',
  'Want to create a luxurious yet comfortable space that reflects contemporary Indian design sensibilities.',
  'Looking for innovative design solutions that maximize space utilization without compromising on aesthetics.',
  'Need a professional who can blend traditional elements with modern design principles.',
  'Seeking someone experienced in commercial spaces who understands brand identity and customer experience.',
  'Want to create an eco-friendly space using sustainable materials and green building practices.',
  'Looking for a designer who specializes in minimalist aesthetics with attention to detail.',
  'Need a creative mind to transform this outdated space into a stunning modern environment.',
];

const clientNames = [
  'Rajesh Kapoor', 'Sunita Verma', 'Amit Joshi', 'Priyanka Shah', 'Manoj Gupta',
  'Lakshmi Iyer', 'Deepak Malhotra', 'Anita Reddy', 'Suresh Kumar', 'Kavitha Nair',
  'Harish Patel', 'Meenakshi Sharma', 'Arun Singh', 'Padma Rao', 'Vivek Mehta',
  'Shalini Bose', 'Rakesh Agarwal', 'Geeta Desai', 'Nitin Chatterjee', 'Anu Krishnan',
];

const generateProject = (id) => {
  const title = projectTitles[(id - 1) % projectTitles.length];
  const city = randomFromArray(INDIAN_CITIES);
  const type = randomFromArray(Object.values(PROJECT_TYPES));
  const style = randomFromArray(Object.values(DESIGN_STYLES));
  const status = randomFromArray(Object.values(PROJECT_STATUS));
  const budget = randomBetween(3, 150) * 100000;
  const area = randomBetween(500, 10000);
  const numImages = randomBetween(3, 6);
  const images = Array.from({ length: numImages }, (_, i) =>
    getImagePlaceholder(800, 600, `project-${id}-img-${i}`)
  );
  const numApplicants = randomBetween(0, 15);
  const applicants = Array.from({ length: numApplicants }, (_, i) => `applicant-${id}-${i}`);

  const postedDaysAgo = randomBetween(0, 60);
  const postedAt = new Date(Date.now() - postedDaysAgo * 86400000).toISOString();
  const updatedAt = new Date(Date.now() - randomBetween(0, postedDaysAgo) * 86400000).toISOString();

  return {
    id: `proj-${id}`,
    title,
    clientId: `client-${randomBetween(1, 20)}`,
    clientName: randomFromArray(clientNames),
    clientRating: parseFloat((randomBetween(35, 50) / 10).toFixed(1)),
    professionalId: Math.random() > 0.4 ? `arch-${randomBetween(1, 50)}` : null,
    type,
    city,
    state: randomFromArray(INDIAN_STATES),
    area,
    budget,
    status,
    timeline: randomFromArray(['1 month', '2 months', '3 months', '4 months', '6 months', '8 months', '1 year']),
    style,
    description: randomFromArray(descriptions),
    images,
    postedAt,
    updatedAt,
    applicants,
    urgency: randomFromArray(['Low', 'Medium', 'High', 'Urgent']),
  };
};

const projects = Array.from({ length: 100 }, (_, i) => generateProject(i + 1));

export default projects;
