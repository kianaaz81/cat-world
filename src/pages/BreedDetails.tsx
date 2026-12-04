import { useParams, Link } from "react-router-dom";

import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardMedia,
  CircularProgress,
  Alert,
  Button,
  Chip,
  Stack,
} from "@mui/material";

import { useBreedDetails } from "../features/breeds/hooks/useBreedDetails";
import { useBreedImages } from "../features/breeds/hooks/useBreedImages";

const BreedDetailsPage = () => {
  const { breedId } = useParams();

  const {
    data: breed,
    isPending,
    isError,
  } = useBreedDetails(breedId);

  const {
    data: images,
    isPending: imagesPending,
  } = useBreedImages(breedId);

  if (isPending) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (isError || !breed) {
    return (
      <Container sx={{ py: 5 }}>
        <Alert severity="error">
          Failed to load breed details.
        </Alert>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 5 }}>
      <Button component={Link} to="/breeds" sx={{ mb: 3 }}>
        ← Back to Breeds
      </Button>

      <Typography variant="h3" sx={{ fontWeight: 800, mb: 2 }}>
        {breed.name}
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        {breed.description}
      </Typography>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Stack spacing={2}>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              About this breed
            </Typography>

            <Typography>
              <strong>Origin:</strong> {breed.origin}
            </Typography>

            <Typography>
              <strong>Life Span:</strong> {breed.life_span} years
            </Typography>

            <Typography>
              <strong>Temperament:</strong> {breed.temperament}
            </Typography>

            <Typography>
              <strong>Intelligence:</strong> {breed.intelligence}/5
            </Typography>

            <Typography>
              <strong>Adaptability:</strong> {breed.adaptability}/5
            </Typography>

            <Typography>
              <strong>Affection Level:</strong> {breed.affection_level}/5
            </Typography>
          </Stack>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
            Gallery 🐾
          </Typography>

          {imagesPending ? (
            <CircularProgress />
          ) : (
            <Grid container spacing={2}>
              {images?.map((image) => (
                <Grid
                  key={image.id}
                  size={{ xs: 6, sm: 4 }}
                >
                  <Card>
                    <CardMedia
                      component="img"
                      image={image.url}
                      alt={breed.name}
                      height="140"
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Grid>
      </Grid>

      <Stack direction="row" spacing={1} sx={{ mt: 4 }}>
        <Chip label={breed.origin} color="primary" />
        <Chip label={`${breed.life_span} years`} color="secondary" />
      </Stack>
    </Container>
  );
};

export default BreedDetailsPage;    