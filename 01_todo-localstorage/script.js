document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.querySelector("#todo-input");
  const addTaskBtn = document.querySelector("#add-task-btn");
  const todoList = document.querySelector("#todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || []; // if nothing from jason parse assign []

  tasks.forEach(task => renderTask(task));

  addTaskBtn.addEventListener("click", () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    tasks.push(newTask);
    saveTask();
    renderTask(newTask);
    todoInput.value = "";
    console.log(tasks);
  });

  function renderTask(task) {
    console.log(task);
    const li = document.createElement("li");
    
    li.innerHTML = `
    <span>${task.text}</span>
    <button>Delete</button>
    `;
    if (task.completed) {
      li.classList.add("completed");
    }

    li.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON"){
        e.stopPropagation();
        tasks = tasks.filter((t) => t.id !== task.id);
        li.remove();
        saveTask();
        
      }
      else {
      task.completed = !task.completed;
      li.classList.toggle("completed");
      saveTask();
    }
    });

    todoList.appendChild(li);
    
  }

  function saveTask() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});
