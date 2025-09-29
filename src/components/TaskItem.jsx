import { useState } from "react";

export default function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);
  const [newDescription, setNewDescription] = useState(task.description);

  const handleSave = () => {
    editTask(task.id, newTitle, newDescription);
    setIsEditing(false);
  };

  return (
    <li
      className={`p-4 rounded-lg shadow border transition relative ${
        task.completed
          ? "bg-purple-900/60 line-through border-purple-700"
          : "bg-purple-950/40 border-purple-700"
      }`}
    >
      {/* Encabezado con botones */}
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-purple-300">{task.author}</span>
        <div className="flex gap-2">
          <button
            onClick={() => toggleTask(task.id)}
            className={`px-3 py-1 rounded text-white shadow-md transition ${
              task.completed
                ? "bg-green-600 hover:bg-green-700"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {task.completed ? "✅ Hecho" : "☑️ Completar"}
          </button>

          <button
            onClick={() => setIsEditing(true)}
            className="px-3 py-1 rounded bg-yellow-500 hover:bg-yellow-600 text-white shadow-md"
          >
            ✏️ Editar
          </button>

          <button
            onClick={() => deleteTask(task.id)}
            className="px-3 py-1 rounded bg-red-600 hover:bg-red-700 text-white shadow-md"
          >
            🗑 Eliminar
          </button>
        </div>
      </div>

      {/* Si no está editando */}
      {!isEditing && (
        <>
          <h3 className="font-semibold text-lg text-purple-200">{task.title}</h3>
          {task.description && (
            <p className="text-gray-300 mt-1">{task.description}</p>
          )}
        </>
      )}

      {/* Modal mágico para editar */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-gradient-to-br from-purple-900 to-black border border-purple-700 rounded-xl shadow-2xl p-6 w-full max-w-md animate-fade-in">
            <h2 className="text-xl font-bold text-purple-300 mb-4">
              Editar tarea
            </h2>

            <input
              className="w-full border border-purple-600 bg-purple-950/50 text-purple-200 rounded px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <textarea
              className="w-full border border-purple-600 bg-purple-950/50 text-purple-200 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows="3"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={handleSave}
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow-md"
              >
                💾 Guardar
              </button>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded shadow-md"
              >
                ❌ Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

