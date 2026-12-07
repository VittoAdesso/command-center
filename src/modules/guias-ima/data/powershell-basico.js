export default {
  "slug": "powershell-basico",
  "legacyFile": "powershell-basico-IMA.html",
  "badgeFam": "SISTEMAS · CLI",
  "eyebrow": "Centro de Formación · Sistemas · Nivel inicial",
  "title": "PowerShell: guía básica",
  "titleHtml": "PowerShell: <span>guía básica</span>",
  "subtitle": "Aprende a buscar comandos y a filtrar, ordenar y exportar resultados. Empieza con consultas que no cambian la configuración del equipo.",
  "jumps": [
    {
      "href": "#conceptos",
      "label": "Conceptos clave"
    },
    {
      "href": "#primeros",
      "label": "Primeros pasos"
    },
    {
      "href": "#ejemplos",
      "label": "Ejemplos de consulta"
    },
    {
      "href": "#exportar",
      "label": "Exportación opcional"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"conceptos\" aria-labelledby=\"conceptos-titulo\"><h2 id=\"conceptos-titulo\">1. Conceptos clave</h2><dl class=\"concepts\"><div><dt>Cmdlet</dt><dd>Comando de PowerShell con nombre Verbo-Sustantivo, como Get-Service. No todos los comandos que puedes ejecutar son cmdlets.</dd></div><div><dt>Canalización (|)</dt><dd>Envía la salida de un comando al siguiente, si este admite esa entrada.</dd></div><div><dt>Objetos</dt><dd>Muchos cmdlets devuelven objetos con propiedades que puedes filtrar, ordenar o seleccionar. Los programas externos pueden devolver texto.</dd></div><div><dt>Script (.ps1)</dt><dd>Archivo que reúne instrucciones de PowerShell para ejecutarlas juntas.</dd></div><div><dt>Módulo</dt><dd>Paquete que agrupa comandos y otros recursos. Su disponibilidad depende de la versión, el sistema operativo y los módulos instalados.</dd></div></dl></section><section id=\"primeros\" aria-labelledby=\"primeros-titulo\"><h2 id=\"primeros-titulo\">2. Primeros pasos</h2><p>Abre PowerShell en un equipo Windows autorizado, sin elevar permisos, y confirma tu versión. Windows PowerShell 5.1 y PowerShell 7 pueden coexistir. Para estos ejemplos usa una sesión de Windows; los cmdlets disponibles pueden variar en otros sistemas.</p><pre><code>$PSVersionTable.PSVersion\nGet-Command -Name *Service* -CommandType Cmdlet\nGet-Help Get-Service -Examples\nGet-Service | Get-Member</code></pre><p class=\"nota\">Si la ayuda local no incluye ejemplos, consulta PowerShell 101 o selecciona tu versión en Microsoft Learn.</p></section><section id=\"ejemplos\" aria-labelledby=\"ejemplos-titulo\"><h2 id=\"ejemplos-titulo\">3. Ejemplos de consulta</h2><article class=\"exercise\"><h3>Filtrar servicios activos</h3><pre><code>Get-Service | Where-Object Status -eq &#x27;Running&#x27; |\n    Select-Object Name, DisplayName, Status</code></pre><p>Comprueba que todos los resultados estén en estado Running.</p></article><article class=\"exercise\"><h3>Ordenar procesos</h3><pre><code>Get-Process | Sort-Object CPU -Descending |\n    Select-Object -First 5 -Property ProcessName, Id, CPU</code></pre><p>CPU indica tiempo acumulado de procesador en segundos, no el porcentaje de uso actual.</p></article><article class=\"exercise\"><h3>Buscar archivos de registro</h3><pre><code>Get-ChildItem -LiteralPath &#x27;C:\\Logs&#x27; -Recurse -File -Filter &#x27;*.log&#x27;</code></pre><p>C:\\Logs es un ejemplo. Usa una carpeta de prueba existente y autorizada. El comando solo lista archivos.</p></article><article class=\"exercise\"><h3>Comprobar una conexión TCP</h3><pre><code>Test-NetConnection -ComputerName &#x27;servidor.ejemplo.invalid&#x27; -Port 443</code></pre><p>Sustituye el nombre de ejemplo por un servidor autorizado. En Windows, TcpTestSucceeded indica si se pudo abrir la conexión TCP al puerto, no si la aplicación funciona correctamente.</p></article></section><section id=\"exportar\" aria-labelledby=\"exportar-titulo\"><h2 id=\"exportar-titulo\">4. Exportación opcional</h2><p>Este ejemplo sí crea un archivo. Desde una carpeta de prueba con permiso de escritura, guarda el listado de servicios. El parámetro <code>-NoClobber</code> evita reemplazar un archivo existente.</p><pre><code>Get-Service | Select-Object Name, DisplayName, Status |\n    Export-Csv -LiteralPath &#x27;.\\servicios.csv&#x27; -NoTypeInformation -NoClobber -Encoding UTF8</code></pre><p class=\"nota\">Antes de compartir el CSV, comprueba qué datos contiene. No ejecutes comandos que cambien servicios, archivos o configuraciones sin revisar su efecto y contar con autorización.</p></section><section id=\"fuentes\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">5. Documentación oficial</h2><p>Referencias oficiales en español. Se abren en una pestaña nueva.</p><ul class=\"refs\"><li><a href=\"https://learn.microsoft.com/es-es/powershell/\" target=\"_blank\" rel=\"noopener\">Documentación de PowerShell</a></li><li><a href=\"https://learn.microsoft.com/es-es/powershell/scripting/learn/ps101/01-getting-started\" target=\"_blank\" rel=\"noopener\">PowerShell 101: primeros pasos</a></li><li><a href=\"https://learn.microsoft.com/es-es/training/paths/get-started-windows-powershell\" target=\"_blank\" rel=\"noopener\">Ruta de aprendizaje de Windows PowerShell</a></li><li><a href=\"https://learn.microsoft.com/es-es/powershell/scripting/how-to-use-docs\" target=\"_blank\" rel=\"noopener\">Cómo consultar la documentación según tu versión</a></li></ul></section>"
}
