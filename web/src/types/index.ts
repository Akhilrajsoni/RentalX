export type Category = 'Space' | 'Vehicle' | 'Tech' | 'Utility';

export interface User {
  id: string;
  name: string;
  avatar: string;
  trustRank: number;
  verified: boolean;
}

export interface AssetMetadata {
  key: string;
  value: string;
}

export interface Asset {
  id: string;
  ownerId: string;
  owner?: User;
  title: string;
  description: string;
  primaryCategory: Category;
  costPerUnit: number; // Daily rate
  unitType: 'day' | 'week' | 'month' | 'hour';
  location: string;
  imageUrls: string[];
  metadata: AssetMetadata[];
  rating: number;
  reviews: number;
  featured?: boolean;
}
