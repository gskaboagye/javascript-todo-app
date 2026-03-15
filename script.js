// ======================================
// JavaScript To-Do List Application
// Demonstrates:
// Arrays, Recursion, Exception Handling,
// DOM Manipulation, and External Library
// ======================================

// Array that stores tasks
let tasks = []

// --------------------------------------
// Function: addTask
// Purpose: Adds a new task to the list
// --------------------------------------
function addTask(){

try{

const input = document.getElementById("taskInput")
const task = input.value.trim()

// Exception handling
if(task === ""){
throw "Task cannot be empty"
}

// Add task to array
tasks.push(task)

// Clear input
input.value=""

// Display tasks
displayTasks()

}
catch(error){

alert(error)

}

}

// --------------------------------------
// Function: displayTasks
// Purpose: Displays tasks on the screen
// --------------------------------------
function displayTasks(){

const list = document.getElementById("taskList")

list.innerHTML=""

// ES6 Array Function
tasks.forEach((task,index)=>{

const li = document.createElement("li")

li.textContent = task

// Click to remove task
li.onclick = function(){

removeTask(index)

}

list.appendChild(li)

})

}

// --------------------------------------
// Function: removeTask
// Purpose: Removes a task from the array
// --------------------------------------
function removeTask(index){

tasks.splice(index,1)

displayTasks()

}

// --------------------------------------
// Function: clearTasks
// Purpose: Clears all tasks
// --------------------------------------
function clearTasks(){

tasks=[]

displayTasks()

}

// --------------------------------------
// Function: recursiveCountdown
// Purpose: Demonstrates recursion
// --------------------------------------
function recursiveCountdown(n){

if(n <= 0){

console.log("Countdown finished")

return

}

console.log("Countdown:",n)

recursiveCountdown(n-1)

}

// Run recursion example
recursiveCountdown(3)

// --------------------------------------
// Function: showUpperCaseTasks
// Purpose: Demonstrates ES6 map function
// --------------------------------------
function showUpperCaseTasks(){

const upper = tasks.map(task => task.toUpperCase())

console.log("Uppercase tasks:", upper)

}

// --------------------------------------
// Function: shuffleTasks
// Purpose: Demonstrates use of external library (lodash)
// --------------------------------------
function shuffleTasks(){

const shuffled = _.shuffle(tasks)

console.log("Shuffled tasks:",shuffled)

}

// --------------------------------------
// Function: countTasks
// Purpose: Displays number of tasks
// --------------------------------------
function countTasks(){

console.log("Total tasks:",tasks.length)

}

// --------------------------------------
// Function: checkTaskExists
// Purpose: Checks if task already exists
// --------------------------------------
function checkTaskExists(task){

return tasks.includes(task)

}

// --------------------------------------
// Function: logTasks
// Purpose: Prints tasks to console
// --------------------------------------
function logTasks(){

console.log("Current tasks:",tasks)

}