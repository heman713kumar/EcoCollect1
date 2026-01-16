import React from 'react';
import { 
  Leaf, 
  Recycle, 
  Battery, 
  Trash2, 
  Zap, 
  Award, 
  TrendingUp, 
  Truck,
  Monitor,
  Box
} from 'lucide-react';
import { WasteCategory, Achievement, ImpactStats } from './types';

export const WASTE_CATEGORIES: WasteCategory[] = [
  {
    id: 'organic',
    name: 'Organic',
    description: 'Food scraps, garden waste, biodegradable items',
    icon: <Leaf className="w-6 h-6" />,
    color: 'bg-green-100 text-green-600 border-green-200'
  },
  {
    id: 'recyclable',
    name: 'Dry Recyclables',
    description: 'Paper, cardboard, clean plastic, glass, metal',
    icon: <Recycle className="w-6 h-6" />,
    color: 'bg-blue-100 text-blue-600 border-blue-200'
  },
  {
    id: 'ewaste',
    name: 'E-Waste',
    description: 'Old electronics, cables, phones, batteries',
    icon: <Monitor className="w-6 h-6" />,
    color: 'bg-purple-100 text-purple-600 border-purple-200'
  },
  {
    id: 'hazardous',
    name: 'Hazardous',
    description: 'Chemicals, paints, light bulbs, medical waste',
    icon: <Battery className="w-6 h-6" />,
    color: 'bg-red-100 text-red-600 border-red-200'
  },
  {
    id: 'bulk',
    name: 'Bulk Items',
    description: 'Furniture, large appliances, mattresses',
    icon: <Box className="w-6 h-6" />,
    color: 'bg-orange-100 text-orange-600 border-orange-200'
  },
  {
    id: 'general',
    name: 'General Waste',
    description: 'Non-recyclable items, hygiene products',
    icon: <Trash2 className="w-6 h-6" />,
    color: 'bg-gray-100 text-gray-600 border-gray-200'
  }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-step',
    title: 'Green Beginner',
    description: 'Completed your first 5 pickups',
    icon: <Leaf className="w-8 h-8 text-emerald-500" />,
    unlocked: true,
    progress: 100,
    threshold: '5 pickups'
  },
  {
    id: 'recycling-pro',
    title: 'Recycling Pro',
    description: 'Diverted 100kg of waste from landfills',
    icon: <Recycle className="w-8 h-8 text-blue-500" />,
    unlocked: true,
    progress: 100,
    threshold: '100kg'
  },
  {
    id: 'energy-saver',
    title: 'Energy Hero',
    description: 'Contributed to 50kWh of energy generation',
    icon: <Zap className="w-8 h-8 text-yellow-500" />,
    unlocked: false,
    progress: 65,
    threshold: '50kWh'
  },
  {
    id: 'heavy-lifter',
    title: 'Heavy Lifter',
    description: 'Recycled 1 Ton of total waste',
    icon: <Award className="w-8 h-8 text-purple-500" />,
    unlocked: false,
    progress: 24,
    threshold: '1000kg'
  }
];

export const INITIAL_STATS: ImpactStats = {
  totalWasteCollected: 245,
  co2Saved: 120,
  energyGenerated: 32,
  landfillDiverted: 180,
  treesSaved: 4
};

export const TIME_SLOTS = [
  "08:00 AM - 10:00 AM",
  "10:00 AM - 12:00 PM",
  "01:00 PM - 03:00 PM",
  "03:00 PM - 05:00 PM",
  "05:00 PM - 07:00 PM"
];