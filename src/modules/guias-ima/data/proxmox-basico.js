export default {
  "slug": "proxmox-basico",
  "legacyFile": "proxmox-basico.html",
  "badgeFam": "VIRTUALIZACIÓN",
  "eyebrow": "Centro de Formación · Infraestructura y Sistemas",
  "title": "Proxmox VE: guía básica",
  "titleHtml": "Proxmox VE: guía básica",
  "subtitle": "Lo mínimo para entender cómo funciona y dónde está la documentación oficial.",
  "jumps": [
    {
      "href": "#sec-1",
      "label": "1. Conceptos clave"
    },
    {
      "href": "#sec-2",
      "label": "2. Acceso y herramientas"
    },
    {
      "href": "#sec-3",
      "label": "3. Tareas habituales"
    },
    {
      "href": "#sec-4",
      "label": "4. Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"sec-1\"><h2>1. Conceptos clave</h2><dl>\n<dt>Nodo</dt><dd>Un servidor con Proxmox VE instalado. Varios nodos forman un clúster.</dd>\n<dt>VM (QEMU/KVM)</dt><dd>Un equipo virtual completo, con su propio sistema operativo.</dd>\n<dt>Contenedor (LXC)</dt><dd>Un entorno Linux ligero que comparte el núcleo del servidor. Arranca rápido y usa pocos recursos.</dd>\n<dt>Storage</dt><dd>Donde se guardan discos, ISOs, plantillas y copias de seguridad.</dd>\n<dt>Red (bridge, normalmente vmbr0)</dt><dd>Conecta las VM y contenedores a la red física.</dd>\n<dt>Plantilla</dt><dd>Una VM o contenedor marcado como base para clonar nuevos equipos.</dd>\n</dl></section>\n<section id=\"sec-2\"><h2>2. Acceso y herramientas</h2><ul>\n<li>Interfaz web: <code>https://IP-DEL-SERVIDOR:8006</code> en el navegador.</li>\n<li>Por línea de comandos: <code>qm</code> para VM, <code>pct</code> para contenedores, <code>pvesm</code> para almacenamiento y <code>vzdump</code> para copias de seguridad.</li></ul>\n<pre><code>qm list          # ver las VM del nodo\npct list         # ver los contenedores\nqm start 100     # encender la VM 100</code></pre></section>\n<section id=\"sec-3\"><h2>3. Tareas habituales</h2><ul>\n<li>Subir una ISO al storage y crear una VM desde ella.</li>\n<li>Crear una VM o contenedor desde una plantilla (clonar).</li>\n<li>Programar copias de seguridad automáticas.</li>\n<li>Crear y restaurar snapshots antes de un cambio.</li>\n<li>Revisar uso de CPU, memoria y disco del nodo.</li></ul>\n<div class=\"nota\">Un snapshot ayuda a volver atrás, pero no sustituye una copia de seguridad.</div></section>\n<section id=\"sec-4\"><h2>4. Documentación oficial</h2><ul>\n<li><a href=\"https://pve.proxmox.com/pve-docs/\" target=\"_blank\" rel=\"noopener\">Documentación de referencia de Proxmox VE</a></li>\n<li><a href=\"https://pve.proxmox.com/pve-docs/pve-admin-guide.html\" target=\"_blank\" rel=\"noopener\">Guía de administración completa</a></li>\n<li><a href=\"https://pve.proxmox.com/pve-docs/chapter-qm.html\" target=\"_blank\" rel=\"noopener\">Máquinas virtuales QEMU/KVM</a></li>\n<li><a href=\"https://pve.proxmox.com/pve-docs/chapter-pvesm.html\" target=\"_blank\" rel=\"noopener\">Almacenamiento</a></li>\n<li><a href=\"https://pve.proxmox.com/pve-docs/chapter-vzdump.html\" target=\"_blank\" rel=\"noopener\">Copias de seguridad</a></li>\n<li><a href=\"https://pve.proxmox.com/pve-docs/chapter-sysadmin.html\" target=\"_blank\" rel=\"noopener\">Administración del sistema y red</a></li>\n<li><a href=\"https://pve.proxmox.com\" target=\"_blank\" rel=\"noopener\">Wiki de Proxmox VE (guías prácticas)</a></li></ul>\n<div class=\"nota\">Cada instalación de Proxmox también trae esta documentación integrada, con botones de ayuda dentro de la interfaz.</div></section>"
}
