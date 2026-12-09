
import { useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  Container,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import FavoriteRoundedIcon from "@mui/icons-material/FavoriteRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import { motion, useReducedMotion } from "motion/react";

import { useCatImages } from "../features/gallery/hook/useCatImage";
import CatImageCard from "../features/gallery/components/CatImageCard";
import CatCardSkeleton from "../components/common/CatCardSkeleton";
import { useFavoriteStore } from "../stores/favorites";

type GalleryFilter = "all" | "favorites" | "breeds";

const GalleryPage = () => {
  const shouldReduceMotion = useReducedMotion();

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] =
    useState<GalleryFilter>("all");

  const {
    data,
    isPending,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useCatImages();

  const isFavorite = useFavoriteStore(
    (state) => state.isFavorite
  );

  const cats = data?.pages.flatMap((page) => page.images) ?? [];

  const filteredCats = useMemo(() => {
    return cats.filter((cat) => {
      const breedName = cat.breeds?.[0]?.name ?? "";

      const matchesSearch = breedName
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "all" ||
        (activeFilter === "favorites" && isFavorite(cat.id)) ||
        (activeFilter === "breeds" && Boolean(breedName));

      return matchesSearch && matchesFilter;
    });
  }, [cats, search, activeFilter, isFavorite]);

  const sectionAnimation = {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 25 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: "easeOut" as const },
  };

  return (
    <Box sx={{ pb: 8 }}>
      <Container maxWidth="lg">

        {/* HERO */}
        <Box
          sx={{
            mt: { xs: 3, md: 5 },
            mb: 6,
            px: { xs: 3, md: 7 },
            py: { xs: 5, md: 7 },
            borderRadius: { xs: 5, md: 7 },
            position: "relative",
            overflow: "hidden",
            background:
              "linear-gradient(120deg, #FFF0E9 0%, #FCE4EC 52%, #EEE7FF 100%)",
            minHeight: { xs: 300, md: 350 },
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* DECORATIVE CIRCLES */}
          <Box
            sx={{
              position: "absolute",
              width: 220,
              height: 220,
              borderRadius: "50%",
              bgcolor: "#FFFFFF50",
              top: -90,
              right: "25%",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              width: 150,
              height: 150,
              borderRadius: "50%",
              bgcolor: "#FFFFFF40",
              bottom: -70,
              left: "35%",
            }}
          />

          <Stack
            spacing={3}
            sx={{ width: "100%", alignItems:"center", justifyContent:"space-between" ,  position: "relative", zIndex: 1  , direction: { xs: "column", md: "row"}}}
          >
            <Box sx={{ maxWidth: 550 }}>
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Chip
                  icon={<PetsRoundedIcon />}
                  label="A world full of whiskers"
                  sx={{
                    mb: 2.5,
                    bgcolor: "#FFFFFFB8",
                    color: "#A66D86",
                    fontWeight: 700,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: { xs: "2.5rem", md: "3.8rem" },
                    fontWeight: 900,
                    color: "#55443D",
                    lineHeight: 1.15,
                  }}
                >
                  The Cat
                  <Box component="span" sx={{ color: "#D889A8" }}>
                    {" "}Gallery
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    color: "#806B70",
                    fontSize: { xs: "0.95rem", md: "1.1rem" },
                    lineHeight: 1.9,
                    maxWidth: 440,
                  }}
                >
                  A little corner of the internet filled with
                  adorable cats, tiny paws and endless cuteness.
                </Typography>

                <Typography
                  sx={{
                    mt: 2.5,
                    color: "#B47791",
                    fontWeight: 700,
                  }}
                >
                  Find your favorite furry friend ♡
                </Typography>
              </motion.div>
            </Box>

            {/* FLOATING CAT */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      y: [0, -16, 0],
                      rotate: [-5, 5, -5],
                    }
              }
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                fontSize: "clamp(100px, 17vw, 175px)",
                lineHeight: 1,
                filter: "drop-shadow(0 15px 12px #A8798040)",
              }}
            >
              🐈
            </motion.div>
          </Stack>

          {/* FLOATING SPARKLE */}
          <motion.div
            animate={
              shouldReduceMotion ? {} : { rotate: 360, scale: [1, 1.2, 1] }
            }
            transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
            style={{
              position: "absolute",
              top: 30,
              right: 35,
              fontSize: 28,
            }}
          >
            ✨
          </motion.div>

          <motion.div
            animate={
              shouldReduceMotion ? {} : { y: [0, -8, 0] }
            }
            transition={{ duration: 2.5, repeat: Infinity }}
            style={{
              position: "absolute",
              bottom: 25,
              right: "43%",
              fontSize: 25,
            }}
          >
            💗
          </motion.div>
        </Box>

        {/* SEARCH AND FILTERS */}

