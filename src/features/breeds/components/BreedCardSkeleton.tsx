
import { Card, CardContent, Skeleton } from "@mui/material";

const BreedCardSkeleton = () => {
  return (
    <Card
      sx={{
        height: "100%",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      {/* Cat Image */}
      <Skeleton
        variant="rectangular"
        height={220}
        animation="wave"
      />

      <CardContent>
        {/* Breed Name */}
        <Skeleton
          variant="text"
          width="65%"
          height={36}
          animation="wave"
        />

        {/* Description */}
        <Skeleton variant="text" width="100%" animation="wave" />
        <Skeleton variant="text" width="90%" animation="wave" />
        <Skeleton variant="text" width="75%" animation="wave" />

        {/* Button */}
        <Skeleton
          variant="rounded"
          width={120}
          height={36}
          sx={{ mt: 2, borderRadius: 5 }}
          animation="wave"
        />
      </CardContent>
    </Card>
  );
};

export default BreedCardSkeleton;
