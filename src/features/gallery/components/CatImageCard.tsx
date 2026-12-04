
import { useState } from "react";

import {
  Card,
  CardContent,
  IconButton,
  Typography,
  Box,
  Chip,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";

import { motion, useReducedMotion } from "motion/react";

import { useFavoriteStore } from "../../../stores/favorites";
import type { CatImage } from "../type/catImage";

interface Props {
  cat: CatImage;
}

const CatImageCard = ({ cat }: Props) => {
  const shouldReduceMotion = useReducedMotion();
  const [imageError, setImageError] = useState(false);

  const isFavorite = useFavoriteStore((state) =>
    state.isFavorite(cat.id)
  );

  const toggleFavorite = useFavoriteStore(
    (state) => state.toggleFavorite
  );

  const breedName = cat.breeds?.[0]?.name;
  const imageHeight = [210, 270, 230, 300, 245, 285][
    cat.id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0) % 6
  ];
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={shouldReduceMotion ? {} : { y: -8 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{ height: "100%" }}
    >
      <Card
        sx={{
          height: "100%",
          borderRadius: 5,
          overflow: "hidden",
          position: "relative",
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: "0 6px 24px rgba(100,70,80,0.07)",
          transition: "box-shadow 0.3s ease",
          "&:hover": {
            boxShadow: "0 16px 35px rgba(100,70,80,0.15)",
          },
        }}
      >
        {/* IMAGE */}
        <Box
          sx={{
            height: imageHeight,
            position: "relative",
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background:
              "linear-gradient(135deg, #FFF0E9, #FCE4EC, #EEE7FF)",
          }}
        >
          {!imageError ? (
            <Box
              component="img"
              src={cat.url}
              alt={breedName ?? "Cute cat"}
              loading="lazy"
              onError={() => setImageError(true)}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                transition: "transform 0.5s ease",
                "&:hover": {
                  transform: "scale(1.07)",
                },
              }}
            />
          ) : (
            <Typography sx={{ fontSize: 95 }}>🐱</Typography>
          )}

          {/* IMAGE DECORATION */}
          <Box
            sx={{
              position: "absolute",
              top: 14,
              left: 14,
              pointerEvents: "none",
            }}
          >
            <Chip
              label="Cuteness overload ✨"
              size="small"
              sx={{
                bgcolor: "rgba(255,255,255,0.88)",
                color: "#A66D86",
                fontWeight: 700,
                backdropFilter: "blur(8px)",
              }}
            />
          </Box>

          {/* FAVORITE */}
          <IconButton
            onClick={() => toggleFavorite(cat)}
            aria-label={
              isFavorite ? "Remove from favorites" : "Add to favorites"
            }
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              bgcolor: "rgba(255,255,255,0.9)",
              boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
              "&:hover": {
                bgcolor: "#fff",
                transform: "scale(1.1)",
              },
              transition: "transform 0.2s ease",
            }}
          >
            {isFavorite ? (
              <FavoriteRoundedIcon sx={{ color: "#E77FA5" }} />
            ) : (
              <FavoriteBorderRoundedIcon sx={{ color: "#A66D86" }} />
            )}
          </IconButton>

          <Typography
            sx={{
              position: "absolute",
              bottom: 10,
              right: 14,
              fontSize: 22,
              pointerEvents: "none",
              filter: "drop-shadow(0 2px 3px #00000030)",
            }}
          >
            🐾
          </Typography>
        </Box>

        {/* CARD CONTENT */}
        <CardContent sx={{ p: 2.5 }}>
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "1.05rem",
              color: "text.primary",
              mb: 0.7,
            }}
          >
            {breedName ?? "Lovely Cat"}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ lineHeight: 1.8 }}
          >
            A little cuteness for your day 💗
          </Typography>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CatImageCard;
