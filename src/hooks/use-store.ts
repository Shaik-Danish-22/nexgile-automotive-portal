
"use client";

import { create } from 'zustand';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type Vehicle = {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  status: 'Available' | 'Incoming' | 'Reserved' | 'Sold';
  type: string;
  image: string;
  hint: string;
  rating: number;
  insights: string;
  desc: string;
};

export type Lead = {
  id: string;
  name: string;
  interest: string;
  source: string;
  status: 'Hot' | 'Warm' | 'Cold' | 'Negotiating';
  time: string;
};

export type Appointment = {
  id: string;
  time: string;
  customer: string;
  service: string;
  status: 'Pending' | 'In Progress' | 'Ready';
  vehicle: string;
  diagnostic: string;
};

interface AppState {
  inventory: Vehicle[];
  leads: Lead[];
  appointments: Appointment[];
  activeDealsCount: number;
  
  // Inventory Actions
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  updateVehicleStatus: (id: string, status: Vehicle['status']) => void;
  removeVehicle: (id: string) => void;
  
  // Sales Actions
  addLead: (lead: Omit<Lead, 'id'>) => void;
  addToDeal: () => void;
  
  // Service Actions
  addAppointment: (appt: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
}

export const useStore = create<AppState>((set) => ({
  inventory: [
    {
      id: 'v1',
      name: 'Tesla Model 3',
      price: '$42,000',
      numericPrice: 42000,
      status: 'Available',
      type: 'Electric',
      image: PlaceHolderImages.find(img => img.id === 'tesla-m3')?.imageUrl || '',
      hint: PlaceHolderImages.find(img => img.id === 'tesla-m3')?.imageHint || 'Tesla',
      rating: 4.9,
      insights: "High Demand",
      desc: "Long range battery, premium audio, and full self-driving capability enabled."
    },
    {
      id: 'v2',
      name: 'BMW X5',
      price: '$65,000',
      numericPrice: 65000,
      status: 'Incoming',
      type: 'Luxury SUV',
      image: PlaceHolderImages.find(img => img.id === 'bmw-x5')?.imageUrl || '',
      hint: PlaceHolderImages.find(img => img.id === 'bmw-x5')?.imageHint || 'BMW',
      rating: 4.8,
      insights: "Margin Opportunity",
      desc: "xDrive40i with M Sport package and executive executive trim."
    },
    {
      id: 'v3',
      name: 'Porsche 911',
      price: '$112,000',
      numericPrice: 112000,
      status: 'Reserved',
      type: 'Sports',
      image: PlaceHolderImages.find(img => img.id === 'porsche-911')?.imageUrl || '',
      hint: PlaceHolderImages.find(img => img.id === 'porsche-911')?.imageHint || 'Porsche',
      rating: 5.0,
      insights: "Exclusive Stock",
      desc: "Shark Blue GT3 configuration with carbon fiber interior and manual transmission."
    }
  ],
  leads: [
    { id: 'L1', name: 'James Thompson', interest: 'Tesla Model 3', source: 'Web Referral', status: 'Hot', time: '2m ago' },
    { id: 'L2', name: 'Elena Rodriguez', interest: 'BMW X5', source: 'Walk-in', status: 'Negotiating', time: '15m ago' },
  ],
  appointments: [
    { id: 'A1', time: '10:00 AM', customer: 'David Smith', service: 'Oil Change', status: 'In Progress', vehicle: 'Tesla Model 3', diagnostic: "Battery efficiency 94%, brake pad wear 20%." },
    { id: 'A2', time: '12:30 PM', customer: 'Mary Jane', service: 'Engine Check', status: 'Pending', vehicle: 'BMW X5', diagnostic: "Check engine light illuminated. O2 sensor voltage low." },
  ],
  activeDealsCount: 12,

  addVehicle: (vehicle) => set((state) => ({ 
    inventory: [...state.inventory, { ...vehicle, id: Math.random().toString(36).substr(2, 9) }] 
  })),
  
  updateVehicleStatus: (id, status) => set((state) => ({
    inventory: state.inventory.map(v => v.id === id ? { ...v, status } : v)
  })),

  removeVehicle: (id) => set((state) => ({
    inventory: state.inventory.filter(v => v.id !== id)
  })),

  addLead: (lead) => set((state) => ({
    leads: [...state.leads, { ...lead, id: Math.random().toString(36).substr(2, 9) }]
  })),

  addToDeal: () => set((state) => ({ activeDealsCount: state.activeDealsCount + 1 })),

  addAppointment: (appt) => set((state) => ({
    appointments: [...state.appointments, { ...appt, id: Math.random().toString(36).substr(2, 9) }]
  })),

  updateAppointmentStatus: (id, status) => set((state) => ({
    appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
  })),
}));
