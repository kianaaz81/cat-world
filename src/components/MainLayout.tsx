import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Footer from "./Footer";
import PawTrail from "./common/PawTrail";
import { Box } from "@mui/material";

const MainLayout = () => {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <Box
        component="main"
        sx={{
          position: "relative",
          flex: 1,
          isolation: "isolate",
        }}
      >

        <PawTrail />
        <Box sx={{ position: "relative", zIndex: 1 }}>
          <Outlet />
        </Box>
      </Box>

      <Footer />
    </Box>
  );
};

export default MainLayout;