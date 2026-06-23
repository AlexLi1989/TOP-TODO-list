//factory to create projects
// each project should have properties :id, name, array for containing todo items
//need to add methods for :
// edit name, sorting items by due date, add todo,remove todo,get all todos
export default function createProjectModel(
  name,
  id = crypto.randomUUID(), // give the project an id if no old id is provided
) {
  return {
    id,
    name,
    todos: [],
    editName(newName) {
      this.name = newName;
    },
    sortTodoByDueDate() {
      return this.todos.sort(
        (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
      );
    },
    addTodo(todo) {
      this.todos.push(todo);
    },
    removeTodo(todoId) {
      const newTodos = this.todos.filter((item) => item.id !== todoId);
      this.todos = newTodos;
    },
    getAllTodos() {
      return this.todos;
    },
    getTodoById(todoId) {
      const todo = this.todos.find((item) => item.id === todoId);
      return todo;
    },
  };
}
