import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Dashboard() {

  // 🔥 1. SIEMPRE primero los estados
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const navigate = useNavigate();

  // 🔥 2. Después las funciones
  const fetchNotes = async () => {
    try {
      const res = await api.get("/notes");

      // Esto es correcto, no hay problema
      setNotes(res.data);

    } catch (err) {
      console.error("Fetch notes error:", err);
    }
  };

  // 🔥 3. Después useEffect
  useEffect(() => {
    (async () => {
      await fetchNotes();
    })();
  }, []); // vacío = solo al montar

  // Crear nueva nota
  const handleCreateNote = async () => {
    try {
      await api.post("/notes", { title, content });

      // Limpiamos inputs
      setTitle("");
      setContent("");

      // Refrescamos lista
      fetchNotes();

    } catch (err) {
      console.error("Create note error:", err);
    }
  };

  // Eliminar nota
  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);

      // Refrescamos lista luego de borrar
      fetchNotes();

    } catch (err) {
      console.error("Delete note error:", err);
    }
  };

  // Logout simple (porque usamos localStorage)
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <button onClick={handleLogout}>Logout</button>

      <h3>Create Note</h3>

      {/* Inputs controlados */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button onClick={handleCreateNote}>
        Create
      </button>

      <h3>Your Notes</h3>

      {/* Render dinámico basado en estado */}
      {notes.map((note) => (
        <div key={note.id} style={{ border: "1px solid gray", margin: 10 }}>
          <h4>{note.title}</h4>
          <p>{note.content}</p>

          <button onClick={() => handleDelete(note.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}