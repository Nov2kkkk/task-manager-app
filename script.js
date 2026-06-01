let currentFilter = "all";
const taskInput =
document.getElementById("taskInput");

const taskList =
document.getElementById("taskList");

function addTask(){

    const text =
    taskInput.value.trim();

    if(text === "") return;

    createTask(text);

    saveTasks();

    updateCounter();

    taskInput.value = "";
}

function createTask(text){

    const li =
    document.createElement("li");

    const span =
    document.createElement("span");

    span.textContent = text;

    span.onclick = () => {

        span.classList.toggle("completed");

        saveTasks();
    };

    const deleteBtn =
    document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className =
    "delete-btn";

    deleteBtn.onclick = () => {

        li.remove();

        saveTasks();

        updateCounter();
    };

    li.appendChild(span);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);
}

function saveTasks(){

    const tasks = [];

    document
    .querySelectorAll("#taskList li")
    .forEach(li => {

        tasks.push({

            text:
            li.querySelector("span")
            .textContent,

            completed:
            li.querySelector("span")
            .classList.contains(
                "completed"
            )
        });

    });

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks(){

    const tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.forEach(task => {

        createTask(task.text);

        const lastTask =
        taskList.lastChild
        .querySelector("span");

        if(task.completed){

            lastTask.classList.add(
                "completed"
            );
        }
    });
}

loadTasks();

updateCounter();

function updateCounter(){

    const total =
    document.querySelectorAll(
        "#taskList li"
    ).length;

    document.getElementById(
        "taskCount"
    ).textContent =
    `${total} Tasks`;
}

function showAll(){

    currentFilter = "all";

    document
    .querySelectorAll("#taskList li")
    .forEach(li=>{

        li.style.display = "flex";
    });
}

function showActive(){

    currentFilter = "active";

    document
    .querySelectorAll("#taskList li")
    .forEach(li=>{

        const completed =
        li.querySelector("span")
        .classList.contains(
            "completed"
        );

        li.style.display =
        completed
        ? "none"
        : "flex";
    });
}

function showCompleted(){

    currentFilter = "completed";

    document
    .querySelectorAll("#taskList li")
    .forEach(li=>{

        const completed =
        li.querySelector("span")
        .classList.contains(
            "completed"
        );

        li.style.display =
        completed
        ? "flex"
        : "none";
    });
}

function clearCompleted(){

    document
    .querySelectorAll("#taskList li")
    .forEach(li=>{

        const completed =
        li.querySelector("span")
        .classList.contains(
            "completed"
        );

        if(completed){

            li.remove();
        }
    });

    saveTasks();

    updateCounter();
}