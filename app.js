const taskInput = document.querySelector("#task-input");
const addTaskButton = document.querySelector("#add-button");
const taskList = document.querySelector("#task-list");

let tasks = [];

function render() {
  taskList.innerHTML = "";
  tasks.forEach(function (task, i) {
    const newLi = document.createElement("li");

    const checkBox = document.createElement("input");
    checkBox.type = "checkbox";
    checkBox.checked = task.done;
    if (task.done) {
      newLi.classList.add("done");
    }

    const span = document.createElement("span");
    span.textContent = task.text;

    const delButton = document.createElement("button");
    delButton.textContent = "Delete";
    delButton.classList.add("delete-button");

    newLi.dataset.index = i;

    newLi.appendChild(checkBox);
    newLi.appendChild(span);
    newLi.appendChild(delButton);
    taskList.appendChild(newLi);
  });
}

function addTask() {
  if (taskInput.value.trim() === "") {
    return;
  }
  tasks.push({ text: taskInput.value, done: false });
  taskInput.value = "";
  save();
  render();
}

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addTaskButton.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-button")) {
    const li = event.target.closest("li");
    const index = parseInt(li.dataset.index);
    tasks.splice(index, 1);
    save();
    render();
  }
});

taskList.addEventListener("change", function (event) {
  if (event.target.type === "checkbox") {
    const li = event.target.closest("li");
    const index = parseInt(li.dataset.index);
    tasks[index].done = !tasks[index].done;
    save();
    render();
  }
});

const saved = localStorage.getItem("tasks");
if (saved) {
  tasks = JSON.parse(saved);
}
render();
