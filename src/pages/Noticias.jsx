import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import NoticiaForm from "./NoticiaForm";

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [noticiaAEditar, setNoticiaAEditar] = useState(null);
  const API = "http://localhost:5000/api/noticias";

  // Cargar noticias desde el backend
  const cargarNoticias = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setNoticias(data))
      .catch((err) => console.error("Error al cargar noticias:", err));
  };

  // Eliminar noticia
  const eliminarNoticia = async (id) => {
    if (!window.confirm("¿Seguro que quieres eliminar esta noticia?")) return;

    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      cargarNoticias();
    } catch (err) {
      console.error("Error al eliminar:", err);
    }
  };

  useEffect(() => {
    cargarNoticias();
  }, []);

  return (
    <main>
      <h1>Sección de Noticias</h1>
      <p>Aquí encontrarás todas las noticias recientes sobre tecnología.</p>

      {/* Formulario para crear o editar noticia */}
      <NoticiaForm 
        noticiaExistente={noticiaAEditar} 
        onSuccess={() => {
          cargarNoticias();
          setNoticiaAEditar(null); // limpiar formulario después de actualizar
        }} 
      />

      <h2>Lista de noticias</h2>
      <ul className="lista-noticias">
        {noticias.map((noticia) => (
          <li key={noticia._id}>
            <Link to={`/noticias/${noticia._id}`}>{noticia.titulo}</Link>
            {" | "}
            <button onClick={() => setNoticiaAEditar(noticia)}>Modificar</button>
            <button onClick={() => eliminarNoticia(noticia._id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
