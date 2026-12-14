export default {
  "slug": "plantillas-listas-para-usar",
  "legacyFile": "plantillas-listas-para-usar.html",
  "badgeFam": "SSGG · PLANTILLAS",
  "eyebrow": "Centro de Formación · Operación y SSGG · Plantillas",
  "title": "Plantillas listas para usar",
  "titleHtml": "Plantillas listas para usar",
  "subtitle": "Actas, incidencias, cambios, guardias, checklists y correos: copiar, pegar y adaptar.",
  "jumps": [
    {
      "href": "#acta",
      "label": "Acta de reunión"
    },
    {
      "href": "#convoca",
      "label": "Convocatoria de reunión"
    },
    {
      "href": "#incidencia",
      "label": "Registro de incidencia"
    },
    {
      "href": "#comuni",
      "label": "Comunicación de una incidencia grave"
    },
    {
      "href": "#aviso",
      "label": "Aviso de mantenimiento programado"
    },
    {
      "href": "#cambio",
      "label": "Solicitud de cambio"
    },
    {
      "href": "#postmortem",
      "label": "Informe posterior a una incidencia"
    },
    {
      "href": "#guardia",
      "label": "Traspaso de guardia"
    },
    {
      "href": "#pase",
      "label": "Lista de comprobación para un pase a producción"
    },
    {
      "href": "#baja",
      "label": "Lista de comprobación de baja de usuario"
    },
    {
      "href": "#runbook",
      "label": "Procedimiento operativo (runbook)"
    },
    {
      "href": "#semanal",
      "label": "Resumen semanal de estado"
    },
    {
      "href": "#seguimiento",
      "label": "Correo de seguimiento"
    }
  ],
  "bodyHtml": "<section><h2>Cómo usar esta guía</h2>\n<p>Son plantillas listas para copiar, pegar y adaptar. Pulsa <b>Copiar</b>, pégala en un correo, un documento o una lista y sustituye lo que está entre [corchetes].</p>\n<ul><li>Ajusta los campos a lo que necesita tu equipo. Quita lo que no uses.</li>\n<li>No pegues datos confidenciales en documentos que se compartan fuera de los canales aprobados.</li>\n<li>Si el botón no copia (según el navegador o la forma de abrir el archivo), selecciona el texto y copia con Ctrl+C.</li></ul>\n</section>\n<section id=\"acta\" class=\"t\"><div class=\"bar\"><h2>Acta de reunión</h2></div><p>Para dejar constancia de decisiones y tareas, con responsables y fechas.</p><pre class=\"tpl\"><code>ACTA DE REUNIÓN\nAsunto: [tema]\nFecha y hora: [fecha], [inicio] a [fin]\nLugar o enlace: [sala o Teams]\nAsistentes: [nombres]\nAusentes: [nombres]\n\nOBJETIVO\n[Para qué se reunieron]\n\nTEMAS TRATADOS\n1. [Tema]: [resumen en una o dos líneas]\n2. [Tema]: [resumen]\n\nDECISIONES\n- [Decisión 1]\n- [Decisión 2]\n\nTAREAS\n| Tarea | Responsable | Fecha límite |\n| [tarea] | [nombre] | [fecha] |\n\nPENDIENTE PARA LA PRÓXIMA REUNIÓN\n- [punto]\n\nPróxima reunión: [fecha]</code></pre></section>\n<section id=\"convoca\" class=\"t\"><div class=\"bar\"><h2>Convocatoria de reunión</h2></div><p>Correo que evita reuniones sin objetivo.</p><pre class=\"tpl\"><code>Asunto: Reunión [tema] el [fecha] a las [hora] ([duración] min)\n\nHola a todos:\n\nOs convoco para [objetivo en una frase].\n\nAgenda:\n1. [Punto] ([minutos] min)\n2. [Punto] ([minutos] min)\n3. Decisiones y tareas ([minutos] min)\n\nAntes de la reunión, por favor:\n- [preparar o leer algo concreto]\n\nResultado esperado: [decisión o entregable].\n\nSi no necesitas asistir, avísame y te enviaré el acta.\n\nSaludos,\n[nombre]</code></pre></section>\n<section id=\"incidencia\" class=\"t\"><div class=\"bar\"><h2>Registro de incidencia</h2></div><p>Datos mínimos para que quien la atiende no tenga que preguntar.</p><pre class=\"tpl\"><code>INCIDENCIA\nResumen: [servicio] + [síntoma en una línea]\nReportada por: [nombre y contacto]\nFecha y hora de inicio: [fecha y hora]\nAfecta a: [una persona, un equipo, una sede, todos]\nServicio o equipo implicado: [nombre]\nImpacto: [alto, medio o bajo]\nUrgencia: [alta, media o baja]\nMensaje de error o descripción: [texto exacto]\nPasos ya probados: [lista]\nAdjuntos: [capturas o registros]\nResponsable asignado: [nombre]\nEstado: [nueva, en curso, pendiente, resuelta]</code></pre></section>\n<section id=\"comuni\" class=\"t\"><div class=\"bar\"><h2>Comunicación de una incidencia grave</h2></div><p>Tres mensajes para informar a los usuarios: inicio, actualización y cierre.</p><pre class=\"tpl\"><code>MENSAJE 1: AVISO INICIAL\nAsunto: [Servicio] con incidencia\nEstamos investigando una incidencia en [servicio] desde las [hora].\nAfecta a: [quién y qué].\nQué puedes hacer mientras tanto: [alternativa].\nPróxima actualización: antes de las [hora].\n\nMENSAJE 2: ACTUALIZACIÓN\nAsunto: Actualización: [servicio]\nEstado: [en análisis, causa identificada, aplicando solución].\nEstimación de resolución: [hora o &quot;aún sin estimación&quot;].\nPróxima actualización: [hora].\n\nMENSAJE 3: CIERRE\nAsunto: Resuelta: [servicio]\nEl servicio se restableció a las [hora].\nCausa: [resumen breve].\nSi vuelves a notar problemas, contacta con [canal].\nGracias por tu paciencia.</code></pre></section>\n<section id=\"aviso\" class=\"t\"><div class=\"bar\"><h2>Aviso de mantenimiento programado</h2></div><p>Para avisar con antelación de cortes planificados.</p><pre class=\"tpl\"><code>Asunto: Mantenimiento programado: [servicio] el [fecha]\n\nCuándo: [fecha], de [inicio] a [fin]\nQué se hará: [descripción en lenguaje sencillo]\nQué servicios se verán afectados: [lista]\nQué debes hacer: [por ejemplo, guardar tu trabajo y cerrar sesión antes de las [hora]]\nAlternativa durante el corte: [si existe]\nContacto en caso de duda o problema: [nombre y canal]</code></pre></section>\n<section id=\"cambio\" class=\"t\"><div class=\"bar\"><h2>Solicitud de cambio</h2></div><p>Para cambios en sistemas con riesgo, con plan de vuelta atrás.</p><pre class=\"tpl\"><code>SOLICITUD DE CAMBIO\nTítulo: [cambio]\nSolicitante: [nombre]  Fecha: [fecha]\nSistemas afectados: [lista]\nMotivo: [por qué se hace]\nDescripción: [qué se va a cambiar y cómo]\nRiesgo: [alto, medio o bajo] porque [razón]\nImpacto en usuarios: [quién y cuánto tiempo]\nFecha y ventana propuestas: [fecha, inicio y fin]\nPruebas realizadas antes: [entorno de pruebas y resultado]\nPlan de ejecución: [pasos]\nPlan de vuelta atrás: [pasos y tiempo estimado]\nVerificación posterior: [qué se comprobará]\nCopia de seguridad realizada: [sí o no, y dónde]\nAprobado por: [nombre y fecha]</code></pre></section>\n<section id=\"postmortem\" class=\"t\"><div class=\"bar\"><h2>Informe posterior a una incidencia</h2></div><p>Para aprender de lo ocurrido, sin buscar culpables.</p><pre class=\"tpl\"><code>INFORME POSTERIOR A INCIDENCIA\nIncidencia: [título y referencia]\nFechas: inicio [fecha y hora], fin [fecha y hora], duración [tiempo]\nImpacto: [a quién afectó y cómo]\n\nQUÉ PASÓ\n[Resumen breve y objetivo]\n\nCRONOLOGÍA\n[hora]: [qué ocurrió o qué se hizo]\n[hora]: [...]\n\nCAUSA RAÍZ\n[Por qué ocurrió realmente, más allá del síntoma]\n\nQUÉ FUNCIONÓ BIEN\n- [punto]\n\nQUÉ PODEMOS MEJORAR\n- [punto]\n\nACCIONES PARA QUE NO SE REPITA\n| Acción | Responsable | Fecha |\n| [acción] | [nombre] | [fecha] |</code></pre></section>\n<section id=\"guardia\" class=\"t\"><div class=\"bar\"><h2>Traspaso de guardia</h2></div><p>Para que quien recibe la guardia sepa exactamente cómo está todo.</p><pre class=\"tpl\"><code>TRASPASO DE GUARDIA\nDe: [nombre]   A: [nombre]   Fecha: [fecha]\n\nINCIDENCIAS ABIERTAS\n| Referencia | Estado | Qué falta | Próximo paso |\n| [id] | [estado] | [dato] | [acción] |\n\nAVISOS O RIESGOS\n- [por ejemplo, un servicio inestable o un cambio programado]\n\nCAMBIOS PLANIFICADOS\n- [fecha]: [cambio]\n\nCONTACTOS ÚTILES\n- [proveedor o persona]: [teléfono]\n\nNOTAS\n- [cualquier cosa que convenga saber]</code></pre></section>\n<section id=\"pase\" class=\"t\"><div class=\"bar\"><h2>Lista de comprobación para un pase a producción</h2></div><p>Antes, durante y después de publicar un cambio.</p><pre class=\"tpl\"><code>PASE A PRODUCCIÓN: [nombre] el [fecha]\n\nANTES\n[ ] Probado en el entorno de pruebas\n[ ] Copia de seguridad hecha y comprobada\n[ ] Plan de vuelta atrás escrito\n[ ] Aprobación obtenida\n[ ] Usuarios avisados\n[ ] Ventana de mantenimiento confirmada\n\nDURANTE\n[ ] Pasos ejecutados en orden\n[ ] Hora de inicio anotada\n[ ] Incidencias anotadas\n\nDESPUÉS\n[ ] Servicio comprobado de extremo a extremo\n[ ] Registros revisados sin errores\n[ ] Usuarios informados del resultado\n[ ] Documentación actualizada\n[ ] Cambio cerrado y registrado</code></pre></section>\n<section id=\"baja\" class=\"t\"><div class=\"bar\"><h2>Lista de comprobación de baja de usuario</h2></div><p>Para no dejar accesos abiertos.</p><pre class=\"tpl\"><code>BAJA DE USUARIO: [nombre]   Fecha efectiva: [fecha]\n\n[ ] Cuenta de dominio desactivada\n[ ] Correo: redirección o acceso para su responsable\n[ ] Acceso VPN y accesos remotos retirados\n[ ] Accesos a aplicaciones y sistemas retirados\n[ ] Extensión de telefonía y buzón de voz desactivados\n[ ] Licencias liberadas\n[ ] Equipo y dispositivos recogidos\n[ ] Tarjetas y llaves devueltas\n[ ] Contraseñas compartidas que conocía cambiadas\n[ ] Archivos importantes transferidos\n[ ] Datos conservados según la política de la empresa\n[ ] Responsable informado</code></pre></section>\n<section id=\"runbook\" class=\"t\"><div class=\"bar\"><h2>Procedimiento operativo (runbook)</h2></div><p>Para que cualquier persona del equipo pueda repetir una tarea.</p><pre class=\"tpl\"><code>PROCEDIMIENTO: [nombre de la tarea]\nResponsable: [equipo o persona]   Última revisión: [fecha]\n\nCUÁNDO SE USA\n[situación]\n\nREQUISITOS\n- Accesos: [cuáles]\n- Herramientas: [cuáles]\n- Aprobaciones: [si las hay]\n\nPASOS\n1. [Paso con el detalle necesario]\n2. [Paso]\n3. [Paso]\n\nCÓMO COMPROBAR QUE FUNCIONÓ\n- [resultado esperado]\n\nSI ALGO FALLA\n- [qué hacer] / [a quién avisar]\n\nRIESGOS Y PRECAUCIONES\n- [qué no hay que hacer]\n\nDOCUMENTACIÓN RELACIONADA\n- [enlace]</code></pre></section>\n<section id=\"semanal\" class=\"t\"><div class=\"bar\"><h2>Resumen semanal de estado</h2></div><p>Un correo breve para dirección o para el equipo.</p><pre class=\"tpl\"><code>Asunto: Estado semanal [equipo] ([semana])\n\nLOGROS DE LA SEMANA\n- [logro]\n\nEN CURSO\n- [tarea]: [avance y fecha prevista]\n\nBLOQUEOS O RIESGOS\n- [qué necesito y de quién]\n\nINCIDENCIAS RELEVANTES\n- [resumen]\n\nPRÓXIMA SEMANA\n- [prioridades]\n\nDATOS CLAVE\n- Incidencias abiertas: [n]  Cerradas: [n]\n- [indicador]: [valor]</code></pre></section>\n<section id=\"seguimiento\" class=\"t\"><div class=\"bar\"><h2>Correo de seguimiento</h2></div><p>Para reclamar una respuesta pendiente sin ser brusco.</p><pre class=\"tpl\"><code>Asunto: Seguimiento: [tema original]\n\nHola [nombre]:\n\nTe escribo para retomar [tema] que te envié el [fecha].\nPara poder avanzar necesito [qué necesitas] antes del [fecha].\n\nSi prefieres, lo hablamos [por Teams o por teléfono] unos minutos.\n\nGracias de antemano,\n[nombre]</code></pre></section>\n\n<section><h2>Cómo sacarles partido</h2><ul>\n<li>Guárdalas en una carpeta compartida del equipo (SharePoint) y úsalas siempre las mismas.</li>\n<li>Si usas GLPI o Microsoft Lists, convierte los campos de la incidencia y de la solicitud de cambio en columnas del formulario.</li>\n<li>Revisa las plantillas cada pocos meses y elimina campos que nadie rellena.</li>\n<li>Complementan las guías de gestión de incidencias, copias de seguridad, actualizaciones y seguridad básica.</li></ul>\n<div class=\"nota\">Son plantillas generales. Si tu empresa tiene formatos propios o procesos de cambio e incidencias definidos, prevalecen sobre estas.</div></section>"
}
