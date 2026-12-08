import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./сomponents/Header";

import { HomePage } from "./pages/HomePage";

import { TodoPage } from "./pages/TodoPage";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/todo" element={<TodoPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
