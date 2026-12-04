
import { Box, Typography, useTheme } from "@mui/material";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RadioButtonUncheckedRoundedIcon from "@mui/icons-material/RadioButtonUncheckedRounded";
import { motion } from "motion/react";

interface Props {
  text: string;
  index: number;
  selected: boolean;
  onClick: () => void;
}

const optionColors = [
  "#FFF0E8",
  "#F0EBFF",
  "#E9F5EC",
  "#FCEAF1",
];

const darkOptionColors = [
  "#40332F",
  "#383246",
  "#303D36",
  "#42323B",
];

const QuizOptionCard = ({
  text,
  index,
  selected,
  onClick,
}: Props) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";

  const backgroundColor = isDark
    ? darkOptionColors[index % darkOptionColors.length]
    : optionColors[index % optionColors.length];

  return (
    <Box
      component={motion.button}
      type="button"
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      sx={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        gap: 2,
        textAlign: "left",
        border: selected ? "2px solid" : "1px solid",
        borderColor: selected
          ? "primary.main"
          : isDark
            ? "rgba(255,255,255,0.12)"
            : "divider",
        borderRadius: 3,
        p: 2,
        cursor: "pointer",
        bgcolor: selected
          ? isDark
            ? "rgba(216,139,166,0.22)"
            : "action.selected"
          : backgroundColor,
        transition: "all 0.2s ease",

        "&:hover": {
          borderColor: "primary.main",
          filter: isDark ? "brightness(1.12)" : "brightness(0.98)",
        },
      }}
    >
      {/* Option Letter */}
      <Box
        sx={{
          width: 38,
          height: 38,
          flexShrink: 0,
          borderRadius: 2,
          display: "grid",
          placeItems: "center",
          bgcolor: selected
            ? "primary.main"
            : isDark
              ? "rgba(255,255,255,0.1)"
              : "rgba(255,255,255,0.75)",
          color: selected
            ? "#FFFFFF"
            : isDark
              ? "#FFFFFF"
              : "#55443D",
          fontWeight: 800,
          fontSize: "0.9rem",
          border: "1px solid",
          borderColor: selected
            ? "primary.main"
            : isDark
              ? "rgba(255,255,255,0.15)"
              : "rgba(85,68,61,0.08)",
          transition: "all 0.2s ease",
        }}
      >
        {String.fromCharCode(65 + index)}
      </Box>

      {/* Option Text */}
      <Typography
        sx={{
          flex: 1,
          fontSize: { xs: "0.88rem", sm: "0.95rem" },
          fontWeight: selected ? 700 : 500,
          color: isDark ? "#F8EDEF" : "#55443D",
          lineHeight: 1.6,
        }}
      >
        {text}
      </Typography>

      {/* Selection Icon */}
      {selected ? (
        <CheckCircleRoundedIcon
          sx={{
            color: "primary.main",
            flexShrink: 0,
          }}
        />
      ) : (
        <RadioButtonUncheckedRoundedIcon
          sx={{
            color: isDark ? "#B9A8B5" : "#B7A9A3",
            flexShrink: 0,
          }}
        />
      )}
    </Box>
  );
};

export default QuizOptionCard;
