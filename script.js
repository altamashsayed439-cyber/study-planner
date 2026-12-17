
// Get saved tasks from Local Storage

let tasks = JSON.parse(
    localStorage.getItem("studyTasks")
) || [];

// Display today's date

document.getElementById("today").textContent =
    new Date().toDateString();

// Set default date

document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

// Save tasks

function saveTasks() {
    localStorage.setItem(
        "studyTasks",
        JSON.stringify(tasks)
    );
}

// Add new task

document.getElementById("taskForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const subject =
            document.getElementById("subject").value.trim();

        const date =
            document.getElementById("date").value;

        const time =
            document.getElementById("time").value;

        const priority =
            document.getElementById("priority").value;

        if (!subject || !date || !time) {
            alert("Please fill in all fields!");
            return;
        }

        const newTask = {
            id: Date.now(),
            subject: subject,
            date: date,
            time: time,
            priority: priority,
            completed: false
        };

        tasks.push(newTask);

        saveTasks();
        displayTasks();

        document.getElementById("taskForm").reset();

        document.getElementById("date").value =
            new Date().toLocaleDateString("en-CA");
    });

// Complete or undo task

function completeTask(id) {

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
    displayTasks();
}

// Delete task

function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();
        displayTasks();
    }
}

// Display tasks

function displayTasks() {

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {

        taskList.innerHTML =
            '<p class="empty">No tasks added yet. Start planning!</p>';
    }

    // Sort by date and time

    const sortedTasks = [...tasks].sort((a, b) =>
        (a.date + a.time).localeCompare(b.date + b.time)
    );

    sortedTasks.forEach(task => {

        const div = document.createElement("div");

        div.className = "task" +
            (task.completed ? " completed" : "");

        const details = document.createElement("div");

        const name = document.createElement("strong");

        name.className = "task-name";
        name.textContent = task.subject;

        const info = document.createElement("small");

        info.textContent =
            `${task.date} | ${task.time} | Priority: ${task.priority}`;

        details.append(name, info);

        const actions = document.createElement("div");

        actions.className = "task-actions";

        const completeBtn =
            document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.textContent =
            task.completed ? "Undo" : "Done";

        completeBtn.onclick = () =>
            completeTask(task.id);

        const deleteBtn =
            document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () =>
            deleteTask(task.id);

        actions.append(completeBtn, deleteBtn);

        div.append(details, actions);

        taskList.appendChild(div);

    });

    updateStats();
}

// Update statistics and progress

function updateStats() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("total").textContent =
        total;

    document.getElementById("completed").textContent =
        completed;

    document.getElementById("pending").textContent =
        pending;

    document.getElementById("percentage").textContent =
        percentage + "% Completed";

    document.getElementById("progress").style.width =
        percentage + "%";
}

// Initial display

displayTasks();
