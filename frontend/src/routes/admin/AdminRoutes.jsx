import React, { lazy } from "react";
import PublicHome from "../PublicHome";
import AdminProtectedRoute from "./AdminProtectedRoute";

const LiquorList = lazy(() => import("../../pages/admin/LiquorList"));
const AdminUserList = lazy(() => import("../../pages/admin/AdminList"));
const UserList = lazy(() => import("../../pages/admin/UserList"));
const AdminProfile = lazy(() => import("../../pages/admin/AdminProfile"));
const DriverList = lazy(() => import("../../pages/admin/DriverList"));
const LiquorProductDetail = lazy(() => import("../../pages/admin/detailPages/LiquorProductDetail"));
const LiquorEditForm = lazy(() => import("../../components/admin/forms/editLiquorProductModel/LiquorEditForm"));
const OtherProductList = lazy(() => import("../../pages/admin/OtherProductList"));
const OtherProductDetail = lazy(() => import("../../pages/admin/detailPages/OtherProductDetail"));
const OtherProductEditForm = lazy(() => import("../../components/admin/forms/editOtherProductModel/OtherProductEditForm"));
const ManageCategory = lazy(() => import("../../pages/admin/ManageCategory"));
const DriverDetaiPage = lazy(() => import("../../pages/admin/detailPages/DriverDetaiPage"));
const DriverProfileInfo = lazy(() => import("../../components/admin/forms/DriverProfileInfo"));
const DriverVehicleInfo = lazy(() => import("../../components/admin/forms/DriverVehicleInfo"));
const DriverLocationInfo = lazy(() => import("../../components/admin/forms/DriverLocationInfo"));
const DriverPerformanceInfo = lazy(() => import("../../components/admin/forms/DriverPerformanceInfo"));
const DriverFinancialInfo = lazy(() => import("../../components/admin/forms/DriverFinancialInfo"));
const DriverDocumentInfo = lazy(() => import("../../components/admin/forms/DriverDocumentInfo"));
const OrderLIst = lazy(() => import("../../pages/admin/OrderList"));
const OrderDetail = lazy(() => import("../../pages/admin/detailPages/OrderDetail"));
const SystemDetail = lazy(() => import("../../pages/admin/SystemDetail"));
const Report = lazy(() => import("../../pages/admin/report/Report"));
const ManageBanner = lazy(() => import("../../pages/admin/ManageBanner"));
const SuperMarket = lazy(() => import("../../pages/admin/SuperMarket"));
const AppInfo = lazy(() => import("../../pages/admin/AppInfo"));
const Payment = lazy(() => import("../../pages/admin/payments/Payment"));
const AdminRegister = lazy(() => import("../../pages/admin/AdminRegister"));

export const adminRoutes = [
    {
        path: "/admin",
        element: (
            <AdminProtectedRoute>
                <PublicHome />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/admin-users-list",
        element: (
            <AdminProtectedRoute>
                <AdminUserList />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/register-admin",
        element: (
            <AdminProtectedRoute>
                <AdminRegister />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/users-list",
        element: (
            <AdminProtectedRoute>
                <UserList />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/driver-list",
        element: (
            <AdminProtectedRoute>
                <DriverList />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/order-list",
        element: (
            <AdminProtectedRoute>
                <OrderLIst />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/wharehouse",
        element: <SystemDetail />
    },
    {
        path: "/supermarket",
        element: <SuperMarket />
    },
    {
        path: "/reports",
        element: (
            <AdminProtectedRoute>
                <Report />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/app-info",
        element: (
            <AdminProtectedRoute>
                <AppInfo />
            </AdminProtectedRoute>
        ),
    },
    {
        path: "/order-list/:id",
        element: <OrderDetail />
    },
    {
        path: "/liquor-list",
        element: <LiquorList />
    },
    {
        path: "/profile/:id",
        element: <AdminProfile />
    },
    {
        path: "/products/:id",
        element: <LiquorProductDetail />
    },
    {
        path: "/other-products/:id",
        element: <OtherProductDetail />
    },
    {
        path: "/products/edit/:id",
        element: <LiquorEditForm />
    },
    {
        path: "/other-products/edit/:id",
        element: <OtherProductEditForm />
    },
    {
        path: "/other-product-list",
        element: <OtherProductList />
    },
    {
        path: "/category",
        element: <ManageCategory />
    },
    {
        path: "/driver-list/:id",
        element: <DriverDetaiPage />
    },
    {
        path: "/driver-list/:id/edit-profile",
        element: <DriverProfileInfo />
    },
    {
        path: "/driver-list/:id/edit-vehicles",
        element: <DriverVehicleInfo />
    },
    {
        path: "/driver-list/:id/edit-location",
        element: <DriverLocationInfo />
    },
    {
        path: "/driver-list/:id/edit-performance",
        element: <DriverPerformanceInfo />
    },
    {
        path: "/driver-list/:id/edit-financial",
        element: <DriverFinancialInfo />
    },
    {
        path: "/driver-list/:id/edit-documents",
        element: <DriverDocumentInfo />
    },
    {
        path: "/payments",
        element: <Payment />
    },
    {
        path: "/manage-banner",
        element: <ManageBanner />
    },
];
