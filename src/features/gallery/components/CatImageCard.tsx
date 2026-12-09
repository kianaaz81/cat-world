import { useState } from "react";

import { IconButton, Typography, Box, Chip } from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRoundedIcon from "@mui/icons-material/FavoriteBorderRounded";

import { useFavoriteStore } from "../../../stores/favorites";
import type { CatImage } from "../type/catImage";

interface Props {
  cat: CatImage;
}

const CatImageCard = ({ cat }: Props) => {
  const [imageError, setImageError] = useState(false);

  const isFavorite = useFavoriteStore((state) => state.isFavorite(cat.id));
  const toggleFavorite = useFavoriteStore((state) => state.toggleFavorite);

  const breedName = cat.breeds?.[0]?.name;
  const aspectRatio =
    cat.width > 0 && cat.height > 0 ? `${cat.width} / ${cat.height}` : "3 / 4";

  return (
    <Box>
      <Box
        sx={{
          position: "relative",
          borderRadius: "16px",
          overflow: "hidden",
          lineHeight: 0,
          bgcolor: "action.hover",
          boxShadow: "0 0 0 1px rgba(90, 50, 60, 0.08)",
          transition: "box-shadow 0.25s ease",
          "&:hover": {
            boxShadow: "0 10px 24px rgba(90, 50, 60, 0.16)",
          },
          "&:hover img": {
            transform: "scale(1.04)",
          },
          "&:hover .pin-chip": {
            opacity: 1,
            transform: "translateY(0)",
          },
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
              display: "block",
              width: "100%",
              height: "auto",
              aspectRatio,
              objectFit: "cover",
              transition: "transform 0.45s ease",
            }}
          />
        ) : (
          <Box
            sx={{
              aspectRatio,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #FFF0E9, #FCE4EC, #EEE7FF)",
            }}
          >
            <Typography sx={{ fontSize: 72, lineHeight: 1 }}>🐱</Typography>
          </Box>
        )}

        <Chip
          className="pin-chip"
          label="Cuteness overload ✨"
          size="small"
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            maxWidth: "calc(100% - 68px)",
            opacity: { xs: 1, md: 0 },
            transform: { md: "translateY(-4px)" },
            transition: "opacity 0.2s ease, transform 0.2s ease",
            bgcolor: "rgba(255,255,255,0.92)",
            color: "#A66D86",
            fontWeight: 700,
            backdropFilter: "blur(8px)",
            pointerEvents: "none",
            "& .MuiChip-label": {
              overflow: "hidden",
              textOverflow: "ellipsis",
            },
          }}
        />

        <IconButton
          onClick={() => toggleFavorite(cat)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          sx={{
            position: "absolute",
            top: 10,
            right: 10,
            bgcolor: "rgba(255,255,255,0.92)",
            boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
            "&:hover": {
              bgcolor: "#fff",
            },
          }}
        >
          {isFavorite ? (
            <FavoriteRoundedIcon sx={{ color: "#E77FA5" }} />
          ) : (
            <FavoriteBorderRoundedIcon sx={{ color: "#A66D86" }} />
          )}
        </IconButton>
      </Box>

      <Box sx={{ px: 0.5, pt: 1.25, pb: 0.5 }}>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "0.98rem",
            color: "text.primary",
            lineHeight: 1.35,
          }}
        >
          {breedName ?? "Lovely Cat"}
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 0.35, lineHeight: 1.5 }}
        >
          A little cuteness for your day 💗
        </Typography>
      </Box>
    </Box>
  );
};

export default CatImageCard;
