import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-800 to-black text-gray-100 font-sans overflow-hidden">
      {/* 🌙 Luna */}
      <div className="moon"></div>

      {/* ✨ Estrellas */}
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        ></div>
      ))}

      {/* 🌃 Skyline */}
      <div className="city"></div>

      {/* 📦 Caja de login */}
      <div className="relative z-10 w-full max-w-md bg-purple-950/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-purple-700 
                      transform -translate-y-23">
        <h2 className="text-center text-2xl font-bold mb-6 glow-text">
          Iniciar sesión
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 rounded-lg border border-purple-600 bg-purple-900/60 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 rounded-lg border border-purple-600 bg-purple-900/60 text-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            type="submit"
            className="button-primary w-full"
          >
            ✨ Entrar
          </button>
        </form>
      </div>
    </div>
  );
}
