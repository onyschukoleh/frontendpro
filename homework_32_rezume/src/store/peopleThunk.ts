import axios from "axios";

import {
  fetchPeopleStart,
  fetchPeopleSuccess,
  fetchPeopleError,
} from "./peopleSlice";

export const fetchPeople = () => async (dispatch: any) => {
  try {
    dispatch(fetchPeopleStart());

    const response = await axios.get("https://swapi.dev/api/people");

    dispatch(fetchPeopleSuccess(response.data.results));
  } catch {
    dispatch(fetchPeopleError("Помилка завантаження"));
  }
};
