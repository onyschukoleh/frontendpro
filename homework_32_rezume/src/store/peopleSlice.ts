import { createSlice } from "@reduxjs/toolkit";
import { type PeopleState } from "../types";

const initialState: PeopleState = {
  people: [],
  loading: false,
  error: null,
};

const peopleSlice = createSlice({
  name: "people",

  initialState,

  reducers: {
    fetchPeopleStart: (state) => {
      state.loading = true;
    },

    fetchPeopleSuccess: (state, action) => {
      state.loading = false;
      state.people = action.payload;
    },

    fetchPeopleError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearPeople: (state) => {
      state.people = [];
    },
  },
});

export const {
  fetchPeopleStart,
  fetchPeopleSuccess,
  fetchPeopleError,
  clearPeople,
} = peopleSlice.actions;

export const peopleReducer = peopleSlice.reducer;
