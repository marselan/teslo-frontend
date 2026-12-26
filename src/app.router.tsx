import { createBrowserRouter, Navigate } from "react-router";
import { ShopLayout } from "./shop/layouts/ShopLayout";
import { ProductPage } from "./shop/product/ProductPage";
import { GenderPage } from "./shop/gender/GenderPage";
import { HomePage } from "./shop/pages/home/HomePage";
import { LoginPage } from "./auth/pages/LoginPage";
import { RegisterPage } from "./auth/pages/RegisterPage";
import { AdminCatalogPage } from "./admin/pages/AdminCatalogPage";
import { AdminProductPage } from "./admin/pages/AdminProductPage";
import { DashboardPage } from "./admin/pages/DashboardPage";
import { lazy } from "react";
import { AdminRoute, AuthenticatedRoute, NotAuthenticatedRoute } from "./components/custom/ProtectedRoutes";

const AuthLayout = lazy(() => import("./auth/layouts/AuthLayout"));
const AdminLayout = lazy(() => import("./admin/layouts/AdminLayout"));

export const appRouter = createBrowserRouter([
    {
        // Entry point
        path: "/",
        element: <AuthenticatedRoute> <ShopLayout /></AuthenticatedRoute>,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "/product/:idSlug",
                element: <ProductPage />
            },
            {
                path: "/gender/:gender",
                element: <GenderPage />
            },
        ]
    },

    // Auth routes
    {
        path: '/auth',
        element:
            <NotAuthenticatedRoute>
                <AuthLayout />
            </NotAuthenticatedRoute>,
        children: [
            {
                index: true,
                element: <Navigate to="/auth/login" />
            },
            {
                path: 'login',
                element: <LoginPage />
            },
            {
                path: 'register',
                element: <RegisterPage />
            }
        ]
    },

    // Admin routes
    {
        path: '/admin',
        element:
            <AuthenticatedRoute>
                <AdminRoute>
                    <AdminLayout />
                </AdminRoute>
            </AuthenticatedRoute>,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'catalog',
                element: <AdminCatalogPage />
            },
            {
                path: 'product/:id',
                element: <AdminProductPage />
            },
        ]
    },

    //default
    {
        path: '*',
        element: <Navigate to='/' />
    }

])