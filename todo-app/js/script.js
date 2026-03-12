// Selecionando elementos da página

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");


// Carregar tarefas salvas

document.addEventListener("DOMContentLoaded", loadTasks);


// Adicionar nova tarefa

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = input.value;

    addTask(taskText);

    saveTask(taskText);

    input.value = "";

});


// Criar tarefa na interface

function addTask(taskText) {

    const li = document.createElement("li");

    li.textContent = taskText;

    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "X";

    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function() {

        li.remove();

        removeTask(taskText);

    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}


// Salvar tarefa no navegador

function saveTask(task) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Carregar tarefas salvas

function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        addTask(task);

    });

}


// Remover tarefa do armazenamento

function removeTask(task) {

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    tasks = tasks.filter(t => t !== task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

}