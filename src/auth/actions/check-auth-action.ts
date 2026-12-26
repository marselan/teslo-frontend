
import checkStatusApi from "@/api/checkStatus";
import type { AuthResponse } from "@/types/auth-response";


export const checkAuthAction = async (): Promise<AuthResponse> => {
    const token = localStorage.getItem('token');
    if (!token) throw new Error('Token not found');
    try {
        const { data } = await checkStatusApi.get<AuthResponse>(`${import.meta.env.VITE_API_URL}/auth/check-status`);
        localStorage.setItem('token', data.token)
        return data;
    } catch (error) {
        localStorage.removeItem('token');
        throw error;
    }
}