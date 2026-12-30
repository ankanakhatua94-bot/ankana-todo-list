const STORAGE_KEY = "interncircle_todo_tasks";

let tasks = [];
let currentFilter = "all";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clear-completed-btn");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      tasks = [];
      return;
    }
    const parsed = JSON.parse(raw);
    tasks = Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Failed to load tasks from localStorage:", error);
    tasks = [];
  }
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.done);
  }
  if (currentFilter === "done") {
    return tasks.filter((task) => task.done);
  }
  return tasks;
}

function render() {
  taskList.textContent = "";

  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent =
      tasks.length === 0
        ? "No tasks yet. Add one above!"
        : "No tasks match this filter.";
    taskList.appendChild(empty);
  } else {
    visibleTasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = task.done ? "task-item done" : "task-item";
      li.dataset.id = String(task.id);

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.dataset.action = "toggle";
      checkbox.setAttribute("aria-label", `Mark "${task.text}" as done`);

      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "delete-btn";
      deleteBtn.dataset.action = "delete";
      deleteBtn.textContent = "Delete";

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    });
  }

  const remaining = tasks.filter((task) => !task.done).length;
  taskCounter.textContent =
    remaining === 1 ? "1 task left" : `${remaining} tasks left`;
}

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    done: false,
  };

  tasks.push(newTask);
  taskInput.value = "";
  save();
  render();
});

// Event delegation: one click listener on the list
taskList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  if (!action) return;

  const li = event.target.closest(".task-item");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, done: !task.done } : task
    );
    save();
    render();
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== id);
    save();
    render();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
    render();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  save();
  render();
});

// Initial load
load();
render();
