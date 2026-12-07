
document.addEventListener("DOMContentLoaded", () => {

    const addTask = document.getElementById("addTask");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Display existing tasks
    tasks.forEach(task => {
        renderTask(task);
    });

    // Add task
    addTask.addEventListener("click", () => {

        let taskValue = taskInput.value.trim();

        if (taskValue === "") {
            alert("Please enter a task");
            return;
        }

        let task = {
            id: Date.now(),
            name: taskValue,
        };

        tasks.push(task);

        saveTask();
        renderTask(task);

        taskInput.value = "";
    });

    // Save tasks to LocalStorage
    function saveTask() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Render task
    function renderTask(task) {

        const li = document.createElement("li");

        li.innerHTML = `
            ${task.name}
            <button data-id="${task.id}" class="delete">Delete</button>
            <button data-id="${task.id}" class="edit">Edit</button>
        `;

        taskList.appendChild(li);
    }

    // Event delegation
    taskList.addEventListener("click", (event) => {

        if (event.target.classList.contains("delete")) {

            let id = Number(event.target.dataset.id);

            tasks = tasks.filter((t) => t.id !== id);

            saveTask();

            taskList.innerHTML = "";

            tasks.forEach(task => {
                renderTask(task);
            });
        }


        if (event.target.classList.contains("edit")) {

    let id = Number(event.target.dataset.id);

    // Find the task
    let task = tasks.find((t) => t.id === id);

    // Get updated task name
    let updatedName = prompt("Edit your task:", task.name);

    // Validate input
    if (updatedName === null || updatedName.trim() === "") {
        return;
    }

    // Update task
    task.name = updatedName.trim();

    // Save to LocalStorage
    saveTask();

    // Refresh UI
    taskList.innerHTML = "";

    tasks.forEach(task => {
        renderTask(task);
    });
}
    });

});
