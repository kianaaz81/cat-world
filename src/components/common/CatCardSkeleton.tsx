import { Box, Skeleton } from "@mui/material";

const heights = [220, 280, 190, 320, 240, 260];

interface Props {
  index?: number;
}

const CatCardSkeleton = ({ index = 0 }: Props) => {
  const height = heights[index % heights.length];

  return (
    <Box>
      <Skeleton
        variant="rounded"
        height={height}
        sx={{ borderRadius: "16px", transform: "none" }}
      />
      <Skeleton variant="text" width="55%" height={28} sx={{ mt: 1.25 }} />
      <Skeleton variant="text" width="80%" height={20} />
    </Box>
  );
};

export default CatCardSkeleton;
