// FILE: src/data/blogPosts.js
import { getImagePlaceholder, randomBetween, calculateReadTime } from '../utils/helpers';
import { slugify } from '../utils/formatters';

const posts = [
  {
    title: '10 Modern Architecture Trends Shaping India in 2025',
    category: 'Architecture',
    excerpt: 'Explore the latest architectural movements transforming Indian urban and residential spaces.',
    content: 'Modern architecture in India is experiencing a renaissance. From sustainable materials to smart home integration, architects are reimagining how we live and work. This comprehensive guide explores the top trends including biophilic design, adaptive reuse, and minimalist aesthetics that are defining the future of Indian architecture.',
    author: 'Arjun Sharma',
  },
  {
    title: 'The Ultimate Guide to Interior Design Styles',
    category: 'Interior',
    excerpt: 'A comprehensive overview of popular interior design styles and how to choose the right one for your space.',
    content: 'Choosing an interior design style can be overwhelming. This guide breaks down the most popular styles from Contemporary to Traditional, helping you understand the key characteristics, color palettes, and furniture choices that define each aesthetic.',
    author: 'Priya Patel',
  },
  {
    title: 'Sustainable Architecture: Building Green in India',
    category: 'Sustainability',
    excerpt: 'How Indian architects are pioneering eco-friendly building practices and sustainable design solutions.',
    content: 'Sustainability is no longer optional in architecture. Indian architects are leading the way with innovative green building techniques, renewable materials, and energy-efficient designs that reduce environmental impact while creating beautiful spaces.',
    author: 'Vikram Reddy',
  },
  {
    title: 'Smart Home Technology Integration in Modern Design',
    category: 'Tech',
    excerpt: 'The intersection of technology and design in creating intelligent living spaces.',
    content: 'Smart home technology is revolutionizing interior design. From automated lighting to climate control, learn how to seamlessly integrate technology into your design without compromising aesthetics.',
    author: 'Meera Iyer',
  },
  {
    title: 'Small Space Solutions: Maximizing Limited Square Footage',
    category: 'Interior',
    excerpt: 'Creative strategies for making small apartments feel spacious and functional.',
    content: 'Urban living often means working with limited space. Discover innovative storage solutions, multi-functional furniture, and design tricks that make small spaces feel open, airy, and perfectly suited to modern lifestyles.',
    author: 'Karthik Nair',
  },
];

const blogPosts = posts.map((post, i) => ({
  id: `blog-${i + 1}`,
  slug: slugify(post.title),
  title: post.title,
  category: post.category,
  excerpt: post.excerpt,
  content: post.content,
  coverImage: getImagePlaceholder(1200, 600, `blog-${i + 1}`),
  author: post.author,
  authorAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(post.author)}&background=2F80ED&color=fff`,
  readTime: calculateReadTime(post.content),
  publishedAt: new Date(2024, randomBetween(0, 11), randomBetween(1, 28)).toISOString(),
  views: randomBetween(500, 5000),
  likes: randomBetween(50, 500),
}));

// Add more posts programmatically to reach 20
const additionalTopics = [
  { title: 'Vastu Shastra in Contemporary Architecture', category: 'Architecture' },
  { title: 'Color Psychology in Interior Design', category: 'Interior' },
  { title: 'The Rise of Co-working Spaces in India', category: 'Business' },
  { title: 'Luxury vs. Affordable: Design on Any Budget', category: 'Business' },
  { title: 'Heritage Conservation and Modern Adaptation', category: 'Architecture' },
  { title: 'Biophilic Design: Bringing Nature Indoors', category: 'Sustainability' },
  { title: 'The Future of Modular Construction', category: 'Tech' },
  { title: 'Lighting Design: The Unsung Hero of Interiors', category: 'Interior' },
  { title: 'Urban Planning Challenges in Indian Metros', category: 'Architecture' },
  { title: 'Material Trends: What\'s Hot in 2025', category: 'Interior' },
];

additionalTopics.forEach((topic, i) => {
  blogPosts.push({
    id: `blog-${posts.length + i + 1}`,
    slug: slugify(topic.title),
    title: topic.title,
    category: topic.category,
    excerpt: `An insightful exploration of ${topic.title.toLowerCase()} and its impact on modern design practices.`,
    content: `Detailed analysis and expert insights on ${topic.title.toLowerCase()}. This article covers key trends, best practices, and real-world examples from leading professionals in the field.`,
    coverImage: getImagePlaceholder(1200, 600, `blog-${posts.length + i + 1}`),
    author: ['Arjun Sharma', 'Priya Patel', 'Vikram Reddy'][i % 3],
    authorAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(['Arjun Sharma', 'Priya Patel', 'Vikram Reddy'][i % 3])}&background=2F80ED&color=fff`,
    readTime: randomBetween(4, 10),
    publishedAt: new Date(2024, randomBetween(0, 11), randomBetween(1, 28)).toISOString(),
    views: randomBetween(500, 5000),
    likes: randomBetween(50, 500),
  });
});

export default blogPosts;
