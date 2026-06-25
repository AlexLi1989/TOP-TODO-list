import createProjectModel from "./projectModel.js";
//create a project list for containing all projects
//it should have an array for projects
//need to add methods for :
// add project, remove project, get all projects, get project by id
export default function createProjectListModel() {
  return {
    projects: [],
    addProject(input) {
      if (typeof input === "object") {
        this.projects.push(input);
      } else if (typeof input === "string") {
        const newProject = createProjectModel(input);
        this.projects.push(newProject);
      }
    },
    removeProject(projectId) {
      const newProjects = this.projects.filter((item) => item.id !== projectId);
      this.projects = newProjects;
    },
    getAllProjects() {
      return this.projects;
    },
    getProjectById(projectId) {
      const project = this.projects.find((item) => item.id === projectId);
      return project;
    },
  };
}
