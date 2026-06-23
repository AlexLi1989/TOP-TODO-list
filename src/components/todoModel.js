// factory to create todo items
// each items should have properties :id, title, description, dueDate, priority, notes, isComplete
//need to add methods for :
// toggle complete status, edit notes, edit title, edit description,change due date, set priority, check overdue
//delete todo is not responsibility of todoModel, should be inside projectModel

export default function createTodoModel(
  title,
  description,
  dueDate,
  priority,
  notes,
  isComplete = false,
) {
  const id = crypto.randomUUID(); // generate a unique ID for each todo item

  return {
    id,
    title,
    description,
    dueDate,
    priority,
    notes,
    isComplete,
    toggleCompleteStatus() {
      this.isComplete = !this.isComplete;
    },
    editTitle(newTitle) {
      this.title = newTitle;
    },
    editDescription(newDescription) {
      this.description = newDescription;
    },
    editNotes(newNotes) {
      this.notes = newNotes;
    },
    editDueDate(newDueDate) {
      this.dueDate = newDueDate;
    },
    setPriority(newPriority) {
      this.priority = newPriority;
    },
    checkOverdue() {
      const now = new Date();
      return new Date(this.dueDate) < now;
    },
  };
}
