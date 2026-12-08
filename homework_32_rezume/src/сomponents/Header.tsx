import { AppBar, Toolbar, Button } from "@mui/material";

import { Link } from "react-router-dom";

export const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">
          Home
        </Button>
        <Button color="inherit" component={Link} to="/todo">
          Todo
        </Button>
      </Toolbar>
    </AppBar>
  );
};
