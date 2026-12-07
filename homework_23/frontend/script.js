const API_URL = "http://localhost:3000/api/todos";

const todoList = document.getElementById("todoList");

const input = document.getElementById("todoInput");

const addBtn = document.getElementById("addBtn");

async function loadTodos() {
  const response = await fetch(API_URL);

  const todos = await response.json();

  todoList.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");

    li.innerHTML = `
            ${todo.text}
            <button onclick="deleteTodo('${todo._id}')">
                Видалити
            </button>
        `;

    todoList.appendChild(li);
  });
}

async function addTodo() {
  const text = input.value.trim();

  if (!text) {
    return;
  }

  await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      text,
    }),
  });

  input.value = "";

  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  loadTodos();
}

addBtn.addEventListener("click", addTodo);

loadTodos();
