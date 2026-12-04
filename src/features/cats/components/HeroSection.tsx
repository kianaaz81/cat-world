
import { useState } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
  Chip,
} from "@mui/material";

import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import { Link as RouterLink } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";

interface CuteStickerProps {
  src: string;
  alt: string;
  fallback: string;
}

const CuteSticker = ({ src, alt, fallback }: CuteStickerProps) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <Box
        component="span"
        role="img"
        aria-label={alt}
        sx={{ fontSize: { xs: "100px", md: "150px" } }}
      >
        {fallback}
      </Box>
    );
  }

  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      onError={() => setHasError(true)}
      sx={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
      }}
    />
  );
};

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();

  const floatingAnimation = shouldReduceMotion
    ? {}
    : {
        y: [0, -15, 0],
        rotate: [0, 3, 0],
      };

  return (
    <Box
      component="section"
      sx={{
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        width: "100%",
        minHeight: { xs: 530, md: 430 },
        borderRadius: { xs: 5, md: 7 },
        px: { xs: 3, sm: 5, md: 7 },
        py: { xs: 5, md: 6 },
        background: (theme) =>
          theme.palette.mode === "light"
            ? "linear-gradient(135deg, #FFF0E9 0%, #FCE1E9 50%, #EDE7FF 100%)"
            : "linear-gradient(135deg, #352A35 0%, #45303F 55%, #353047 100%)",
      }}
    >
      {/* Background decorations */}
      <Box
        sx={{
          position: "absolute",
          zIndex: -1,
          width: 260,
          height: 260,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.22)",
          top: -100,
          right: -60,
          filter: "blur(2px)",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          zIndex: -1,
          width: 190,
          height: 190,
          borderRadius: "50%",
          bgcolor: "rgba(255,255,255,0.18)",
          bottom: -90,
          left: "35%",
        }}
      />

      {/* Floating stars */}
      <motion.div
        style={{
          position: "absolute",
          top: "12%",
          right: "15%",
          fontSize: 28,
          pointerEvents: "none",
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, -12, 0], rotate: [0, 20, 0] }
        }
        transition={{ duration: 3, repeat: Infinity }}
      >
        ✨
      </motion.div>

      <motion.div
        style={{
          position: "absolute",
          bottom: "17%",
          left: "5%",
          fontSize: 25,
          pointerEvents: "none",
          zIndex: 1,
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 10, 0], rotate: [0, -15, 0] }
        }
        transition={{ duration: 4, repeat: Infinity }}
      >
        💗
      </motion.div>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={{ xs: 4, md: 2 }}
        sx={{ height: "100%", position: "relative", alignItems: "center", justifyContent: "space-between" }}
      >
        {/* Hero text */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ flex: 1, minWidth: 0, width: "100%" }}
        >
          <Stack
            spacing={2.5}
            sx={{
              maxWidth: 560,
              alignItems: { xs: "center", md: "flex-start" },
              textAlign: { xs: "center", md: "left" },
            }}
          >
            <Chip
              icon={<AutoAwesomeRoundedIcon />}
              label="WELCOME TO CAT WORLD"
              sx={{
                bgcolor: "rgba(255,255,255,0.65)",
                color: "#80566D",
                fontWeight: 800,
                letterSpacing: 1,
                borderRadius: 3,
              }}
            />

            <Typography
              component="h1"
              sx={{
                fontSize: {
                  xs: "2.5rem",
                  sm: "3rem",
                  md: "3.6rem",
                  lg: "4rem",
                },
                fontWeight: 900,
                lineHeight: 1.15,
                color: (theme) =>
                  theme.palette.mode === "light"
                    ? "#59404F"
                    : "#FFF0F6",
              }}
            >
              A little world
              <br />
              full of{" "}
              <Box
                component="span"
                sx={{
                  color: (theme) =>
                    theme.palette.mode === "light"
                      ? "#D4779A"
                      : "#FFB5D0",
                }}
              >
                purrs!
              </Box>
            </Typography>

            <Typography
              sx={{
                maxWidth: 440,
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                lineHeight: 1.9,
                color: (theme) =>
                  theme.palette.mode === "light"
                    ? "#795F6C"
                    : "#E5D2E0",
              }}
            >
              Discover adorable cats, explore their breeds, collect your
              favorite fluffy friends and enjoy a little dose of happiness.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                width: { xs: "100%", sm: "auto" },
                pt: 1,
              }}
            >
              <Button
                component={RouterLink}
                to="/gallery"
                variant="contained"
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{
                  borderRadius: 6,
                  px: 3.5,
                  py: 1.4,
                  fontWeight: 800,
                  bgcolor: "#D982A3",
                  boxShadow: "0 8px 20px rgba(190, 105, 140, 0.25)",
                  "&:hover": {
                    bgcolor: "#C96F93",
                    transform: "translateY(-4px)",
                    boxShadow: "0 12px 24px rgba(190, 105, 140, 0.3)",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Explore Cats
              </Button>

              <Button
                component={RouterLink}
                to="/breeds"
                variant="outlined"
                startIcon={<PetsRoundedIcon />}
                sx={{
                  borderRadius: 6,
                  px: 3,
                  py: 1.4,
                  fontWeight: 800,
                  color: (theme) =>
                    theme.palette.mode === "light"
                      ? "#80566D"
                      : "#FFE4F0",
                  borderColor: (theme) =>
                    theme.palette.mode === "light"
                      ? "#D9A5B9"
                      : "#B98AA5",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.18)",
                    borderColor: "primary.main",
                    transform: "translateY(-4px)",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                Discover Breeds
              </Button>
            </Stack>
          </Stack>
        </motion.div>

        {/* Hero cat illustration */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            minWidth: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "relative",
            minHeight: { xs: 210, md: 300 },
          }}
        >
          <Box
            sx={{
              width: { xs: 190, sm: 230, md: 300 },
              height: { xs: 190, sm: 230, md: 300 },
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.4)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              border: "2px dashed rgba(255,255,255,0.7)",
            }}
          >
            <motion.div
              animate={floatingAnimation}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                width: "85%",
                height: "85%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CuteSticker
                src="/gifs/hero-cat.gif"
                alt="A cute floating kitten"
                fallback="🐱"
              />
            </motion.div>
          </Box>

          {/* Small floating sticker */}
          <motion.div
            style={{
              position: "absolute",
              right: "5%",
              bottom: "5%",
              width: 75,
              height: 75,
              pointerEvents: "none",
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : { y: [0, -10, 0], rotate: [0, 12, 0] }
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <CuteSticker
              src="/gifs/floating-cat.gif"
              alt="A tiny floating cat"
              fallback="🐾"
            />
          </motion.div>

          <motion.div
            style={{
              position: "absolute",
              top: "5%",
              left: "10%",
              fontSize: 30,
              pointerEvents: "none",
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : { scale: [1, 1.2, 1], rotate: [0, 15, 0] }
            }
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            ⭐
          </motion.div>
        </Box>
      </Stack>
    </Box>
  );
};

export default HeroSection;
