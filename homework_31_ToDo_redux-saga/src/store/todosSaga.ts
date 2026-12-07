import {
  call,
  put,
  takeEvery,
  takeLatest,
  delay,
  select,
} from "redux-saga/effects";
import { type PayloadAction } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";
import {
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
} from "./todosSlice";
import { type Todo } from "../types/todo";
import { type RootState } from "./store";

const STORAGE_KEY = "saga_todos";

// Допоміжна функція для синхронізації поточного стану в localStorage
function* syncWithLocalStorage() {
  const items: Todo[] = yield select((state: RootState) => state.todos.items);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// 1. Завантаження TODO
function* handleFetchTodos() {
  try {
    yield delay(400); // Імітація мережевого запиту
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed: Todo[] = JSON.parse(saved);
      yield put(fetchTodosSuccess(parsed));
    } else {
      // Якщо localStorage порожній, можна завантажити початкові дані з API або повернути []
      const response: Response = yield call(fetch, "https://typicode.com");
      const data: Array<{ id: number; title: string; completed: boolean }> =
        yield call([response, "json"]);

      const formatted: Todo[] = data.map((item) => ({
        id: String(item.id),
        title: item.title,
        completed: item.completed,
      }));

      yield put(fetchTodosSuccess(formatted));
      yield call(syncWithLocalStorage);
    }
  } catch (error) {
    yield put(
      fetchTodosFailure(
        error instanceof Error ? error.message : "Помилка завантаження",
      ),
    );
  }
}

// 2. Додавання TODO
function* handleAddTodo(action: PayloadAction<string>) {
  yield delay(200);
  const newTodo: Todo = {
    id: nanoid(),
    title: action.payload,
    completed: false,
  };
  yield put(addTodoSuccess(newTodo));
  yield call(syncWithLocalStorage);
}

// 3. Вилучення TODO
function* handleDeleteTodo(action: PayloadAction<string>) {
  yield delay(200);
  yield put(deleteTodoSuccess(action.payload));
  yield call(syncWithLocalStorage);
}

// 4. Відмітка про виконання
function* handleToggleTodo(action: PayloadAction<string>) {
  yield delay(150);
  yield put(toggleTodoSuccess(action.payload));
  yield call(syncWithLocalStorage);
}

// 5. Редагування TODO
function* handleEditTodo(action: PayloadAction<{ id: string; title: string }>) {
  yield delay(200);
  yield put(editTodoSuccess(action.payload));
  yield call(syncWithLocalStorage);
}

// 6. Очищення списку
function* handleClearTodos() {
  yield delay(200);
  yield put(clearTodosSuccess());
  localStorage.removeItem(STORAGE_KEY);
}

// Головна Watcher-сага
export function* todosWatcherSaga() {
  yield takeLatest(fetchTodosRequest.type, handleFetchTodos);
  yield takeEvery(addTodoRequest.type, handleAddTodo);
  yield takeEvery(deleteTodoRequest.type, handleDeleteTodo);
  yield takeEvery(toggleTodoRequest.type, handleToggleTodo);
  yield takeEvery(editTodoRequest.type, handleEditTodo);
  yield takeLatest(clearTodosRequest.type, handleClearTodos);
}
