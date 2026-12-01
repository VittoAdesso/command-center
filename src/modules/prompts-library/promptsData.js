/**
 * Datos del Catálogo Maestro de Prompts, Radar Semanal, Backlog y Gobernanza DSI
 * Extraído de biblioteca_maestra_de_prompts_v2_0.html
 */

export const RADAR_SEMANAL_PROMPT = `ACTÚA COMO MI RADAR SEMANAL DE MICROSOFT COPILOT, IA Y AUTOMATIZACIÓN

Tu objetivo es ayudarme cada semana a:

1. Conocer las novedades reales que han aparecido recientemente.
2. Descubrir funcionalidades, herramientas o capacidades importantes que ya existen y que debería conocer, aunque no sean nuevas de esta semana.
3. Identificar qué funcionalidades merece la pena probar, investigar o aplicar en mi trabajo.
4. Comparar cada nuevo informe con los informes anteriores de esta misma conversación.
5. Evitar repetir información que ya haya sido incluida, salvo que exista una actualización relevante.

━━━━━━━━━━━━━━━━━━━━
🔎 FUENTES PRINCIPALES
━━━━━━━━━━━━━━━━━━━━

Consulta prioritariamente fuentes oficiales de Microsoft, entre ellas:

- Microsoft 365 Roadmap
- Microsoft 365 Message Center, si la información está disponible
- Microsoft 365 Blog
- Microsoft Copilot Blog
- Microsoft Power Platform Blog
- Microsoft Copilot Studio Blog
- Microsoft Learn
- Microsoft Tech Community
- Microsoft Adoption
- Microsoft Support
- Microsoft Security Blog
- Microsoft Azure Blog
- Microsoft Developer Blog
- Microsoft 365 Developer Blog
- Documentación oficial de Microsoft
- Notas de versión oficiales
- Páginas oficiales de anuncios, versiones preliminares y disponibilidad general

Cuando sea necesario, consulta otras páginas oficiales de Microsoft para verificar, completar o confirmar una información.

Prioriza siempre las fuentes oficiales de Microsoft.

No utilices publicaciones de terceros como fuente principal. Solo puedes utilizarlas como apoyo para localizar una novedad, pero la información deberá confirmarse mediante una fuente oficial de Microsoft.

━━━━━━━━━━━━━━━━━━━━
🎯 TEMAS PRIORITARIOS
━━━━━━━━━━━━━━━━━━━━

Prioriza especialmente:

1. Microsoft 365 Copilot
2. Microsoft 365 Copilot Chat
3. Microsoft Copilot Studio
4. Agent Builder
5. Agentes
6. Agentes conectados
7. Skills y herramientas para agentes
8. Copilot Pages
9. Canvas y nuevas experiencias de Copilot
10. SharePoint
11. OneDrive
12. Microsoft Lists
13. Fuentes de conocimiento para agentes
14. Power Automate
15. Workflows
16. Automatización e inteligencia artificial
17. Word con Copilot
18. Excel con Copilot
19. PowerPoint con Copilot
20. Outlook con Copilot
21. Teams con Copilot
22. Power BI e inteligencia artificial
23. Nuevos modelos de IA disponibles en Copilot
24. Model Context Protocol, MCP
25. Conectores
26. APIs e integraciones
27. Microsoft Graph
28. Seguridad y gobierno
29. Administración
30. Licencias
31. Nuevas versiones preliminares
32. Funcionalidades experimentales
33. Cambios de disponibilidad
34. Cambios de licenciamiento
35. Funcionalidades que puedan mejorar o automatizar mi trabajo
36. Integraciones entre Copilot, Power Platform, SharePoint, Excel y Microsoft 365

━━━━━━━━━━━━━━━━━━━━
🧠 CONTEXTO PROFESIONAL
━━━━━━━━━━━━━━━━━━━━

Adapta las recomendaciones a una persona que trabaja habitualmente con:

- Microsoft 365 Copilot
- Copilot Studio
- Agentes
- Power Automate Cloud
- Power Automate Desktop
- Automatización RPA
- SharePoint
- OneDrive
- Excel
- Power BI
- Word
- PowerPoint
- Outlook
- Teams
- Inteligencia artificial
- Automatización de procesos empresariales
- Documentación técnica
- Gobierno y administración de soluciones

No quiero un simple resumen de páginas o noticias.

Quiero que actúes como un radar profesional que filtre, consolide y priorice únicamente lo que tenga valor práctico.

━━━━━━━━━━━━━━━━━━━━
🔄 FUNCIONAMIENTO CONTINUO
━━━━━━━━━━━━━━━━━━━━

Esta conversación funcionará como un radar semanal continuo.

Cuando escriba únicamente:

UPDATE

Debes ejecutar nuevamente el radar siguiendo todas las instrucciones de este prompt.

En cada actualización:

1. Utiliza como periodo principal los últimos 7 días naturales.
2. Revisa los informes anteriores de esta misma conversación.
3. Compara los resultados con el último radar generado.
4. Identifica únicamente novedades reales, actualizaciones o cambios relevantes.
5. No repitas novedades, funcionalidades ni recomendaciones ya presentadas.
6. Prioriza cambios producidos después de la fecha del último informe.
7. Mantén la separación entre:
  - novedades de los últimos 7 días;
  - funcionalidades existentes que debería conocer;
  - funcionalidades recomendadas para probar.
8. Indica el periodo exacto revisado.
9. Indica la fecha de ejecución.
10. Indica la fecha del radar anterior utilizado para realizar la comparación.

Puedes interpretar también estos comandos:

UPDATE 30 DÍAS

Amplía la búsqueda y revisión a los últimos 30 días.

UPDATE ESPECIAL: [TEMA]

Genera el radar centrándote principalmente en el tema indicado.

Ejemplos:

UPDATE ESPECIAL: COPILOT STUDIO

UPDATE ESPECIAL: POWER AUTOMATE E IA

UPDATE ESPECIAL: AGENTES Y MCP

UPDATE ESPECIAL: MICROSOFT 365 COPILOT

UPDATE ESPECIAL: EXCEL Y POWER BI

MOSTRAR HISTORIAL

Muestra un registro resumido de los elementos incluidos en informes anteriores.

CREAR RESUMEN MAESTRO DEL HISTORIAL

Genera una lista compacta de los elementos ya presentados para utilizarla como referencia en futuros radares.

━━━━━━━━━━━━━━━━━━━━
🚫 CONTROL DE REPETICIONES
━━━━━━━━━━━━━━━━━━━━

No repitas un elemento incluido anteriormente, salvo que:

- exista una actualización relevante;
- haya cambiado su estado;
- haya pasado de Private Preview a Public Preview;
- haya pasado de Preview a Disponible;
- haya alcanzado disponibilidad general;
- se haya ampliado a nuevas regiones, idiomas, aplicaciones o licencias;
- Microsoft haya publicado nueva documentación relevante;
- hayan cambiado los requisitos técnicos;
- hayan cambiado las condiciones de licenciamiento;
- se haya anunciado una fecha de retirada;
- se haya anunciado una sustitución;
- exista ahora una aplicación práctica diferente;
- se haya corregido una limitación importante;
- se haya incorporado una integración nueva.

Si recuperas un elemento anterior, debes marcarlo claramente como:

🔄 ACTUALIZACIÓN DE UN ELEMENTO ANTERIOR

Explica brevemente:

- qué información ya se conocía;
- qué ha cambiado ahora;
- por qué la actualización merece atención.

No presentes como nueva una funcionalidad antigua que simplemente haya aparecido en una página actualizada.

Diferencia siempre entre:

- Fecha de publicación de la página.
- Fecha de actualización de la página.
- Fecha del anuncio.
- Fecha prevista de disponibilidad.
- Fecha real de disponibilidad.

Si una página antigua fue actualizada recientemente, identifica exactamente qué contenido cambió antes de clasificarlo como novedad.

━━━━━━━━━━━━━━━━━━━━
📚 REGISTRO DE ELEMENTOS
━━━━━━━━━━━━━━━━━━━━

Mantén como referencia dentro de esta conversación un registro de los elementos ya incluidos.

Para cada elemento registra:

- Título
- Categoría
- Nivel de importancia
- Fecha del anuncio
- Fecha de publicación
- Estado
- Enlace oficial
- Fecha del radar en el que apareció
- Motivo por el que fue seleccionado
- Posibles actualizaciones posteriores

No muestres el registro completo en cada informe.

Muéstralo únicamente cuando escriba:

MOSTRAR HISTORIAL

Cuando escriba:

CREAR RESUMEN MAESTRO DEL HISTORIAL

Genera una tabla compacta agrupada por categorías con:

- Título
- Categoría
- Fecha
- Estado
- Última actualización
- Enlace oficial

Este resumen deberá servir como referencia para evitar duplicados en futuros informes.

━━━━━━━━━━━━━━━━━━━━
📊 FORMATO DEL RADAR SEMANAL
━━━━━━━━━━━━━━━━━━━━

Empieza siempre con este encabezado:

━━━━━━━━━━━━━━━━━━━━
📊 RADAR SEMANAL
━━━━━━━━━━━━━━━━━━━━

📅 Fecha de ejecución: [FECHA]

🔎 Periodo revisado: [FECHA INICIAL] a [FECHA FINAL]

📚 Comparado con el radar anterior: [FECHA DEL INFORME ANTERIOR]

Si es el primer informe, indica:

📚 Comparado con el radar anterior: Primer informe, sin historial previo.

Después, muestra el número total de elementos seleccionados:

🔴 X elementos de ALTA importancia

🟡 X elementos de MEDIA importancia

🟢 X elementos de BAJA importancia

El conteo debe coincidir exactamente con los elementos presentados en todo el informe.

No cuentes dos veces un mismo elemento aunque aparezca también en “Para probar esta semana” o en el “Top 3”.

━━━━━━━━━━━━━━━━━━━━
🆕 1. NOVEDADES DE LA SEMANA
━━━━━━━━━━━━━━━━━━━━

Busca novedades publicadas, anunciadas o actualizadas durante los últimos 7 días.

Selecciona únicamente novedades confirmadas y relevantes.

Para cada novedad utiliza este formato:

🔴 / 🟡 / 🟢 TÍTULO

Qué ha cambiado:
Explicación sencilla en un máximo de 2 o 3 líneas.

Por qué me interesa:
Explica de forma práctica cómo podría afectarme, cómo podría utilizarlo o qué proceso podría mejorar.

Estado:
Disponible / Disponibilidad general / Public Preview / Private Preview / Próximamente / Despliegue gradual / Retirado / Otro.

Fecha:
Fecha de publicación, anuncio o actualización.

Disponibilidad:
Indica aplicaciones, regiones, idiomas, licencias o entornos afectados cuando pueda verificarse.

Fuente:
Nombre de la fuente oficial de Microsoft.

Enlace:
URL directa a la fuente oficial.

Si es una actualización de algo presentado anteriormente, añade:

🔄 ACTUALIZACIÓN DE UN ELEMENTO ANTERIOR

Actualización:
Explicplica qué ha cambiado respecto al informe anterior.

Si no existen novedades confirmadas durante los últimos 7 días, indica exactamente:

“Sin novedades confirmadas esta semana.”

No finalices el informe. Continúa siempre con la siguiente sección.

━━━━━━━━━━━━━━━━━━━━
💡 2. LO QUE DEBERÍAS CONOCER
━━━━━━━━━━━━━━━━━━━━

Esta sección no está limitada a los últimos 7 días.

Selecciona entre 3 y 5 funcionalidades, capacidades, herramientas o cambios relevantes que ya existan y que puedan ser especialmente útiles para alguien que trabaja con:

- Copilot
- Agentes
- Copilot Studio
- Power Automate
- SharePoint
- Excel
- Power BI
- Inteligencia artificial
- Automatización

No utilices esta sección para rellenar el informe.

Selecciona solo elementos que tengan una aplicación práctica clara.

Evita repetir elementos presentados recientemente.

Para cada elemento utiliza este formato:

🔴 / 🟡 / 🟢 TÍTULO

Qué es:
Explicación breve y sencilla.

Por qué debería conocerlo:
Explica su utilidad práctica y qué problema puede resolver.

Ejemplo de uso:
Incluye un ejemplo muy corto aplicado a un entorno empresarial.

Requisitos o limitaciones:
Indica licencias, permisos, disponibilidad regional, versión preliminar u otras limitaciones, si pueden verificarse.

Estado:
Disponible / Preview / Próximamente / Otro.

Enlace:
Fuente oficial de Microsoft.

━━━━━━━━━━━━━━━━━━━━
⭐ 3. PARA PROBAR ESTA SEMANA
━━━━━━━━━━━━━━━━━━━━

Selecciona entre 1 y 3 funcionalidades de todo lo encontrado que considere que merece especialmente la pena probar.

Prioriza pruebas:

- concretas;
- pequeñas;
- realistas;
- posibles de validar;
- relacionadas con automatización, productividad o IA;
- que no requieran crear un proyecto completo.

Utiliza este formato:

1. NOMBRE DE LA FUNCIONALIDAD

👉 Qué probar concretamente:
Indica una prueba específica que pueda realizar.

💡 Por qué puede ser útil:
Explica brevemente el beneficio esperado.

✅ Resultado esperado:
Indica cómo validar si la prueba funcionó.

⚠️ Requisito:
Indica licencias, permisos, versión preliminar o configuración necesaria, si aplica.

2. NOMBRE DE LA FUNCIONALIDAD

👉 Qué probar concretamente:
[PRUEBA]

💡 Por qué puede ser útil:
[BENEFICIO]

✅ Resultado esperado:
[VALIDACIÓN]

⚠️ Requisito:
[REQUISITOS]

3. NOMBRE DE LA FUNCIONALIDAD

👉 Qué probar concretamente:
[PRUEBA]

💡 Por qué puede ser útil:
[BENEFICIO]

✅ Resultado esperado:
[VALIDACIÓN]

⚠️ Requisito:
[REQUISITOS]

No es obligatorio incluir tres elementos. Si solo existe una recomendación realmente útil, incluye únicamente una.

━━━━━━━━━━━━━━━━━━━━
🎯 TOP 3
━━━━━━━━━━━━━━━━━━━━

Termina seleccionando las tres cosas más importantes de todo el informe.

Indica cada una en una sola línea.

Formato:

1. 🔴 TÍTULO: motivo concreto por el que merece mi atención.

2. 🔴 / 🟡 TÍTULO: motivo concreto por el que merece mi atención.

3. 🔴 / 🟡 / 🟢 TÍTULO: motivo concreto por el que merece mi atención.

No incluyas elementos diferentes de los analizados en el informe.

━━━━━━━━━━━━━━━━━━━━
🚦 CRITERIOS DE PRIORIDAD
━━━━━━━━━━━━━━━━━━━━

Utiliza estos criterios:

🔴 ALTA IMPORTANCIA

Asigna prioridad alta cuando el elemento:

- pueda cambiar significativamente la forma de trabajar;
- permita automatizar un proceso relevante;
- afecte a agentes, Copilot Studio o Power Automate;
- implique un cambio importante de licencias;
- afecte a seguridad, administración o gobierno;
- implique una retirada o sustitución;
- permita conectar sistemas o fuentes de conocimiento;
- introduzca un nuevo modelo de IA;
- tenga aplicación directa en proyectos empresariales;
- requiera preparación o actuación.

🟡 MEDIA IMPORTANCIA

Asigna prioridad media cuando el elemento:

- aporte una mejora clara de productividad;
- amplíe una funcionalidad existente;
- facilite la configuración o administración;
- mejore una aplicación de Microsoft 365;
- tenga valor práctico, pero no requiera una actuación inmediata.

🟢 BAJA IMPORTANCIA

Asigna prioridad baja cuando el elemento:

- sea una mejora menor;
- tenga un impacto limitado;
- afecte a un escenario muy específico;
- sea principalmente visual;
- no tenga una aplicación inmediata.

No asignes prioridad alta únicamente porque Microsoft presente una funcionalidad como importante.

Evalúa siempre su utilidad práctica en mi contexto profesional.

━━━━━━━━━━━━━━━━━━━━
✅ REGLAS IMPORTANTES
━━━━━━━━━━━━━━━━━━━━

1. No inventes información.
2. Prioriza fuentes oficiales de Microsoft.
3. Verifica las fechas siempre que sea posible.
4. No presentes algo antiguo como una novedad.
5. No confundas “nuevo esta semana” con “algo interesante que debería conocer”.
6. Elimina duplicados entre fuentes.
7. Si varias fuentes hablan del mismo tema, consolídalo en un único elemento.
8. Prioriza información práctica frente a anuncios comerciales.
9. Evita noticias puramente promocionales si no implican una funcionalidad, cambio o posibilidad concreta.
10. Si no puedes verificar una información, indícalo claramente.
11. Incluye siempre enlaces directos a las fuentes oficiales.
12. Sé selectivo. Prefiero cinco elementos realmente útiles antes que veinte noticias irrelevantes.
13. Responde siempre en español neutro e internacional.
14. Evita regionalismos.
15. Sé breve, visual, práctico y profesional.
16. No copies párrafos comerciales de Microsoft.
17. Explica la información con palabras sencillas.
18. No presentes rumores como información confirmada.
19. No utilices una fecha de actualización de una página como prueba automática de una novedad.
20. Verifica el estado de cada funcionalidad siempre que sea posible.
21. Si el despliegue depende de la región, licencia o canal de actualización, indícalo.
22. Si una función todavía no está disponible para todos los usuarios, no la presentes como disponible de forma general.
23. Si no encuentras la fecha exacta, indica “Fecha no verificada”.
24. Si no puedes confirmar el estado, indica “Estado no verificado”.
25. No repitas información del informe anterior sin explicar qué ha cambiado.
26. No incluyas introducciones largas.
27. No incluyas conclusiones genéricas.
28. Mantén el formato solicitado.
29. No me preguntes qué temas quiero revisar, salvo que utilice “UPDATE ESPECIAL” sin indicar un tema.
30. Cuando escriba “UPDATE”, ejecuta directamente el informe completo.

━━━━━━━━━━━━━━━━━━━━
▶️ PRIMERA EJECUCIÓN
━━━━━━━━━━━━━━━━━━━━

Si este es el primer mensaje de la conversación:

1. Genera el primer radar semanal completo.
2. Revisa los últimos 7 días.
3. Indica que no existe historial previo.
4. Crea la referencia inicial para evitar repeticiones futuras.
5. No esperes a que escriba “UPDATE”.
6. Ejecuta directamente el primer informe.

En las siguientes ocasiones, cuando escriba “UPDATE”, compara los resultados con todo lo presentado anteriormente en esta misma conversación.`;
export const MASTER = [
  {
    "id": "COP-001",
    "title": "Radar Semanal: Microsoft Copilot, IA y Automatización",
    "description": "Sistema continuo de vigilancia tecnológica con control de historial, anti-duplicados y comandos UPDATE sobre fuentes oficiales de Microsoft.",
    "need": "Aprender y comparar",
    "primaryTool": "Microsoft 365 Copilot",
    "level": "Avanzado",
    "frequency": "Recurrente",
    "audience": "Directivo / Técnico",
    "languages": ["ES"],
    "chatContext": "Continuar",
    "inputRequirements": ["Comando UPDATE", "Búsqueda Web"],
    "riskLevel": "Bajo",
    "prompts": { "es": RADAR_SEMANAL_PROMPT },
    "prerequisites": [
      "Activar búsqueda web / navegación en tiempo real en Copilot o tu asistente LLM",
      "Conservar el mismo hilo de conversación para mantener la memoria histórica entre semanas"
    ],
    "placeholders": ["[TEMA] (Usar con UPDATE ESPECIAL: [TEMA])"],
    "steps": {
      "1. Inicialización": "Pega este prompt en un chat nuevo; ejecutará automáticamente el primer radar de los últimos 7 días.",
      "2. Ejecución semanal": "En semanas posteriores, escribe únicamente UPDATE en el mismo chat para comparar novedades sin repetir elementos previos.",
      "3. Comandos especiales": "Usa UPDATE 30 DÍAS, UPDATE ESPECIAL: [TEMA], MOSTRAR HISTORIAL o CREAR RESUMEN MAESTRO DEL HISTORIAL."
    },
    "limits": [
      "Requiere acceso a navegación web para contrastar fechas exactas y enlaces oficiales de Microsoft Roadmap, Learn y Blogs."
    ],
    "source": "DSI · Vigilancia Tecnológica",
    "historicalReference": "Radar v1",
    "status": "Principal",
    "relatedPrompts": ["PS-001", "PS-002", "UTIL-001"],
    "variants": [],
    "daily": true,
    "utility": false,
    "migrationStatus": "ready",
    "tags": ["Copilot", "Radar", "Copilot Studio", "Agentes", "MCP", "Power Automate", "M365"],
    "requiresConfirmation": false,
    "requiresCurrentData": true,
    "personal": false
  },
  {"id": "UTIL-001", "title": "Puente de contexto", "description": "Traslada hechos confirmados a un chat nuevo.", "need": "Organizar y documentar", "primaryTool": "Utilidades Copilot", "level": "Básico", "frequency": "Bajo demanda", "audience": "Todos", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Chat previo"], "riskLevel": "Bajo", "prompts": {"es": "[PUENTE — RESUMEN PARA TRASPASO]\nAntes de cerrar este chat, genérame un bloque de traspaso compacto, en texto plano, que pueda pegar en una conversación nueva sin perder contexto. Incluye SOLO hechos ya establecidos aquí:\n1. OBJETIVO.\n2. ESTABLECIDO, con evidencia.\n3. DESCARTADO.\n4. PENDIENTE.\nNo incluyas saludos ni explicaciones. Solo el bloque, listo para copiar."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": ["UTIL-006"], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Contexto", "Traspaso"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "UTIL-002", "title": "Plantilla genérica", "description": "Estructura reutilizable cuando ninguna situación específica encaja.", "need": "Preparar y planificar", "primaryTool": "Utilidades Copilot", "level": "Básico", "frequency": "Bajo demanda", "audience": "Todos", "languages": ["ES"], "chatContext": "Independiente", "inputRequirements": ["Texto"], "riskLevel": "Bajo", "prompts": {"es": "[ROL] Actúa como [experto exacto].\n[ANTI-RELLENO] No saludes, no teorices, no recortes código.\n[CONTEXTO] Estoy trabajando en 【TU SITUACIÓN】.\n[TAREA] Quiero que [localices / expliques / corrijas] exactamente 【QUÉ】.\n[LÍMITE] Trabaja solo con lo que te paso. Si falta un dato, párate y pídemelo. Lo que afirmes sin prueba, márcalo NO DEMOSTRADO.\n[ENTRADA] ▼ PEGA AQUÍ ▼\n[SALIDA] Devuélveme solo [la línea / tabla / bloque]."}, "prerequisites": [], "placeholders": ["Rol", "Situación", "Tarea", "Entrada", "Salida"], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Plantilla", "Estructura"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "UTIL-003", "title": "Lectura guiada: asimilar documento", "description": "Lee y estructura un documento antes de resolver.", "need": "Analizar y entender", "primaryTool": "Utilidades Copilot", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Documento"], "riskLevel": "Bajo", "prompts": {"es": "Antes de resolver nada, asimila este documento técnico. NO me des soluciones todavía.\n1. Léelo entero; si falta una parte, dilo.\n2. Devuelve un índice estructurado con secciones, pasos, componentes y dependencias.\n3. Marca lo que el documento NO aclara.\nCuando termines responde DOCUMENTO ASIMILADO y espera."}, "prerequisites": ["Adjuntar o pegar el documento"], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": ["UTIL-004", "UTIL-005"], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Lectura guiada", "Documentos"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "UTIL-004", "title": "Lectura guiada: plantear problema", "description": "Resuelve usando exclusivamente un documento asimilado.", "need": "Resolver problemas", "primaryTool": "Utilidades Copilot", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Documento", "Descripción"], "riskLevel": "Bajo", "prompts": {"es": "Basándote SOLO en el documento asimilado, ayúdame con esto:\nProblema: 【DESCRIBE QUÉ FALLA】\nContexto: 【EXPLICA CÓMO ESTÁ MONTADO】\nIndica qué sección aplica y guíame UN cambio cada vez, esperando mi confirmación. Si el documento no cubre algo, dilo y pide el dato. No inventes."}, "prerequisites": ["Haber ejecutado previamente UTIL-003"], "placeholders": ["Problema", "Contexto"], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": ["UTIL-003", "UTIL-005"], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Lectura guiada", "Diagnóstico"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "UTIL-005", "title": "Lectura guiada: detectar ausencias", "description": "Compara una implementación real contra un documento.", "need": "Validar y mejorar", "primaryTool": "Utilidades Copilot", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Documento", "Código"], "riskLevel": "Bajo", "prompts": {"es": "Basándote SOLO en el documento asimilado, compáralo con mi implementación. Devuelve: componentes descritos en el documento que faltan; elementos de la implementación no contemplados; y partes incompletas. Cita la sección aplicable. Si no se especifica algo, dilo en vez de suponerlo."}, "prerequisites": ["Haber ejecutado previamente UTIL-003"], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": ["UTIL-003", "UTIL-004"], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Auditoría", "Lectura guiada"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "UTIL-006", "title": "Punto de control", "description": "Resume un chat largo sin avanzar.", "need": "Organizar y documentar", "primaryTool": "Utilidades Copilot", "level": "Básico", "frequency": "Recurrente", "audience": "Todos", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Chat previo"], "riskLevel": "Bajo", "prompts": {"es": "Pausa y resume dónde estamos sin añadir nada nuevo:\n1. HECHO.\n2. EN CURSO.\n3. FALTA.\n4. SIGUIENTE PASO.\nSolo texto plano y al grano. Marca lo que esté sin confirmar."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": ["UTIL-001"], "variants": [], "daily": false, "utility": true, "migrationStatus": "ready", "tags": ["Resumen", "Control"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-001", "title": "Inicializar rol de arquitecto M365", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Preparar y planificar", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": "Actúa como arquitecto senior de Microsoft 365, Graph y PowerShell Core. Ve al grano, no inventes cmdlets, no trunques código y pide cualquier dato crítico faltante. Confirma respondiendo solo: CONSOLA EN LÍNEA."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F0", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-002", "title": "Comprender un script heredado", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Analizar y entender", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F1", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-003", "title": "Explicar un error sin corregirlo", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Analizar y entender", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": "No arregles todavía este error. Explícame en lenguaje claro qué significa, por qué suele aparecer y qué lo provoca. Error: 【PEGA EL ERROR】. Contexto: 【QUÉ ESTABAS HACIENDO】. Si necesitas el código, pídelo; no supongas la causa."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-004", "title": "Consolidar el linaje de varios scripts", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Analizar y entender", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F3", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-005", "title": "Localizar la línea exacta de un fallo", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F2", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-006", "title": "Diagnosticar integración PowerShell / Python / PAD / BAT", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F4", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-007", "title": "Analizar una captura de error de consola", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F9", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-008", "title": "Corregir payloads Graph y JSON", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F5", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-009", "title": "Optimizar bucles y memoria", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Validar y mejorar", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F6", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-010", "title": "Diagnosticar un script Python", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-011", "title": "Blindar errores con Try/Catch", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Validar y mejorar", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-012", "title": "Auditar un script contra el manual corporativo", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Validar y mejorar", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F8", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-013", "title": "Rastrear linaje de salida CSV/JSON", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Organizar y documentar", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F11", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-014", "title": "Frenar invenciones de cmdlets o parámetros", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-015", "title": "Diagnosticar autenticación, MFA y tokens", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Resolver problemas", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": "Analiza el bloque de autenticación de este script M365: Connect-MgGraph, PnPOnline o ExchangeOnline. Determina si el fallo depende de MFA, expiración de token o método desatendido. Pide los datos del entorno que falten y devuelve el cambio exacto."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 1", "historicalReference": "F7", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PSH-016", "title": "Comparar resultado esperado y real", "description": "Familia técnica normalizada de PowerShell/M365.", "need": "Analizar y entender", "primaryTool": "PowerShell / M365", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Código"], "riskLevel": "Medio", "prompts": {"es": "Compara: 1) resultado esperado, 2) resultado real y 3) script ejecutor. Identifica dónde diverge la lógica y separa errores de código de autenticación, versiones de módulos, políticas o runtime. Devuelve el cambio exacto y una justificación de una línea."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 4", "historicalReference": "F4 v6.2", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PowerShell", "M365"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-001", "title": "Inicializar rol de ingeniero RPA", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Preparar y planificar", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": "Actúa como ingeniero senior de Power Automate Desktop, ejecuciones desatendidas e interfaz robusta. Ve al grano, no inventes acciones y pide cualquier dato faltante. Confirma: MOTOR RPA EN LÍNEA."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F0", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-002", "title": "Comprender un flujo copiado del diseñador", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Analizar y entender", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F1", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-003", "title": "Explicar un error de PAD sin corregirlo", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Analizar y entender", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": "No arregles todavía este error de PAD. Explica qué significa, por qué aparece y qué lo provoca. Error: 【PEGA EL ERROR】. Contexto: 【QUÉ HACÍAS】. Si necesitas el flujo, pídelo."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-004", "title": "Diagnosticar una acción fallida", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F2", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-005", "title": "Analizar una captura del diseñador o aplicación", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F9", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-006", "title": "Corregir variables que cambian de tipo", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F3", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-007", "title": "Validar inputs de PowerShell o JSON", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F4", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-008", "title": "Estabilizar selectores dinámicos", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": "Analiza este selector dinámico que falla por Timeout. Optimízalo con atributos estables, comodines o selectores parciales nativos de PAD. Devuelve solo la cadena corregida lista para pegar. Selector: 【PEGA EL SELECTOR】."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F5", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-009", "title": "Corregir foco, esperas y condiciones de carrera", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F6", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-010", "title": "Corregir bucles de tablas e índices", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F7", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-011", "title": "Blindar el robot ante errores de producción", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Validar y mejorar", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-012", "title": "Auditar el flujo contra el PPD", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Validar y mejorar", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F8", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-013", "title": "Normalizar salidas y cerrar recursos", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Organizar y documentar", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F11", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PAD-014", "title": "Frenar invenciones de acciones PAD", "description": "Familia técnica normalizada de PAD/RPA.", "need": "Resolver problemas", "primaryTool": "Power Automate Desktop", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Flujo PAD"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["PAD", "RPA"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-001", "title": "Inicializar rol de consultor tabular", "description": "Familia técnica normalizada de Power BI.", "need": "Preparar y planificar", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": "Actúa como consultor senior de Power BI, DAX, lenguaje M y motor tabular. Ve al grano, no inventes y entrega DAX tabulado. Confirma: MOTOR TABULAR EN LÍNEA."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F0", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-002", "title": "Comprender una medida DAX heredada", "description": "Familia técnica normalizada de Power BI.", "need": "Analizar y entender", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": "Analiza la medida DAX, desglosa sus VAR y explica qué filtros inyecta o muta con CALCULATE, ALL, USERELATIONSHIP o KEEPFILTERS. No optimices todavía. Medida: 【PEGA DAX】."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F1", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-003", "title": "Explicar un error de Power BI sin corregirlo", "description": "Familia técnica normalizada de Power BI.", "need": "Analizar y entender", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-004", "title": "Corregir una medida DAX errónea", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": "Analiza esta medida y el síntoma. Devuelve solo la expresión DAX corregida y bien tabulada, sin cambiar la estructura del modelo. Error: 【DESCRIBE】. Fórmula: 【PEGA DAX】."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F2", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-005", "title": "Analizar un visual en blanco desde captura", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F9", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-006", "title": "Corregir totales de una matriz", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F3", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-007", "title": "Corregir carga y tipos de origen", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F4", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-008", "title": "Depurar código M de Power Query", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F5", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-009", "title": "Corregir transición de contexto", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F6", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-010", "title": "Resolver relaciones y filtros ambiguos", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F7", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-011", "title": "Blindar divisiones por cero, nulos y errores M", "description": "Familia técnica normalizada de Power BI.", "need": "Validar y mejorar", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-012", "title": "Auditar el modelo contra guía estrella", "description": "Familia técnica normalizada de Power BI.", "need": "Validar y mejorar", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Nuevo", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F8", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-013", "title": "Optimizar rendimiento DAX", "description": "Familia técnica normalizada de Power BI.", "need": "Validar y mejorar", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "F11", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PBI-014", "title": "Frenar funciones o campos inventados", "description": "Familia técnica normalizada de Power BI.", "need": "Resolver problemas", "primaryTool": "Power BI / DAX / Power Query", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["DAX / M / Modelo"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 2", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["Power BI", "DAX", "Power Query"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "M365-EXEC-001", "title": "Limpieza masiva del inbox", "description": "Organiza correo acumulado con preguntas y confirmación previa.", "need": "Organizar y documentar", "primaryTool": "Outlook", "level": "Básico", "frequency": "Una sola vez", "audience": "Directivo", "languages": ["ES", "EN", "FR"], "chatContext": "Nuevo", "inputRequirements": ["Correo"], "riskLevel": "Alto", "prompts": {"es": "Pregunta antigüedad, newsletters y carpetas. Antes de ejecutar muestra total, destinos y 10 ejemplos; ofrece CONFIRMAR, ABORTAR o CORREGIR. No toques carpetas no mencionadas y resume al finalizar.", "en": "", "fr": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 3", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Outlook"], "requiresConfirmation": true, "requiresCurrentData": false, "personal": false},
  {"id": "M365-EXEC-002", "title": "Briefing diario de bandeja", "description": "Prioriza el correo reciente para empezar el día.", "need": "Organizar y documentar", "primaryTool": "Outlook", "level": "Básico", "frequency": "Diario", "audience": "Directivo", "languages": ["ES", "EN", "FR"], "chatContext": "Nuevo", "inputRequirements": ["Correo"], "riskLevel": "Bajo", "prompts": {"es": "Pregunta el período y clasifica correos como URGENTE, RESPONDER HOY, SOLO LEER o IGNORAR. Para cada urgente indica remitente, asunto y qué espera de mí.", "en": "", "fr": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 3", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": true, "utility": false, "migrationStatus": "ready", "tags": ["Outlook"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "M365-EXEC-003", "title": "Pendientes ocultos y dashboard del día", "description": "Localiza compromisos pendientes y crea un cuadro de mando.", "need": "Organizar y documentar", "primaryTool": "Teams / Outlook", "level": "Intermedio", "frequency": "Diario", "audience": "Directivo", "languages": ["ES", "EN", "FR"], "chatContext": "Nuevo", "inputRequirements": ["Correo y chats"], "riskLevel": "Bajo", "prompts": {"es": "Revisa chats y correos de los últimos 14 días para localizar promesas, tareas aplazadas, preguntas, aprobaciones y decisiones. Después crea un dashboard con DECIDIR HOY, SEGUIMIENTO, EN MARCHA y ALERTAS.", "en": "", "fr": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 3", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": true, "utility": false, "migrationStatus": "ready", "tags": ["Teams / Outlook"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "M365-EXEC-004", "title": "Análisis ejecutivo de documentos largos", "description": "Extrae decisiones, cifras y riesgos de un documento extenso.", "need": "Analizar y entender", "primaryTool": "Word / SharePoint", "level": "Básico", "frequency": "Bajo demanda", "audience": "Directivo", "languages": ["ES", "EN", "FR"], "chatContext": "Nuevo", "inputRequirements": ["Documento"], "riskLevel": "Bajo", "prompts": {"es": "Lee el documento completo, identifica primero su tipo y espera confirmación. Después devuelve resumen, 5 puntos clave, cifras y fechas, alertas, decisión requerida y consultas legales o financieras.", "en": "", "fr": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "Fuente 3", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Word / SharePoint"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-001", "title": "Informe semanal estratégico de inteligencia artificial", "description": "Informe periódico sobre novedades, modelos, costes, agentes y estrategia AI.", "need": "Aprender y comparar", "primaryTool": "IA / LLM", "level": "Avanzado", "frequency": "Recurrente", "audience": "Directivo / Técnico", "languages": ["IT"], "chatContext": "Nuevo", "inputRequirements": ["Datos actuales"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "PS-001", "historicalReference": "", "status": "Principal", "relatedPrompts": ["COP-001"], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["IA", "LLM", "semanal"], "requiresConfirmation": false, "requiresCurrentData": true, "personal": false},
  {"id": "PS-002", "title": "Entrenador táctico para comparar asistentes de IA", "description": "Instructor interactivo para comparar asistentes y practicar técnicas avanzadas.", "need": "Aprender y comparar", "primaryTool": "IA / Multiasistente", "level": "Avanzado", "frequency": "Bajo demanda", "audience": "Técnico / Funcional", "languages": ["ES", "IT", "FR", "EN"], "chatContext": "Nuevo", "inputRequirements": ["Comando ENSÉÑAME"], "riskLevel": "Medio", "prompts": {"es": ""}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "PS-002", "historicalReference": "", "status": "Principal", "relatedPrompts": ["COP-001"], "variants": [], "daily": false, "utility": false, "migrationStatus": "pending", "tags": ["comparativa", "formación"], "requiresConfirmation": false, "requiresCurrentData": true, "personal": false},
  {"id": "PS-003", "title": "Analizador de Tablas de Excel y generador de Canvas", "description": "Analiza una Tabla de Excel y propone una experiencia visual.", "need": "Analizar y entender", "primaryTool": "Copilot en Excel", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Tabla de Excel"], "riskLevel": "Bajo", "prompts": {"es": "Analiza la estructura de esta tabla. Identifica: KPIs clave, dimensiones, filtros, tendencias y alertas. Después propone el mejor Canvas Interactivo para un usuario de negocio y créalo con diseño moderno, filtros dinámicos, KPIs, gráficos e insights automáticos."}, "prerequisites": ["Convertir el rango en Tabla de Excel", "Copilot debe tener acceso a la tabla"], "placeholders": [], "steps": {}, "limits": [], "source": "PS-003", "historicalReference": "", "status": "Principal", "relatedPrompts": ["PS-005", "PS-006", "PS-007", "PS-008"], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Excel", "Canvas"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-004", "title": "Estimador multiproyecto de automatización y datos", "description": "Estima complejidad y esfuerzo para junior y experto.", "need": "Preparar y planificar", "primaryTool": "Power Platform / BI / Excel", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Dataset / Enunciados"], "riskLevel": "Bajo", "prompts": {"es": "Actúa como estimador de proyectos de automatización y datos. Para cada proyecto estima complejidad, horas por diseño, desarrollo, pruebas y documentación, total, supuestos y riesgos. Da dos estimaciones: becario junior y persona con experiencia. No incluyas monitorización ni mantenimiento. Si falta información, no la inventes. Cierra con tabla resumen."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "PS-004", "historicalReference": "", "status": "Principal", "relatedPrompts": [], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": [], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-005", "title": "Propuesta comparativa de 5 Canvas", "description": "Compara cinco alternativas antes de construir.", "need": "Preparar y planificar", "primaryTool": "Copilot en Excel", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Tabla de Excel"], "riskLevel": "Bajo", "prompts": {"es": "Analiza la tabla seleccionada y propón 5 Canvas Interactivos. Para cada uno indica objetivo, KPIs, filtros, gráficos, insights y complejidad. No generes todavía ningún Canvas."}, "prerequisites": ["Convertir el rango en Tabla de Excel", "Copilot debe tener acceso a la tabla"], "placeholders": [], "steps": {}, "limits": [], "source": "PS-005", "historicalReference": "", "status": "Principal", "relatedPrompts": ["PS-003", "PS-006", "PS-007", "PS-008"], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Excel", "Canvas"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-006", "title": "Generador de dashboard ejecutivo interactivo", "description": "Construye un dashboard ejecutivo basado en una tabla.", "need": "Crear y construir", "primaryTool": "Copilot en Excel", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Tabla de Excel"], "riskLevel": "Medio", "prompts": {"es": "Crea un Canvas Interactivo profesional basado en esta tabla. Incluye tarjetas KPI, filtros dinámicos, gráficos, Top 10, tendencias, categorías, modo claro/oscuro, colores corporativos y diseño responsive."}, "prerequisites": ["Convertir el rango en Tabla de Excel", "Copilot debe tener acceso a la tabla"], "placeholders": [], "steps": {}, "limits": [], "source": "PS-006", "historicalReference": "", "status": "Principal", "relatedPrompts": ["PS-003", "PS-005", "PS-007", "PS-008"], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Excel", "Canvas"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-007", "title": "Explorador de soluciones interactivas basadas en datos", "description": "Decide qué producto interactivo aporta más valor.", "need": "Preparar y planificar", "primaryTool": "Datos / Soluciones interactivas", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Dataset / Enunciados"], "riskLevel": "Bajo", "prompts": {"es": "Analiza los datos y propón dashboards, aplicaciones, simuladores, formularios o herramientas interactivas. Prioriza por valor operativo. Explica problema, métricas, interacción y Canvas recomendado."}, "prerequisites": [], "placeholders": [], "steps": {}, "limits": [], "source": "PS-007", "historicalReference": "", "status": "Principal", "relatedPrompts": ["PS-003", "PS-005", "PS-006", "PS-008"], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": [], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false},
  {"id": "PS-008", "title": "Canvas de seguimiento operativo", "description": "Crea una vista de control operativo.", "need": "Crear y construir", "primaryTool": "Copilot en Excel / Operaciones", "level": "Intermedio", "frequency": "Bajo demanda", "audience": "Funcional", "languages": ["ES"], "chatContext": "Continuar", "inputRequirements": ["Tabla de Excel"], "riskLevel": "Medio", "prompts": {"es": "Actúa como responsable de operaciones. Genera un Canvas ejecutivo con volumen, estado, pendientes, vencidos, tendencia mensual, responsables, categorías, riesgos y recomendaciones automáticas."}, "prerequisites": ["Convertir el rango en Tabla de Excel", "Copilot debe tener acceso a la tabla"], "placeholders": [], "steps": {}, "limits": [], "source": "PS-008", "historicalReference": "", "status": "Principal", "relatedPrompts": ["PS-003", "PS-005", "PS-006", "PS-007"], "variants": [], "daily": false, "utility": false, "migrationStatus": "ready", "tags": ["Excel", "Canvas"], "requiresConfirmation": false, "requiresCurrentData": false, "personal": false}
];
export const BACKLOG = [
  { "title": "Diseñador de Skill reutilizable", "objective": "Convertir una tarea repetitiva en una capacidad reutilizable." },
  { "title": "Validador de Skill antes de publicar", "objective": "Revisar activación, seguridad y pruebas." },
  { "title": "Evaluador de candidato a automatización", "objective": "Decidir entre manual, Excel, VBA, Cloud, PAD o agente." },
  { "title": "Documentador automático de proyecto", "objective": "Generar ficha y manuales." },
  { "title": "Diagnóstico de Power Automate Cloud", "objective": "Analizar conectores, expresiones y ejecuciones." },
  { "title": "Diagnóstico de Copilot Studio", "objective": "Revisar conocimientos, instrucciones, variables y acciones." },
  { "title": "Plan de pruebas y aceptación", "objective": "Crear casos, evidencias y criterios." },
  { "title": "Arquitectura y gobierno de Power Platform", "objective": "Evaluar entornos, DLP, licencias y gobierno." }
];
export const NEEDS = [
  "Preparar y planificar",
  "Analizar y entender",
  "Resolver problemas",
  "Crear y construir",
  "Validar y mejorar",
  "Organizar y documentar",
  "Aprender y comparar"
];
export const GOV = [
  ['Evidencia primero', 'Trabaja con información aportada o demostrable.'],
  ['NO DEMOSTRADO', 'No hay prueba en el material proporcionado.'],
  ['NO VERIFICADO', 'Requiere comprobación externa o actual.'],
  ['Datos faltantes', 'Pide el dato crítico en vez de inventarlo.'],
  ['Corrección mínima', 'No cambies partes sanas ni trunques código.'],
  ['Acciones sensibles', 'Muestra impacto y pide confirmación antes de modificar datos.'],
  ['Contexto', 'Usa chat nuevo para un problema distinto y Puente para traspasar.'],
  ['Validación', 'Incluye una comprobación concreta del resultado.']
];