{/* SEARCH AND FILTERS */}
<motion.div {...sectionAnimation}>
  <Box id="gallery-list" sx={{ mb: 5 }}>
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        mb: 3,
        justifyContent: "space-between",
        alignItems: { xs: "flex-start", sm: "center" },
      }}
    >
      <Box>
        <Typography
          sx={{
            fontWeight: 900,
            fontSize: { xs: "1.7rem", md: "2.2rem" },
            mb: 1,
          }}
        >
          Explore the cuteness 🐾
        </Typography>

        <Typography color="text.secondary">
          Search through our little collection of furry friends.
        </Typography>
      </Box>

      <Chip
        icon={<PetsRoundedIcon />}
        label={`${filteredCats.length} adorable cats`}
        sx={{
          bgcolor: "secondary.light",
          fontWeight: 700,
          px: 1,
        }}
      />
    </Stack>

    <TextField
      fullWidth
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      placeholder="Find your purrfect cat..."
      variant="outlined"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon
                sx={{ color: "#C47F9B", fontSize: 26 }}
              />
            </InputAdornment>
          ),
          endAdornment: search && (
            <InputAdornment position="end">
              <IconButton
                size="small"
                aria-label="Clear search"
                onClick={() => setSearch("")}
              >
                <CloseRoundedIcon />
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "18px",
          height: 60,
          fontWeight: 600,
          "& fieldset": {
            border: "none",
          },
          "&:hover fieldset": {
            border: "none",
          },
          "&.Mui-focused fieldset": {
            border: "2px solid #E9B5C9",
          },
        },
        "& input::placeholder": {
          color: "#B49AA5",
          opacity: 1,
        },
      }}
    />

    {/* FILTER CHIPS */}
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={{ mt: 2.5, flexWrap: "wrap" }}
    >
      <Chip
        label="All Cats 🐾"
        clickable
        onClick={() => setActiveFilter("all")}
        color={activeFilter === "all" ? "primary" : "default"}
        variant={activeFilter === "all" ? "filled" : "outlined"}
        sx={{ fontWeight: 700, borderRadius: 2 }}
      />

      <Chip
        icon={<FavoriteRoundedIcon />}
        label="Favorites"
        clickable
        onClick={() => setActiveFilter("favorites")}
        color={activeFilter === "favorites" ? "primary" : "default"}
        variant={activeFilter === "favorites" ? "filled" : "outlined"}
        sx={{ fontWeight: 700, borderRadius: 2 }}
      />

      <Chip
        label="With Breed Info"
        clickable
        onClick={() => setActiveFilter("breeds")}
        color={activeFilter === "breeds" ? "primary" : "default"}
        variant={activeFilter === "breeds" ? "filled" : "outlined"}
        sx={{ fontWeight: 700, borderRadius: 2 }}
      />
    </Stack>
  </Box>
