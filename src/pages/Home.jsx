export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <h1>Últimas Noticias Tecnológicas</h1>
        <p>Mantente al día con lo más reciente en innovación.</p>
      </section>

      {/* Noticias destacadas */}
      <section className="noticias">
        <article className="card">
          <img src="/img/ia.jpg" alt="Inteligencia Artificial" />
          <h2>Avances en Inteligencia Artificial</h2>
          <p>
            La IA sigue revolucionando la forma en que trabajamos y vivimos,
            desde asistentes virtuales hasta la medicina.
          </p>
          <a href="/noticias/1" className="btn">Leer más</a>
        </article>

        <article className="card">
          <img src="/img/robotica.jpg" alt="Robótica" />
          <h2>Robots en la vida cotidiana</h2>
          <p>
            Los robots están dejando de ser ficción para convertirse en parte
            de nuestra vida diaria en el hogar y el trabajo.
          </p>
          <a href="/noticias/2" className="btn">Leer más</a>
        </article>

        <article className="card">
          <img src="/img/gadget.jpg" alt="Gadgets" />
          <h2>Nuevos gadgets 2025</h2>
          <p>
            La tecnología portátil y los gadgets inteligentes están marcando
            tendencia este año.
          </p>
          <a href="/noticias/3" className="btn">Leer más</a>
        </article>
      </section>
    </div>
  );
}
