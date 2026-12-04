
import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import PetsIcon from "@mui/icons-material/Pets";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";

import { NavLink } from "react-router-dom";
import { useThemeStore } from "../stores/theme";
import QuizRoundedIcon from "@mui/icons-material/QuizRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

const navItems = [
  {
    label: "Home",
    path: "/",
    icon: <HomeRoundedIcon fontSize="small" />,
  },
  {
    label: "Cat Quiz",
    path: "/quiz",
    icon: <QuizRoundedIcon fontSize="small" />,
  },
  {
    label: "Breeds",
    path: "/breeds",
    icon: <PetsRoundedIcon fontSize="small" />,
  },
  {
    label: "Gallery",
    path: "/gallery",
    icon: <PhotoLibraryRoundedIcon fontSize="small" />,
  },
  {
    label: "Favorites",
    path: "/favorites",
    icon: <FavoriteRoundedIcon fontSize="small" />,
  },
];

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const { mode, toggleTheme } = useThemeStore();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const isMenuOpen = Boolean(anchorEl);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  useEffect(() => {
    const root = document.documentElement;
  
    if (mode === "dark") {
      root.style.setProperty("--scroll-track", "#29232E");
      root.style.setProperty("--scroll-thumb", "#9C7CAA");
      root.style.setProperty("--scroll-thumb-hover", "#C09ACB");
    } else {
      root.style.setProperty("--scroll-track", "#FFF4ED");
      root.style.setProperty("--scroll-thumb", "#EDB8C8");
      root.style.setProperty("--scroll-thumb-hover", "#D98DA8");
    }
  }, [mode]);


  return (
    <AppBar position="sticky" color="inherit" elevation={1}  
     sx={{
      width: "100%",
      overflowX: "clip",
    }}>
      <Toolbar
  sx={{
    justifyContent: "space-between",
    minWidth: 0,
    px: { xs: 2, sm: 3 },
  }}
>

        {/* Logo */}
        <Box
          component={NavLink}
          to="/"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            textDecoration: "none",
            color: "text.primary",
          }}
        >
          <PetsIcon color="primary" />

          <Typography variant="h6"  sx={{fontWeight:800}}>
            Cat World
          </Typography>
        </Box>

     {/* Desktop Navigation */}
{!isMobile && (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    {navItems.map((item) => (
      <Button
        key={item.path}
        component={NavLink}
        to={item.path}
        startIcon={item.icon}
        sx={{
          color: "text.secondary",
          fontWeight: 700,
          borderRadius: 3,
          px: 2,
          py: 1,
          "& .MuiButton-startIcon": {
            mr: 0.8,
          },
          "&.active": {
            color: "primary.main",
            bgcolor: "action.hover",
            fontWeight: 800,
          },
          "&:hover": {
            bgcolor: "action.hover",
          },
        }}
      >
        {item.label}
      </Button>
    ))}
  </Box>
)}

        {/* Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>

          {/* Theme Toggle */}
          <IconButton
            onClick={toggleTheme}
            color="primary"
            aria-label="Toggle theme"
          >
            {mode === "light" ? <DarkModeIcon /> : <LightModeIcon />}
          </IconButton>

          {/* Mobile Menu */}
          {isMobile && (
            <>
              <IconButton
                color="primary"
                onClick={handleMenuOpen}
                aria-label="Open navigation menu"
                aria-controls={isMenuOpen ? "mobile-menu" : undefined}
                aria-expanded={isMenuOpen ? "true" : undefined}
              >
                <MenuIcon />
              </IconButton>

              <Menu
  id="mobile-menu"
  anchorEl={anchorEl}
  open={isMenuOpen}
  onClose={handleMenuClose}
  disableScrollLock
  anchorOrigin={{
    vertical: "bottom",
    horizontal: "right",
  }}
  transformOrigin={{
    vertical: "top",
    horizontal: "right",
  }}
  slotProps={{
    paper: {
      sx: {
        mt: 1,
        minWidth: 180,
        borderRadius: 3,
        overflow: "hidden",
        "& .MuiMenu-list": {
          display: "flex",
          flexDirection: "column",
          alignItems: "stretch",
          p: 1,
        },
      },
    },
  }}
>
  {navItems.map((item) => (
    <MenuItem
      key={item.path}
      component={NavLink}
      to={item.path}
      onClick={handleMenuClose}
      sx={{
        width: "100%",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 1.5,
        px: 2,
        py: 1.2,
        borderRadius: 2,
        fontSize: "0.875rem",
        color: "text.secondary",
        "&.active": {
          color: "primary.main",
          fontWeight: 800,
          bgcolor: "action.hover",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "& .MuiSvgIcon-root": {
            fontSize: 19,
          },
        }}
      >
        {item.icon}
      </Box>

      {item.label}
    </MenuItem>
  ))}
</Menu>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
