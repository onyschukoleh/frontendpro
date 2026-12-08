import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { Provider } from "react-redux";

import App from "./App";
import { store } from "./store";

const renderApp = () => {
  return render(
    <Provider store={store}>
      <App />
    </Provider>,
  );
};

describe("TODO App", () => {
  test("renders application title", () => {
    renderApp();

    expect(
      screen.getByText(/React\+TS MUI Redax\+toolkit/i),
    ).toBeInTheDocument();
  });

  test("renders task input", () => {
    renderApp();

    expect(screen.getByLabelText("Завдання")).toBeInTheDocument();
  });

  test("renders search input", () => {
    renderApp();

    expect(screen.getByLabelText("Пошук")).toBeInTheDocument();
  });

  test("allows typing task text", async () => {
    renderApp();

    const taskInput = screen.getByLabelText("Завдання");

    await userEvent.type(taskInput, "Test 123");

    expect(taskInput).toHaveValue("Test 123");
  });

  test("add button disabled on empty form", () => {
    renderApp();

    const button = screen.getByRole("button", {
      name: /add todo/i,
    });

    expect(button).toBeDisabled();
  });
});
