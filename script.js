// Array to store tasks
let tasks = [];

// Add a task
function addTask(){
    try{
        const input = document.getElementById("taskInput");
        const task = input.value;

        if(task === ""){
            throw "Task cannot be empty!";
        }

        tasks.push(task);
        input.value = "";

        displayTasks();

    }catch(error){
        alert(error);
    }
}

// Display tasks
function displayTasks(){

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task,index)=>{

        const li = document.createElement("li");
        li.textContent = task;

        li.onclick = function(){
            li.classList.toggle("completed");
        };

        list.appendChild(li);
    });
}

// Recursion example
function countdown(n){

    if(n <= 0){
        console.log("Done!");
        return;
    }

    console.log(n);

    countdown(n-1);
}

// Run recursion
countdown(5);

// Native ES6 array function example
function showTasks(){

    const upperTasks = tasks.map(task => task.toUpperCase());

    console.log("Tasks in uppercase:", upperTasks);

}