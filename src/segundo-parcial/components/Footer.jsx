function Footer() {
  return (
    <footer className="footer-principal">

      <div className="container">

        <div className="row gy-4 footer-contenido">

          {/* COLUMNA 1: PRESENTACIÓN */}
          <div className="col-lg-4 col-md-6">
            <h3 className="footer-logo">
              José <span>Chinchilla.</span>
            </h3>

            <p className="footer-descripcion">
              Estudiante de Ingeniería de Sistemas, apasionado por
              la programación, el desarrollo web y las nuevas
              tecnologías. Siempre dispuesto a aprender y crear
              nuevas soluciones.
            </p>

            <a href="#contacto" className="footer-boton">
              Hablemos de un proyecto
              <i className="bi bi-arrow-up-right"></i>
            </a>
          </div>

          {/* COLUMNA 2: NAVEGACIÓN */}
          <div className="col-lg-2 col-md-6">
            <h4>Explorar</h4>

            <ul className="footer-enlaces">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#sobre-mi">Sobre mí</a></li>
              <li><a href="#formacion">Formación</a></li>
              <li><a href="#habilidades">Habilidades</a></li>
              <li><a href="#proyectos">Proyectos</a></li>
              <li><a href="#experiencia">Experiencia</a></li>
              <li><a href="#galeria">Galería</a></li>
            </ul>
          </div>

          {/* COLUMNA 3: PROYECTOS */}
          <div className="col-lg-3 col-md-6">
            <h4>Mis proyectos</h4>

            <ul className="footer-enlaces">
              <li>
                <a href="#proyectos">
                  <i className="bi bi-code-slash"></i> Nutrividas
                </a>
              </li>
              <li>
                <a href="#proyectos">
                  <i className="bi bi-laptop"></i> Desarrollo web
                </a>
              </li>
              <li>
                <a href="#proyectos">
                  <i className="bi bi-lightbulb"></i> Nuevas ideas
                </a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 4: CONTACTO */}
          <div className="col-lg-3 col-md-6">
            <h4>Contáctame</h4>

            <ul className="footer-enlaces footer-contacto">
              <li>
                <i className="bi bi-envelope"></i>
                <a href="mailto:josechinchilla1720@gmail.com">
                  josechinchilla1720@gmail.com
                </a>
              </li>

              <li>
                <i className="bi bi-telephone"></i>
                <a href="tel:3248426828">3248426828</a>
              </li>

              <li>
                <i className="bi bi-geo-alt"></i>
                <span>Ocaña, Colombia</span>
              </li>
            </ul>

            <h5 className="footer-siguenos">Sígueme en:</h5>

            <div className="footer-redes">

              <a href="https://github.com/Jose4692" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="bi bi-github"></i>
              </a>

              <a href="https://www.instagram.com/chinchillajosee" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="https://www.facebook.com/chinchillajosee" target="_blank" rel="noreferrer" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="https://wa.me/qr/4TKQO5VV5GWDC1" target="_blank" rel="noreferrer" aria-label="WhatsApp">
                <i className="bi bi-whatsapp"></i>
              </a>

            </div>
          </div>

        </div>

        {/* PARTE INFERIOR */}
        <div className="footer-inferior">

          <p>
            © 2026 José Caleb Chinchilla Alvarado.
            Todos los derechos reservados.
          </p>

          <a href="#inicio" className="footer-volver">
            Volver arriba <i className="bi bi-arrow-up"></i>
          </a>

        </div>

      </div>

    </footer>
  );
}

export default Footer;