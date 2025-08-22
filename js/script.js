const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const addBtn = document.getElementById("addBtn");
const deleteAllBtn = document.getElementById("deleteAllBtn");
const filterSelect = document.getElementById("filterSelect");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  const filter = filterSelect.value;
  let filteredTasks = tasks;

  if (filter === "done") {
    filteredTasks = tasks.filter(task => task.status === "done");
  } else if (filter === "pending") {
    filteredTasks = tasks.filter(task => task.status === "pending");
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML = `<li class="task-item"><p>Tidak ada tugas</p></li>`;
    return;
  }

  filteredTasks.forEach((task) => {
    const originalIndex = tasks.indexOf(task);

    const li = document.createElement("li");
    li.className = "task-item";

    li.innerHTML = `
      <div class="task-info">
        <p><strong>${task.name}</strong></p>
        <p>Deadline: ${task.date}</p>
        <p>Status: ${task.status === "done" ? "✅ Selesai" : "⏳ Belum"}</p>
      </div>
      <div class="task-actions">
        <button onclick="toggleStatus(${originalIndex})">Ubah</button>
        <button class="delete" onclick="deleteTask(${originalIndex})">Hapus</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const name = taskInput.value.trim();
  const date = dateInput.value;

  if (!name || !date) return;

  tasks.push({ name, date, status: "pending" });
  taskInput.value = "";
  dateInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleStatus(index) {
  tasks[index].status = tasks[index].status === "done" ? "pending" : "done";
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function deleteAll() {
  tasks = [];
  saveTasks();
  renderTasks();
}

addBtn.addEventListener("click", addTask);
deleteAllBtn.addEventListener("click", deleteAll);
filterSelect.addEventListener("change", renderTasks);

renderTasks();