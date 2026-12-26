
import {
    getTasks,
    addTask,
    deleteTask,
    toggleTask
} from "./tasks.js";

import { fetchTasks } from "./api.js";

// HTML Elements
const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");

const searchInput = document.querySelector("#searchInput");
const filterSelect = document.querySelector("#filterSelect");

const apiTaskList = document.querySelector("#apiTaskList");
const apiMessage = document.querySelector("#apiMessage");

const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");
const pendingCount = document.querySelector("#pendingCount");

const refreshApiBtn = document.querySelector("#refreshApiBtn");


function updateStats() {
    const tasks = getTasks();

    const total = tasks.length;

    const completed = tasks.filter((task) => {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;
}


// Render Local Tasks
function renderTasks() {

    updateStats();
    taskList.innerHTML = "";

    const tasks = getTasks();

    const searchText = searchInput.value.toLowerCase();
    const selectedFilter = filterSelect.value;

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchText);

        const matchesFilter =
            selectedFilter === "all" ||
            (selectedFilter === "completed" && task.completed) ||
            (selectedFilter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });
    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("li");

        emptyMessage.classList.add("empty-state");

        emptyMessage.textContent = tasks.length === 0
            ? "✨ No tasks yet. Add your first task!"
            : "🔍 No tasks found. Try another search.";

        taskList.appendChild(emptyMessage);
        return;
    }

    filteredTasks.forEach((task) => {
        const li = document.createElement("li");

        li.textContent = task.title;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Complete / Uncomplete
        li.addEventListener("click", () => {
            toggleTask(task.id);
            renderTasks();
        });

        // Delete Button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            deleteTask(task.id);
            renderTasks();
        });

        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}


// Add New Task
function handleAddTask() {
    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    addTask(title);

    taskInput.value = "";

    renderTasks();
}


// Display API Tasks
function displayAPITasks(tasks) {
    apiTaskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");

        const title = document.createElement("span");
        title.textContent = task.title;

        const status = document.createElement("span");

        status.textContent = task.completed
            ? "Completed"
            : "Pending";

        status.classList.add("api-status");

        status.classList.add(
            task.completed ? "api-completed" : "api-pending"
        );

        li.appendChild(title);
        li.appendChild(status);

        apiTaskList.appendChild(li);
    });
}

// Get Tasks From API
async function loadAPITasks() {
    try {
        apiMessage.textContent = "Loading tasks...";

        const data = await fetchTasks();

        displayAPITasks(data);

        apiMessage.textContent = "";

    } catch (error) {
        apiMessage.textContent = error.message;
    }
}


// Events
addBtn.addEventListener("click", handleAddTask);

searchInput.addEventListener("input", renderTasks);

filterSelect.addEventListener("change", renderTasks);

refreshApiBtn.addEventListener("click", loadAPITasks);


// Start Application
renderTasks();

loadAPITasks();




