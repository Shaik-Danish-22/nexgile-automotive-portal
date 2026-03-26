
"use client";

import { create } from 'zustand';

export type UserRole = 'Admin' | 'Sales Manager' | 'Service Manager';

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

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone: string;
  history: string;
  loyalty: 'Gold' | 'Silver' | 'Platinum';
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

export type Part = {
  id: string;
  name: string;
  stock: number;
  price: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
};

export type Deal = {
  id: string;
  customerName: string;
  vehicleName: string;
  value: number;
  date: string;
  status: 'Draft' | 'Sent' | 'Completed';
};

export type ActivityEntry = {
  id: string;
  type: 'deal' | 'quote' | 'lead' | 'service';
  title: string;
  description: string;
  timestamp: string;
};

interface AppState {
  role: UserRole;
  inventory: Vehicle[];
  leads: Lead[];
  customers: Customer[];
  appointments: Appointment[];
  parts: Part[];
  deals: Deal[];
  activityLog: ActivityEntry[];
  activeDealsCount: number;
  
  // App Actions
  setRole: (role: UserRole) => void;
  addActivity: (entry: Omit<ActivityEntry, 'id' | 'timestamp'>) => void;
  
  // Inventory Actions
  addVehicle: (vehicle: Omit<Vehicle, 'id'>) => void;
  updateVehicleStatus: (id: string, status: Vehicle['status']) => void;
  removeVehicle: (id: string) => void;
  
  // Sales & Lead Actions
  addLead: (lead: Omit<Lead, 'id' | 'time'>) => void;
  removeLead: (id: string) => void;
  updateLeadStatus: (id: string, status: Lead['status']) => void;
  
  // Deal Actions
  createDeal: (deal: Omit<Deal, 'id' | 'date' | 'status'>) => void;
  removeDeal: (id: string) => void;
  
  // Customer Actions
  addCustomer: (customer: Omit<Customer, 'id'>) => void;
  removeCustomer: (id: string) => void;

  // Service Actions
  addAppointment: (appt: Omit<Appointment, 'id'>) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  removeAppointment: (id: string) => void;
  orderPart: (id: string, quantity: number) => void;
}

