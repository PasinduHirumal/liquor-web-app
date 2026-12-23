import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import RouteLoader from "../common/RouteLoader";
import useAdminAuthStore from "../stores/adminAuthStore";
import useUserAuthStore from "../stores/userAuthStore";
import AdminNavbar from "../components/admin/AdminNavbar";
import UserNavbar from "../components/user/UserNavbar";
import PublicNavbar from "../components/publicNavbar";
import Footer from "../components/Footer";

const MainLayout = () => {
    const isAdminAuthenticated = useAdminAuthStore((state) => state.isAuthenticated);
    const isUserAuthenticated = useUserAuthStore((state) => state.isAuthenticated);

    return (
        <div className="min-h-screen flex flex-col">
            {isAdminAuthenticated ? (
                <AdminNavbar />
            ) : isUserAuthenticated ? (
                <UserNavbar />
            ) : (
                <PublicNavbar />
            )}
            <main className="flex-grow pt-[56px] sm:pt-[64px]">
                <Suspense fallback={<RouteLoader />}>
                    <Outlet />
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
