// FILE: src/data/reviews.js
import { randomBetween, randomFromArray, getImagePlaceholder, getAvatarPlaceholder } from '../utils/helpers';

const reviewTexts = [
  'Absolutely phenomenal work! The attention to detail was beyond my expectations. Every corner of the space feels thoughtfully designed.',
  'Professional, timely, and creative. The design perfectly captured the vision I had in mind. Would highly recommend to anyone.',
  'Excellent communication throughout the project. The final result exceeded our expectations. The team was very responsive to feedback.',
  'Great experience working with this professional. The space transformation was incredible. They truly understood our needs.',
  'Very impressed with the quality of work. The design was modern yet functional. The project was completed within the timeline.',
  'Outstanding creativity and professionalism. They brought fresh ideas that we hadn\'t considered. The result is stunning.',
  'Wonderful experience from start to finish. They were patient with our many changes and always delivered quality work.',
  'The portfolio showcase was impressive and the actual work matched that standard. Very satisfied with the outcome.',
  'Good work overall, though there were some minor delays. The quality of the final design made up for it.',
  'Transformed our outdated office into a modern workspace. Employees love the new design. Great investment.',
  'Superb understanding of space and light. The architect created an amazing flow throughout the house.',
  'The interior designer had excellent taste and kept everything within our budget. Very practical solutions.',
  'Helped us navigate a complex renovation project with ease. Their experience showed in every decision.',
  'Creative use of materials and colors. The final space feels warm, inviting, and uniquely ours.',
  'The 3D renders were incredibly accurate to the final result. No surprises, which we really appreciated.',
  'Balanced aesthetics with functionality perfectly. Our kitchen is now both beautiful and highly practical.',
  'The landscape design transformed our boring backyard into a serene retreat. Love spending time there now.',
  'Very knowledgeable about sustainable materials and energy-efficient designs. Our green home dream came true.',
  'Quick turnaround time and responsive to feedback. Made the entire process stress-free.',
  'Innovative design solutions for our small apartment. Made it feel twice as spacious.',
];

const responseTexts = [
  'Thank you for the wonderful review! It was a pleasure working on your project. Looking forward to future collaborations.',
  'We appreciate your kind words! Your vision and trust made this project truly special.',
  'Thank you for choosing us. We\'re glad the final result exceeded your expectations!',
  'It was great working with you. Your clear communication made the process smooth and enjoyable.',
  'We\'re delighted to hear you love the space. Thank you for the opportunity!',
  null, null, null, // Some reviews without responses
];

const clientFirstNames = [
  'Aakash', 'Bhavna', 'Chirag', 'Deepika', 'Eshan', 'Falguni', 'Gaurav', 'Heena',
  'Ishaan', 'Jaya', 'Kartik', 'Lavanya', 'Manish', 'Neha', 'Om', 'Pallavi',
  'Raghav', 'Shweta', 'Tushar', 'Uma', 'Varun', 'Yamini', 'Zubin', 'Ankita',
  'Brijesh', 'Chitra', 'Dinesh', 'Ekta', 'Farhan', 'Garima',
];

const clientLastNames = [
  'Agnihotri', 'Banerjee', 'Chauhan', 'Deshpande', 'Fernandes', 'Goswami', 'Hegde',
  'Jain', 'Kaul', 'Lamba', 'Mittal', 'Naidu', 'Oberoi', 'Parekh', 'Qureshi',
  'Rathore', 'Saxena', 'Thakur', 'Uppal', 'Vora',
];

const generateReview = (id) => {
  const firstName = randomFromArray(clientFirstNames);
  const lastName = randomFromArray(clientLastNames);
  const clientName = `${firstName} ${lastName}`;
  const rating = parseFloat((randomBetween(30, 50) / 10).toFixed(1));
  const numPhotos = Math.random() > 0.6 ? randomBetween(1, 3) : 0;

  return {
    id: `review-${id}`,
    projectId: `proj-${randomBetween(1, 100)}`,
    clientId: `client-${randomBetween(1, 50)}`,
    clientName,
    clientAvatar: getAvatarPlaceholder(clientName),
    professionalId: Math.random() > 0.5
      ? `arch-${randomBetween(1, 50)}`
      : `des-${randomBetween(1, 50)}`,
    rating,
    text: randomFromArray(reviewTexts),
    photos: numPhotos > 0
      ? Array.from({ length: numPhotos }, (_, i) => getImagePlaceholder(400, 300, `review-${id}-photo-${i}`))
      : [],
    categoryRatings: {
      communication: randomBetween(3, 5),
      quality: randomBetween(3, 5),
      timeliness: randomBetween(2, 5),
      value: randomBetween(3, 5),
    },
    createdAt: new Date(Date.now() - randomBetween(1, 365) * 86400000).toISOString(),
    professionalResponse: randomFromArray(responseTexts),
  };
};

const reviews = Array.from({ length: 500 }, (_, i) => generateReview(i + 1));

export default reviews;
