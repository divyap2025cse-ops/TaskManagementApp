let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "pending") {
            return !task.completed;
        }
        if (currentFilter === "completed") {
            return task.completed;
        }
        return true;
    });

    filteredTasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-item";

        const title = document.createElement("span");
        title.textContent = task.title;
        if (task.completed) {
            title.style.textDecoration = "line-through";
        }

        const date = document.createElement("small");
        date.textContent = task.date || "No due date";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.onclick = () => {
            task.completed = !task.completed;
            saveTasks();
            displayTasks();
        };

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.onclick = () => {
            const newTitle = prompt("Edit your task:", task.title);

            if (newTitle && newTitle.trim()) {
                task.title = newTitle.trim();
                saveTasks();
                displayTasks();
            }
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        };

        div.append(title, date, completeBtn, editBtn, deleteBtn);
        taskList.appendChild(div);
    });
}

addTaskBtn.addEventListener("click", () => {
    const title = taskInput.value.trim();

    if (!title) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        date: taskDate.value,
        completed: false
    });

    saveTasks();

    taskInput.value = "";
    taskDate.value = "";

    displayTasks();
});

document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        displayTasks();
    });
});

displayTasks();