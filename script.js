let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";


// Add a new task
function addTask() {

    const taskInput = document.getElementById("taskInput");

    const taskDate = document.getElementById("taskDate");

    const taskTime = document.getElementById("taskTime");


    const taskText = taskInput.value.trim();


    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    const task = {

        id: Date.now(),

        text: taskText,

        date: taskDate.value,

        time: taskTime.value,

        completed: false

    };


    tasks.push(task);


    saveTasks();


    taskInput.value = "";

    taskDate.value = "";

    taskTime.value = "";


    displayTasks();

}


// Display tasks
function displayTasks() {

    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";


    let filteredTasks = tasks;


    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }


    if (currentFilter === "pending") {

        filteredTasks = tasks.filter(task => !task.completed);

    }


    if (filteredTasks.length === 0) {

        taskList.innerHTML = "<p style='text-align:center;'>No tasks found</p>";

        return;

    }


    filteredTasks.forEach(task => {

        const li = document.createElement("li");


        li.className = task.completed

            ? "task completed"

            : "task";


        li.innerHTML = `

            <div class="task-info">

                <div class="task-title">

                    ${task.text}

                </div>


                <div class="task-date">

                    📅 ${task.date || "No date"}

                    ⏰ ${task.time || "No time"}

                </div>

            </div>


            <div class="actions">

                <button 

                    class="complete-btn"

                    onclick="toggleComplete(${task.id})">

                    ${task.completed ? "Undo" : "Complete"}

                </button>


                <button 

                    class="edit-btn"

                    onclick="editTask(${task.id})">

                    Edit

                </button>


                <button 

                    class="delete-btn"

                    onclick="deleteTask(${task.id})">

                    Delete

                </button>

            </div>

        `;


        taskList.appendChild(li);

    });

}


// Mark task as completed
function toggleComplete(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = !task.completed;

        }

        return task;

    });


    saveTasks();

    displayTasks();

}


// Edit task
function editTask(id) {

    const task = tasks.find(task => task.id === id);


    const newText = prompt(

        "Edit your task:",

        task.text

    );


    if (newText !== null && newText.trim() !== "") {

        task.text = newText.trim();

        saveTasks();

        displayTasks();

    }

}


// Delete task
function deleteTask(id) {

    if (confirm("Are you sure you want to delete this task?")) {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        displayTasks();

    }

}


// Show all tasks
function showAll() {

    currentFilter = "all";

    displayTasks();

}


// Show completed tasks
function showCompleted() {

    currentFilter = "completed";

    displayTasks();

}


// Show pending tasks
function showPending() {

    currentFilter = "pending";

    displayTasks();

}


// Save tasks in browser
function saveTasks() {

    localStorage.setItem(

        "tasks",

        JSON.stringify(tasks)

    );

}


// Display tasks when page loads
displayTasks();