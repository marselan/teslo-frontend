import type { User } from '@/types/user-interface';
import { create } from 'zustand'
import { loginAction } from '../actions/login-action';
import { checkAuthAction } from '../actions/check-auth-action';


type AuthStatus = 'checking' | 'authenticated' | "not-authenticated";

interface AuthState {
    // Properties
    user: User | null;
    token: string | null;
    authStatus: AuthStatus;
    // Getters
    isAdmin: () => boolean;
    // Actions
    login: (email: string, password: string) => Promise<boolean>;
    logout: () => void;
    checkAuthStatus: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
    user: null,
    token: null,
    authStatus: "checking",
    login: async (email: string, password: string) => {
        try {
            const data = await loginAction(email, password)
            localStorage.setItem('token', data.token)
            set({ user: data.user, token: data.token, authStatus: "authenticated" })
            return true
        } catch {
            localStorage.removeItem('token')
            set({ user: null, token: null, authStatus: "not-authenticated" })
            return false
        }
    },
    logout: () => {
        localStorage.removeItem('token')
        set({ user: null, token: null, authStatus: "not-authenticated" })
    },
    checkAuthStatus: async () => {
        try {
            const { user, token } = await checkAuthAction();
            set({ user, token, authStatus: "authenticated" })
            return true;
        } catch {
            localStorage.removeItem('token')
            set({ user: null, token: null, authStatus: "not-authenticated" })
            return false;
        }
    },
    isAdmin: () => (!!get().user?.roles.includes('admin'))
}));


