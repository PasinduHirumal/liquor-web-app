import React, { lazy } from "react";
import PublicHome from "../PublicHome";
import UserProtectedRoute from "./UserProtectedRoute";

const UserProfile = lazy(() => import("../../pages/user/UserProfile"));
const Address = lazy(() => import("../../pages/user/Address"));
const Cart = lazy(() => import("../../pages/user/Cart"));
const LocationPickerPage = lazy(() => import("../../pages/LocationPickerPage"));
const CheckoutSummary = lazy(() => import("../../pages/user/CheckoutSummary"));
const MyOrders = lazy(() => import("../../pages/user/MyOrders"));

export const userRoutes = [
    {
        path: "/user",
        element: (
            <UserProtectedRoute>
                <PublicHome />
            </UserProtectedRoute>
        ),
    },
    {
        path: "/cart",
        element: <Cart />
    },
    {
        path: "/user-profile/:profileId",
        element: <UserProfile />
    },
    {
        path: "/address",
        element: <Address />
    },
    {
        path: "/location-picker",
        element: <LocationPickerPage />
    },
    {
        path: "/checkout/summary",
        element: <CheckoutSummary />
    },
    {
        path: "/my-orders",
        element: <MyOrders />
    },
];
