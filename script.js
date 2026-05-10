const form = document.getElementById("form");
const todosContainer = document.getElementById("todos");
const completedContainer = document.getElementById("completed-todos");
const deleteAllButton = document.getElementById("delete-all");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const priority = document.getElementById("priority").value;

  createTodo(title, date, priority);

  form.reset();
});

function createTodo(title, date, priority) {

  const todoItem = document.createElement("div");
  todoItem.classList.add("todo-item");

  const todoInfo = document.createElement("div");
  todoInfo.classList.add("todo-info");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const content = document.createElement("div");

  const taskTitle = document.createElement("h3");
  taskTitle.innerText = title;

  const taskDate = document.createElement("p");
  taskDate.innerText = `Deadline: ${date}`;

  const priorityBadge = document.createElement("span");
  priorityBadge.innerText = priority;
  priorityBadge.classList.add("priority");
  priorityBadge.classList.add(priority.toLowerCase());

  content.append(taskTitle, taskDate, priorityBadge);

  todoInfo.append(checkbox, content);

  const deleteButton = document.createElement("button");
  deleteButton.innerText = "Delete";
  deleteButton.classList.add("btn-delete");

  todoItem.append(todoInfo, deleteButton);

  todosContainer.append(todoItem);

  checkbox.addEventListener("change", function() {

    if (checkbox.checked) {
      content.classList.add("completed");
      completedContainer.append(todoItem);
    } else {
      content.classList.remove("completed");
      todosContainer.append(todoItem);
    }

  });

  deleteButton.addEventListener("click", function() {
    todoItem.remove();
  });
}

deleteAllButton.addEventListener("click", function() {
  todosContainer.innerHTML = "";
  completedContainer.innerHTML = "";
});
