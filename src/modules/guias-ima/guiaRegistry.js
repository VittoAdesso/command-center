const loaders = {
  'actualizaciones-parches': () => import('./data/actualizaciones-parches.js'),
  'backup-monitorizacion': () => import('./data/backup-monitorizacion.js'),
  'cmd-bash': () => import('./data/cmd-bash.js'),
  'powershell-basico': () => import('./data/powershell-basico.js'),
  'linux-usuarios-permisos': () => import('./data/linux-usuarios-permisos.js'),
  'windows-server-ad': () => import('./data/windows-server-ad.js'),
  'proxmox-basico': () => import('./data/proxmox-basico.js'),
  'vmware-basico': () => import('./data/vmware-basico.js'),
  'virtualizacion-cluster-ha': () => import('./data/virtualizacion-cluster-ha.js'),
  'redes-basicas': () => import('./data/redes-basicas.js'),
  'redes-telefonia-ips-vpn': () => import('./data/redes-telefonia-ips-vpn.js'),
  'telefonia-avaya': () => import('./data/telefonia-avaya.js'),
  'telefonia-arquitectura-pro': () => import('./data/telefonia-arquitectura-pro.js'),
  'diagnostico-sip-voip': () => import('./data/diagnostico-sip-voip.js'),
  'wireshark-voip': () => import('./data/wireshark-voip.js'),
  'teams-admin': () => import('./data/teams-admin.js'),
  'seguridad-basica': () => import('./data/seguridad-basica.js'),
  'contrasenas-keepass': () => import('./data/contrasenas-keepass.js'),
  'gestion-incidencias-itil': () => import('./data/gestion-incidencias-itil.js'),
  'glpi-guia': () => import('./data/glpi-guia.js'),
  'windows-server-gpo-dns-dhcp': () => import('./data/windows-server-gpo-dns-dhcp.js'),
  'outlook-teams-productividad': () => import('./data/outlook-teams-productividad.js'),
  'servicios-generales-herramientas': () => import('./data/servicios-generales-herramientas.js'),
  'plantillas-listas-para-usar': () => import('./data/plantillas-listas-para-usar.js'),
}

export async function getInfraGuide(slug) {
  const loader = loaders[slug]
  if (!loader) return null
  const mod = await loader()
  return mod.default
}
