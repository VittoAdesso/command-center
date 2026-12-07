export default {
  "slug": "cmd-bash",
  "legacyFile": "cmd-bash-basico-IMA.html",
  "badgeFam": "SISTEMAS · CLI",
  "eyebrow": "Centro de Formación · Sistemas · Nivel inicial",
  "title": "CMD y Bash: guía básica",
  "titleHtml": "CMD y Bash: <span>guía básica</span>",
  "subtitle": "Compara los comandos esenciales de Windows y Linux para navegar por carpetas, leer archivos y hacer comprobaciones básicas.",
  "jumps": [
    {
      "href": "#inicio",
      "label": "Qué son"
    },
    {
      "href": "#comandos",
      "label": "Comandos equivalentes"
    },
    {
      "href": "#diagnostico",
      "label": "Diagnóstico en Linux"
    },
    {
      "href": "#precauciones",
      "label": "Precauciones"
    },
    {
      "href": "#practica",
      "label": "Práctica"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"inicio\"><h2>1. Qué son</h2><dl>\n<dt>CMD (Símbolo del sistema)</dt><dd>El intérprete de comandos clásico de Windows. Sirve para ejecutar comandos y archivos por lotes (.bat).</dd>\n<dt>Bash</dt><dd>Un intérprete de comandos común en Linux, aunque no es el único. Sirve para ejecutar comandos y scripts (.sh).</dd>\n</dl>\n<div class=\"nota\">Microsoft recomienda PowerShell para la automatización moderna en Windows. Los ejemplos de esta guía usan CMD o Bash; no se deben mezclar sus sintaxis.</div></section>\n\n<section id=\"comandos\"><h2>2. Comandos equivalentes</h2>\n<div class=\"scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Tabla comparativa de comandos; desplazamiento horizontal si es necesario\"><table>\n<tr><th scope=\"col\">Tarea</th><th scope=\"col\">CMD (Windows)</th><th scope=\"col\">Bash (Linux)</th></tr>\n<tr><th scope=\"row\">Ver archivos de la carpeta</th><td><code>dir</code></td><td><code>ls -l</code></td></tr>\n<tr><th scope=\"row\">Cambiar de carpeta</th><td><code>cd carpeta</code></td><td><code>cd carpeta</code></td></tr>\n<tr><th scope=\"row\">Ver la carpeta actual</th><td><code>cd</code></td><td><code>pwd</code></td></tr>\n<tr><th scope=\"row\">Crear carpeta</th><td><code>mkdir nombre</code></td><td><code>mkdir nombre</code></td></tr>\n<tr><th scope=\"row\">Copiar</th><td><code>copy origen destino</code></td><td><code>cp origen destino</code></td></tr>\n<tr><th scope=\"row\">Mover o renombrar</th><td><code>move origen destino</code></td><td><code>mv origen destino</code></td></tr>\n<tr><th scope=\"row\">Borrar archivo</th><td><code>del archivo</code></td><td><code>rm archivo</code></td></tr>\n<tr><th scope=\"row\">Ver contenido de un archivo</th><td><code>type archivo</code></td><td><code>cat archivo</code></td></tr>\n<tr><th scope=\"row\">Buscar texto en un archivo</th><td><code>findstr /c:\"texto\" archivo</code></td><td><code>grep -F \"texto\" archivo</code></td></tr>\n<tr><th scope=\"row\">Limpiar la pantalla</th><td><code>cls</code></td><td><code>clear</code></td></tr>\n<tr><th scope=\"row\">Ver variable de entorno</th><td><code>echo %PATH%</code></td><td><code>printf '%s\\n' \"$PATH\"</code></td></tr>\n<tr><th scope=\"row\">Ver procesos</th><td><code>tasklist</code></td><td><code>ps aux</code></td></tr>\n<tr><th scope=\"row\">Solicitar la finalización de un proceso (verifica el PID)</th><td><code>taskkill /PID 1234</code></td><td><code>kill 1234</code></td></tr>\n<tr><th scope=\"row\">Ver la IP</th><td><code>ipconfig</code></td><td><code>ip addr</code></td></tr>\n<tr><th scope=\"row\">Ayuda de un comando</th><td><code>comando /?</code></td><td><code>man comando</code> o <code>comando --help</code></td></tr>\n</table></div>\n<p>Si necesitas cambiar de unidad y carpeta en CMD, usa <code>cd /d \"D:\\Carpeta de prueba\"</code> como ejemplo de sintaxis.</p><p>En ambos sistemas funcionan <code>&gt;</code> (guardar la salida en un archivo, reemplazando el contenido existente) y <code>|</code> (pasar la salida a otro comando). Ejemplo: <code>ipconfig | findstr IPv4</code> en CMD, o <code>ip addr | grep inet</code> en Linux.</p></section>\n\n<section id=\"diagnostico\"><h2>3. Diagnóstico en Linux</h2>\n<pre><code>systemctl status servicio   # estado de un servicio\njournalctl -u servicio      # ver sus registros\ndf -h                       # espacio en disco\nfree -h                     # memoria libre\ntail -f /var/log/syslog     # seguir un registro en vivo; Ctrl+C para salir</code></pre>\n<p><code>systemctl</code> y <code>journalctl</code> requieren un entorno con systemd. La ruta <code>/var/log/syslog</code> puede no existir según la distribución. Eleva permisos solo cuando la tarea lo requiera y tengas autorización.</p></section>\n\n<section id=\"precauciones\"><h2>4. Precauciones</h2><ul>\n<li><code>del</code> y <code>rm</code> no mandan los archivos a la papelera: borran directamente.</li>\n<li>Antes de borrar, mover o sobrescribir archivos, confirma la ruta y trabaja con archivos de prueba. Verifica el PID antes de terminar un proceso; no uses un número de ejemplo en un equipo real.</li>\n<li>En Linux, los nombres de archivos y comandos suelen distinguir mayúsculas de minúsculas. Windows normalmente no las distingue en rutas, pero una carpeta puede configurarse para hacerlo.</li>\n<li>En Windows las rutas usan <code>\\</code> (C:\\Carpeta) y en Linux usan <code>/</code> (/home/usuario).</li>\n<li>Prueba primero en un equipo de pruebas y no en producción.</li></ul></section>\n\n<section id=\"practica\"><h2>5. Práctica</h2><ol><li>Abre CMD en Windows o Bash en Linux, sin elevar permisos.</li><li>Muestra la carpeta actual con <code>cd</code> en CMD o <code>pwd</code> en Bash.</li><li>Lista su contenido con <code>dir</code> o <code>ls -l</code>. Comprueba que los archivos y carpetas que aparecen corresponden a esa ubicación.</li></ol></section><section id=\"fuentes\"><h2>6. Documentación oficial</h2><ul>\n<li><a href=\"https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/windows-commands\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: referencia de comandos de Windows (A-Z)</a></li>\n<li><a href=\"https://www.gnu.org/s/bash/manual/bash.html\" target=\"_blank\" rel=\"noopener\">GNU: manual de referencia de Bash (en inglés)</a></li>\n<li><a href=\"https://learn.microsoft.com/es-es/powershell/\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: documentación de PowerShell</a></li></ul>\n<div class=\"nota\">El manual de Bash es técnico. Para consultas rápidas, usa <code>man comando</code> o <code>comando --help</code> en la propia consola.</div></section>"
}
