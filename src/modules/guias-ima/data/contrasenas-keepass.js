export default {
  "slug": "contrasenas-keepass",
  "legacyFile": "contrasenas-keepass-IMA.html",
  "badgeFam": "SEGURIDAD · KEEPASS",
  "eyebrow": "Centro de Formación · Seguridad digital · Nivel inicial",
  "title": "Contraseñas seguras y KeePass",
  "titleHtml": "Contraseñas seguras <span>y KeePass</span>",
  "subtitle": "Aprende a proteger tus cuentas y a comprobar que puedes recuperar una base de prueba, sin usar credenciales reales.",
  "jumps": [
    {
      "href": "#proteccion",
      "label": "Protección"
    },
    {
      "href": "#keepass",
      "label": "KeePass"
    },
    {
      "href": "#practica",
      "label": "Práctica"
    },
    {
      "href": "#trabajo",
      "label": "Uso laboral"
    },
    {
      "href": "#incidente",
      "label": "Incidentes"
    },
    {
      "href": "#fuentes",
      "label": "Fuentes"
    }
  ],
  "bodyHtml": "<section id=\"proteccion\" aria-labelledby=\"proteccion-titulo\"><h2 id=\"proteccion-titulo\">1. Protege tus cuentas</h2><dl class=\"concepts\"><div><dt>Largas</dt><dd>CISA recomienda al menos 16 caracteres. En el trabajo, sigue los requisitos del servicio y la política interna.</dd></div><div><dt>Únicas</dt><dd>Usa una contraseña distinta para cada cuenta. Reutilizarla o cambiarle solo el año pone en riesgo más de un acceso si se filtra.</dd></div><div><dt>Aleatorias</dt><dd>Usa el generador del gestor autorizado. Para una contraseña que debas recordar, como la maestra, elige una frase larga formada por cinco a siete palabras seleccionadas al azar.</dd></div></dl><p class=\"nota\"><strong>Activa la autenticación multifactor (MFA)</strong> según las opciones autorizadas. Si está disponible, prefiere un método resistente al phishing, como una llave de seguridad compatible. No apruebes solicitudes de acceso que no hayas iniciado ni compartas códigos de verificación.</p></section><section id=\"keepass\" aria-labelledby=\"keepass-titulo\"><h2 id=\"keepass-titulo\">2. Qué guarda KeePass</h2><p>KeePass es un gestor de código abierto. En KeePass 2.x, las entradas se guardan en una base cifrada con extensión <code>.kdbx</code>. Para abrirla necesitas todos los componentes de la clave maestra que configuraste.</p><dl class=\"concepts\"><div><dt>Contraseña maestra</dt><dd>Protege la base, no las cuentas por separado. No la reutilices ni la envíes por correo o chat.</dd></div><div><dt>Archivo de clave opcional</dt><dd>Si lo combinas con la contraseña, necesitarás ambos. Mantén el archivo y su respaldo separados de la base, en ubicaciones autorizadas. No sustituye la MFA de cada cuenta.</dd></div><div><dt>Autoescritura</dt><dd>Envía pulsaciones a la ventana que recibe el foco. Verifica el sitio, la ventana y el campo antes de usarla. Para aprender, usa solo datos de prueba.</dd></div></dl><p class=\"nota\"><strong>No hay clave universal.</strong> Una copia de la base no sirve si perdiste un componente necesario de la clave maestra. Si usas una hoja de emergencia, protégela como un secreto y custódiala según el procedimiento autorizado. No la envíes por correo o chat.</p></section><section id=\"practica\" aria-labelledby=\"practica-titulo\"><h2 id=\"practica-titulo\">3. Práctica sin credenciales reales</h2><ol><li><strong>Confirma la herramienta permitida.</strong> Para una práctica con KeePass, usa una instalación autorizada. Si TI permite la descarga directa, parte de la página oficial.</li><li><strong>Crea una base de prueba.</strong> En KeePass 2.x, elige <strong>Archivo → Nuevo</strong>, guarda el archivo en una ubicación de prueba autorizada y configura una contraseña maestra exclusiva para el ejercicio.</li><li><strong>Agrega una entrada ficticia.</strong> Ponle un título como «Cuenta de prueba», usa el generador para crear una contraseña que no se usará en ningún servicio y guarda la base. No introduzcas secretos reales.</li><li><strong>Verifica la recuperación.</strong> Guarda una copia en una ubicación autorizada distinta. Cierra la base y abre la copia para comprobar que puedes desbloquearla y que la entrada de prueba está presente.</li></ol><p>Generar una contraseña en KeePass solo cambia la entrada del gestor. No cambia la contraseña del servicio.</p></section><section id=\"trabajo\" aria-labelledby=\"trabajo-titulo\"><h2 id=\"trabajo-titulo\">4. Antes de usarlo en el trabajo</h2><ul><li>Usa el gestor y el método de recuperación aprobados por tu organización. Esta guía no confirma que KeePass esté autorizado en IMA Ibérica.</li><li>No guardes credenciales corporativas compartidas en una base personal. Usa el mecanismo de acceso compartido autorizado.</li><li>No guardes contraseñas en archivos sin cifrar ni las envíes por correo o chat. Bloquea el gestor cuando dejes el equipo.</li><li>Las aplicaciones móviles compatibles que lista el sitio de KeePass son de terceros. No las instales ni sincronices la base por tu cuenta en equipos corporativos.</li></ul></section><section id=\"incidente\" aria-labelledby=\"incidente-titulo\"><h2 id=\"incidente-titulo\">5. Si sospechas un compromiso</h2><ol><li><strong>Reporta de inmediato</strong> por el canal corporativo de seguridad o incidencias. No incluyas contraseñas, archivos de clave, códigos de verificación ni la base.</li><li>Desde un dispositivo confiable, usa el proceso autorizado de cambio o recuperación de la cuenta afectada. Si reutilizaste esa contraseña, reemplázala en las demás cuentas por contraseñas únicas.</li><li>Indica al equipo responsable si observaste accesos no reconocidos, solicitudes MFA inesperadas o exposición de la base o de algún componente de su clave maestra. Sigue sus instrucciones para proteger las cuentas afectadas.</li></ol></section><section id=\"fuentes\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">6. Documentación oficial</h2><p>Las referencias están en inglés y se abren en otra pestaña.</p><ul><li><a href=\"https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/require-strong-passwords\" target=\"_blank\" rel=\"noopener\">CISA: contraseñas seguras y MFA</a></li><li><a href=\"https://keepass.info/download.html\" target=\"_blank\" rel=\"noopener\">KeePass: descargas oficiales y aplicaciones de terceros</a></li><li><a href=\"https://keepass.info/help/base/firststeps.html\" target=\"_blank\" rel=\"noopener\">KeePass: primeros pasos</a></li><li><a href=\"https://keepass.info/help/base/keys.html\" target=\"_blank\" rel=\"noopener\">KeePass: componentes de la clave maestra</a></li><li><a href=\"https://keepass.info/help/base/autotype.html\" target=\"_blank\" rel=\"noopener\">KeePass: autoescritura y ventana de destino</a></li><li><a href=\"https://keepass.info/help/kb/faq.html#emsheet\" target=\"_blank\" rel=\"noopener\">KeePass: hoja de emergencia</a></li></ul></section>"
}
