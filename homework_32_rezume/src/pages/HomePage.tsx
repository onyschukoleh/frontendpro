import { Container, Typography, Card, CardContent } from "@mui/material";

export const HomePage = () => {
  return (
    <Container maxWidth="md">
      <Typography variant="h2" sx={{ mt: 4 }}>
        Олег Онищук
      </Typography>

      <Typography variant="h5" sx={{ mb: 4 }}>
        Провідний інженер / Front-End Developer
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5">Про мене</Typography>

          <Typography>
            Працюю з Node.js, React, TypeScript, MongoDB, MySQL, Redux Toolkit.
          </Typography>
        </CardContent>
      </Card>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5">Навички</Typography>

          <ul>
            <li>React</li>
            <li>TypeScript</li>
            <li>Redux Toolkit</li>
            <li>Material UI</li>
            <li>Node.js</li>
            <li>Express</li>
            <li>MongoDB</li>
            <li>MySQL</li>
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h5">Досвід</Typography>

          <Typography>
            Розробка внутрішніх веб-систем, адміністрування серверів, робота з
            БД та API.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};
