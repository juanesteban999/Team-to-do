export default function TaskList({ tasks, toggleTask, deleteTask, editTask }) {
  return (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="card flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3"
        >
          {/* Texto de la tarea */}
          <div>
            <h3
              className={`font-bold ${
                task.completed ? "line-through text-gray-400" : "text-purple-200"
              }`}
            >
              {task.title}
            </h3>
            <p className="text-sm text-gray-300">{task.description}</p>
            <span className="text-xs text-purple-400">👤 {task.author}</span>
          </div>

          {/* Botones mágicos */}
          <div className="flex gap-2">
            <button
              onClick={() => toggleTask(task.id)}
              className="button-complete"
            >
              ✅ Completar
            </button>
            <button
              onClick={() => {
                const newTitle = prompt("Nuevo título:", task.title);
                const newDesc = prompt("Nueva descripción:", task.description);
                if (newTitle && newDesc) editTask(task.id, newTitle, newDesc);
              }}
              className="button-edit"
            >
              ✏ Editar
            </button>
            <button
              onClick={() => deleteTask(task.id)}
              className="button-danger"
            >
              🗑 Eliminar
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
