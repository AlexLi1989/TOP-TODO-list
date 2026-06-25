import "./styles.css";
import storageController from "./components/storageController.js";
import screenController from "./components/renderController.js";
const projectList = storageController().loadData();
if (projectList.getAllProjects().length === 0) {
  projectList.addProject("Default Project");
}
screenController(projectList);
