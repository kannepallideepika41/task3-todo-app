let taskList = document.getElementById("taskList");

window.onload = function(){

    loadTasks();
};

function addTask(){

    let taskInput = document.getElementById("taskInput");

    let task = taskInput.value;

    if(task === ""){

        alert("Enter a task");

        return;
    }

    createTask(task);

    saveTask(task);

    taskInput.value = "";
}

function createTask(task){

    let li = document.createElement("li");

    let currentDate = new Date().toLocaleString();

li.innerHTML = `
    <div>

        <span onclick="completeTask(this)">
            ${task}
        </span>

        <br>

        <small>
            ${currentDate}
        </small>

    </div>

    <button onclick="deleteTask(this)">
        Delete
    </button>
`;
    taskList.appendChild(li);
    updateTaskCount();
}

function deleteTask(button){

    let taskText = button.parentElement.innerText.replace("Delete","").trim();

    removeTask(taskText);

    button.parentElement.remove();
    updateTaskCount();
}

function completeTask(task){

    task.classList.toggle("completed");
}

function saveTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function loadTasks(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        createTask(task);
    });
}

function removeTask(task){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks = tasks.filter(t => t !== task);

    localStorage.setItem("tasks",JSON.stringify(tasks));
}
function updateTaskCount(){

    let total = document.querySelectorAll("#taskList li").length;

    document.getElementById("taskCount").innerHTML =
    `Total Tasks: ${total}`;
}

function clearTasks(){

    localStorage.removeItem("tasks");

    taskList.innerHTML = "";

    updateTaskCount();
}
document.getElementById("taskInput")
.addEventListener("keypress",function(event){

    if(event.key === "Enter"){

        addTask();
    }
});
function showAll(){

    let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {

        task.style.display = "flex";
    });
}

function showCompleted(){

    let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {

        if(task.querySelector("span")
        .classList.contains("completed")){

            task.style.display = "flex";
        }

        else{

            task.style.display = "none";
        }
    });
}

function showPending(){

    let tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {

        if(!task.querySelector("span")
        .classList.contains("completed")){

            task.style.display = "flex";
        }

        else{

            task.style.display = "none";
        }
    });
}