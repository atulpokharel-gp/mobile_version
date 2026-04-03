export type Relationship = 'me' | 'wife' | 'husband' | 'daughter' | 'son' | 'mother' | 'father' | 'other';

export type BodyShape = 'slim' | 'athletic' | 'curvy' | 'broad' | 'petite' | 'plus-size' | 'tall' | 'regular';

export type FitPreference = 'tighter' | 'exact' | 'looser';

export interface FamilyProfile {
  id: string;
  userId: string;
  name: string;
  relationship: Relationship;
  ageGroup: string;
  gender: string;
  height: number; // in cm
  weight: number; // in kg
  bodyShapeHint: BodyShape;
  clothingSizes: {
    top?: string;
    bottom?: string;
    dress?: string;
  };
  shoeSize?: string;
  fitPreference: FitPreference;
  stylePreference: string[];
  favoriteBrands: string[];
  favoriteColors: string[];
  dislikedColors: string[];
  photos: {
    face?: string;
    fullBody?: string;
    sideView?: string;
  };
  measurements?: BodyMeasurements;
  createdAt: number;
}

export interface BodyMeasurements {
  shoulderWidth: number;
  chest: number;
  waist: number;
  hip: number;
  inseam: number;
  armLength: number;
  neck: number;
  isConfirmed: boolean;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  currency: string;
  imageUrl: string;
  storeUrl: string;
  colors: string[];
  sizes: string[];
  description: string;
  fitScore?: number;
  colorMatchScore?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}
