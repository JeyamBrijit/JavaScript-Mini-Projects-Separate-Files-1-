const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];
try {
  tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
} catch {
  tasks = [];
}

function saveTasks() {
  localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.completed) li.classList.add("completed");

    const text = document.createElement("span");
    text.className = "task-text";
    text.textContent = task.name;

    const completeBtn = document.createElement("button");
    completeBtn.className = "complete-btn";
    completeBtn.textContent = task.completed ? "↩️" : "✔️";
    completeBtn.title = "Toggle task completion";
    completeBtn.setAttribute("aria-label", "Toggle task completion");
    completeBtn.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑️";
    deleteBtn.title = "Delete task";
    deleteBtn.setAttribute("aria-label", "Delete task");
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.append(text, completeBtn, deleteBtn);
    taskList.appendChild(li);
  });

  emptyMessage.style.display = tasks.length ? "none" : "block";
}

function addTask() {
  const value = taskInput.value.trim();
  if (!value) {
    alert("Please enter a task!");
    taskInput.focus();
    return;
  }

  tasks.push({ name: value, completed: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
}

document.getElementById("addBtn").addEventListener("click", addTask);
taskInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});

renderTasks();
