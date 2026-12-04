
import { Box, Typography, Button } from "@mui/material";
import PetsIcon from "@mui/icons-material/Pets";
import { Link } from "react-router-dom";

interface Props {
  title: string;
  description: string;
  buttonText?: string;
  buttonLink?: string;
}

const EmptyState = ({
  title,
  description,
  buttonText,
  buttonLink,
}: Props) => {
  return (
    <Box
      sx={{ textAlign: "center", py: 8, px: 22 }}
      component="div"
    >
      <PetsIcon
        sx={{
          fontSize: 80,
          color: "primary.main",
          mb: 2,
        }}
      />

      <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
        {title}
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {description}
      </Typography>

      {buttonText && buttonLink && (
        <Button
          component={Link}
          to={buttonLink}
          variant="contained"
        >
          {buttonText}
        </Button>
      )}
    </Box>
  );
};

export default EmptyState;
