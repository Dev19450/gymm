import { create } from 'zustand';

export type UserRole = 'guest' | 'member' | 'trainer' | 'owner';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  goal?: string;
  specialization?: string;
  membershipPlan?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface AppState {
  // Trainer Booking Modal State
  isBookingOpen: boolean;
  selectedTrainer: any | null;
  
  // App Notifications & Actions
  notifications: Notification[];
  
  // Methods
  openBookingModal: (trainer: any) => void;
  closeBookingModal: () => void;
  addNotification: (title: string, message: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isBookingOpen: false,
  selectedTrainer: null,
  notifications: [
    { id: '1', title: 'Welcome to Absolute Fitness', message: 'Explore our programs and premium facilities.', time: '2 mins ago', read: false },
    { id: '2', title: 'Personal Training', message: 'Book your free coaching assessment in New Ranip.', time: '1 hour ago', read: false },
  ],

  openBookingModal: (trainer) => set({ isBookingOpen: true, selectedTrainer: trainer }),
  closeBookingModal: () => set({ isBookingOpen: false, selectedTrainer: null }),
  
  addNotification: (title, message) => set((state) => ({
    notifications: [
      { id: Date.now().toString(), title, message, time: 'Just now', read: false },
      ...state.notifications
    ]
  }))
}));
