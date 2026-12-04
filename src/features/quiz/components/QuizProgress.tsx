import { Box, LinearProgress, Typography } from "@mui/material";

interface Props {
  current: number;
  total: number;
}

const QuizProgress = ({ current, total }: Props) => {
  const progress = (current / total) * 100;

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          mb: 1,
        }}
      >
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{fontWeight:700}}
        >
          YOUR CAT JOURNEY
        </Typography>

        <Typography
          variant="body2"
          color="primary.main"
          sx={{fontWeight:800}}
        >
          {current} / {total}
        </Typography>
      </Box>

      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 9,
          borderRadius: 10,
          bgcolor: "action.hover",
          "& .MuiLinearProgress-bar": {
            borderRadius: 10,
            bgcolor: "primary.main",
          },
        }}
      />
    </Box>
  );
};

export default QuizProgress;