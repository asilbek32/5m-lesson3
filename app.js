const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const add = document.getElementById("add_task");
function addTask() {
  const taskText = prompt("Vazifa matnini kiriting:");
  if (!taskText) return;

  const li = document.createElement("li");
  li.innerHTML = `
        <span onclick="toggleDone(this)">${taskText}</span>
        <button class="delete-btn" onclick="deleteTask(this)">❌</button>

    `;
  taskList.appendChild(li);
}

add.addEventListener("click", addTask);

function toggleDone(span) {
  span.parentElement.classList.add("done");
  filterTasks();
}

function deleteTask(btn) {
  btn.parentElement.remove();
}

function filterTasks() {
  const value = filter.value;
  const tasks = taskList.querySelectorAll("li");
  tasks.forEach((task) => {
    switch (value) {
      case "done":
        task.style.display = task.classList.contains("done") ? "flex" : "none";
        break;
      case "pending":
        task.style.display = !task.classList.contains("done") ? "flex" : "none";
        break;
      default:
        task.style.display = "flex";
    }
  });
}
