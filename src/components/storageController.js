//storage controller for saving data and retrieving data from local storage

import createProjectListModel from "./projectListModel.js";
import createProjectModel from "./projectModel.js";
import createTodoModel from "./todoModel.js";

export default function storageController() {
  return {
    saveData(projectListInstance) {
      const projectListData = JSON.stringify(
        projectListInstance.getAllProjects(),
      );
      localStorage.setItem("TODO_APP_DATA", projectListData);
    },
    loadData() {
      const projectListData = localStorage.getItem("TODO_APP_DATA");

      if (projectListData === null) {
        return createProjectListModel(); //return a new project list instance if no data is found
      } else {
        const parsedData = JSON.parse(projectListData);
        const finalProjectList = createProjectListModel(); //create an object to collect all parsed & recreated projects and todos
        parsedData.forEach((projectData) => {
          const newProject = createProjectModel(
            projectData.name,
            projectData.id,
          );
          projectData.todos.forEach((todoData) => {
            const newTodo = createTodoModel(
              todoData.title,
              todoData.description,
              todoData.dueDate,
              todoData.priority,
              todoData.notes,
              todoData.isComplete,
              todoData.id,
            );
            newProject.addTodo(newTodo);
          });
          finalProjectList.addProject(newProject);
        });
        return finalProjectList;
      }
    },
  };
}
