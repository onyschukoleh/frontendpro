const STORAGE_KEY = "todos";

const form = document.querySelector(".js-form");
const input = document.querySelector(".js-input");
const todosWrapper = document.querySelector(".js-todos-wrapper");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  todosWrapper.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.className = todo.completed
      ? "todo-item todo-item--checked"
      : "todo-item";

    li.innerHTML = `
            <input
                type="checkbox"
                ${todo.completed ? "checked" : ""}
            >

            <span class="todo-item__description">
                ${todo.text}
            </span>

            <button class="todo-item__delete">
                Видалити
            </button>
        `;

    const checkbox = li.querySelector("input");

    const deleteBtn = li.querySelector(".todo-item__delete");

    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;

      saveTodos();

      renderTodos();
    });

    deleteBtn.addEventListener("click", () => {
      todos = todos.filter((item) => item.id !== todo.id);

      saveTodos();

      renderTodos();
    });

    todosWrapper.appendChild(li);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const value = input.value.trim();

  if (!value) {
    return;
  }

  todos.push({
    id: Date.now(),
    text: value,
    completed: false,
  });

  saveTodos();

  renderTodos();

  input.value = "";
});

renderTodos();
