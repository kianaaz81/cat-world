
import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Box,
  Chip,
} from "@mui/material";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { getBreedVisual } from "../data/breedVisuals";
import type { Breed } from "../types/breed";
import { useState } from "react";

interface Props {
  breed: Breed;
}

const BreedCard = ({ breed }: Props) => {
  const shouldReduceMotion = useReducedMotion();
  const visual = getBreedVisual(breed.name);
  const [imageError, setImageError] = useState(false);

  const imageSrc =
    visual ??
    (breed.reference_image_id
      ? `https://cdn2.thecatapi.com/images/${breed.reference_image_id}.jpg`
      : "/images/breeds/default-cat.png");
      
  return (
    <motion.div
      whileHover={
        shouldReduceMotion
          ? {}
          : { y: -9, scale: 1.015 }
      }
      transition={{ duration: 0.25 }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          borderRadius: 5,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 5px 20px rgba(100,70,80,0.06)",
          transition: "box-shadow 0.3s",
          "&:hover": {
            boxShadow: "0 15px 35px rgba(100,70,80,0.14)",
          },
        }}
      >
        {/* CARTOON CAT AREA */}
        <Box
          sx={{
            height: 190,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            background:
              "linear-gradient(135deg, #FFF0E9, #FCE4EC, #EEE7FF)",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              width: 135,
              height: 135,
              borderRadius: "50%",
              bgcolor: "#FFFFFF90",
            }}
          />

<motion.div
  animate={
    shouldReduceMotion
      ? {}
      : { y: [0, -8, 0], rotate: [-3, 3, -3] }
  }
  transition={{
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  style={{
    position: "relative",
    zIndex: 1,
    width: "150px",
    height: "150px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  {!imageError ? (
    <Box
      component="img"
      src={imageSrc}
      alt={`${breed.name} illustration`}
      onError={() => setImageError(true)}
      sx={{
        width: "100%",
        height: "100%",
        objectFit: "contain",
        filter: "drop-shadow(0 8px 8px #A8798030)",
      }}
    />
  ) : (
    <Typography
      sx={{
        fontSize: 90,
        filter: "drop-shadow(0 8px 8px #A8798030)",
      }}
    >
      🐱
    </Typography>
  )}
</motion.div>

          <motion.div
            animate={
              shouldReduceMotion ? {} : { rotate: [0, 15, 0] }
            }
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              position: "absolute",
              top: 18,
              right: 22,
              fontSize: 23,
            }}
          >
            ✨
          </motion.div>

          <Box
            sx={{
              position: "absolute",
              bottom: 15,
              left: 18,
              fontSize: 22,
              opacity: 0.8,
            }}
          >
            🐾
          </Box>

          <Chip
            icon={<FavoriteRoundedIcon />}
            label="Lovely cat"
            size="small"
            sx={{
              position: "absolute",
              top: 15,
              left: 15,
              bgcolor: "#FFFFFFD9",
              color: "#B87591",
              fontWeight: 700,
              "& .MuiChip-icon": {
                color: "#D58AA8",
                fontSize: 16,
              },
            }}
          />
        </Box>

        {/* BREED INFORMATION */}
        <CardContent
          sx={{
            p: 2.5,
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
          }}
        >
          <Stack spacing={1.5} sx={{ flexGrow: 1 }}>
            <Typography
              variant="h6"
              sx={{ fontSize: "1.25rem" , fontWeight: 800 }}
            >
              {breed.name}
            </Typography>

            <Chip
              label={`📍 ${breed.origin || "Unknown origin"}`}
              size="small"
              sx={{
                alignSelf: "flex-start",
                bgcolor: "action.hover",
                fontWeight: 600,
              }}
            />

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                lineHeight: 1.8,
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                minHeight: 65,
              }}
            >
              {breed.temperament || "A lovely and unique cat breed."}
            </Typography>
          </Stack>

          <Button
            component={Link}
            to={`/breeds/${breed.id}`}
            variant="contained"
            fullWidth
            endIcon={<ArrowForwardRoundedIcon />}
            sx={{
              mt: 2.5,
              py: 1.2,
              borderRadius: 3,
              fontWeight: 800,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "none",
              },
            }}
          >
            Meet this breed
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default BreedCard;
