
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";

import CatImageCard from "../features/gallery/components/CatImageCard";
import { useFavoriteStore } from "../stores/favorites";
import EmptyState from "../components/common/EmptyState";

const FavoritesPage = () => {
  const favorites = useFavoriteStore((state) => state.favorites);

  return (
    <Box sx={{ pb: 8, overflow: "hidden" }}>
      <Container maxWidth="lg">
        <Stack spacing={4} sx={{ py: 3 }}>

          {/* HERO HEADER */}
          <Box
            sx={{
              mt: { xs: 2, md: 3 },
              mb: 2,
              px: { xs: 3, md: 7 },
              py: { xs: 5, md: 6 },
              borderRadius: { xs: 5, md: 7 },
              position: "relative",
              overflow: "hidden",
              background:
                "linear-gradient(120deg, #FFF0E9 0%, #FCE4EC 52%, #EEE7FF 100%)",
              minHeight: { xs: 260, md: 300 },
              display: "flex",
              alignItems: "center",
            }}
          >
            {/* Decorative circles */}
            <Box
              sx={{
                position: "absolute",
                width: 200,
                height: 200,
                borderRadius: "50%",
                bgcolor: "#FFFFFF50",
                top: -90,
                right: "20%",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                width: 130,
                height: 130,
                borderRadius: "50%",
                bgcolor: "#FFFFFF40",
                bottom: -65,
                left: "35%",
              }}
            />

            <Stack
              direction="row"
              sx={{
                width: "100%",
                position: "relative",
                zIndex: 1,
                justifyContent:"space-between",
                alignItems:"center"
              }}
            >
              <Box sx={{ maxWidth: 550 }}>
                {/* Small label */}
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0.8,
                    px: 1.8,
                    py: 0.8,
                    mb: 2.5,
                    borderRadius: 5,
                    bgcolor: "#FFFFFFB8",
                    color: "#A66D86",
                    fontSize: "0.8rem",
                    fontWeight: 700,
                  }}
                >
                  <FavoriteRoundedIcon sx={{ fontSize: 17 }} />
                  Your little collection
                </Box>

                {/* Title */}
                <Typography
                  sx={{
                    fontSize: { xs: "2.3rem", md: "3.5rem" },
                    fontWeight: 900,
                    color: "#55443D",
                    lineHeight: 1.2,
                  }}
                >
                  My Favorite{" "}
                  <Box
                    component="span"
                    sx={{ color: "#D889A8" }}
                  >
                    Cats
                  </Box>
                </Typography>

                {/* Description */}
                <Typography
                  sx={{
                    mt: 2,
                    color: "#806B70",
                    fontSize: { xs: "0.9rem", md: "1.05rem" },
                    lineHeight: 1.9,
                    maxWidth: 420,
                  }}
                >
                  All your favorite furry friends, saved in one
                  lovely little place. Keep your cutest discoveries
                  close! ♡
                </Typography>

                {/* Favorites count */}
                <Typography
                  sx={{
                    mt: 2.5,
                    color: "#B47791",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                  }}
                >
                  {favorites.length} adorable{" "}
                  {favorites.length === 1 ? "cat" : "cats"} saved ♡
                </Typography>
              </Box>

              {/* Floating heart */}
              <Box
                sx={{
                  display: { xs: "none", sm: "block" },
                  fontSize: { sm: 100, md: 145 },
                  lineHeight: 1,
                  filter: "drop-shadow(0 15px 12px #A8798040)",
                  animation: "heartFloat 3s ease-in-out infinite",
                  "@keyframes heartFloat": {
                    "0%, 100%": {
                      transform: "translateY(0) rotate(-8deg)",
                    },
                    "50%": {
                      transform: "translateY(-15px) rotate(8deg)",
                    },
                  },
                }}
              >
                💗
              </Box>
            </Stack>

            {/* Sparkle */}
            <Box
              sx={{
                position: "absolute",
                top: 25,
                right: 35,
                fontSize: 25,
                animation: "sparkle 3s ease-in-out infinite",
                "@keyframes sparkle": {
                  "0%, 100%": {
                    transform: "scale(1) rotate(0deg)",
                  },
                  "50%": {
                    transform: "scale(1.3) rotate(20deg)",
                  },
                },
              }}
            >
              ✨
            </Box>
          </Box>

          {/* FAVORITES CONTENT */}
          {favorites.length === 0 ? (
            <EmptyState
              title="No favorites yet!"
              description="You haven't saved any cute cats."
              buttonText="Explore Gallery"
              buttonLink="/gallery"
            />
          ) : (
            <>
              {/* Section title */}
              <Box>
                <Typography
                  sx={{
                    fontSize: { xs: "1.4rem", md: "1.7rem" },
                    fontWeight: 900,
                    color: "text.primary",
                  }}
                >
                  Your lovely collection
                </Typography>

                <Typography
                  color="text.secondary"
                  sx={{ mt: 0.5 }}
                >
                  Every little face you fell in love with 🐾
                </Typography>
              </Box>

              {/* Favorites Grid */}
              <Grid container spacing={3}>
                {favorites.map((cat) => (
                  <Grid
                    key={cat.id}
                    size={{ xs: 12, sm: 6, md: 4 }}
                    sx={{ minWidth: 0 }}
                  >
                    <CatImageCard cat={cat} />
                  </Grid>
                ))}
              </Grid>
            </>
          )}
        </Stack>
      </Container>
    </Box>
  );
};

export default FavoritesPage;
