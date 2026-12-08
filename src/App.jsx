import './App.css';

const links = {
  linkedin: 'https://www.linkedin.com/in/david-leonel-marchena/',
  github: 'https://github.com/tefkat1521',
  aws: 'https://github.com/tefkat1521/scrapingFront',
  demo: 'https://d2u97t2v5sywk5.cloudfront.net/ScrapingFront/index.html',
  tic: 'https://github.com/tefkat1521/IncidenciasTIC_PIO_BAROJA',
};

function Link({ href, children, className = '' }) {
  return <a className={className} href={href}>{children} <span aria-hidden="true">↗</span></a>;
}

function App() {
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="site-header frame">
        <a className="wordmark" href="#inicio" aria-label="David Leonel Marchena, inicio">DLM<span>.</span></a>
        <nav aria-label="Principal">
          <a href="#experiencia">Experiencia</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>
      <main id="contenido" tabIndex={-1} className="frame">
        <section className="intro" id="inicio" aria-labelledby="nombre">
          <div className="intro-copy">
            <p className="eyebrow"><span className="dot" aria-hidden="true" /> Madrid, España</p>
            <h1 id="nombre">David Leonel<br />Marchena<span>.</span></h1>
            <p className="role">Software Engineer <span aria-hidden="true">/</span> Backend, datos y DevOps</p>
            <p className="lead">Desarrollo APIs con Java y Spring Boot y procesos de datos con Spark. En Santander Digital Services trabajo en productos para España, con experiencia previa automatizando compilaciones y despliegues con Jenkins.</p>
            <div className="actions">
              <a className="button" href="#proyecto-aws">Ver proyecto AWS <span aria-hidden="true">↓</span></a>
              <Link className="secondary" href={links.linkedin}>Contactar en LinkedIn</Link>
            </div>
          </div>
          <aside className="profile" aria-label="Perfil técnico">
            <p className="eyebrow">Perfil técnico</p>
            <dl>
              <div><dt>Backend</dt><dd>Java · Spring Boot · MongoDB</dd></div>
              <div><dt>Datos</dt><dd>Spark · Databricks</dd></div>
              <div><dt>DevOps</dt><dd>Jenkins · Groovy · CI/CD</dd></div>
              <div><dt>Certificación</dt><dd>AWS Certified Developer – Associate</dd></div>
            </dl>
          </aside>
        </section>

        <section className="section" id="experiencia" aria-labelledby="experiencia-titulo">
          <div className="section-title"><span className="eyebrow">Trayectoria</span><h2 id="experiencia-titulo">Experiencia</h2></div>
          <ol className="timeline">
            <li className="current">
              <p className="when"><time dateTime="2026-04-13">Abril 2026</time> – Actualidad</p>
              <article aria-labelledby="santander">
                <h3 id="santander">Santander Digital Services</h3>
                <p className="job">Software Engineer</p>
                <p>Desarrollo funcionalidades con Java, Spring y MongoDB para una aplicación web de inteligencia de negocio que apoya la toma de decisiones. También desarrollo procesos batch con Java y Apache Spark en Databricks para la carga de datos.</p>
              </article>
            </li>
            <li>
              <p className="when">Abril 2025 – Marzo 2026</p>
              <article>
                <h3>Bluetab, an IBM Company</h3>
                <p className="job">Software Engineer</p>
                <p>Como consultor para un importante cliente del sector bancario, desarrollé funcionalidades con Java y Spring para una aplicación web de inteligencia de negocio y apoyo a la toma de decisiones. También desarrollé procesos batch con Java y Apache Spark en Databricks para la carga de datos.</p>
              </article>
            </li>
            <li>
              <p className="when"><time dateTime="2024-07">Julio 2024</time> – Marzo 2025</p>
              <article>
                <h3>ALTEN</h3>
                <p className="job">DevOps Engineer / Backend Developer</p>
                <p>Como consultor para un organismo nacional, diseñé y mantuve pipelines de integración y entrega continua con Jenkins y Groovy, incorporando análisis estático con SonarQube. También desarrollé funcionalidades para un proyecto Java.</p>
              </article>
            </li>
          </ol>
        </section>

        <section className="section" id="proyectos" aria-labelledby="proyectos-titulo">
          <div className="section-title"><span className="eyebrow">Código</span><h2 id="proyectos-titulo">Proyectos</h2></div>
          <article className="featured" id="proyecto-aws" aria-labelledby="aws-titulo">
            <div>
              <p className="eyebrow">Proyecto destacado</p>
              <h3 id="aws-titulo">Agregador de titulares en AWS</h3>
              <p>Construí un frontal que reúne titulares de dos medios en una sola página. Al abrirla, el navegador consulta una API en AWS y muestra por separado los titulares de CDN y El País.</p>
              <p>Separé la presentación de la recogida de datos: el sitio se sirve desde CloudFront y el navegador recibe los titulares de la API, sin consultar directamente las webs de los medios.</p>
              <div className="actions">
                <Link className="button" href={links.aws}>Ver código del agregador</Link>
                <Link className="secondary" href={links.demo}>Abrir demo del agregador</Link>
              </div>
            </div>
            <figure className="flow">
              <figcaption className="eyebrow">Cómo se cargan los titulares</figcaption>
              <ol>
                <li><span>01</span><div><strong>CloudFront</strong><small>Entrega el frontal estático</small></div></li>
                <li><span>02</span><div><strong>Navegador</strong><small>Consulta la API al abrir la página</small></div></li>
                <li><span>03</span><div><strong>API en AWS</strong><small>Devuelve los titulares por fuente</small></div></li>
              </ol>
            </figure>
          </article>
          <article className="project-line" aria-labelledby="tic-titulo">
            <div>
              <p className="eyebrow">Proyecto final de DAW</p>
              <h3 id="tic-titulo">Gestor de incidencias TIC del IES Pío Baroja</h3>
              <p>Colaboré en una herramienta con la que el profesorado registra y consulta incidencias de aula. Implementé la consulta por profesor para que cada persona viera sus propios avisos; desde el panel de administración se gestionan el estado y la prioridad.</p>
            </div>
            <Link className="secondary" href={links.tic}>Ver código del gestor TIC</Link>
          </article>
        </section>

        <section className="section contact" id="contacto" aria-labelledby="contacto-titulo">
          <div className="section-title"><span className="eyebrow">Contacto</span><h2 id="contacto-titulo">Hablemos</h2></div>
          <p>Si quieres hablar de backend, ingeniería de datos o DevOps, puedes escribirme por LinkedIn.</p>
          <div className="social-links">
            <a href={links.linkedin} aria-label="Escribirme por LinkedIn">
              <img src="./icons/linkedin.png" alt="" width="42" height="42" />
            </a>
            <a href={links.github} aria-label="Mi perfil de GitHub">
              <img src="./icons/github.png" alt="" width="42" height="42" />
            </a>
          </div>
        </section>
      </main>
      <footer className="frame site-footer"><span>David Leonel Marchena</span><a href="#inicio">Volver arriba ↑</a></footer>
    </>
  );
}

export default App;
