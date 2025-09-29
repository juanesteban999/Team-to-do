import { useState } from "react";
import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import EmptyState from "./components/EmptyState";
import Loading from "./components/Loading";
import useLocalStorage from "./hooks/useLocalStorage";

export default function App() {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  if (!user) return <Login />;

  const addTask = (title, description) => {
    setLoading(true);
    setTimeout(() => {
      const newTask = {
        id: Date.now(),
        author: user.username,
        title,
        description,
        completed: false,
      };
      setTasks([...tasks, newTask]);
      setLoading(false);
    }, 1000);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const editTask = (id, newTitle, newDescription) => {
    setTasks(
      tasks.map((t) =>
        t.id === id
          ? { ...t, title: newTitle, description: newDescription }
          : t
      )
    );
  };

  const filtered = tasks.filter(
    (t) =>
      t.author.toLowerCase().includes(search.toLowerCase()) ||
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase())
  );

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

        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <TaskList
            tasks={filtered}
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
