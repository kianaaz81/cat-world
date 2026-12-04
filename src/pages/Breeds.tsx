
import { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Grid,
  Alert,
  Box,
  Button,
  InputAdornment,
  Stack,
  Chip,
} from "@mui/material";

import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { motion, useReducedMotion } from "motion/react";

import BreedCard from "../features/breeds/components/BreedCard";
import BreedCardSkeleton from "../features/breeds/components/BreedCardSkeleton";

import { useBreeds } from "../features/breeds/hooks/useBreeds";
import { useDebounce } from "../features/breeds/hooks/useDebounce";

const PAGE_SIZE = 9;

const BreedsPage = () => {
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const shouldReduceMotion = useReducedMotion();

  const debouncedSearch = useDebounce(search);
  const { data, isPending, isError } = useBreeds();

  const filteredBreeds = data?.filter((breed) =>
    breed.name.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const visibleBreeds = filteredBreeds?.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  };

  const handleSearchChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearch(event.target.value);
    setVisibleCount(PAGE_SIZE);
  };

  const handleClearSearch = () => {
    setSearch("");
    setVisibleCount(PAGE_SIZE);
  };
  
  const animationProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 35 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.6, ease: "easeOut" as const },
      };

  return (
    <Box sx={{ overflow: "hidden", pb: 10 }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 7 } }}>

        {/* HERO SECTION */}
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",
            borderRadius: { xs: 5, md: 8 },
            px: { xs: 3, md: 7 },
            py: { xs: 5, md: 7 },
            mb: { xs: 6, md: 9 },
            background:
              "linear-gradient(120deg, #FFF0E9 0%, #FCE4EC 48%, #EEE7FF 100%)",
            color: "#55443D",
          }}
        >
          {/* Decorative elements */}
          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, -12, 0], rotate: [0, 8, 0] }
            }
            transition={{ duration: 4, repeat: Infinity }}
            style={{
              position: "absolute",
              top: "12%",
              right: "8%",
              fontSize: 30,
            }}
          >
            ✨
          </motion.div>

          <motion.div
            animate={
              shouldReduceMotion
                ? {}
                : { y: [0, 12, 0], rotate: [0, -12, 0] }
            }
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              position: "absolute",
              bottom: "15%",
              right: "42%",
              fontSize: 25,
            }}
          >
            💗
          </motion.div>

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={4}
            sx={{ alignItems: "center", justifyContent: "space-between", gap: 4 }}
          >
            <Box sx={{ maxWidth: 550, zIndex: 1 }}>
              <Chip
                icon={<AutoAwesomeRoundedIcon />}
                label="A little world of cats"
                sx={{
                  mb: 3,
                  bgcolor: "#FFFFFFA8",
                  color: "#A16F85",
                  fontWeight: 700,
                  "& .MuiChip-icon": { color: "#C88AA7" },
                }}
              />

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: "2.3rem", md: "3.6rem" },
                  lineHeight: 1.2,
                  mb: 2,
                  color: "#55443D",
                }}
              >
                Find your
                <Box component="span" sx={{ color: "#C47F9B" }}>
                  {" "}purrfect{" "}
                </Box>
                cat!
              </Typography>

              <Typography
                sx={{
                  color: "#806B67",
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  lineHeight: 1.9,
                  maxWidth: 440,
                  mb: 3,
                }}
              >
                Every cat has its own personality.
                Explore adorable breeds and find your
                new furry favorite.
              </Typography>

              <Button
                variant="contained"
                href="#breed-list"
                endIcon={<ArrowDownwardRoundedIcon />}
                sx={{
                  bgcolor: "#C47F9B",
                  color: "#fff",
                  px: 3.5,
                  py: 1.4,
                  borderRadius: 50,
                  fontWeight: 800,
                  boxShadow: "0 8px 20px #C47F9B40",
                  "&:hover": {
                    bgcolor: "#AD6987",
                    transform: "translateY(-3px)",
                  },
                  transition: "0.3s",
                }}
              >
                Explore Breeds
              </Button>
            </Box>

            {/* Animated cat sticker */}
            <Box
              sx={{
                position: "relative",
                width: { xs: 190, md: 290 },
                height: { xs: 190, md: 290 },
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Box
                sx={{
                  position: "absolute",
                  width: "85%",
                  height: "85%",
                  borderRadius: "50%",
                  bgcolor: "#FFFFFF80",
                  border: "2px dashed #D9A9B9",
                }}
              />

              <motion.div
                animate={
                  shouldReduceMotion
                    ? {}
                    : {
                        y: [0, -15, 0],
                        rotate: [-5, 5, -5],
                      }
                }
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{
                  position: "relative",
                  fontSize: "clamp(100px, 15vw, 170px)",
                  zIndex: 1,
                  filter: "drop-shadow(0 12px 10px #A8798030)",
                }}
              >
                🐈
              </motion.div>

              <motion.div
                animate={shouldReduceMotion ? {} : { rotate: 360 }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  fontSize: 35,
                }}
              >
                ⭐
              </motion.div>

              <motion.div
                animate={
                  shouldReduceMotion ? {} : { y: [0, -8, 0] }
                }
                transition={{ duration: 2, repeat: Infinity }}
                style={{
                  position: "absolute",
                  bottom: 15,
                  left: 5,
                  fontSize: 30,
                }}
              >
                🐾
              </motion.div>
            </Box>
          </Stack>
        </Box>

        {/* SEARCH SECTION */}
        <motion.div {...animationProps}>
          <Box id="breed-list" sx={{ mb: 5 }}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              sx={{ mb: 3 , justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, gap: 2 }}
            >
              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: "1.7rem", md: "2.2rem" },
                    mb: 1,
                  }}
                >
                  Meet the breeds
                  <Box component="span" sx={{ ml: 1 }}>
                    🐾
                  </Box>
                </Typography>

                <Typography color="text.secondary">
                  Which one will steal your heart?
                </Typography>
              </Box>

              <Chip
                icon={<PetsRoundedIcon />}
                label={`${filteredBreeds?.length ?? 0} adorable breeds`}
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
      onChange={handleSearchChange}
      placeholder="Find your purrfect cat..."
      variant="outlined"
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchRoundedIcon
                sx={{
                  color: "#C47F9B",
                  fontSize: 26,
                }}
              />
            </InputAdornment>
          ),
          endAdornment: search && (
            <InputAdornment position="end">
              <CloseRoundedIcon
             onClick={handleClearSearch}
                sx={{
                  color: "#B58B9C",
                  cursor: "pointer",
                  "&:hover": { color: "#D77D9F" },
                }}
              />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "18px",
          height: 60,
          fontWeight: 600,
          color: "#55443D",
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
          </Box>
        </motion.div>

        {/* ERROR */}
        {isError && (
          <Alert severity="error" sx={{ borderRadius: 3 }}>
            Failed to load breeds. Please try again.
          </Alert>
        )}

        {/* LOADING */}
        {isPending && (
          <Grid container spacing={3}>
            {Array.from({ length: 6 }).map((_, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }}>
                <BreedCardSkeleton />
              </Grid>
            ))}
          </Grid>
        )}

        {/* BREEDS */}
        {!isPending && !isError && (
          <>
            <Grid container spacing={{ xs: 2.5, md: 3 }}>
              {visibleBreeds?.map((breed, index) => (
                <Grid
                  key={breed.id}
                  size={{ xs: 12, sm: 6, md: 4 }}
                >
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : { opacity: 0, y: 35 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.5,
                      delay: (index % 3) * 0.1,
                    }}
                    style={{ height: "100%" }}
                  >
                    <BreedCard breed={breed} />
                  </motion.div>
                </Grid>
              ))}
            </Grid>

            {/* EMPTY STATE */}
            {filteredBreeds?.length === 0 && (
              <Box
                sx={{
                  textAlign: "center",
                  py: 9,
                  borderRadius: 5,
                  bgcolor: "action.hover",
                }}
              >
                <Typography sx={{ fontSize: 65, mb: 2 }}>
                  😿
                </Typography>

                <Typography variant="h6" sx={{fontWeight: 800}}>
                  No kitties found!
                </Typography>

                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  Try searching with another breed name.
                </Typography>
              </Box>
            )}

            {/* SHOW MORE */}
            {visibleBreeds &&
              visibleBreeds.length < (filteredBreeds?.length ?? 0) && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 6,
                  }}
                >
                  <Button
                    variant="contained"
                    onClick={handleShowMore}
                    endIcon={<ArrowDownwardRoundedIcon />}
                    sx={{
                      px: 5,
                      py: 1.5,
                      borderRadius: 50,
                      fontWeight: 800,
                      bgcolor: "primary.main",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
                      "&:hover": {
                        transform: "translateY(-3px)",
                      },
                      transition: "0.3s",
                    }}
                  >
                    Show More
                  </Button>
                </Box>
              )}
          </>
        )}
      </Container>
    </Box>
  );
};

export default BreedsPage;
