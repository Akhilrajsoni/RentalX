import { Asset, User } from '../types';

export const mockUsers: Record<string, User> = {
  u1: {
    id: 'u1',
    name: 'Eleanor Shellstrop',
    avatar: 'https://i.pravatar.cc/150?u=u1',
    trustRank: 98,
    verified: true,
  },
  u2: {
    id: 'u2',
    name: 'Chidi Anagonye',
    avatar: 'https://i.pravatar.cc/150?u=u2',
    trustRank: 95,
    verified: true,
  },
  u3: {
    id: 'u3',
    name: 'Jason Mendoza',
    avatar: 'https://i.pravatar.cc/150?u=u3',
    trustRank: 82,
    verified: false,
  }
};

export const mockAssets: Asset[] = [
  {
    id: 'a1',
    ownerId: 'u1',
    owner: mockUsers['u1'],
    title: 'Luxury Downtown Loft - Cinematic Views',
    description: 'Breathtaking 2-bedroom loft in the heart of the city. Floor-to-ceiling windows, smart home integration, and a private balcony. Perfect for photo shoots or executive stays.',
    primaryCategory: 'Space',
    costPerUnit: 12000,
    unitType: 'day',
    location: 'Downtown Bengaluru',
    imageUrls: [
      'https://images.unsplash.com/photo-1502672260266-1c1e5240980c?auto=format&fit=crop&w=800&q=80',
    ],
    metadata: [
      { key: 'Bedrooms', value: '2' },
      { key: 'Bathrooms', value: '2' },
      { key: 'Square Footage', value: '1,500 sqft' }
    ],
    rating: 4.9,
    reviews: 124,
    featured: true
  },
  {
    id: 'a2',
    ownerId: 'u2',
    owner: mockUsers['u2'],
    title: 'Sony A7S III + 24-70mm GM Lens Kit',
    description: 'Complete production kit ready for your next shoot. Includes 3 batteries, 2x 160GB CFexpress Type A cards, and a robust carrying case.',
    primaryCategory: 'Tech',
    costPerUnit: 4500,
    unitType: 'day',
    location: 'Indiranagar, Bengaluru',
    imageUrls: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    ],
    metadata: [
      { key: 'Resolution', value: '4K 120fps' },
      { key: 'Sensor', value: 'Full Frame' },
      { key: 'Lens', value: 'FE 24-70mm F2.8 GM' }
    ],
    rating: 4.8,
    reviews: 56,
    featured: true
  },
  {
    id: 'a3',
    ownerId: 'u3',
    owner: mockUsers['u3'],
    title: 'Tesla Model 3 Dual Motor (Long Range)',
    description: 'Experience the future of driving. Fully charged on delivery. Perfect for weekend getaways or impressive client meetings.',
    primaryCategory: 'Vehicle',
    costPerUnit: 8000,
    unitType: 'day',
    location: 'Koramangala, Bengaluru',
    imageUrls: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80',
    ],
    metadata: [
      { key: 'Range', value: '358 miles' },
      { key: '0-60', value: '4.2s' },
      { key: 'Seats', value: '5' }
    ],
    rating: 4.7,
    reviews: 89,
    featured: false
  },
  {
    id: 'a4',
    ownerId: 'u1',
    owner: mockUsers['u1'],
    title: 'Heavy Duty Makita Jackhammer',
    description: 'Professional grade demolition hammer for concrete breaking. Includes various chisel bits.',
    primaryCategory: 'Utility',
    costPerUnit: 1500,
    unitType: 'day',
    location: 'Whitefield, Bengaluru',
    imageUrls: [
      'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?auto=format&fit=crop&w=800&q=80',
    ],
    metadata: [
      { key: 'Power', value: '1500W' },
      { key: 'Impact Energy', value: '25 Joules' },
    ],
    rating: 4.5,
    reviews: 22,
    featured: false
  }
];
