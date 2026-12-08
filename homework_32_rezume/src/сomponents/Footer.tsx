import { Button } from "@mui/material";

import { useDispatch } from "react-redux";

import { clearPeople } from "../store/peopleSlice";

export const Footer = () => {
  const dispatch = useDispatch();

  return (
    <Button
      color="error"
      variant="contained"
      onClick={() => {
        dispatch(clearPeople());
      }}
    >
      CLEAR DATA
    </Button>
  );
};
