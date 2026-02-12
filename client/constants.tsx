
import { Category, Provider, Review } from './types';

export const SUB_CITIES = ['Bole', 'Arada', 'Kirkos', 'Yeka', 'Nifas Silk-Lafto', 'Akaki Kality', 'Lideta', 'Kolfe Keranio', 'Gullele', 'Addis Ketema'];

export const CATEGORIES: Category[] = [
  { id: 'plumbing', name: 'Plumbing', icon: 'plumbing', prosCount: 120 },
  { id: 'electrical', name: 'Electrical', icon: 'electrical_services', prosCount: 85 },
  { id: 'cleaning', name: 'Cleaning', icon: 'cleaning_services', prosCount: 200 },
  { id: 'tutoring', name: 'Tutoring', icon: 'school', prosCount: 150 },
  { id: 'it_support', name: 'IT Support', icon: 'computer', prosCount: 60 },
  { id: 'moving', name: 'Moving', icon: 'local_shipping', prosCount: 45 },
];

export const MOCK_PROVIDERS: Provider[] = [
  {
    id: '1',
    name: 'Abebe Tadesse',
    category: 'Plumbing',
    rating: 4.9,
    reviewsCount: 128,
    location: 'Bole, Addis Ababa',
    pricePerHour: 600,
    experience: '8+ Years',
    description: 'Certified master plumber and electrician specializing in high-end residential repairs and industrial maintenance.',
    verified: true,
    topRated: true,
    avatar: 'https://picsum.photos/seed/abebe/200/200',
    projectsCompleted: 324,
    skills: ['Plumbing', 'Electrical', 'Home Maintenance']
  },
  {
    id: '2',
    name: 'Martha Alemu',
    category: 'Tutoring',
    rating: 5.0,
    reviewsCount: 94,
    location: 'Arada, Addis Ababa',
    pricePerHour: 550,
    experience: '5+ Years',
    description: 'Senior Math Tutor specialized in high school and university level mathematics. Helped 100+ students excel.',
    verified: true,
    topRated: true,
    avatar: 'https://picsum.photos/seed/martha/200/200',
    projectsCompleted: 156,
    skills: ['Math', 'Physics', 'Calculus']
  },
  {
    id: '3',
    name: 'Dawit Kebede',
    category: 'Electrical',
    rating: 4.8,
    reviewsCount: 210,
    location: 'Kirkos, Addis Ababa',
    pricePerHour: 450,
    experience: '10+ Years',
    description: 'Expert in residential wiring and smart home installations. Reliable and efficient service guaranteed.',
    verified: true,
    topRated: false,
    avatar: 'https://picsum.photos/seed/dawit/200/200',
    projectsCompleted: 412,
    skills: ['Wiring', 'Smart Home', 'Repair']
  },
  {
    id: '4',
    name: 'CleanExpress Addis',
    category: 'Cleaning',
    rating: 4.7,
    reviewsCount: 150,
    location: 'Sarbet, Addis Ababa',
    pricePerHour: 300,
    experience: '3+ Years',
    description: 'Reliable deep cleaning for apartments and commercial offices. Professional equipment provided.',
    verified: true,
    topRated: false,
    avatar: 'https://picsum.photos/seed/clean/200/200',
    projectsCompleted: 500,
    skills: ['Deep Cleaning', 'Office Cleaning', 'Upholstery']
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Mulugeta D.',
    initials: 'MD',
    rating: 5,
    date: '2 days ago',
    comment: 'Abebe was very professional. He fixed our water heater in CMC within an hour. Highly recommended!'
  },
  {
    id: 'r2',
    author: 'Selam T.',
    initials: 'ST',
    rating: 4,
    date: '1 week ago',
    comment: 'Excellent electrical work. He explained everything clearly and the price was fair.'
  }
];
