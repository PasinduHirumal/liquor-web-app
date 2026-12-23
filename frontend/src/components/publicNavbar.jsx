import React, { lazy, Suspense, useState } from "react";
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
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import LoginIcon from "@mui/icons-material/Login";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { FaWhatsapp } from "react-icons/fa";
import { navigateToWhatsApp } from "../utils/whatsapp";
import logo from "../assets/logo.png"

const SearchModal = lazy(() => import("../common/SearchModal"));

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Liquor Items", to: "/liquor-all" },
  { label: "Grocery Items", to: "/other-product-all" },
];

const USER_APP_URL = import.meta.env.VITE_USER_APP_DOWNLOAD_URL;
const DRIVER_APP_URL = import.meta.env.VITE_DRIVER_APP_DOWNLOAD_URL;

const StyledNavLink = styled(NavLink)(({ theme }) => ({
  color: "#fff",
  textDecoration: "none",
  padding: theme.spacing(1, 2),
  borderRadius: theme.shape.borderRadius,
  transition: "0.25s ease",
  display: "inline-flex",
  alignItems: "center",
  fontWeight: 500,
  whiteSpace: "nowrap",
  "&.active": {
    backgroundColor: "#490101",
    fontWeight: 700,
  },
  "&:hover": {
    backgroundColor: "#5f0404",
  },
}));

const StyledSearchButton = styled(IconButton)({
  color: "#fff",
  "&:hover": {
    backgroundColor: "#5f0404",
  },
});

const DownloadButton = styled(Button)({
  color: "#fff",
  textTransform: "none",
  fontWeight: 500,
  whiteSpace: "nowrap",
  "&:hover": {
    backgroundColor: "#5f0404",
  },
});

const BrandLink = styled(NavLink)({
  textDecoration: "none",
  color: "#fff",
  display: "flex",
  alignItems: "center",
  fontSize: "clamp(1.08rem, 3vw, 1.3rem)",
  fontWeight: "bold",
  whiteSpace: "nowrap",
  flexShrink: 0,
});

export default function PublicNavbar() {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery("(max-width:1050px)");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [downloadAnchorEl, setDownloadAnchorEl] = useState(null);

  const handleDownloadMenuOpen = (event) => {
    setDownloadAnchorEl(event.currentTarget);
  };

  const handleDownloadMenuClose = () => {
    setDownloadAnchorEl(null);
  };

  const handleDownload = (url) => {
    if (url) {
      window.open(url, "_blank");
    } else {
      console.error("Download URL not configured");
    }
    handleDownloadMenuClose();
  };

  const loginButtonSx = {
    backgroundColor: theme.palette.info.main,
    color: "#fff",
    textTransform: "none",
    fontWeight: 600,
    boxShadow: "none",
    "&:hover": {
      backgroundColor: theme.palette.info.dark,
      boxShadow: "none",
    },
  };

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

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const navLinks = (fullWidth = false) =>
    NAV_ITEMS.map(({ label, to }) => (
      <StyledNavLink
        key={to}
        to={to}
        onClick={closeMobileMenu}
        style={fullWidth ? { width: "100%" } : undefined}
      >
        {label}
      </StyledNavLink>
    ));

  return (
    <>
      <AppBar position="fixed" elevation={4} sx={{ backgroundColor: "#a30000" }}>
        <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 3 } }}>
          <BrandLink to="/" onClick={closeMobileMenu}>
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
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {navLinks()}

              {/* Download Apps Dropdown */}
              <DownloadButton
                onClick={handleDownloadMenuOpen}
                endIcon={<ArrowDropDownIcon style={{ fontSize: "1.2rem" }} />}
              >
                Download Apps
              </DownloadButton>
              <Menu
                anchorEl={downloadAnchorEl}
                open={Boolean(downloadAnchorEl)}
                onClose={handleDownloadMenuClose}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "center",
                }}
                transformOrigin={{
                  vertical: "top",
                  horizontal: "center",
                }}
                PaperProps={{
                  elevation: 4,
                  sx: {
                    mt: 1,
                    minWidth: 150,
                    borderRadius: 2,
                    backgroundColor: "#7e0303",
                    "& .MuiMenuItem-root": {
                      color: "#fff",
                      "&:hover": {
                        backgroundColor: "#5f0404",
                      },
                    },
                  },
                }}
              >
                <MenuItem onClick={() => handleDownload(USER_APP_URL)}>
                  <ListItemIcon>
                    <PhoneAndroidIcon sx={{ color: "#fff" }} />
                  </ListItemIcon>
                  <ListItemText primary="User App" />
                </MenuItem>
                <MenuItem onClick={() => handleDownload(DRIVER_APP_URL)}>
                  <ListItemIcon>
                    <DirectionsCarIcon sx={{ color: "#fff" }} />
                  </ListItemIcon>
                  <ListItemText primary="Driver App" />
                </MenuItem>
              </Menu>

              <StyledSearchButton aria-label="Search products" onClick={() => setSearchModalOpen(true)}>
                <SearchIcon />
              </StyledSearchButton>

              <Button
                variant="contained"
                startIcon={<FaWhatsapp />}
                onClick={() => navigateToWhatsApp()}
                sx={{ ...whatsappButtonSx, whiteSpace: "nowrap" }}
              >
                WhatsApp
              </Button>

              <Button
                variant="contained"
                startIcon={<LoginIcon />}
                onClick={() => navigate("/login")}
                sx={{ ...loginButtonSx, whiteSpace: "nowrap" }}
              >
                Login
              </Button>
            </Box>
          )}
        </Toolbar>

        {isMobile && (
          <>
            <Backdrop
              open={mobileMenuOpen}
              onClick={closeMobileMenu}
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
              {navLinks(true)}

              {/* Download Apps Section for Mobile */}
              <Box sx={{ mt: 1 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    textTransform: "none",
                    justifyContent: "flex-start",
                    mb: 1,
                    "&:hover": {
                      borderColor: "#fff",
                      backgroundColor: "#5f0404",
                    },
                  }}
                  onClick={() => {
                    closeMobileMenu();
                    handleDownload(USER_APP_URL);
                  }}
                >
                  <PhoneAndroidIcon sx={{ mr: 1, fontSize: 20 }} />
                  Download User App
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    color: "#fff",
                    borderColor: "#fff",
                    textTransform: "none",
                    justifyContent: "flex-start",
                    "&:hover": {
                      borderColor: "#fff",
                      backgroundColor: "#5f0404",
                    },
                  }}
                  onClick={() => {
                    closeMobileMenu();
                    handleDownload(DRIVER_APP_URL);
                  }}
                >
                  <DirectionsCarIcon sx={{ mr: 1, fontSize: 20 }} />
                  Download Driver App
                </Button>
              </Box>

              <Button
                fullWidth
                variant="contained"
                startIcon={<FaWhatsapp />}
                onClick={() => {
                  closeMobileMenu();
                  navigateToWhatsApp();
                }}
                sx={whatsappButtonSx}
              >
                WhatsApp
              </Button>

              <Button
                fullWidth
                variant="contained"
                startIcon={<LoginIcon />}
                onClick={() => {
                  closeMobileMenu();
                  navigate("/login");
                }}
                sx={loginButtonSx}
              >
                Login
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