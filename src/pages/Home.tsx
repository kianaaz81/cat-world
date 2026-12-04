import { Box, Container, Stack } from "@mui/material";
import { motion, useReducedMotion } from "motion/react";
import HeroSection from "../features/cats/components/HeroSection";
import CatFactCard from "../features/cats/components/CatFactCard";
import PopularBreeds from "../features/cats/components/PopularBreeds";

const HomePage = () => {
  const shouldReduceMotion = useReducedMotion();

  const sectionAnimation = {
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <Box sx={{ py: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        <Stack spacing={{ xs: 5, md: 8 }}>
          <HeroSection />

          <motion.div {...sectionAnimation}>
            <Box sx={{ maxWidth: 950, mx: "auto", width: "100%" }}>
              <CatFactCard />
            </Box>
          </motion.div>

          <motion.div {...sectionAnimation}>
            <PopularBreeds />
          </motion.div>
        </Stack>
      </Container>
    </Box>
  );
};

export default HomePage;