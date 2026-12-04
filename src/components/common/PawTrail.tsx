
import { useEffect, useState } from "react";
import { Box, useTheme } from "@mui/material";
import { motion, useReducedMotion } from "motion/react";

const pawPositions = [
  { x: 8, y: 3, rotate: -25 },
  { x: 20, y: 7, rotate: 15 },
  { x: 35, y: 11, rotate: -15 },
  { x: 52, y: 16, rotate: 20 },
  { x: 72, y: 21, rotate: 30 },
  { x: 85, y: 27, rotate: -20 },
  { x: 75, y: 33, rotate: 15 },
  { x: 58, y: 39, rotate: -25 },
  { x: 38, y: 45, rotate: 20 },
  { x: 18, y: 51, rotate: -20 },
  { x: 8, y: 57, rotate: 15 },
  { x: 22, y: 63, rotate: -20 },
  { x: 42, y: 69, rotate: 20 },
  { x: 62, y: 75, rotate: -15 },
  { x: 82, y: 81, rotate: 20 },
  { x: 75, y: 87, rotate: -20 },
  { x: 55, y: 93, rotate: 15 },
];

const PawTrail = () => {
  const theme = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
        const scrollHeight = document.documentElement.scrollHeight;
      
        // Start showing paw prints immediately
        const currentProgress = Math.min(
          (window.scrollY + window.innerHeight) / scrollHeight,
          1
        );
      
        setProgress(currentProgress);
      };
    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const currentProgress = shouldReduceMotion ? 1 : progress;

  return (
    <Box
      aria-hidden="true"
      sx={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Zigzag path */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
        }}
      >
        <path
          d="
            M 8 3
            C 35 5, 65 17, 85 27
            S 65 40, 55 43
            S 18 53, 8 57
            S 35 70, 82 81
            S 65 94, 55 99
          "
          fill="none"
          stroke={theme.palette.primary.main}
          strokeWidth="0.35"
          strokeDasharray="1 1.5"
          pathLength="1"
          strokeDashoffset={1 - currentProgress}
          style={{
            transition: shouldReduceMotion
              ? "none"
              : "stroke-dashoffset 0.2s linear",
          }}
        />
      </svg>

      {/* Paw prints */}
      {pawPositions.map((paw, index) => {
        const isVisible =
          currentProgress >= paw.y / 100 * 0.85 || index === 0;

        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              opacity: isVisible ? 0.32 : 0,
              scale: isVisible ? 1 : 0.5,
            }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.45,
              ease: "easeOut",
            }}
            style={{
              position: "absolute",
              top: `${paw.y}%`,
              left: `${paw.x}%`,
              transform: `translate(-50%, -50%)`,
            }}
          >
            <svg
              viewBox="0 0 32 32"
              width="clamp(18px, 2.5vw, 29px)"
              height="clamp(18px, 2.5vw, 29px)"
              style={{
                transform: `rotate(${paw.rotate}deg)`,
                display: "block",
              }}
            >
              <g fill={theme.palette.primary.main}>
                <ellipse cx="16" cy="20" rx="7" ry="6" />
                <ellipse cx="7" cy="12" rx="3.2" ry="4" />
                <ellipse cx="13" cy="7" rx="3.2" ry="4" />
                <ellipse cx="20" cy="7" rx="3.2" ry="4" />
                <ellipse cx="26" cy="12" rx="3.2" ry="4" />
              </g>
            </svg>
          </motion.div>
        );
      })}
    </Box>
  );
};

export default PawTrail;
