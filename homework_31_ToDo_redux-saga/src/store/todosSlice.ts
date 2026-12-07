import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { type Todo } from "../types/todo";

interface TodosState {
  items: Todo[];
  loading: boolean;
  error: string | null;
}

const initialState: TodosState = {
  items: [],
  loading: false,
  error: null,
};

const todosSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    // --- 1. ЗАВАНТАЖЕННЯ (LOAD) ---
    fetchTodosRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchTodosSuccess: (state, action: PayloadAction<Todo[]>) => {
      state.loading = false;
      state.items = action.payload;
    },
    fetchTodosFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },

    // --- 2. ДОДАВАННЯ (ADD) ---
    addTodoRequest: (state, _action: PayloadAction<string>) => {
      state.loading = true;
      state.error = null;
    },
    addTodoSuccess: (state, action: PayloadAction<Todo>) => {
      state.loading = false;
      state.items.push(action.payload);
    },

    // --- 3. ВИЛУЧЕННЯ (DELETE) ---
    deleteTodoRequest: (state, _action: PayloadAction<string>) => {
      state.loading = true;
    },
    deleteTodoSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.items = state.items.filter((todo) => todo.id !== action.payload);
    },

    // --- 4. ВІДМІТКА ПРО ВИКОНАННЯ (TOGGLE) ---
    toggleTodoRequest: (state, _action: PayloadAction<string>) => {
      state.loading = true;
    },
    toggleTodoSuccess: (state, action: PayloadAction<string>) => {
      state.loading = false;
      const todo = state.items.find((item) => item.id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;
      }
    },

    // --- 5. РЕДАГУВАННЯ (EDIT) ---
    editTodoRequest: (
      state,
      _action: PayloadAction<{ id: string; title: string }>,
    ) => {
      state.loading = true;
    },
    editTodoSuccess: (
      state,
      action: PayloadAction<{ id: string; title: string }>,
    ) => {
      state.loading = false;
      const todo = state.items.find((item) => item.id === action.payload.id);
      if (todo) {
        todo.title = action.payload.title;
      }
    },

    // --- 6. ОЧИЩЕННЯ (CLEAR) ---
    clearTodosRequest: (state) => {
      state.loading = true;
    },
    clearTodosSuccess: (state) => {
      state.loading = false;
      state.items = [];
    },
  },
});

export const {
  fetchTodosRequest,
  fetchTodosSuccess,
  fetchTodosFailure,
  addTodoRequest,
  addTodoSuccess,
  deleteTodoRequest,
  deleteTodoSuccess,
  toggleTodoRequest,
  toggleTodoSuccess,
  editTodoRequest,
  editTodoSuccess,
  clearTodosRequest,
  clearTodosSuccess,
} = todosSlice.actions;

export default todosSlice.reducer;
