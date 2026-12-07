import { Container, Typography } from "@mui/material";

import { PeopleList } from "./Components/PeopleList";

import { Footer } from "./Components/Footer";

function App() {
  return (
    <Container maxWidth="md">
      <Typography
        variant="h2"
        textAlign="center"
        sx={{
          mt: 4,
          mb: 4,
        }}
      >
        SWAPI
      </Typography>

      <PeopleList />

      <Footer />
    </Container>
  );
}

export default App;
