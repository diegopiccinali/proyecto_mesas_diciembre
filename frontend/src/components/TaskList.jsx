import TaskItem from "./TaskItem";

export default function TaskList({ tasks, onToggle, onDelete }) {
  return (
    <div>
      <h3>Tareas</h3>
      {tasks.length === 0 && <p>No hay tareas.</p>}
      {tasks.map(t => (
        <TaskItem
          key={t.id}
          task={t}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

