const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");
const message = document.getElementById("message");
let tasks = JSON.parse(localStorage.getItem("todoTasks")) || [];
let editingTaskId = null;
function saveTasks() {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}
function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        message.textContent = "Please enter a task!";
        return;
    }
    message.textContent = "";
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        addedAt: new Date().toLocaleString(),
        completedAt: ""
    };
    tasks.push(task);
    saveTasks();
    displayTasks();
    taskInput.value = "";
    taskInput.focus();
}
function displayTasks() {
    pendingList.innerHTML = "";
    completedList.innerHTML = "";
    const pendingTasks = tasks.filter(task => !task.completed);
    const completedTasks = tasks.filter(task => task.completed);
    pendingCount.textContent = pendingTasks.length + " pending";
    completedCount.textContent = completedTasks.length + " completed";
    pendingEmpty.style.display = pendingTasks.length === 0 ? "block" : "none";
    completedEmpty.style.display = completedTasks.length === 0 ? "block" : "none";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        const details = document.createElement("div");
        details.className = "task-details";
        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;
        const time = document.createElement("span");
        time.className = "task-time";
        time.textContent = "Added: " + task.addedAt;
        details.appendChild(text);
        details.appendChild(time);
        if (task.completedAt) {
            const completedTime = document.createElement("span");
            completedTime.className = "task-time";
            completedTime.textContent =
                "Completed: " + task.completedAt;
            details.appendChild(completedTime);
        }
        const actions = document.createElement("div");
        actions.className = "task-actions";
        const completeBtn = document.createElement("button");
        completeBtn.className = "complete-btn";
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.addEventListener("click", function() {
            toggleComplete(task.id);
        });
        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", function() {
            editTask(task.id, li);
        });
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", function() {
            deleteTask(task.id);
        });
        actions.appendChild(completeBtn);
        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);
        li.appendChild(details);
        li.appendChild(actions);
        if (task.completed) {
            completedList.appendChild(li);
        } else {
            pendingList.appendChild(li);
        }
    });
}
function toggleComplete(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        if (task.completed) {
            task.completedAt = new Date().toLocaleString();
        } else {
            task.completedAt = "";
        }
        saveTasks();
        displayTasks();
    }
}
function editTask(id, li) {
    if (editingTaskId !== null) {
        displayTasks();
    }
    editingTaskId = id;
    const task = tasks.find(task => task.id === id);
    if (!task) return;
    li.innerHTML = "";
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.value = task.text;
    editInput.maxLength = 150;
    const saveBtn = document.createElement("button");
    saveBtn.className = "save-btn";
    saveBtn.textContent = "Save";
    const cancelBtn = document.createElement("button");
    cancelBtn.className = "cancel-btn";
    cancelBtn.textContent = "Cancel";
    saveBtn.addEventListener("click", function() {
        const newText = editInput.value.trim();
        if (newText === "") {
            message.textContent = "Task cannot be empty!";
            return;
        }
        task.text = newText;
        editingTaskId = null;
        message.textContent = "";
        saveTasks();
        displayTasks();
    });
    cancelBtn.addEventListener("click", function() {
        editingTaskId = null;
        displayTasks();
    });
    editInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            saveBtn.click();
        }
        if (event.key === "Escape") {
            cancelBtn.click();
        }
    });
    const details = document.createElement("div");
    details.className = "task-details";
    details.appendChild(editInput);
    const actions = document.createElement("div");
    actions.className = "task-actions";
    actions.appendChild(saveBtn);
    actions.appendChild(cancelBtn);
    li.appendChild(details);
    li.appendChild(actions);
    editInput.focus();
}
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    if (editingTaskId === id) {
        editingTaskId = null;
    }
    saveTasks();
    displayTasks();
}
addTaskBtn.addEventListener("click", addTask);
// Keyboard Support
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        addTask();
    }
});
displayTasks();