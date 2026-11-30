const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

const STORAGE_KEY = "todo-list-tasks";

function loadTasks() {
    try {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return Array.isArray(stored) ? stored : [];
    } catch {
        return [];
    }
}

function saveTasks() {
    const tasks = Array.from(listContainer.children).map((li) => ({
        text: li.querySelector(".task-text").textContent,
        completed: li.classList.contains("completed"),
    }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updatedCounters() {
    const completedTasks = listContainer.querySelectorAll(".completed").length;
    const uncompletedTasks =
        listContainer.querySelectorAll("li:not(.completed)").length;
    completedCounter.textContent = completedTasks;
    uncompletedCounter.textContent = uncompletedTasks;
}

function createTaskElement(task) {
    const li = document.createElement("li");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    const taskSpan = document.createElement("span");
    taskSpan.className = "task-text";
    // textContent (not innerHTML) so task text is never parsed as HTML
    taskSpan.textContent = task.text;
    label.append(checkbox, taskSpan);

    const editBtn = document.createElement("span");
    editBtn.className = "edit-btn";
    editBtn.textContent = "Edit";
    editBtn.setAttribute("role", "button");
    editBtn.tabIndex = 0;

    const deleteBtn = document.createElement("span");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("role", "button");
    deleteBtn.tabIndex = 0;

    li.append(label, editBtn, deleteBtn);
    if (task.completed) {
        li.classList.add("completed");
    }

    checkbox.addEventListener("click", function () {
        li.classList.toggle("completed", checkbox.checked);
        updatedCounters();
        saveTasks();
    });

    editBtn.addEventListener("click", function () {
        const update = prompt("Edit task:", taskSpan.textContent);
        if (update !== null && update.trim()) {
            taskSpan.textContent = update.trim();
            li.classList.remove("completed");
            checkbox.checked = false;
            updatedCounters();
            saveTasks();
        }
    });

    deleteBtn.addEventListener("click", function () {
        if (confirm("Are you sure you want to delete this task?")) {
            li.remove();
            updatedCounters();
            saveTasks();
        }
    });

    return li;
}

function addTask() {
    const task = inputBox.value.trim();
    if (!task) {
        alert("Please write down a task");
        return;
    }

    listContainer.appendChild(createTaskElement({ text: task, completed: false }));
    inputBox.value = "";
    updatedCounters();
    saveTasks();
}

function restoreTasks() {
    loadTasks().forEach((task) => listContainer.appendChild(createTaskElement(task)));
    updatedCounters();
}

inputBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        addTask();
    }
});

restoreTasks();
