import { useState } from "react";

export default function NoticiaForm({ onNuevaNoticia }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const API = "http://localhost:5000/noticias";

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titulo || !descripcion) {
      alert("Por favor completa todos los campos");
      return;
    }

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titulo, descripcion }),
      });

      const nueva = await res.json();

      if (onNuevaNoticia) onNuevaNoticia(nueva);

      setTitulo("");
      setDescripcion("");
    } catch (error) {
      console.error("Error al crear noticia:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-3">
      <h2>Agregar Noticia</h2>
      <input
        type="text"
        className="form-control mb-2"
        placeholder="Título"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />
      <textarea
        className="form-control mb-2"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />
      <button type="submit" className="btn btn-primary">Guardar</button>
    </form>
  );
}
