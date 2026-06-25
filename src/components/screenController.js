import createProjectModel from "./projectModel.js";
import createTodoModel from "./todoModel.js";
import storageController from "./storageController.js";

//screen controller for DOM related rendering
export default function screenController(projectList) {
  // DOM
  const addProjectButton = document.querySelector("#add-project-btn");
  const projectListContainer = document.querySelector("#project-list");
  const projectContainer = document.querySelector("#project-container");
  const overdueTodo = document.querySelector("#overdue-todo");
  const completedTodo = document.querySelector("#completed-todo");
  let activeProjectId = null;

  //modal related DOM
  const todoDialog = document.querySelector("#todo-dialog");
  const todoForm = document.querySelector("#todo-form");
  const dialogTitle = document.querySelector("#dialog-title");
  const todoIdInput = document.querySelector("#todo-id-input");
  const todoTitleInput = document.querySelector("#todo-title-input");
  const todoDescInput = document.querySelector("#todo-desc-input");
  const todoDateInput = document.querySelector("#todo-date-input");
  const todoPriorityInput = document.querySelector("#todo-priority-input");
  const todoNotesInput = document.querySelector("#todo-notes-input");
  const cancelFormBtn = document.querySelector("#cancel-form-btn");

  // screen renderer
  function render() {
    projectListContainer.innerHTML = ""; // clear the project list container
    if (activeProjectId === null && projectList.getAllProjects().length > 0) {
      activeProjectId = projectList.getAllProjects()[0].id; // set the active project id to the first project in the list when user enter the site
    }
    // render the project list
    projectList.getAllProjects().forEach((project) => {
      const listItem = document.createElement("li");
      const projectName = document.createElement("span");
      const deleteProjectBtn = document.createElement("button"); //add delete project button
      listItem.dataset.id = project.id;
      if (project.id === activeProjectId) {
        listItem.classList.add("active");
      }
      listItem.addEventListener("click", () => {
        activeProjectId = project.id;
        render();
      });
      projectName.classList.add("project-name");
      projectName.textContent = project.name;
      deleteProjectBtn.classList.add("delete-project-btn");
      deleteProjectBtn.textContent = "🗑️";

      //delete project function
      deleteProjectBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // stop event bubbling to parent li
        if (project.id === activeProjectId) {
          activeProjectId = null;
        }
        projectList.removeProject(project.id);
        render();
        storageController().saveData(projectList);
      });
      listItem.appendChild(projectName);
      listItem.appendChild(deleteProjectBtn);
      projectListContainer.appendChild(listItem);
    });

    // render the active project
    projectContainer.innerHTML = "";
    overdueTodo.innerHTML = "";
    completedTodo.innerHTML = ""; // clear all containers

    const activeProject = projectList.getProjectById(activeProjectId);
    if (!activeProject) {
      return;
    }
    const projectTitle = document.createElement("h2");
    projectTitle.classList.add("project-title");
    projectTitle.textContent = activeProject.name;
    projectContainer.appendChild(projectTitle);

    // render todos list
    const todoList = document.createElement("ul");
    const completedTodoList = document.createElement("ul");
    const overdueTodoList = document.createElement("ul");
    todoList.classList.add("todo-list");

    //create each todo as "li" item
    activeProject.todos.forEach((todo) => {
      const listItem = document.createElement("li");
      listItem.classList.add("todo-item");

      //checkbox for completion
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = todo.isComplete;
      checkbox.addEventListener("change", () => {
        todo.toggleCompleteStatus();
        render();
        storageController().saveData(projectList);
      });

      const textContainer = document.createElement("div");
      textContainer.classList.add("todo-text-container");
      const todoText = document.createElement("span");
      todoText.classList.add("todo-text");
      todoText.textContent = todo.title;

      //edit existing todo
      todoText.addEventListener("click", () => {
        todoIdInput.value = todo.id;
        todoTitleInput.value = todo.title;
        todoDescInput.value = todo.description || "";
        todoDateInput.value = todo.dueDate || "";
        todoPriorityInput.value = todo.priority || "Low";
        todoNotesInput.value = todo.notes || "";
        //change title of modal when editing
        dialogTitle.textContent = "Edit Task";
        todoDialog.showModal();
      });

      if (todo.description && todo.description.trim() !== "") {
        const descText = document.createElement("span");
        descText.classList.add("todo-desc");

        const words = todo.description.split(" ");
        if (words.length > 15) {
          descText.textContent = words.slice(0, 15).join(" ") + "...";
        } else {
          descText.textContent = todo.description;
        }

        textContainer.appendChild(todoText);
        textContainer.appendChild(descText);
      } else {
        textContainer.appendChild(todoText);
      }

      //add delete todo button
      const deleteTodoBtn = document.createElement("button");
      deleteTodoBtn.classList.add("delete-todo-btn");
      deleteTodoBtn.textContent = "❌";
      deleteTodoBtn.addEventListener("click", () => {
        activeProject.removeTodo(todo.id);
        render();
        storageController().saveData(projectList);
      });

      listItem.appendChild(checkbox);
      listItem.appendChild(textContainer);
      listItem.appendChild(deleteTodoBtn);

      //render completed and overdue todos
      if (todo.isComplete) {
        listItem.classList.add("completed-todo");
        completedTodoList.appendChild(listItem);
      } else if (todo.checkOverdue()) {
        listItem.classList.add("overdue-item");
        overdueTodoList.appendChild(listItem);
      } else {
        todoList.appendChild(listItem);
      }
    });

    projectContainer.appendChild(todoList);

    if (overdueTodoList.children.length > 0) {
      const overdueTitle = document.createElement("h3");
      overdueTitle.classList.add("section-badge", "badge-overdue");
      overdueTitle.textContent = "⚠️ Overdue Tasks";

      overdueTodo.appendChild(overdueTitle);
      overdueTodo.appendChild(overdueTodoList);
    }

    if (completedTodoList.children.length > 0) {
      const completedTitle = document.createElement("h3");
      completedTitle.classList.add("section-badge", "badge-completed");
      completedTitle.textContent = "✓ Completed Tasks";

      completedTodo.appendChild(completedTitle);
      completedTodo.appendChild(completedTodoList);
    }

    // add task button
    const addTaskButton = document.createElement("button");
    addTaskButton.classList.add("add-todo-button");
    addTaskButton.textContent = "+ Add Task";
    addTaskButton.addEventListener("click", () => {
      todoForm.reset();
      todoIdInput.value = "";
      //change modal title when adding new todo
      dialogTitle.textContent = "Add New Task";
      todoDialog.showModal();
    });
    projectContainer.appendChild(addTaskButton);
  }

  // event text-container
  function initEventListeners() {
    addProjectButton.addEventListener("click", () => {
      const name = prompt("Enter project name");
      if (name && name.trim() !== "") {
        projectList.addProject(name.trim());
        render();
        storageController().saveData(projectList);
      }
    });
    cancelFormBtn.addEventListener("click", () => {
      todoDialog.close();
    });
    // modal submit event
    todoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const currentActiveProject = projectList.getProjectById(activeProjectId);
      if (!currentActiveProject) return;

      const idValue = todoIdInput.value;
      const titleValue = todoTitleInput.value.trim();
      const descValue = todoDescInput.value.trim();
      const dateValue = todoDateInput.value;
      const priorityValue = todoPriorityInput.value;
      const notesValue = todoNotesInput.value.trim();

      if (idValue === "") {
        // adding new todo
        const newTodo = createTodoModel(
          titleValue,
          descValue,
          dateValue,
          priorityValue,
          notesValue,
        );
        currentActiveProject.addTodo(newTodo);
      } else {
        // editing old todo
        const existingTodo = currentActiveProject.getTodoById(idValue);
        if (existingTodo) {
          existingTodo.editTitle(titleValue);
          existingTodo.editDescription(descValue);
          existingTodo.editDueDate(dateValue);
          existingTodo.setPriority(priorityValue);
          existingTodo.editNotes(notesValue);
        }
      }

      todoDialog.close();
      render();
      storageController().saveData(projectList);
    });
  }

  // initialize
  function init() {
    initEventListeners();
    render();
  }

  init();

  // a return for index.js
  return {};
}