</motion.div>


        {/* RESULTS COUNT */}
        {!isPending && !isError && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
              gap: 2,
            }}
          >
            <Typography sx={{ fontWeight: 800, color: "text.primary" }}>
              {activeFilter === "favorites"
                ? "Your favorite cats"
                : "Lovely little faces"}
            </Typography>

            <Typography variant="body2" color="text.secondary">
              {filteredCats.length} cats found
            </Typography>
          </Box>
        )}

        {/* LOADING */}
        {isPending && (
          <Box
            sx={{
              columnCount: { xs: 1, sm: 2, md: 3 },
              columnGap: "16px",
            }}
          >
            {Array.from({ length: 6 }).map((_, index) => (
              <Box
                key={index}
                sx={{
                  display: "inline-block",
                  width: "100%",
                  mb: "16px",
                  breakInside: "avoid",
                }}
              >
                <CatCardSkeleton index={index} />
              </Box>
            ))}
          </Box>
        )}

        {/* ERROR */}
        {isError && (
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            Failed to load cat images. Please try again.
          </Alert>
        )}

{!isPending && !isError && (
  <>
    {filteredCats.length > 0 ? (
      <Box
      sx={
        activeFilter === "favorites"
          ? {
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(3, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: { xs: 2, sm: 2.5, md: 3 },
              alignItems: "start",
            }
          : {
              columnCount: {
                xs: 1,
                sm: 2,
                md: 3,
              },
              columnGap: "16px",
              width: "100%",
            }
      }
      >
        {filteredCats.map((cat, index) => (
         <motion.div
         key={cat.id}
         initial={
           shouldReduceMotion ? false : { opacity: 0, y: 30 }
         }
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true, amount: 0.1 }}
         transition={{
           duration: 0.45,
           delay: (index % 6) * 0.06,
         }}
         style={
           activeFilter === "favorites"
             ? { minWidth: 0, height: "100%" }
             : {
                 display: "inline-block",
                 width: "100%",
                 marginBottom: "16px",
                 breakInside: "avoid",
                 verticalAlign: "top",
               }
         }
       >
         <CatImageCard cat={cat} />
       </motion.div>
        ))}
      </Box>
    ) : (
      <Box
        sx={{
          textAlign: "center",
          py: 9,
          px: 2,
          borderRadius: 5,
          bgcolor: "action.hover",
        }}
      >
        <Typography sx={{ fontSize: 65, mb: 2 }}>
          {activeFilter === "favorites" ? "💗" : "🐱"}
        </Typography>

        <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
          {activeFilter === "favorites"
            ? "No favorite cats yet!"
            : "No cats found!"}
        </Typography>

        <Typography color="text.secondary">
          {activeFilter === "favorites"
            ? "Tap the heart on any cat to save it here."
            : "Try searching with another breed name."}
        </Typography>

        {activeFilter !== "all" && (
          <Button
            onClick={() => {
              setActiveFilter("all");
              setSearch("");
            }}
            sx={{ mt: 2, borderRadius: 3 }}
          >
            Explore all cats
          </Button>
        )}
      </Box>
    )}
    
    {/* LOAD MORE */}
    {isFetchNextPageError && (
      <Alert severity="error" sx={{ mt: 3, borderRadius: 3 }}>
        Couldn't load more cats. Please try again.
      </Alert>
    )}

    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 6,
      }}
    >
      {hasNextPage && (
        <Button
          variant="contained"
          endIcon={<ExpandMoreRoundedIcon />}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          sx={{
            px: 5,
            py: 1.5,
            borderRadius: 4,
            fontWeight: 800,
            boxShadow: "0 8px 20px rgba(190,120,150,0.2)",
            "&:hover": {
              boxShadow: "0 12px 25px rgba(190,120,150,0.3)",
              transform: "translateY(-3px)",
            },
            transition: "all 0.25s ease",
          }}
        >
          {isFetchingNextPage
            ? "Loading cute cats..."
            : "Load More Cats 🐾"}
        </Button>
      )}

      {!hasNextPage && cats.length > 0 && (
        <Typography color="text.secondary" sx={{ fontWeight: 600 }}>
          You've seen all available cats! 💗
        </Typography>
      )}
    </Box>
  </>
)}

      </Container>
    </Box>
  );
};

export default GalleryPage;
