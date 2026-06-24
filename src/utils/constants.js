// FILE: src/utils/constants.js

export const USER_ROLES = {
  CLIENT: 'client',
  ARCHITECT: 'architect',
  DESIGNER: 'designer',
  FIRM: 'firm',
  ADMIN: 'admin',
};

export const PROFESSIONAL_TYPES = {
  ARCHITECT: 'architect',
  DESIGNER: 'designer',
  FIRM: 'firm',
};

export const PROJECT_TYPES = {
  RESIDENTIAL: 'Residential',
  COMMERCIAL: 'Commercial',
  LUXURY: 'Luxury',
  RENOVATION: 'Renovation',
  LANDSCAPE: 'Landscape',
  HOSPITALITY: 'Hospitality',
};

export const DESIGN_STYLES = {
  MODERN: 'Modern',
  MINIMALIST: 'Minimalist',
  CONTEMPORARY: 'Contemporary',
  TRADITIONAL: 'Traditional',
  INDUSTRIAL: 'Industrial',
  SCANDINAVIAN: 'Scandinavian',
  BOHEMIAN: 'Bohemian',
  MEDITERRANEAN: 'Mediterranean',
  RUSTIC: 'Rustic',
  ECLECTIC: 'Eclectic',
  SUSTAINABLE: 'Sustainable',
};

export const PROJECT_STATUS = {
  DRAFT: 'draft',
  ACTIVE: 'active',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const AVAILABILITY_STATUS = {
  AVAILABLE: 'Available Now',
  IN_TWO_WEEKS: 'In 2 weeks',
  BUSY: 'Busy',
};

export const INDIAN_CITIES = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Surat',
  'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane',
  'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
  'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad',
  'Meerut', 'Rajkot', 'Kalyan-Dombivali', 'Vasai-Virar', 'Varanasi',
  'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai',
  'Allahabad', 'Ranchi', 'Howrah', 'Coimbatore', 'Jabalpur',
  'Gwalior', 'Vijayawada', 'Jodhpur', 'Madurai', 'Raipur',
  'Kota', 'Guwahati', 'Chandigarh', 'Solapur', 'Hubli-Dharwad',
];

export const INDIAN_STATES = [
  'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Uttar Pradesh',
  'Gujarat', 'Rajasthan', 'West Bengal', 'Telangana', 'Kerala',
  'Madhya Pradesh', 'Punjab', 'Haryana', 'Bihar', 'Odisha',
  'Assam', 'Jharkhand', 'Uttarakhand', 'Himachal Pradesh', 'Goa',
];

export const SPECIALIZATIONS = {
  ARCHITECTS: [
    'Residential Architecture',
    'Commercial Architecture',
    'Landscape Architecture',
    'Urban Planning',
    'Sustainable Design',
    'Heritage Conservation',
    'Interior Architecture',
    '3D Visualization',
    'Vastu Consultation',
    'Green Building Design',
  ],
  DESIGNERS: [
    'Residential Interiors',
    'Commercial Interiors',
    'Kitchen Design',
    'Bathroom Design',
    'Furniture Design',
    'Lighting Design',
    'Space Planning',
    'Color Consultation',
    '3D Rendering',
    'Vastu Interiors',
  ],
};

export const SOFTWARE_SKILLS = [
  'AutoCAD',
  'SketchUp',
  'Revit',
  '3ds Max',
  'V-Ray',
  'Rhino',
  'Lumion',
  'Photoshop',
  'Illustrator',
  'ArchiCAD',
  'Enscape',
  'Blender',
];

export const NOTIFICATION_TYPES = {
  MESSAGE: 'message',
  BOOKING: 'booking',
  PROJECT: 'project',
  OFFER: 'offer',
  SYSTEM: 'system',
};

export const BOOKING_MODES = {
  VIDEO: 'Video Call',
  PHONE: 'Phone Call',
  IN_PERSON: 'In-Person',
};

export const PRICING_TIERS = {
  FREE: {
    name: 'Free',
    price: 0,
    features: [
      '3 project applications per month',
      'Basic profile listing',
      'Client messaging',
      'Portfolio showcase (5 projects)',
      'Email support',
    ],
    limitations: [
      'No featured listing',
      'No analytics',
      'No priority support',
    ],
  },
  PROFESSIONAL: {
    name: 'Professional',
    price: 999,
    features: [
      'Unlimited project applications',
      'Featured profile listing',
      'Advanced analytics dashboard',
      'Unlimited portfolio projects',
      'Priority support',
      'Verification badge',
      'Custom profile URL',
      'Remove ArchConnect branding',
    ],
  },
  ENTERPRISE: {
    name: 'Enterprise',
    price: 2999,
    features: [
      'Everything in Professional',
      'Multi-member team account',
      'White-label options',
      'API access',
      'Dedicated account manager',
      'Custom integrations',
      'Advanced team analytics',
      'Priority project matching',
    ],
  },
};
