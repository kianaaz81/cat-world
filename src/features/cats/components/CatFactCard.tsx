
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";

import { motion, useReducedMotion } from "motion/react";

import { useCatFact } from "../hooks/useCatFact";

const CatFactCard = () => {
  const {
    data,
    isPending,
    isError,
    refetch,
    isFetching,
  } = useCatFact();

  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <Card
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: { xs: 4, md: 6 },
          background: (theme) =>
            theme.palette.mode === "light"
              ? "linear-gradient(135deg, #FFF0E9 0%, #FCE1E9 55%, #F0E9FF 100%)"
              : "linear-gradient(135deg, #352A35 0%, #493441 55%, #393047 100%)",
          border: "1px solid",
          borderColor: (theme) =>
            theme.palette.mode === "light"
              ? "rgba(255,255,255,0.8)"
              : "rgba(255,255,255,0.08)",
          boxShadow: "0 12px 35px rgba(90, 55, 75, 0.09)",
        }}
      >
        {/* Decorative circles */}
        <Box
          sx={{
            position: "absolute",
            width: 180,
            height: 180,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.13)",
            top: -90,
            right: -50,
          }}
        />

        <Box
          sx={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: "50%",
            bgcolor: "rgba(255,255,255,0.1)",
            bottom: -65,
            left: -35,
          }}
        />

        {/* Floating decoration */}
        <motion.div
          style={{
            position: "absolute",
            top: 25,
            right: 30,
            fontSize: 27,
            pointerEvents: "none",
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, -8, 0], rotate: [0, 12, 0] }
          }
          transition={{ duration: 3, repeat: Infinity }}
        >
          ✨
        </motion.div>

        <motion.div
          style={{
            position: "absolute",
            bottom: 25,
            right: 10,
            fontSize: 32,
            pointerEvents: "none",
            zIndex: 1,
          }}
          animate={
            shouldReduceMotion
              ? undefined
              : { y: [0, 8, 0], rotate: [0, -10, 0] }
          }
          transition={{ duration: 4, repeat: Infinity }}
        >
          💗
        </motion.div>

        <CardContent
          sx={{
            position: "relative",
            p: { xs: 3, sm: 4, md: 5 },
            "&:last-child": { pb: { xs: 3, sm: 4, md: 5 } },
          }}
        >
          <Stack spacing={3}>
            {/* Header */}
            <Stack direction="row" sx={{alignItems: "center"}} spacing={1.5}>
              <Box
                sx={{
                  width: 46,
                  height: 46,
                  borderRadius: 3,
                  bgcolor: "rgba(255,255,255,0.55)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AutoAwesomeRoundedIcon
                  sx={{ color: "#D4779A", fontSize: 25 }}
                />
              </Box>

              <Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 900,
                    color: (theme) =>
                      theme.palette.mode === "light"
                        ? "#59404F"
                        : "#FFF0F6",
                  }}
                >
                  Today's Cat Fact
                </Typography>

                <Typography
                  variant="caption"
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "light"
                        ? "#987B8A"
                        : "#DCC3D3",
                  }}
                >
                  A little dose of feline knowledge
                </Typography>
              </Box>
            </Stack>

            {/* Fact Content */}
            <Box
              sx={{
                p: { xs: 2.5, md: 3 },
                borderRadius: 4,
                bgcolor: (theme) =>
                  theme.palette.mode === "light"
                    ? "rgba(255,255,255,0.65)"
                    : "rgba(255,255,255,0.07)",
                border: "1px dashed",
                borderColor: (theme) =>
                  theme.palette.mode === "light"
                    ? "#E8B9CC"
                    : "#74576D",
                minHeight: 115,
                display: "flex",
                alignItems: "center",
              }}
            >
              {isPending ? (
                <Stack spacing={1} sx={{width: "100%"}}>
                  <Skeleton variant="text" width="100%" height={28} />
                  <Skeleton variant="text" width="90%" height={28} />
                  <Skeleton variant="text" width="65%" height={28} />
                </Stack>
              ) : isError ? (
                <Alert
                  severity="error"
                  sx={{ width: "100%", borderRadius: 3 }}
                >
                  Couldn't load cat fact. Please try again!
                </Alert>
              ) : (
                <Typography
                  sx={{
                    color: "text.primary",
                    fontSize: { xs: "0.95rem", md: "1.05rem" },
                    lineHeight: 2,
                    fontWeight: 500,
                  }}
                >
                  "{data.fact}"
                </Typography>
              )}
            </Box>

            {/* Footer */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              sx={{alignItems: { xs: "stretch", sm: "center" , justifyContent: "space-between" }}}
              spacing={2}
            >
              <Stack direction="row"spacing={1} sx={{alignItems: "center"}}>
                <PetsRoundedIcon
                  sx={{
                    color: (theme) =>
                      theme.palette.mode === "light"
                        ? "#79966E"
                        : "#B9D9A9",
                  }}
                />

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 600 }}
                >
                  Made for cat lovers
                </Typography>
              </Stack>

              <Button
                variant="contained"
                onClick={() => refetch()}
                disabled={isFetching}
                startIcon={<RefreshRoundedIcon />}
                sx={{
                  borderRadius: 6,
                  px: 3,
                  py: 1.2,
                  fontWeight: 800,
                  bgcolor: "#D982A3",
                  color: "#fff",
                  "&:hover": {
                    bgcolor: "#C96F93",
                    transform: "translateY(-3px)",
                  },
                  "&.Mui-disabled": {
                    bgcolor: "action.disabledBackground",
                    color: "text.disabled",
                  },
                  transition: "all 0.25s ease",
                }}
              >
                {isFetching ? "Getting a new fact..." : "New Fact"}
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default CatFactCard;
