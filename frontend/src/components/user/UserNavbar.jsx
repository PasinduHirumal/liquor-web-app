import React, { lazy, Suspense, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme, styled } from "@mui/material/styles";
import Slide from "@mui/material/Slide";
import Fade from "@mui/material/Fade";
import Backdrop from "@mui/material/Backdrop";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchIcon from "@mui/icons-material/Search";
import { FaWhatsapp } from "react-icons/fa";
import useUserAuthStore from "../../stores/userAuthStore";
import ConfirmLogoutDialog from "../../common/ConfirmLogoutDialog";

const SearchModal = lazy(() => import("../../common/SearchModal"));
import { navigateToWhatsApp } from "../../utils/whatsapp";
import logo from "../../assets/logo.png"

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  color: "#fff",
  textDecoration: "none",
  padding: theme.spacing(1, 1.5),
  borderRadius: theme.shape.borderRadius,
  transition: "0.25s ease",
  display: "inline-flex",
  alignItems: "center",
  fontWeight: 500,
  whiteSpace: "nowrap",
  "&.active": {
    backgroundColor: "#a30404",
    fontWeight: 700,
  },
  "&:hover": {
    backgroundColor: "#a30404",
  },
}));

const StyledSearchButton = styled(IconButton)({
  color: "#fff",
  "&:hover": {
    backgroundColor: "#a30404",
  },
});

const BrandLink = styled(NavLink)({
  color: "#fff",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  fontSize: "clamp(1.08rem, 3vw, 1.3rem)",
  fontWeight: "bold",
  whiteSpace: "nowrap",
  flexShrink: 0,
});

export default function UserNavbar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:1150px)");

  const { user, logout } = useUserAuthStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);
  const profileId = user?.id || user?.user_id;

  const navItems = useMemo(
    () => [
      { label: "Home", to: "/user" },
      { label: "Liquor Items", to: "/liquor-all" },
      { label: "Grocery Items", to: "/other-product-all" },
      { label: "Address", to: "/address" },
      { label: "Cart", to: "/cart" },
      { label: "My Orders", to: "/my-orders" },
      ...(profileId ? [{ label: "Profile", to: `/user-profile/${profileId}` }] : []),
    ],
    [profileId]
  );

  const whatsappButtonSx = {
    backgroundColor: "#16a34a",
    color: "#fff",
    textTransform: "none",
    fontWeight: 600,
    boxShadow: "none",
    "&:hover": {
      backgroundColor: "#128c7e",
      boxShadow: "none",
    },
  };

  // --- UPDATED: logout with confirmation ---
  const handleLogout = async () => {
    const confirmed = await ConfirmLogoutDialog({
      title: "Confirm Logout",
      html: "Are you sure you want to log out?",
      icon: "warning",
    });
    if (!confirmed) return;

    try {
      await logout();
    } finally {
      closeMenu();
      navigate("/");
    }
  };

  const renderLinks = (fullWidth = false) =>
    navItems.map(({ label, to }) => (
      <StyledNavLink
        key={to}
        to={to}
        onClick={closeMenu}
        style={fullWidth ? { width: "100%" } : undefined}
      >
        {label}
      </StyledNavLink>
    ));

  return (
    <>
      <AppBar position="fixed" elevation={4} sx={{ backgroundColor: "#7e0303" }}>
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
          <BrandLink to="/user" onClick={closeMenu}>
            <img
              src={logo} alt="Logo"
              className="border-2 border-yellow-300 rounded-lg"
              style={{ height: "40px", marginRight: "8px" }}
            />
            bothale<span className="text-yellow-300">.com</span>
          </BrandLink>

          {isMobile ? (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              <StyledSearchButton aria-label="Search products" onClick={() => setSearchModalOpen(true)}>
                <SearchIcon />
              </StyledSearchButton>

              <IconButton
                color="inherit"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                sx={{ position: "relative", width: 40, height: 40 }}
              >
                <Fade in={!mobileMenuOpen} unmountOnExit>
                  <MenuIcon sx={{ position: "absolute", color: "#fff" }} />
                </Fade>
                <Fade in={mobileMenuOpen} unmountOnExit>
                  <CloseIcon sx={{ position: "absolute", color: "#fff" }} />
                </Fade>
              </IconButton>
            </Box>
          ) : (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
              {renderLinks()}

              <StyledSearchButton aria-label="Search products" onClick={() => setSearchModalOpen(true)}>
                <SearchIcon />
              </StyledSearchButton>

              <Button
                variant="contained"
                startIcon={<FaWhatsapp />}
                onClick={() => navigateToWhatsApp()}
                sx={whatsappButtonSx}
              >
                WhatsApp
              </Button>

              <Button
                variant="contained"
                color="error"
                startIcon={<LogoutIcon />}
                onClick={handleLogout}
                sx={{ ml: 1, textTransform: "none", fontWeight: 600 }}
              >
                Logout
              </Button>
            </Box>
          )}
        </Toolbar>

        {isMobile && (
          <>
            <Backdrop
              open={mobileMenuOpen}
              onClick={closeMenu}
              sx={{
                zIndex: theme.zIndex.drawer,
                backgroundColor: "rgba(0,0,0,0.35)",
                top: { xs: 56, sm: 64 },
              }}
            />

            <Slide direction="left" in={mobileMenuOpen} mountOnEnter unmountOnExit>
              <Box
                sx={{
                  position: "fixed",
                  top: { xs: 56, sm: 64 },
                  right: 0,
                  width: "78vw",
                  maxWidth: 320,
                  height: { xs: "calc(100vh - 56px)", sm: "calc(100vh - 64px)" },
                  bgcolor: "#7e0303",
                  zIndex: theme.zIndex.drawer + 1,
                  p: 3,
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                  overflowY: "auto",
                  boxShadow: "-8px 0 24px rgba(0,0,0,0.25)",
                }}
              >
                {renderLinks(true)}

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<FaWhatsapp />}
                  onClick={() => {
                    closeMenu();
                    navigateToWhatsApp();
                  }}
                  sx={whatsappButtonSx}
                >
                  WhatsApp
                </Button>

                <Button
                  fullWidth
                  variant="contained"
                  color="error"
                  startIcon={<LogoutIcon />}
                  onClick={handleLogout}
                  sx={{ textTransform: "none", fontWeight: 600 }}
                >
                  Logout
                </Button>
              </Box>
            </Slide>
          </>
        )}
      </AppBar>

      {searchModalOpen && (
        <Suspense fallback={null}>
          <SearchModal
            open={searchModalOpen}
            onClose={() => setSearchModalOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
}