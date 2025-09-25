// script.js

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on page load
document.addEventListener("DOMContentLoaded", loadTasks);

// Add task on button click
addBtn.addEventListener("click", addTask);

// Add task on Enter key
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  createTaskElement(taskText);
  saveTask(taskText);

  taskInput.value = "";
}

function createTaskElement(taskText, isCompleted = false) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  // mark completed if loaded from storage
  if (isCompleted) li.classList.add("completed");

  const delBtn = document.createElement("button");
  delBtn.innerHTML = "✖";
  li.appendChild(delBtn);

  // Toggle complete
  span.addEventListener("click", () => {
    li.classList.toggle("completed");
    updateStorage();
  });

  // Delete with animation
  delBtn.addEventListener("click", () => {
    li.style.animation = "fadeOut 0.5s forwards";
    li.addEventListener("animationend", () => {
      li.remove();
      updateStorage();
    });
  });

  taskList.appendChild(li);
}

// Save tasks to localStorage
function saveTask(taskText) {
  const tasks = getTasks();
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Get tasks from localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Update tasks in localStorage
function updateStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage on startup
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
}
// Filtering tasks
const filterButtons = document.querySelectorAll(".filters button");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filters .active").classList.remove("active");
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    filterTasks(filter);
  });
});

function filterTasks(filter) {
  document.querySelectorAll("#taskList li").forEach(li => {
    switch (filter) {
      case "all":
        li.style.display = "flex";
        break;
      case "active":
        li.style.display = li.classList.contains("completed") ? "none" : "flex";
        break;
      case "completed":
        li.style.display = li.classList.contains("completed") ? "flex" : "none";
        break;
    }
  });
}
function createTaskElement(taskText, isCompleted = false) {
  const li = document.createElement("li");

  // Checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = isCompleted;
  li.appendChild(checkbox);

  // Task text
  const span = document.createElement("span");
  span.textContent = taskText;
  li.appendChild(span);

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.innerHTML = "✖";
  li.appendChild(delBtn);

  // Handle checkbox toggle
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateStorage();
  });

  // Delete with animation
  delBtn.addEventListener("click", () => {
    li.style.animation = "fadeOut 0.5s forwards";
    li.addEventListener("animationend", () => {
      li.remove();
      updateStorage();
    });
  });

  // Apply completed style if needed
  if (isCompleted) li.classList.add("completed");

  taskList.appendChild(li);
}
const clearCompletedBtn = document.getElementById("clearCompleted");

clearCompletedBtn.addEventListener("click", () => {
  const completedTasks = document.querySelectorAll("li.completed");
  completedTasks.forEach(task => task.remove());
  updateStorage(); // keep localStorage synced
});
