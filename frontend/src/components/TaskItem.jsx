export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, { completed: !task.completed })}
      />

      <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
        {task.title} — {task.priority}
      </span>

      <button onClick={() => onDelete(task.id)}>Eliminar</button>
    </div>
  );
}

