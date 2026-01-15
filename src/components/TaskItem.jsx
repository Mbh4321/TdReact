function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li
      style={{
        textDecoration: task.completed ? "line-through" : "none",
        opacity: task.completed ? 0.6 : 1,
      }}
    >
      {task.text}

      <button onClick={() => onToggle(task.id)}>✔</button>
      <button onClick={() => onDelete(task.id)}>🗑</button>
    </li>
  );
}

export default TaskItem;