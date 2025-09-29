import { useState, useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/EmptyState";
import Loading from "./components/Loading";
import axios from "axios"; // 👈 nuevo

export default function App() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]); // 👈 ahora solo useState
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  // 👇 traer las tareas desde db.json al montar
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:4000/tasks");
        setTasks(res.data);
      } catch (error) {
        console.error("Error al cargar las tareas:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTasks();
  }, []);

  if (!user) return <Login />;

  // ➕ agregar tarea a db.json
  const addTask = async (title, description) => {
    setLoading(true);
    try {
      const newTask = {
        author: user.username,
        title,
        description,
        completed: false,
      };
      const res = await axios.post("http://localhost:4000/tasks", newTask);
      setTasks([...tasks, res.data]);
    } catch (error) {
      console.error("Error al agregar tarea:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ cambiar estado completado
  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    try {
      const updated = { ...task, completed: !task.completed };
      await axios.put(`http://localhost:4000/tasks/${id}`, updated);
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("Error al actualizar tarea:", error);
    }
  };

  // 🗑️ eliminar tarea
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/tasks/${id}`);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
    }
  };

  // ✏️ editar tarea
  const editTask = async (id, newTitle, newDescription) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    try {
      const updated = { ...task, title: newTitle, description: newDescription };
      await axios.put(`http://localhost:4000/tasks/${id}`, updated);
      setTasks(tasks.map((t) => (t.id === id ? updated : t)));
    } catch (error) {
      console.error("Error al editar tarea:", error);
    }
  };

  // 🔎 filtrado de búsqueda
  const filtered = tasks.filter(
    (t) =>
      t.author.toLowerCase().includes(search.toLowerCase()) ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
  );

  // 📌 separar pendientes y completadas
  const pendingTasks = filtered.filter((t) => !t.completed);
  const completedTasks = filtered.filter((t) => t.completed);

  if (loading) return <Loading />;

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-black text-gray-100 font-sans p-10 overflow-hidden">
      {/* 🌙 Luna */}
      <div className="moon"></div>

      {/* ✨ Estrellas */}
      {Array.from({ length: 25 }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        ></div>
      ))}

      {/* 🌠 Cometa */}
      <div className="comet"></div>

      {/* 🌃 Skyline */}
      <div className="city"></div>

      {/* Contenedor principal */}
      <div className="relative w-full max-w-3xl mx-auto bg-purple-950/80 backdrop-blur-md rounded-xl shadow-xl p-6 border border-purple-700 min-h-screen z-10">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold glow-text flex items-center gap-2">
            Team To-Do
          </h1>
          <button onClick={logout} className="button-primary">
            🔙 Salir
          </button>
        </div>

        <SearchBar search={search} setSearch={setSearch} />
        <TaskForm addTask={addTask} />

        {/* 📌 Tareas pendientes */}
        <h2 className="text-xl font-semibold mt-6 mb-2 text-yellow-300">⏳ Pendientes</h2>
        {pendingTasks.length === 0 ? (
          <EmptyState />
        ) : (
          <TaskList
            tasks={pendingTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        )}

        {/* 📌 Tareas completadas */}
        <h2 className="text-xl font-semibold mt-6 mb-2 text-green-400">✅ Completadas</h2>
        {completedTasks.length === 0 ? (
          <p className="text-gray-400">No hay tareas completadas.</p>
        ) : (
          <TaskList
            tasks={completedTasks}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        )}
      </div>

      {/* 🎨 Estilos mágicos de los botones */}
      <style jsx>{`
        .button-primary {
          @apply px-4 py-2 rounded-lg font-semibold transition-all;
          background: linear-gradient(135deg, #6d28d9, #9333ea);
          color: white;
          box-shadow: 0 0 12px #9333ea, 0 0 24px #6d28d9;
        }
        .button-primary:hover {
          background: linear-gradient(135deg, #9333ea, #c084fc);
          box-shadow: 0 0 16px #c084fc, 0 0 32px #a855f7;
        }

        .button-complete {
          @apply px-3 py-1 rounded-md text-sm;
          background: linear-gradient(135deg, #10b981, #34d399);
          color: black;
          box-shadow: 0 0 8px #34d399, 0 0 20px #10b981;
        }
        .button-complete:hover {
          background: linear-gradient(135deg, #34d399, #6ee7b7);
          box-shadow: 0 0 12px #6ee7b7, 0 0 28px #10b981;
        }

        .button-edit {
          @apply px-3 py-1 rounded-md text-sm;
          background: linear-gradient(135deg, #3b82f6, #60a5fa);
          color: white;
          box-shadow: 0 0 8px #60a5fa, 0 0 20px #3b82f6;
        }
        .button-edit:hover {
          background: linear-gradient(135deg, #2563eb, #3b82f6);
          box-shadow: 0 0 12px #60a5fa, 0 0 28px #2563eb;
        }

        .button-danger {
          @apply px-3 py-1 rounded-md text-sm;
          background: linear-gradient(135deg, #ef4444, #f87171);
          color: white;
          box-shadow: 0 0 8px #f87171, 0 0 20px #ef4444;
        }
        .button-danger:hover {
          background: linear-gradient(135deg, #dc2626, #ef4444);
          box-shadow: 0 0 12px #fca5a5, 0 0 28px #dc2626;
        }
      `}</style>
    </div>
  );
}
