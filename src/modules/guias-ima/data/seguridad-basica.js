export default {
  "slug": "seguridad-basica",
  "legacyFile": "seguridad-basica-IMA.html",
  "badgeFam": "SEGURIDAD · INFRA",
  "eyebrow": "Centro de Formación · Seguridad digital · Nivel inicial",
  "title": "Seguridad básica para infraestructura y telefonía",
  "titleHtml": "Seguridad básica para <span>infraestructura y telefonía</span>",
  "subtitle": "Revisa quién tiene acceso, reduce la exposición de equipos y consolas, y reconoce cuándo escalar una alerta de seguridad.",
  "jumps": [
    {
      "href": "#base",
      "label": "Controles esenciales"
    },
    {
      "href": "#infra",
      "label": "Infraestructura: qué revisar"
    },
    {
      "href": "#voz",
      "label": "Telefonía: prevención del fraude"
    },
    {
      "href": "#ciclo",
      "label": "Altas, cambios y bajas de acceso"
    },
    {
      "href": "#respuesta",
      "label": "Ante una sospecha de incidente"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"base\" aria-labelledby=\"base-titulo\"><h2 id=\"base-titulo\">1. Controles esenciales</h2><dl class=\"concepts\"><div><dt>Protege las cuentas</dt><dd>Usa contraseñas únicas en el gestor aprobado y el método de autenticación multifactor (MFA) más resistente al phishing que esté habilitado. Prioriza el acceso remoto y las cuentas privilegiadas.</dd></div><div><dt>Mantén los equipos protegidos</dt><dd>Gestiona parches según criticidad y exposición. Comprueba que las copias se puedan restaurar, no solo que el trabajo haya terminado sin errores.</dd></div><div><dt>Reporta el phishing</dt><dd>No abras adjuntos inesperados ni apruebes solicitudes de acceso que no hayas iniciado. Verifica por otro canal y reporta mediante el procedimiento interno.</dd></div></dl><p>Para profundizar, consulta las guías de Contraseñas seguras y KeePass, Actualizaciones y parches, y Copias de seguridad y monitoreo.</p></section><section id=\"infra\" aria-labelledby=\"infra-titulo\"><h2 id=\"infra-titulo\">2. Infraestructura: qué revisar</h2><ul><li><strong>Inventario:</strong> identifica equipos, versiones, responsables y servicios expuestos. Incluye dispositivos de red y telefonía.</li><li><strong>Mínimo privilegio:</strong> concede solo los permisos necesarios, reserva las cuentas administrativas para sus tareas y sustituye las credenciales predeterminadas mediante el procedimiento autorizado.</li><li><strong>Acceso de administración:</strong> evita exponer consolas directamente a Internet. Revisa segmentación, restricciones de acceso y reglas de firewall según la arquitectura aprobada.</li><li><strong>Sistemas sin soporte:</strong> registra el riesgo, coordina medidas como segmentación y monitoreo, y planifica la sustitución.</li></ul></section><section id=\"voz\" aria-labelledby=\"voz-titulo\"><h2 id=\"voz-titulo\">3. Telefonía: prevención del fraude</h2><ul><li><strong>Limita el alcance de las llamadas:</strong> revisa que los permisos para destinos internacionales o de tarifa especial correspondan a una necesidad operativa.</li><li><strong>Protege la central y sus consolas:</strong> revisa quién puede administrarlas y usa MFA cuando la plataforma y el método de acceso lo permitan. Para conexiones externas, confirma si el diseño aprobado utiliza un controlador de borde de sesión (SBC) y qué restricciones aplica.</li><li><strong>Vigila el consumo:</strong> compara volumen, horarios y destinos con el patrón habitual. Revisa alertas y registros de llamadas con acceso autorizado. Un incremento puede indicar fraude, pero no lo confirma.</li></ul><p class=\"nota\">No bloquees destinos, extensiones ni troncales por tu cuenta. Coordina la respuesta con el equipo de telefonía y Seguridad según el impacto y el procedimiento vigente.</p></section><section id=\"ciclo\" aria-labelledby=\"ciclo-titulo\"><h2 id=\"ciclo-titulo\">4. Altas, cambios y bajas de acceso</h2><ol><li><strong>Alta:</strong> concede los accesos solicitados y aprobados para el puesto.</li><li><strong>Cambio:</strong> retira permisos que ya no se necesitan antes de dar por completada la transición.</li><li><strong>Baja:</strong> revoca accesos en la fecha efectiva que indique el procedimiento interno. Revisa cuentas, grupos, VPN, extensiones y accesos físicos que apliquen.</li><li><strong>Revisión periódica:</strong> comprueba quién conserva acceso, quién lo aprobó y si sigue justificado.</li></ol></section><section id=\"respuesta\" aria-labelledby=\"respuesta-titulo\"><h2 id=\"respuesta-titulo\">5. Ante una sospecha de incidente</h2><ol><li><strong>Reporta de inmediato.</strong> Usa el canal interno de Seguridad. Registra hora, servicio afectado, alcance, síntomas y comprobaciones realizadas.</li><li><strong>Protege la evidencia.</strong> Conserva avisos y registros autorizados. No borres, reinicies ni apagues por iniciativa propia. No adjuntes credenciales ni datos de llamadas innecesarios.</li><li><strong>Coordina la contención.</strong> Sigue las indicaciones del equipo responsable para aislar equipos, revocar sesiones o cambiar credenciales desde un dispositivo confiable. No retrases una medida urgente prevista en el procedimiento para preservar evidencias.</li></ol><details class=\"nota\"><summary><strong>Práctica: alerta de llamadas fuera de horario</strong></summary><p>En un caso simulado, sube el volumen de llamadas internacionales durante la noche. ¿Qué registrarías y a quién avisarías?</p><p><strong>Respuesta orientativa:</strong> registra la hora, el servicio, el tipo de destino, el volumen y la diferencia frente al patrón habitual. Reporta a Seguridad y al equipo de telefonía por el canal autorizado. No des por confirmado el fraude ni cambies rutas durante el ejercicio.</p></details></section><section id=\"fuentes\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">6. Documentación oficial</h2><p>Las referencias se abren en otra pestaña. La de Avaya es específica de su producto y versión. Esta guía formativa no sustituye la política interna.</p><ul><li><a href=\"https://www.cisa.gov/cybersecurity-performance-goals-2-0-cpg-2-0\" target=\"_blank\" rel=\"noopener\">CISA: controles prioritarios de ciberseguridad (inglés)</a></li><li><a href=\"https://www.cisa.gov/resources-tools/resources/stopransomware-guide\" target=\"_blank\" rel=\"noopener\">CISA: prevención y respuesta ante ransomware (incluye versión en español)</a></li><li><a href=\"https://documentation.avaya.com/en-us/home/bundle/communication-manager/administeringcommunicationmanager_r10-3-x/enhancing-system-security/toll-fraud-prevention/preventing-toll-fraud.html\" target=\"_blank\" rel=\"noopener\">Avaya: prevención del fraude telefónico en Communication Manager 10.3.x (inglés)</a></li></ul></section>"
}
