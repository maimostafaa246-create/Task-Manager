
const STORAGE_KEY = "tasks";

// Load saved tasks
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);

        return savedTasks ? JSON.parse(savedTasks) : [];

    } catch (error) {
        console.log("Could not load tasks:", error);
        return [];
    }
}

// Tasks Array
let tasks = loadTasks();

// Save tasks
function saveTasks() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(tasks)
    );
}

// Get all tasks
export function getTasks() {
    return tasks;
}

// Add task
export function addTask(title) {
    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    return newTask;
}

// Delete task
export function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();
}

// Toggle task
export function toggleTask(id) {
    tasks = tasks.map((task) => {
        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    saveTasks();
}
