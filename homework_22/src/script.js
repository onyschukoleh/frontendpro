// homework_22/src/script.js

const STORAGE_KEY = "jquery_todos";
const test = () => {
  console.log("Webpack Watch works");
};

test();
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function renderTodos() {
  $("#todoList").empty();

  todos.forEach((todo) => {
    const li = $(`
            <li
                class="list-group-item d-flex justify-content-between align-items-center">

                <div>

                    <input
                        type="checkbox"
                        class="todo-check me-2"
                        ${todo.completed ? "checked" : ""}>

                    <span
                        class="todo-text ${todo.completed ? "todo-completed" : ""}">
                        ${todo.text}
                    </span>

                </div>

                <button
                    class="btn btn-danger btn-sm delete-btn">
                    Видалити
                </button>

            </li>
        `);

    li.find(".todo-check").on("change", function () {
      todo.completed = $(this).is(":checked");

      saveTodos();

      renderTodos();
    });

    li.find(".delete-btn").on("click", function () {
      todos = todos.filter((item) => item.id !== todo.id);

      saveTodos();

      renderTodos();
    });

    li.find(".todo-text").on("click", function () {
      $("#modalText").text(todo.text);

      const modal = new bootstrap.Modal(document.getElementById("todoModal"));

      modal.show();
    });

    $("#todoList").append(li);
  });
}

$("#todoForm").on("submit", function (event) {
  event.preventDefault();

  const text = $("#todoInput").val().trim();

  if (!text) {
    return;
  }

  todos.push({
    id: Date.now(),
    text,
    completed: false,
  });

  saveTodos();

  renderTodos();

  $("#todoInput").val("");
});

renderTodos();
