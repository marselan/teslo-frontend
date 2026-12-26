import type { AxiosError, InternalAxiosRequestConfig } from "axios";
import tesloApi from "./tesloApi";
import checkStatusApi from "./checkStatus";


type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean; }

let refreshPromise: Promise<boolean> | null = null;

export const initInterceptors = (checkAuthStatus: () => Promise<boolean>) => {

    tesloApi.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config
    })

    checkStatusApi.interceptors.request.use((config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config
    })

    tesloApi.interceptors.response.use(
        (response) => response,
        async (error: AxiosError) => {
            const config = error.config as RetriableConfig | undefined;
            if (error.response?.status !== 401 || !config || config._retry) {
                return Promise.reject(error);
            }
            config._retry = true;

            try {
                refreshPromise ??= checkAuthStatus().finally(() => {
                    refreshPromise = null;
                })
                await refreshPromise;
                return tesloApi(config);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            }
        }
    );
}
