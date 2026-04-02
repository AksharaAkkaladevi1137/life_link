import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      userType: null,
      setUser: (uid, type) => set({ user: uid, userType: type }),
      logout: () => {
        set({ user: null, userType: null });
        localStorage.removeItem('userType');
      },
    }),
    {
      name: 'lifelink-auth',
    }
  )
);