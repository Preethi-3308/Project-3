console.log("JS Loaded");

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

console.log(taskInput);

let tasks = [];
let currentFilter = "all";

loadTasks();

addBtn.addEventListener("click",addTask);

function addTask(){
  const text = taskInput.value.trim();
  if(text=="") return;
  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };
  tasks.push(task);
  saveTasks();
  renderTasks();

  taskInput.value = "";
}

function renderTasks(){
  taskList.innerHTML = "";
  let filteredTasks = tasks;
  if(currentFilter == "active"){
    filteredTasks = tasks.filter(task => !task.completed);
  }
  if(currentFilter === "completed"){
    filteredTasks = tasks.filter(task => task.completed);
  }
  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    const taskText = document.createElement("span");
    taskText.textContent = task.textContent = task.text;

    if(task.completed){
      taskText.classList.add("completed");
    }

    const actions = document.createElement("div");
    actions.classList.add("task-actions");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.addEventListener("click", () =>{
      toggleComplete(task.id);
    });

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () =>{
      editTask(task.id);
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () =>{
      deleteTask(task.id);
    });

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskText);
    li.appendChild(actions);

    taskList.appendChild(li);
  });
}

function toggleComplete(id){
  tasks = tasks.map(task => {
    if(task.id === id){
      task.completed = !task.completed;
    }
    return task;
  });

  saveTasks();
  renderTasks();
}

function editTask(id){
  const task = tasks.find(task => task.id === id);
  const newText = prompt("Edit Task:", task.text);
  if(newText === null || newText.trim()===""){
    return;
  }
  task.text = newText;

  saveTasks();
  renderTasks();
}

function deleteTask(id){
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

function filterTasks(filter){
  currentFilter = filter;
  renderTasks();
}

function saveTasks(){
  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

function loadTasks(){
  const savedTasks = localStorage.getItem("tasks");

  if(savedTasks){
    tasks = JSON.parse(savedTasks);
  }

  renderTasks();
}