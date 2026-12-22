import { Navigate, useLocation } from "react-router-dom";
import AdminNavbar from "../../components/admin/AdminNavbar";
import RouteLoader from "../../common/RouteLoader";
import useAdminAuthStore from "../../stores/adminAuthStore";

const AdminProtectedRoute = ({ children }) => {
    const { loading, isAuthenticated } = useAdminAuthStore();
    const location = useLocation();

    if (loading) return <RouteLoader />;

    if (!isAuthenticated) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return (
        <>
            <AdminNavbar />
            {children}
        </>
    );
};

export default AdminProtectedRoute;
