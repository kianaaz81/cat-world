
import { Card, CardContent, Skeleton, Stack } from "@mui/material";

const CatCardSkeleton = () => {
  return (
    <Card>
      <Skeleton variant="rectangular" height={200} />

      <CardContent>
        <Stack spacing={1}>
          <Skeleton variant="text" width="60%" height={30} />
          <Skeleton variant="text" width="90%" />
          <Skeleton variant="text" width="40%" />
        </Stack>
      </CardContent>
    </Card>
  );
};

export default CatCardSkeleton;
