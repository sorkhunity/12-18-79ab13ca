export interface Character {
  id: string;
  title: string;
  style: 'anime' | 'game' | 'fantasy' | 'cyberpunk' | 'pixel';
  prompt: string;
  imageUrl: string;
  author: string;
  downloads: number;
  created_at?: string;
  updated_at?: string;
}

export interface Course {
  id: string;
  title: string;
  category: 'graphics' | 'rigging' | 'animation' | 'concept';
  level: 'مبتدی' | 'متوسط' | 'پیشرفته';
  instructor: string;
  duration: string;
  studentsCount: number;
  image: string;
  description: string;
  created_at?: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number; // in Toman
  priceFormatted: string;
  features: string[];
  popular?: boolean;
}

export interface Order {
  id: string;
  userName: string;
  userEmail: string;
  planName: string;
  price: number;
  status: 'pending' | 'approved' | 'rejected';
  date: string;
  note?: string;
  created_at?: string;
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: string;
  role: 'owner' | 'member';
  status: 'active' | 'suspended';
  profile?: {
    interest?: string;
    level?: string;
  };
  created_at?: string;
}

export type TabType = 'home' | 'ai-studio' | 'learning' | 'pricing' | 'admin';
export type User = AppUser;
