import { Navigate, useLocation } from "react-router-dom";
import UserNavbar from "../../components/user/UserNavbar";
import RouteLoader from "../../common/RouteLoader";
import useUserAuthStore from "../../stores/userAuthStore";

const UserProtectedRoute = ({ children }) => {
    const { loading, isAuthenticated } = useUserAuthStore();
    const location = useLocation();

    if (loading) return <RouteLoader />;

    if (!isAuthenticated) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return (
        <>
            <UserNavbar />
            {children}
        </>
    );
};

export default UserProtectedRoute;
