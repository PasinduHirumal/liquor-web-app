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
        <>
            {isAdminAuthenticated ? (
                <AdminNavbar />
            ) : isUserAuthenticated ? (
                <UserNavbar />
            ) : (
                <PublicNavbar />
            )}
            <div style={{ paddingTop: "64px" }}>
                <Suspense fallback={<RouteLoader />}>
                    <Outlet />
                </Suspense>
            </div>
            <Footer />
        </>
    );
};

export default MainLayout;
