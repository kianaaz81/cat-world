import {
    Box,
    Card,
    CardContent,
    Grid,
    Typography,
  } from "@mui/material";
  
  import PetsIcon from "@mui/icons-material/Pets";
  
  const breeds = [
    "Persian",
    "British Shorthair",
    "Ragdoll",
    "Siamese",
  ];
  
  const PopularBreeds = () => {
    return (
        <Box sx={{ mt: 7 }}>
          <Typography component="h2" variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
            Meet Our Furry Friends 🐱
          </Typography>
  
          <Typography component="p" color="text.secondary" sx={{ mb: 3 }}>
            Discover some of the most popular cat breeds.
          </Typography>
  
          <Grid container spacing={2}>
            {breeds.map((breed) => (
              <Grid key={breed} size={{ xs: 6, md: 3 }}>
                <Card>
                  <CardContent
                    sx={{
                      py: 4,
                      textAlign: "center",
                    }}
                  >
                    <PetsIcon
                      sx={{
                        fontSize: 45,
                        color: "primary.main",
                        mb: 1,
                      }}
                    />
  
                    <Typography component="h3" variant="h6" sx={{ fontWeight: 700 }}>
                      {breed}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
    );
  };
  
  export default PopularBreeds;