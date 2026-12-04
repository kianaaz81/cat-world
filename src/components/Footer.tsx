import { Box, Typography, Stack } from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: 8,
        py: 4,
        bgcolor: "background.paper",
        borderTop: "1px solid",
        borderColor: "divider",
      }}
    >
        <Stack component="div" sx={{ alignItems: "center", gap: 1 }}>
        <PetsIcon color="primary" fontSize="large" />

        <Typography component="h1" variant="h6" sx={{ fontWeight: 800 }}>
          Cat World
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Made with ♡ for cat lovers
        </Typography>

        <Typography variant="caption" color="text.secondary">
          © 2026 Cat World. All rights reserved.
        </Typography>
      </Stack>
    </Box>
  );
};

export default Footer;