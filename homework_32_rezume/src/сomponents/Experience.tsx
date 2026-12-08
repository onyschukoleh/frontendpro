import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { fetchPeople } from "../store/peopleThunk";

import { Card, Typography } from "@mui/material";

export const PeopleList = () => {
  const dispatch = useDispatch();

  const { people, loading } = useSelector((state: any) => state.people);

  useEffect(() => {
    dispatch(fetchPeople() as any);
  }, []);

  if (loading) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <>
      {people.map((person: any) => (
        <Card
          sx={{
            mb: 2,
            p: 2,
          }}
          key={person.name}
        >
          <Typography variant="h5">{person.name}</Typography>

          <Typography>Gender: {person.gender}</Typography>

          <Typography>Height: {person.height}</Typography>

          <Typography>Birth Year: {person.birth_year}</Typography>
        </Card>
      ))}
    </>
  );
};
