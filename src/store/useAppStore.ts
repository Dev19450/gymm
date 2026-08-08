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

interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

interface AppState {
  // Navigation & Role State
  userRole: UserRole;
  currentUser: User | null;
  
  // Auth Modal State
  isAuthOpen: boolean;
  authMode: 'login' | 'signup';
  selectedSignUpRole: 'member' | 'trainer' | 'owner';
  
  // Trainer Booking Modal State
  isBookingOpen: boolean;
  selectedTrainer: any | null;
  
  // Dashboard Tab Navigation
  activeDashboardTab: string;
  
  // App Notifications & Actions
  notifications: Notification[];
  
  // Methods
  setUserRole: (role: UserRole) => void;
  setCurrentUser: (user: User | null) => void;
  openAuth: (mode?: 'login' | 'signup', role?: 'member' | 'trainer' | 'owner') => void;
  closeAuth: () => void;
  setAuthMode: (mode: 'login' | 'signup') => void;
  setSignUpRole: (role: 'member' | 'trainer' | 'owner') => void;
  openBookingModal: (trainer: any) => void;
  closeBookingModal: () => void;
  setDashboardTab: (tab: string) => void;
  addNotification: (title: string, message: string) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  userRole: 'guest',
  currentUser: null,
  isAuthOpen: false,
  authMode: 'login',
  selectedSignUpRole: 'member',
  isBookingOpen: false,
  selectedTrainer: null,
  activeDashboardTab: 'dashboard',
  notifications: [
    { id: '1', title: 'Welcome to Absolute Fitness', message: 'Your 7-day trial pass is active.', time: '2 mins ago', read: false },
    { id: '2', title: 'Workout Reminder', message: 'Leg Day session scheduled at 5:00 PM.', time: '1 hour ago', read: false },
  ],

  setUserRole: (role) => set({ userRole: role }),
  setCurrentUser: (user) => set({ currentUser: user, userRole: user ? user.role : 'guest' }),
  
  openAuth: (mode = 'login', role = 'member') => 
    set({ isAuthOpen: true, authMode: mode, selectedSignUpRole: role }),
    
  closeAuth: () => set({ isAuthOpen: false }),
  setAuthMode: (mode) => set({ authMode: mode }),
  setSignUpRole: (role) => set({ selectedSignUpRole: role }),
  
  openBookingModal: (trainer) => set({ isBookingOpen: true, selectedTrainer: trainer }),
  closeBookingModal: () => set({ isBookingOpen: false, selectedTrainer: null }),
  
  setDashboardTab: (tab) => set({ activeDashboardTab: tab }),
  
  addNotification: (title, message) => set((state) => ({
    notifications: [
      { id: Date.now().toString(), title, message, time: 'Just now', read: false },
      ...state.notifications
    ]
  })),

  logout: () => set({
    userRole: 'guest',
    currentUser: null,
    activeDashboardTab: 'dashboard'
  })
}));
