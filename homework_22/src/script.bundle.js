// homework_22/src/script.bundle.js
"use strict";

var STORAGE_KEY = "jquery_todos";
var test = function test() {
  console.log("Babel works");
};
test();
var todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
function renderTodos() {
  $("#todoList").empty();
  todos.forEach(function (todo) {
    var li = $(
      '\n            <li\n                class="list-group-item d-flex justify-content-between align-items-center">\n\n                <div>\n\n                    <input\n                        type="checkbox"\n                        class="todo-check me-2"\n                        '
        .concat(
          todo.completed ? "checked" : "",
          '>\n\n                    <span\n                        class="todo-text ',
        )
        .concat(
          todo.completed ? "todo-completed" : "",
          '">\n                        ',
        )
        .concat(
          todo.text,
          '\n                    </span>\n\n                </div>\n\n                <button\n                    class="btn btn-danger btn-sm delete-btn">\n                    \u0412\u0438\u0434\u0430\u043B\u0438\u0442\u0438\n                </button>\n\n            </li>\n        ',
        ),
    );
    li.find(".todo-check").on("change", function () {
      todo.completed = $(this).is(":checked");
      saveTodos();
      renderTodos();
    });
    li.find(".delete-btn").on("click", function () {
      todos = todos.filter(function (item) {
        return item.id !== todo.id;
      });
      saveTodos();
      renderTodos();
    });
    li.find(".todo-text").on("click", function () {
      $("#modalText").text(todo.text);
      var modal = new bootstrap.Modal(document.getElementById("todoModal"));
      modal.show();
    });
    $("#todoList").append(li);
  });
}
$("#todoForm").on("submit", function (event) {
  event.preventDefault();
  var text = $("#todoInput").val().trim();
  if (!text) {
    return;
  }
  todos.push({
    id: Date.now(),
    text: text,
    completed: false,
  });
  saveTodos();
  renderTodos();
  $("#todoInput").val("");
});
renderTodos();
