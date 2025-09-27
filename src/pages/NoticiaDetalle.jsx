import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import "./NoticiaDetalle.css"; // asegúrate de crear este archivo

export default function NoticiaDetalle() {
  const { id } = useParams();
  const [noticia, setNoticia] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargarNoticia = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/noticias/${id}`);
        if (!res.ok) throw new Error("Noticia no encontrada");
        const data = await res.json();
        setNoticia(data);
      } catch (err) {
        setError(err.message);
      }
    };

    cargarNoticia();
  }, [id]);

  if (error) return <p className="detalle-error">{error}</p>;
  if (!noticia) return <p className="detalle-cargando">Cargando noticia...</p>;

  return (
    <div className="detalle-noticia">
      <h1>{noticia.titulo}</h1>
      {noticia.imagen && <img src={noticia.imagen} alt={noticia.titulo} />}
      <p>{noticia.descripcion}</p>
      <small>{noticia.fecha?.slice(0, 10)}</small>
      <div style={{ marginTop: "25px" }}>
        <Link to="/noticias" className="btn-volver">← Volver a Noticias</Link>
      </div>
    </div>
  );
}
