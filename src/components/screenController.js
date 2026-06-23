import createProjectModel from "./projectModel";

//screen controller for DOM related rendering
export default function screenController(projectList) {
  // DOM
  const addProjectButton = document.querySelector("#add-project-btn");
  const projectListContainer = document.querySelector("#project-list");
  const projectContainer = document.querySelector("#project-container");
  const overdueTodo = document.querySelector("#overdue-todo");
  const completedTodo = document.querySelector("#completed-todo");

  // screen renderer
  function render() {
    projectListContainer.innerHTML = ""; // clear the project list container
    projectList.getAllProjects().forEach((project) => {
      const listItem = document.createElement("li");
      const projectName = document.createElement("span");
      projectName.textContent = project.name;
      listItem.appendChild(projectName);
      projectListContainer.appendChild(listItem);
    });
  }

  // event listener
  function initEventListeners() {
    addProjectButton.addEventListener("click", () => {
      const name = prompt("Enter project name");
      if (name && name.trim() !== "") {
        projectList.addProject(name.trim());
        render();
      }
    });

    // initialize
    function init() {
      initEventListeners();
      render();
    }

    init();

    // a return for index.js
    return {};
  }
}
