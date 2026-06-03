let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const taskCount = document.getElementById("taskCount");

// INIT
render();

// ADD TASK
function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  taskInput.value = "";
  save();
  render();
}

// TOGGLE
function toggleTask(id) {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );

  save();
  render();
}

// DELETE
function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);

  save();
  render();
}

// FILTER
function setFilter(type) {
  filter = type;
  render();
}

// CLEAR COMPLETED
function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);

  save();
  render();
}

// RENDER
function render() {
  taskList.innerHTML = "";

  let filtered = tasks;

  if (filter === "active") {
    filtered = tasks.filter(t => !t.completed);
  }

  if (filter === "completed") {
    filtered = tasks.filter(t => t.completed);
  }

  filtered.forEach(task => {
    const li = document.createElement("li");

    li.innerHTML = `
      <span class="task-text ${task.completed ? "completed" : ""}"
            onclick="toggleTask(${task.id})">
        ${task.text}
      </span>

      <button class="delete" onclick="deleteTask(${task.id})">
        ✕
      </button>
    `;

    taskList.appendChild(li);
  });

  updateCount();
}

// COUNT
function updateCount() {
  const active = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${active} active tasks`;
}

// SAVE
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}