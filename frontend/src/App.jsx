import React, { Suspense, lazy, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ToastProvider from "./common/ToastProvider";
import RouteLoader from "./common/RouteLoader";
import useAdminAuthStore from "./stores/adminAuthStore";
import useUserAuthStore from "./stores/userAuthStore";

import { adminRoutes } from "./routes/admin/AdminRoutes";
import { userRoutes } from "./routes/user/UserRoutes";
import MainLayout from "./layout/Mainlayout";
import PublicHome from "./routes/PublicHome";
import ScrollToTop from "./common/ScrollToTop";
import ScrollTopButton from "./common/ScrollTopButton";

const Login = lazy(() => import("./routes/Login"));
const VerifyOtpPage = lazy(() => import("./components/VerifyOtpPage"));
const ResetPassword = lazy(() => import("./components/ResetPassword"));
const CategoryProducts = lazy(() => import("./pages/CategoryProducts"));
const UserRegister = lazy(() => import("./pages/user/UserRegister"));
const LiquorAll = lazy(() => import("./pages/LiquorAll"));
const OtherProductAll = lazy(() => import("./pages/OtherProductAll"));

function App() {
  const adminCheckAuth = useAdminAuthStore((state) => state.checkAuth);
  const userCheckAuth = useUserAuthStore((state) => state.checkAuth);
  const adminAuth = useAdminAuthStore((state) => state.isAuthenticated);
  const userAuth = useUserAuthStore((state) => state.isAuthenticated);

  useEffect(() => {
    adminCheckAuth();
    userCheckAuth();
  }, [adminCheckAuth, userCheckAuth]);

  return (
    <div style={{ backgroundColor: "#010524ff", overflowX: "clip", minHeight: "100vh" }}>
      <Router>
        <ToastProvider />
        <ScrollToTop />
        <ScrollTopButton />

        <Suspense fallback={<RouteLoader />}>
          <Routes>
          <Route path="/" element={<MainLayout />}>

            <Route
              index
              element={
                adminAuth ? (
                  <Navigate to="/admin" replace />
                ) : userAuth ? (
                  <Navigate to="/user" replace />
                ) : (
                  <PublicHome />
                )
              }
            />

            <Route path="verify-otp" element={<VerifyOtpPage />} />
            <Route path="reset-password" element={<ResetPassword />} />

            <Route path="/liquor-all" element={<LiquorAll />} />
            <Route path="/other-product-all" element={<OtherProductAll />} />
            <Route path="/category/:id" element={<CategoryProducts />} />

            {/* Admin Routes */}
            {adminRoutes.map(({ path, element }, i) => (
              <Route key={`admin-${i}`} path={path} element={element} />
            ))}

            {/* User Routes */}
            {userRoutes.map(({ path, element }, i) => (
              <Route key={`user-${i}`} path={path} element={element} />
            ))}

            <Route
              path="*"
              element={
                adminAuth ? (
                  <Navigate to="/admin" replace />
                ) : userAuth ? (
                  <Navigate to="/user" replace />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />

          </Route>
          <Route
            path="login"
            element={
              adminAuth || userAuth ? <Navigate to="/" replace /> : <Login />
            }
          />

          <Route
            path="register"
            element={
              adminAuth || userAuth ? <Navigate to="/" replace /> : <UserRegister />
            }
          />
          </Routes>
        </Suspense>
      </Router>
    </div>
  );
}

export default App;
