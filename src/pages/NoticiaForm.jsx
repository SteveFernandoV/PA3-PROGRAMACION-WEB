import { useState, useEffect } from "react";

export default function NoticiaForm({ noticiaExistente, onSuccess }) {
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [fecha, setFecha] = useState("");

  // Cargar datos si es edición
  useEffect(() => {
    if (noticiaExistente) {
      setTitulo(noticiaExistente.titulo);
      setDescripcion(noticiaExistente.descripcion);
      setFecha(noticiaExistente.fecha?.slice(0, 10)); // YYYY-MM-DD
    }
  }, [noticiaExistente]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const noticia = { titulo, descripcion, fecha };

    try {
      const res = await fetch(
        noticiaExistente
          ? `http://localhost:5000/api/noticias/${noticiaExistente._id}`
          : "http://localhost:5000/api/noticias",
        {
          method: noticiaExistente ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(noticia),
        }
      );

      if (!res.ok) throw new Error("Error al guardar la noticia");

      onSuccess && onSuccess(); // refrescar lista o limpiar formulario
      setTitulo("");
      setDescripcion("");
      setFecha("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="formulario">
      <h2>{noticiaExistente ? "Editar Noticia" : "Nueva Noticia"}</h2>

      <label>Título:</label>
      <input
        type="text"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
        required
      />

      <label>Descripción:</label>
      <textarea
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        required
      />

      <label>Fecha:</label>
      <input
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
        required
      />

      <button type="submit">
        {noticiaExistente ? "Actualizar" : "Crear"}
      </button>
    </form>
  );
}
