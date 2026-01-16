import React from 'react';

export type UserType = 'individual' | 'business';

export interface User {
  id: string;
  name: string;
  type: UserType;
  address: string;
  avatar?: string;
  impactScore: number;
}

export interface WasteCategory {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface PickupSchedule {
  id: string;
  date: Date;
  timeSlot: string;
  categories: string[]; // IDs of waste categories
  status: 'scheduled' | 'completed' | 'cancelled' | 'in-progress';
  estimatedWeight: number; // in kg
  notes?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  unlocked: boolean;
  progress: number; // percentage 0-100
  threshold: string; // e.g. "100kg"
}

export interface ImpactStats {
  totalWasteCollected: number; // kg
  co2Saved: number; // kg
  energyGenerated: number; // kWh
  landfillDiverted: number; // kg
  treesSaved: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}