// src/PrivateRoute.jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

export default function PrivateRoute({ children }) {
  const { user } = useAuth();

  // Si no hay usuario autenticado, lo manda al login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si sí hay usuario, muestra lo que está dentro de la ruta privada
  return children;
}