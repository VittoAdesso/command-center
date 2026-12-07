export default {
  "slug": "vmware-basico",
  "legacyFile": "vmware-basico-IMA.html",
  "badgeFam": "VIRTUALIZACIÓN",
  "eyebrow": "Centro de Formación · Infraestructura · Nivel inicial",
  "title": "VMware vSphere: guía básica",
  "titleHtml": "VMware vSphere: <span>guía básica</span>",
  "subtitle": "Identifica los componentes de un entorno virtual, reconoce las tareas habituales y elige la documentación que corresponde a tu versión. Esta guía es introductoria: no sustituye los procedimientos internos de operación.",
  "jumps": [
    {
      "href": "#conceptos",
      "label": "Conceptos clave"
    },
    {
      "href": "#tareas",
      "label": "Tareas habituales"
    },
    {
      "href": "#practica",
      "label": "Cómo practicar"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"conceptos\" aria-labelledby=\"conceptos-titulo\"><h2 id=\"conceptos-titulo\">1. Conceptos clave</h2><dl class=\"grid\">\n<div class=\"card\"><dt>Host e hipervisor</dt><dd>El host es el servidor físico. El hipervisor permite ejecutar máquinas virtuales sobre él. Broadcom usa ESXi en vSphere 8.x y ESX en vSphere 9.x.</dd></div>\n<div class=\"card\"><dt>vCenter Server y vSphere Client</dt><dd>vCenter Server centraliza la gestión de hosts y máquinas virtuales. vSphere Client es la interfaz web desde la que se accede a esa gestión.</dd></div>\n<div class=\"card\"><dt>Máquina virtual (VM)</dt><dd>Equipo virtual con recursos asignados y su propio sistema operativo, por ejemplo, Windows o Linux.</dd></div>\n<div class=\"card\"><dt>Datastore</dt><dd>Espacio de almacenamiento donde se guardan los archivos de las máquinas virtuales, incluidos sus discos virtuales.</dd></div>\n<div class=\"card\"><dt>Red virtual</dt><dd>El conmutador virtual (vSwitch) conecta la red. El grupo de puertos define la conexión y la configuración de red que usa una VM.</dd></div>\n<div class=\"card\"><dt>Snapshot (instantánea)</dt><dd>Punto temporal al que puedes volver en una VM. Depende de sus archivos de disco originales: no es una copia de seguridad.</dd></div>\n</dl></section>\n<section id=\"tareas\" aria-labelledby=\"tareas-titulo\"><h2 id=\"tareas-titulo\">2. Tareas habituales</h2><div class=\"card\"><ul><li>Crear una VM, clonarla o desplegarla desde una plantilla. Revisar CPU, memoria, disco, red y medio de instalación según el caso.</li><li>Consultar su estado, abrir la consola y gestionar el encendido, el apagado o el reinicio.</li><li>Revisar el uso de CPU y memoria, y el espacio disponible en el datastore antes de planificar cambios.</li><li>Gestionar recursos y snapshots siguiendo el procedimiento de la versión y los permisos aplicables.</li></ul><div class=\"note\"><p><strong>Antes de ampliar un disco virtual:</strong> comprueba que la VM no tenga snapshots.</p><p><strong>Snapshots:</strong> úsalos de forma temporal y planifica su retirada. Broadcom recomienda no conservar un snapshot más de 72 horas. En el sistema invitado, utiliza VMware Tools cuando corresponda y comprueba la compatibilidad con el sistema operativo.</p></div></div></section>\n<div class=\"pair\">\n<section id=\"practica\" class=\"card\" aria-labelledby=\"practica-titulo\"><h2 id=\"practica-titulo\">3. Cómo practicar</h2><ol><li>Confirma qué versión de vSphere usa el entorno.</li><li>Selecciona esa versión en TechDocs y abre la sección de administración de máquinas virtuales.</li><li>En un entorno de prueba autorizado, localiza una VM y consulta su estado, el host, el datastore y la red, sin modificarla.</li></ol><p class=\"note\">No practiques cambios en producción.</p></section>\n<section id=\"fuentes\" class=\"card\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">4. Documentación oficial</h2><p class=\"muted\">Las referencias se abren en una pestaña nueva. La documentación técnica enlazada está en inglés.</p><ul class=\"resources\"><li><a href=\"https://techdocs.broadcom.com/\" target=\"_blank\" rel=\"noopener\">Portal de documentación de Broadcom</a></li><li><a href=\"https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-1.html\" target=\"_blank\" rel=\"noopener\">Documentación de VMware vSphere y selector de versión</a> <small>(el enlace abre 9.1; elige la versión de tu entorno)</small></li><li><a href=\"https://knowledge.broadcom.com/external/article/318825/best-practices-for-using-vmware-snapshot.html\" target=\"_blank\" rel=\"noopener\">Buenas prácticas para snapshots · KB 318825</a></li></ul></section>\n</div>"
}
