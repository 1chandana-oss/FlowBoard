import { useState, useEffect } from "react";
import { CalendarDays, Plus } from "lucide-react";
import {
  DndContext,
  closestCorners,
  useDroppable,
  useDraggable,
} from "@dnd-kit/core";

const columns = ["To Do", "In Progress", "Completed"];

function KanbanCard({ task }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: task.id,
  });

  const style = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    opacity: isDragging ? 0.5 : 1,
    cursor: "grab",
  };

 return (
  <div
    ref={setNodeRef}
    style={style}
    {...listeners}
    {...attributes}
    className="kanban-card"
  >
    <h4>{task.name}</h4>

    <p className="kanban-project">
      {task.project}
    </p>

    <div className="kanban-card-footer">
      <span
        className={`kanban-priority ${task.priority.toLowerCase()}`}
      >
        {task.priority}
      </span>

      <span className="kanban-due-date">
        <CalendarDays size={13} />
        {task.dueDate || "No deadline"}
      </span>
    </div>
  </div>
);
}

function KanbanColumn({ column, tasks }) {
  const { setNodeRef, isOver } = useDroppable({
    id: column,
  });

  return (
    <div
      ref={setNodeRef}
      className="kanban-column"
      style={{
        background: isOver ? "#f0efff" : "#f7f8fa",
      }}
    >
      <div className="kanban-column-header">
        <h3>{column}</h3>
        <span>{tasks.length}</span>
      </div>

      <div className="kanban-task-list">
        {tasks.map((task) => (
          <KanbanCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
}

function Kanban() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("flowboard-tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});
  const [showForm, setShowForm] = useState(false);

const [newTask, setNewTask] = useState({
  name: "",
  project: "",
  dueDate: "",
  priority: "Medium",
  status: "To Do",
});

  // STEP 3: Add useEffect here
  useEffect(() => {
  localStorage.setItem("flowboard-tasks", JSON.stringify(tasks));
}, [tasks]);



  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const taskId = active.id;
    const newStatus = over.id;

    if (!columns.includes(newStatus)) return;

    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  const handleAddTask = (e) => {
  e.preventDefault();

  const task = {
    ...newTask,
    id: Date.now(),
  };

  setTasks((previousTasks) => [task, ...previousTasks]);

  setNewTask({
    name: "",
    project: "",
    dueDate: "",
    priority: "Medium",
    status: "To Do",
  });

  setShowForm(false);
};


  return (
    <div className="kanban-page">
      <div className="page-header">
  <div>
    <h1>Kanban Board</h1>
    <p>Manage your tasks across different stages.</p>
  </div>

  <button
    className="primary-button"
    onClick={() => setShowForm(!showForm)}
  >
    <Plus size={16} />
    {showForm ? "Close" : "Add Task"}
  </button>
</div>
{showForm && (
  <form className="add-task-form" onSubmit={handleAddTask}>
    <h2>Create New Task</h2>

    <div className="form-grid">
      <input
        type="text"
        placeholder="Task name"
        value={newTask.name}
        onChange={(e) =>
          setNewTask({ ...newTask, name: e.target.value })
        }
        required
      />

      <input
        type="text"
        placeholder="Project name"
        value={newTask.project}
        onChange={(e) =>
          setNewTask({ ...newTask, project: e.target.value })
        }
        required
      />

      <input
        type="date"
        value={newTask.dueDate}
        onChange={(e) =>
          setNewTask({ ...newTask, dueDate: e.target.value })
        }
        required
      />

      <select
        value={newTask.priority}
        onChange={(e) =>
          setNewTask({ ...newTask, priority: e.target.value })
        }
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select
        value={newTask.status}
        onChange={(e) =>
          setNewTask({ ...newTask, status: e.target.value })
        }
      >
        {columns.map((column) => (
          <option key={column} value={column}>
            {column}
          </option>
        ))}
      </select>
    </div>

    <button type="submit" className="primary-button">
      Save Task
    </button>
  </form>
)}

      <DndContext
        collisionDetection={closestCorners}
        onDragEnd={handleDragEnd}
      >
        <div className="kanban-board">
          {columns.map((column) => {
            const columnTasks = tasks.filter(
              (task) => task.status === column
            );

            return (
              <KanbanColumn
                key={column}
                column={column}
                tasks={columnTasks}
              />
            );
          })}
        </div>
      </DndContext>
    </div>
  );
}
export default Kanban;