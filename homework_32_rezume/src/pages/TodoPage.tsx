import {
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Box,
} from "@mui/material";

export const TodoPage = () => {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          mt: 4,
          mb: 4,
        }}
      >
        <Avatar
          sx={{
            width: 120,
            height: 120,
            mb: 2,
            bgcolor: "primary.main",
            fontSize: 48,
          }}
        >
          OO
        </Avatar>

        <Typography variant="h2">Олег Онищук</Typography>

        <Typography variant="h5">
          Провідний інженер / Front-End Developer
        </Typography>
      </Box>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5">Про мене</Typography>

          <Typography>
            Працюю з React, TypeScript, Redux Toolkit, Node.js, MongoDB та
            MySQL.
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
};