export const useStore = create<AppState>((set) => ({
  role: 'Admin',
  inventory: [
    {
      id: 'v1',
      name: 'Tesla Model 3',
      price: '$42,000',
      numericPrice: 42000,
      status: 'Available',
      type: 'Electric',
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800&h=600",
      hint: 'Tesla',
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
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800&h=600",
      hint: 'BMW',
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
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800&h=600",
      hint: 'Porsche',
      rating: 5.0,
      insights: "Exclusive Stock",
      desc: "Shark Blue GT3 configuration with carbon fiber interior and manual transmission."
    },
    {
      id: 'v4',
      name: 'Mercedes S-Class',
      price: '$110,000',
      numericPrice: 110000,
      status: 'Available',
      type: 'Luxury Sedan',
      image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800&h=600",
      hint: 'Mercedes',
      rating: 4.9,
      insights: "Premium Client Target",
      desc: "The pinnacle of automotive luxury with advanced air suspension and executive rear seating."
    }
  ],
  leads: [
    { id: 'L1', name: 'James Thompson', interest: 'Tesla Model 3', source: 'Web Referral', status: 'Hot', time: '2m ago' },
    { id: 'L2', name: 'Elena Rodriguez', interest: 'BMW X5', source: 'Walk-in', status: 'Negotiating', time: '15m ago' },
  ],
  customers: [
    { id: 'C1', name: 'Alexander Volkov', email: 'a.volkov@example.com', phone: '555-0123', history: 'Purchased Model S (2022)', loyalty: 'Platinum' },
    { id: 'C2', name: 'Sarah Chen', email: 's.chen@example.com', phone: '555-0124', history: 'Service frequent', loyalty: 'Gold' },
  ],
  appointments: [
    { id: 'A1', time: '10:00 AM', customer: 'David Smith', service: 'Oil Change', status: 'In Progress', vehicle: 'Tesla Model 3', diagnostic: "P0300 - Random Misfire Detected, Battery efficiency 94%, brake pad wear 20%." },
    { id: 'A2', time: '12:30 PM', customer: 'Mary Jane', service: 'Engine Check', status: 'Pending', vehicle: 'BMW X5', diagnostic: "Check engine light illuminated. O2 sensor voltage low." },
  ],
  parts: [
    { id: 'P1', name: 'Brake Pads', stock: 24, price: '$85.00', status: 'In Stock' },
    { id: 'P2', name: 'Oil Filters', stock: 12, price: '$15.00', status: 'Low Stock' },
    { id: 'P3', name: 'Headlight Bulb', stock: 0, price: '$45.00', status: 'Out of Stock' },
  ],
  deals: [],
  activityLog: [
    { id: 'act1', type: 'lead', title: 'New Lead: James Thompson', description: 'Interested in Tesla Model 3', timestamp: '2m ago' },
    { id: 'act2', type: 'service', title: 'Service Check-in', description: 'David Smith arriving for Oil Change', timestamp: '1h ago' },
  ],
  activeDealsCount: 0,

  setRole: (role) => set({ role }),

  addActivity: (entry) => set((state) => ({
    activityLog: [{ ...entry, id: `act-${Date.now()}`, timestamp: 'Just now' }, ...state.activityLog].slice(0, 50)
  })),

  addVehicle: (vehicle) => set((state) => {
    const newVehicle = { ...vehicle, id: `v-${Date.now()}` };
    state.addActivity({
      type: 'deal',
      title: 'Inventory Updated',
      description: `New vehicle added: ${newVehicle.name}`
    });
    return { inventory: [...state.inventory, newVehicle] };
  }),
  
  updateVehicleStatus: (id, status) => set((state) => ({
    inventory: state.inventory.map(v => v.id === id ? { ...v, status } : v)
  })),

  removeVehicle: (id) => set((state) => ({
    inventory: state.inventory.filter(v => v.id !== id)
  })),

  addLead: (lead) => set((state) => {
    const newLead = { ...lead, id: `l-${Date.now()}`, time: 'Just now' };
    state.addActivity({
      type: 'lead',
      title: 'Lead Captured',
      description: `${newLead.name} expressed interest in ${newLead.interest}`
    });
    return { leads: [...state.leads, newLead] };
  }),

  removeLead: (id) => set((state) => ({
    leads: state.leads.filter(l => l.id !== id)
  })),

  updateLeadStatus: (id, status) => set((state) => {
    const lead = state.leads.find(l => l.id === id);
    if (lead) {
      state.addActivity({
        type: 'lead',
        title: 'Lead Status Updated',
        description: `${lead.name} moved to ${status}`
      });
    }
    return {
      leads: state.leads.map(l => l.id === id ? { ...l, status } : l)
    };
  }),

  createDeal: (deal) => set((state) => {
    const newDeal = { ...deal, id: `d-${Date.now()}`, date: new Date().toLocaleDateString(), status: 'Draft' };
    state.addActivity({
      type: 'deal',
      title: 'Deal Desk Initialized',
      description: `New deal workspace for ${deal.customerName} - ${deal.vehicleName}`
    });
    return {
      deals: [...state.deals, newDeal],
      activeDealsCount: state.activeDealsCount + 1
    };
  }),

  removeDeal: (id) => set((state) => ({
    deals: state.deals.filter(d => d.id !== id),
    activeDealsCount: Math.max(0, state.activeDealsCount - 1)
  })),

  addCustomer: (customer) => set((state) => ({
    customers: [...state.customers, { ...customer, id: `c-${Date.now()}` }]
  })),

  removeCustomer: (id) => set((state) => ({
    customers: state.customers.filter(c => c.id !== id)
  })),

  addAppointment: (appt) => set((state) => {
    const newAppt = { ...appt, id: `a-${Date.now()}` };
    state.addActivity({
      type: 'service',
      title: 'Service Booked',
      description: `${newAppt.customer} scheduled ${newAppt.service}`
    });
    return { appointments: [...state.appointments, newAppt] };
  }),

  updateAppointmentStatus: (id, status) => set((state) => ({
    appointments: state.appointments.map(a => a.id === id ? { ...a, status } : a)
  })),

  removeAppointment: (id) => set((state) => ({
    appointments: state.appointments.filter(a => a.id !== id)
  })),

  orderPart: (id, quantity) => set((state) => ({
    parts: state.parts.map(p => {
      if (p.id === id) {
        const newStock = p.stock + quantity;
        return { 
          ...p, 
          stock: newStock, 
          status: newStock > 10 ? 'In Stock' : newStock > 0 ? 'Low Stock' : 'Out of Stock' 
        };
      }
      return p;
    })
  })),
}));
