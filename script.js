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