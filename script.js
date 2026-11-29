let tasks = JSON.parse(localStorage.getItem("simpleTodoTasks") || "[]");

function save() {
  localStorage.setItem("simpleTodoTasks", JSON.stringify(tasks));
  render();
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (!text) return;

  tasks.unshift({
    id: Date.now(),
    text: text,
    completed: false
  });

  input.value = "";
  save();
  input.focus();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  save();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  save();
}

function render() {
  const list = document.getElementById("taskList");
  const footer = document.getElementById("footer");

  if (tasks.length === 0) {
    list.innerHTML = '<div class="empty">No tasks yet. Add one above!</div>';
    footer.textContent = "";
    return;
  }

  list.innerHTML = tasks.map(task => `
    <div class="task ${task.completed ? 'completed' : ''}">
      <input
        type="checkbox"
        ${task.completed ? 'checked' : ''}
        onchange="toggleTask(${task.id})"
      >
      <div class="task-text">${escapeHTML(task.text)}</div>
      <button class="delete-btn" onclick="deleteTask(${task.id})">×</button>
    </div>
  `).join("");

  const remaining = tasks.filter(t => !t.completed).length;
  footer.textContent = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));
}

document.getElementById("taskInput").addEventListener("keydown", e => {
  if (e.key === "Enter") addTask();
});

render();
