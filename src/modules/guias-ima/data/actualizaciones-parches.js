export default {
  "slug": "actualizaciones-parches",
  "legacyFile": "actualizaciones-parches-IMA.html",
  "badgeFam": "SISTEMAS · INFRA",
  "eyebrow": "Centro de Formación · Infraestructura · Nivel inicial",
  "title": "Actualizaciones y parches: guía básica",
  "titleHtml": "Actualizaciones y parches: <span>guía básica</span>",
  "subtitle": "Aprende a priorizar, probar y validar actualizaciones de servidores, equipos y telefonía. Esta guía no sustituye el procedimiento interno de cambios.",
  "jumps": [
    {
      "href": "#conceptos",
      "label": "Conceptos clave"
    },
    {
      "href": "#proceso",
      "label": "Proceso recomendado"
    },
    {
      "href": "#comandos",
      "label": "Consultas en Windows y Linux"
    },
    {
      "href": "#telefonia",
      "label": "Validación en telefonía"
    },
    {
      "href": "#problemas",
      "label": "Qué hacer si algo falla"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"conceptos\" aria-labelledby=\"conceptos-titulo\"><h2 id=\"conceptos-titulo\">1. Conceptos clave</h2><dl class=\"concepts\"><div><dt>Actualización</dt><dd>Cambio que corrige errores, mejora funciones o actualiza componentes.</dd></div><div><dt>Parche de seguridad</dt><dd>Corrige una vulnerabilidad. Se prioriza según el riesgo para el entorno, no solo por su clasificación.</dd></div><div><dt>Firmware</dt><dd>Software interno de equipos como teléfonos IP, conmutadores o servidores. Verifica modelo, compatibilidad y ruta de actualización.</dd></div><div><dt>Ventana de mantenimiento</dt><dd>Período acordado para ejecutar el cambio, validar el servicio y dejar tiempo para una posible recuperación.</dd></div><div><dt>Reversión o recuperación</dt><dd>Plan para restaurar el servicio si el cambio falla. No todas las actualizaciones se pueden desinstalar o degradar.</dd></div></dl></section><section id=\"proceso\" aria-labelledby=\"proceso-titulo\"><h2 id=\"proceso-titulo\">2. Proceso recomendado</h2><ol><li><strong>Identifica el alcance.</strong> Registra equipos, versiones, servicios, dependencias y responsables.</li><li><strong>Prioriza.</strong> Lee el aviso oficial y confirma a qué equipos aplica. Considera exposición, explotación conocida, criticidad e impacto del cambio. Si el riesgo exige actuar con urgencia, usa el proceso de cambios de emergencia.</li><li><strong>Prepara y prueba.</strong> Confirma espacio, compatibilidad y reinicios. Define qué comprobar antes y después, cuándo detener el despliegue y cómo recuperar el servicio. Verifica que la copia necesaria sea recuperable; un snapshot no sustituye una copia independiente.</li><li><strong>Aplica por grupos.</strong> Empieza por un piloto representativo de impacto controlado. Avanza solo si cumple los criterios de aceptación; detén los siguientes grupos si aparece una falla crítica.</li><li><strong>Valida y documenta.</strong> Confirma la versión o actualización instalada, el reinicio si corresponde y el funcionamiento real del servicio. Registra alcance, resultado, excepciones y acciones pendientes.</li></ol></section><section id=\"comandos\" aria-labelledby=\"comandos-titulo\"><h2 id=\"comandos-titulo\">3. Consultas en Windows y Linux</h2><div class=\"roles\"><div><h3>Windows</h3><pre><code>winver\nGet-HotFix | Sort-Object InstalledOn -Descending</code></pre><p><code>Get-HotFix</code> no cubre todas las actualizaciones. Si una revisión no aparece, contrasta con el historial o la herramienta corporativa antes de concluir que falta.</p></div><div><h3>Debian y Ubuntu</h3><pre><code>apt list --upgradable\nuname -r</code></pre><p>El listado depende del índice local de paquetes. <code>uname -r</code> muestra el núcleo en ejecución, no necesariamente el último instalado.</p></div></div><p class=\"nota\"><strong>No son consultas:</strong> <code>sudo apt update</code> actualiza el índice local; <code>sudo apt upgrade</code> instala actualizaciones. Ejecuta cambios y reinicios solo con el procedimiento autorizado. Los comandos de esta guía no se ejecutan desde la página.</p></section><section id=\"telefonia\" aria-labelledby=\"telefonia-titulo\"><h2 id=\"telefonia-titulo\">4. Validación en telefonía</h2><ul><li>Acuerda la ventana con los responsables del servicio y avisa al centro de contacto. Si la atención es continua, coordina un plan de continuidad.</li><li>Verifica la compatibilidad entre la central, la plataforma de gestión, los teléfonos y las aplicaciones conectadas. Respalda la configuración y confirma el método de recuperación admitido.</li><li>Prueba el firmware en un grupo representativo antes de ampliarlo. Verifica registro de teléfonos, llamadas entrantes y salientes, transferencias y colas. Valida grabación únicamente si aplica y con llamadas de prueba autorizadas.</li></ul></section><section id=\"problemas\" aria-labelledby=\"problemas-titulo\"><h2 id=\"problemas-titulo\">5. Qué hacer si algo falla</h2><ul><li><strong>No hay espacio o el equipo no recibe el parche:</strong> revisa capacidad, conectividad, estado del cliente y registros antes de repetir.</li><li><strong>Un servicio no inicia o una función falla:</strong> detén el despliegue, conserva los registros y compara con las comprobaciones previas. Escala y aplica el plan aprobado si se cumple un criterio de reversión.</li></ul><details class=\"nota\"><summary><strong>Práctica: decide si continuar tras el piloto</strong></summary><p>El piloto de telefonía completa la instalación y las llamadas salientes funcionan, pero falla una transferencia a la cola. ¿Avanzas al siguiente grupo?</p><p><strong>Respuesta orientativa:</strong> No, si la transferencia es un criterio de aceptación. Registra el alcance, los pasos de la prueba y el error; detén el despliegue y aplica el plan acordado antes de reanudarlo.</p></details></section><section id=\"fuentes\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">6. Documentación oficial</h2><p>Las referencias se abren en otra pestaña. Para firmware, consulta la guía del fabricante del modelo y la versión exactos.</p><ul><li><a href=\"https://csrc.nist.gov/pubs/sp/800/40/r4/final\" target=\"_blank\" rel=\"noopener\">NIST SP 800-40 Rev. 4: planificación de parches (inglés)</a></li><li><a href=\"https://learn.microsoft.com/es-es/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: descripción general y estado de WSUS</a></li><li><a href=\"https://learn.microsoft.com/es-es/powershell/module/microsoft.powershell.management/get-hotfix\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: alcance de Get-HotFix</a></li><li><a href=\"https://documentation.ubuntu.com/server/how-to/software/package-management/\" target=\"_blank\" rel=\"noopener\">Ubuntu Server: gestión de paquetes con APT (inglés)</a></li></ul><p class=\"nota\"><strong>WSUS:</strong> sigue respaldado para implementaciones de producción conforme al ciclo de vida correspondiente, pero Microsoft ya no agrega funciones nuevas. Revisa esta condición antes de elegirlo para un despliegue nuevo.</p></section>"
}
