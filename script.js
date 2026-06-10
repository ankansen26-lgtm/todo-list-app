const taskList = document.getElementById("taskList");

loadTasks();

function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    createTask(taskText);

    saveTasks();

    taskInput.value = "";
}

function createTask(taskText, completed = false){

    const li = document.createElement("li");

    li.innerHTML = `
        <span>${taskText}</span>
        <button class="delete-btn">Delete</button>
    `;

    if(completed){
        li.classList.add("completed");
    }

    li.addEventListener("click", function(e){

        if(e.target.tagName !== "BUTTON"){
            li.classList.toggle("completed");
            saveTasks();
        }

    });

    li.querySelector(".delete-btn")
      .addEventListener("click", function(){

        li.remove();
        saveTasks();

    });

    taskList.appendChild(li);
}

function saveTasks(){

    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(task => {

        tasks.push({
            text: task.querySelector("span").innerText,
            completed: task.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks(){

    const savedTasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });

}