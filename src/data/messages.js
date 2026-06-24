// FILE: src/data/messages.js
import { randomBetween, randomFromArray, getAvatarPlaceholder } from '../utils/helpers';

const messageTexts = [
  'Hi! I saw your profile and I\'m interested in discussing my project.',
  'Thank you for reaching out! I\'d love to learn more about your requirements.',
  'Could you share some reference images for the style you\'re looking for?',
  'Sure! I\'ll send some inspiration boards shortly.',
  'I\'ve reviewed the project brief. Let me prepare a preliminary proposal.',
  'That sounds great! What would be the estimated timeline?',
  'Based on the scope, I\'d estimate about 3-4 months for completion.',
  'What would be a good time for a site visit?',
  'How about this Saturday at 11 AM?',
  'Perfect! I\'ll be there. Please share the address.',
  'I\'ve attached the initial floor plan for your review.',
  'The floor plan looks amazing! Just a few minor adjustments needed.',
  'I\'ll incorporate those changes and send the revised version tomorrow.',
  'Looking forward to seeing it. Thanks for the quick turnaround!',
  'Here\'s the updated design with the material palette.',
  'Love the color choices! The marble option looks luxurious.',
  'Great! Let me prepare the final quotation.',
  'Can we schedule a video call to discuss the budget breakdown?',
  'Of course! How about tomorrow at 3 PM?',
  'Works for me! I\'ll send the meeting link.',
  'The 3D renders are ready. What do you think?',
  'Absolutely stunning! This is exactly what we envisioned.',
  'I\'m glad you like it. Shall we proceed to the execution phase?',
  'Yes, let\'s move forward. What are the next steps?',
  'I\'ll prepare the contract and milestone schedule.',
];

const professionalNames = [
  'Arjun Sharma', 'Priya Patel', 'Rahul Kumar', 'Ananya Reddy', 'Vikram Iyer',
  'Meera Nair', 'Karthik Singh', 'Divya Gupta', 'Rohan Mehta', 'Sneha Desai',
  'Aditya Chatterjee', 'Kavya Krishnan', 'Siddharth Malhotra', 'Nisha Kapoor', 'Akash Agarwal',
];

const generateConversation = (id) => {
  const proName = randomFromArray(professionalNames);
  const proId = Math.random() > 0.5 ? `arch-${randomBetween(1, 50)}` : `des-${randomBetween(1, 50)}`;
  const numMessages = randomBetween(5, 20);
  const startTime = Date.now() - randomBetween(1, 30) * 86400000;

  const messages = Array.from({ length: numMessages }, (_, i) => {
    const isSentByClient = i % 2 === 0;
    return {
      id: `msg-${id}-${i}`,
      text: messageTexts[i % messageTexts.length],
      senderId: isSentByClient ? `client-1` : proId,
      senderName: isSentByClient ? 'You' : proName,
      timestamp: new Date(startTime + i * randomBetween(300000, 7200000)).toISOString(),
      read: i < numMessages - randomBetween(0, 3),
    };
  });

  const lastMessage = messages[messages.length - 1];
  const unreadCount = messages.filter(m => !m.read && m.senderId !== 'client-1').length;

  return {
    id: `conv-${id}`,
    participantId: proId,
    participantName: proName,
    participantAvatar: getAvatarPlaceholder(proName),
    participantType: Math.random() > 0.5 ? 'architect' : 'designer',
    projectId: `proj-${randomBetween(1, 100)}`,
    projectTitle: randomFromArray([
      'Villa Renovation', '3BHK Interior', 'Office Design',
      'Apartment Makeover', 'Kitchen Redesign', 'Farmhouse Project',
    ]),
    messages,
    lastMessage: lastMessage.text,
    lastMessageTime: lastMessage.timestamp,
    unreadCount,
    isPinned: Math.random() > 0.8,
  };
};

const conversations = Array.from({ length: 15 }, (_, i) => generateConversation(i + 1));

export default conversations;
