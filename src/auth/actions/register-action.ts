import tesloApi from "@/api/tesloApi";
import type { AuthResponse } from "@/types/auth-response";

export const registerAction = async (email: string, password: string, fullName: string): Promise<AuthResponse> => {
    const { data } = await tesloApi.post<AuthResponse>('/auth/register', {
        email,
        password,
        fullName,
    })
    return data;
}