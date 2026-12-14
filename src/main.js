import './style.css'


document.querySelector('#app').innerHTML = `
  <header class="header bg-slate-950 text-white">
    <nav class="header__nav max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
      <a href="#inicio" class="text-xl font-bold text-cyan-400">
        Candido Amaya
      </a>

      <div role="navigation" aria-label="Navegación principal" class="flex flex-wrap justify-center gap-5 text-sm text-slate-300">
        <a href="#biografia" class="hover:text-cyan-400">Biografía</a>
        <a href="#experiencia" class="hover:text-cyan-400">Experiencia</a>
        <a href="#habilidades" class="hover:text-cyan-400">Habilidades</a>
        <a href="#video" class="hover:text-cyan-400">Presentación</a>
        <a href="#contacto" class="hover:text-cyan-400">Contacto</a>
      </div>
    </nav>
  </header>

  <main id="main-content" class="bg-slate-900 text-slate-200">

    <section id="inicio" class="hero min-h-[75vh] flex flex-col justify-center max-w-6xl mx-auto px-6 py-24">
      <p class="text-cyan-400 font-medium mb-4">Hola, mi nombre es</p>
      <h1 class="hero__title text-4xl sm:text-6xl font-bold text-white mb-4">
        Candido Amaya.
      </h1>
      <h2 class="text-2xl sm:text-3xl text-slate-400 mb-6">
        Desarrollador web en formación.
      </h2>
      <p class="max-w-xl text-slate-400 leading-relaxed mb-8">
        Interesado en el desarrollo backend, las bases de datos
        y la creación de soluciones tecnológicas.
      </p>
      <a href="#contacto" class="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg w-fit hover:bg-cyan-400 hover:text-slate-950 transition">
        Contactarme
      </a>
    </section>

    <section id="biografia" class="max-w-6xl mx-auto px-6 py-20">
      <h2 class="text-3xl font-bold text-white mb-8">
        Sobre mí
      </h2>
      <p class="max-w-3xl text-slate-400 leading-relaxed">
        Soy estudiante de Desarrollo de Aplicaciones Web,
        interesado en la programación, las bases de datos
        y el desarrollo de soluciones tecnológicas.
        Busco continuar desarrollando mis conocimientos
        en programación y tecnologías backend.
      </p>
    </section>

    
    <section id="experiencia" class="experience bg-slate-950 px-6 py-20">
    <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-white mb-10">
        Experiencia laboral
        </h2>

        <div class="space-y-8">

        <article class="experience__item border-l-2 border-cyan-400 pl-6">
            <h3 class="text-xl font-semibold text-white">
            Customer Support Representative
            </h3>
            <p class="text-cyan-400 text-sm mt-1">
            Business Process Outsourcing
            </p>
            <p class="text-slate-400 mt-3 leading-relaxed">
            Experiencia en atención al cliente, resolución de problemas,
            verificación de información y utilización de plataformas
            digitales para la gestión de casos.
            </p>
        </article>

        <article class="border-l-2 border-cyan-400 pl-6">
            <h3 class="text-xl font-semibold text-white">
            Data Intake & Technical Support
            </h3>
            <p class="text-cyan-400 text-sm mt-1">
            Soporte mediante correo electrónico y tickets
            </p>
            <p class="text-slate-400 mt-3 leading-relaxed">
            Gestión de información, seguimiento de solicitudes
            y resolución de problemas mediante herramientas
            de soporte digital.
            </p>
        </article>

        </div>
    </div>
    </section>


    <section id="habilidades" class="skills max-w-6xl mx-auto px-6 py-20">
      <h2 class="text-3xl font-bold text-white mb-8">
        Habilidades técnicas
      </h2>

      <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
        ${['HTML', 'CSS', 'JavaScript', 'Python', 'Java', 'SQL', 'Node.js', 'Git', 'Tailwind CSS'].map(skill => `
          <div class="bg-slate-800 border border-slate-700 rounded-lg p-5 text-center text-cyan-400 font-medium">
            ${skill}
          </div>
        `).join('')}
      </div>
    </section>

    <section id="video" class="bg-slate-950 px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-3xl font-bold text-white mb-6">
          Video de presentación
        </h2>
        <p class="text-slate-400">
          Sección pendiente de completar.
        </p>
        <h3 class="text-xl font-semibold text-white mt-8 mb-3">
          Transcripción
        </h3>
        <p class="text-slate-400">
          Transcripción pendiente de completar.
        </p>
      </div>
    </section>

    <section id="contacto" class="max-w-6xl mx-auto px-6 py-20">
      <h2 class="text-3xl font-bold text-white mb-8">
        Contacto
      </h2>
      <div class="space-y-4 text-slate-400">
        <p>GitHub:
          <a href="https://github.com/WebDev2024hn" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:underline">
            WebDev2024hn
          </a>
        </p>
        <p>LinkedIn: Próximamente</p>
      </div>
    </section>

  </main>

  <footer class="footer bg-slate-950 text-center text-slate-500 py-6 border-t border-slate-800">
    <p>Developed by @WebDev2024hn</p>
  </footer>
`
