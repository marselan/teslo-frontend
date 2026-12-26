import { useAuthStore } from "@/auth/store/auth-store"
import type { PropsWithChildren } from "react"
import { Navigate } from "react-router";
import { CustomFullScreenLoading } from "./CustomFullScreenLoading";


export const AuthenticatedRoute = ({ children }: PropsWithChildren) => {
    const { authStatus } = useAuthStore();
    if (authStatus === 'checking') return <CustomFullScreenLoading />;
    if (authStatus === 'not-authenticated') return <Navigate to="/auth/login" />
    return children;
}

export const NotAuthenticatedRoute = ({ children }: PropsWithChildren) => {
    const { authStatus } = useAuthStore();
    if (authStatus === 'checking') return <CustomFullScreenLoading />;
    if (authStatus === 'authenticated') return <Navigate to="/" />
    return children;
}

export const AdminRoute = ({ children }: PropsWithChildren) => {
    const { isAdmin } = useAuthStore();
    if (!isAdmin()) return <Navigate to="/" />;
    return children;
}