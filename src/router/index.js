import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },

  // ── 10 guías originales del Centro de Mando ─────────────────────────────────
  {
    path: '/power-platform',
    name: 'power-platform',
    alias: ['/power-platform.html'],
    component: () => import('../modules/guias/PowerPlatformView.vue'),
  },
  {
    path: '/power-automate',
    name: 'power-automate',
    alias: ['/power-automate.html'],
    component: () => import('../modules/guias/PowerAutomateView.vue'),
  },
  {
    path: '/power-bi',
    name: 'power-bi',
    alias: ['/power-bi.html'],
    component: () => import('../modules/guias/PowerBiView.vue'),
  },
  {
    path: '/excel',
    name: 'excel',
    alias: ['/excel.html'],
    component: () => import('../modules/guias/ExcelView.vue'),
  },
  {
    path: '/arquitectura-m365',
    name: 'arquitectura-m365',
    alias: ['/Hoja_Ruta_Arquitectura_M365.html'],
    component: () => import('../modules/especial/ArquitecturaM365View.vue'),
  },
  {
    path: '/copilot',
    name: 'copilot',
    alias: ['/copilot.html'],
    component: () => import('../modules/guias/CopilotView.vue'),
  },
  {
    path: '/briefing-copilot',
    name: 'briefing-copilot',
    alias: ['/Briefing_copilot.html'],
    component: () => import('../modules/especial/BriefingCopilotView.vue'),
  },
  {
    // DesdeCero_copilot.html es idéntico byte a byte a copilot.html; conserva su ruta propia
    path: '/desde-cero-copilot',
    name: 'desde-cero-copilot',
    alias: ['/DesdeCero_copilot.html'],
    component: () => import('../modules/guias/CopilotView.vue'),
  },
  {
    path: '/especialista-copilot',
    name: 'especialista-copilot',
    alias: ['/Especialista_copilot.html'],
    component: () => import('../modules/especial/EspecialistaCopilotView.vue'),
  },
  {
    // Resuelve tanto /sap-rpa.html (enlace en minúsculas del Home) como /SAP-RPA.html (nombre real del archivo)
    path: '/sap-rpa',
    name: 'sap-rpa',
    alias: ['/sap-rpa.html', '/SAP-RPA.html'],
    component: () => import('../modules/sap-rpa/SapRpaView.vue'),
  },

  // ── 6 módulos adicionales presentes en la carpeta Command-Center ────────────
  {
    path: '/pad-ninja',
    name: 'pad-ninja',
    alias: ['/HojaRuta_completa_PAD.html'],
    component: () => import('../modules/especial/PadNinjaView.vue'),
  },
  {
    path: '/migracion-uipath-pad',
    name: 'migracion-uipath-pad',
    alias: ['/HowTo_migrateUiptah.html'],
    component: () => import('../modules/especial/MigracionUipathView.vue'),
  },
  {
    path: '/power-apps-ruta',
    name: 'power-apps-ruta',
    alias: ['/power-apps-ruta.html'],
    component: () => import('../modules/rutas/PowerAppsRutaView.vue'),
  },
  {
    path: '/power-platform-arquitecto-ruta',
    name: 'power-platform-arquitecto-ruta',
    alias: ['/power-platform-arquitecto-ruta.html'],
    component: () => import('../modules/rutas/PowerPlatformArquitectoRutaView.vue'),
  },
  {
    path: '/documentacion-patrones-ruta',
    name: 'documentacion-patrones-ruta',
    alias: ['/documentacion-patrones-ruta.html'],
    component: () => import('../modules/rutas/DocumentacionPatronesRutaView.vue'),
  },
  {
    path: '/refactoring-guru-ruta',
    name: 'refactoring-guru-ruta',
    alias: ['/refactoring-guru-ruta.html'],
    component: () => import('../modules/rutas/RefactoringGuruRutaView.vue'),
  },
  {
    path: '/typescript-vitest',
    name: 'typescript-vitest',
    alias: ['/typescript-vitest.html', '/manual-typescript-vitest.html'],
    component: () => import('../modules/ts-vitest/TsVitestManualView.vue'),
  },
  {
    path: '/power-apps-alto-volumen',
    name: 'power-apps-alto-volumen',
    alias: [
      '/guia_interactiva_power_apps_alto_volumen.html',
      '/power-apps-alto-volumen.html',
    ],
    component: () =>
      import('../modules/power-apps-alto-volumen/PowerAppsAltoVolumenView.vue'),
  },
  {
    path: '/biblioteca-prompts',
    name: 'biblioteca-prompts',
    alias: ['/biblioteca_maestra_de_prompts_v2_0.html', '/biblioteca-prompts.html'],
    component: () => import('../modules/prompts-library/PromptsLibraryView.vue'),
  },
  {
    path: '/webcad-studio',
    name: 'webcad-studio',
    alias: ['/webcad_studio_dise_o_cad_2d.html', '/webcad-studio.html'],
    component: () => import('../modules/webcad/WebCADStudioView.vue'),
  },

  // ── Sistemas e Infraestructura (11) ─────────────────────────────────────────
  ...[
    ['actualizaciones-parches', 'actualizaciones-parches-IMA.html'],
    ['backup-monitorizacion', 'backup-monitorizacion-basico-IMA.html'],
    ['cmd-bash', 'cmd-bash-basico-IMA.html'],
    ['powershell-basico', 'powershell-basico-IMA.html'],
    ['linux-usuarios-permisos', 'linux-usuarios-permisos-IMA.html'],
    ['windows-server-ad', 'windows-server-ad-basico-IMA.html'],
    ['windows-server-gpo-dns-dhcp', 'windows-server-gpo-dns-dhcp.html'],
    ['proxmox-basico', 'proxmox-basico.html'],
    ['vmware-basico', 'vmware-basico-IMA.html'],
    ['virtualizacion-cluster-ha', 'virtualizacion-cluster-ha-IMA.html'],
    ['redes-basicas', 'redes-basicas-IMA.html'],
  ].map(([slug, legacy]) => ({
    path: `/sistemas/${slug}`,
    name: `sistemas-${slug}`,
    alias: [`/${legacy}`, `/${slug}.html`],
    component: () => import('../modules/guias-ima/GuiaDocumentoView.vue'),
    props: { slug },
  })),

  // ── Productividad M365 & Servicios Generales (SSGG) ─────────────────────────
  {
    path: '/copilot/outlook-teams-productividad',
    name: 'outlook-teams-productividad',
    alias: ['/outlook-teams-productividad.html'],
    component: () => import('../modules/guias-ima/GuiaDocumentoView.vue'),
    props: { slug: 'outlook-teams-productividad' },
  },
  ...[
    ['servicios-generales-herramientas', 'servicios-generales-herramientas.html'],
    ['plantillas-listas-para-usar', 'plantillas-listas-para-usar.html'],
  ].map(([slug, legacy]) => ({
    path: `/ssgg/${slug}`,
    name: `ssgg-${slug}`,
    alias: [`/${legacy}`, `/${slug}.html`],
    component: () => import('../modules/guias-ima/GuiaDocumentoView.vue'),
    props: { slug },
  })),

  // ── Telefonía y VoIP (6) ────────────────────────────────────────────────────
  ...[
    ['redes-telefonia-ips-vpn', 'redes-telefonia-ips-vpn-IMA.html'],
    ['telefonia-avaya', 'telefonia-avaya-basico-IMA.html'],
    ['telefonia-arquitectura-pro', 'telefonia-arquitectura-pro.html'],
    ['diagnostico-sip-voip', 'diagnostico-sip-voip-IMA.html'],
    ['wireshark-voip', 'wireshark-voip-IMA.html'],
    ['teams-admin', 'teams-admin-basico-IMA.html'],
  ].map(([slug, legacy]) => ({
    path: `/telefonia/${slug}`,
    name: `telefonia-${slug}`,
    alias: [`/${legacy}`, `/${slug}.html`],
    component: () => import('../modules/guias-ima/GuiaDocumentoView.vue'),
    props: { slug },
  })),
  {
    path: '/telefonia/calculadora-capacidad',
    name: 'telefonia-calculadora-capacidad',
    alias: ['/calculadora-telefonia-capacidad.html'],
    component: () => import('../modules/telefonia-calculadora/CalculadoraTelefoniaView.vue'),
  },

  // ── Seguridad y Soporte TI (4) ──────────────────────────────────────────────
  ...[
    ['seguridad-basica', 'seguridad-basica-IMA.html'],
    ['contrasenas-keepass', 'contrasenas-keepass-IMA.html'],
    ['gestion-incidencias-itil', 'gestion-incidencias-itil-IMA.html'],
    ['glpi-guia', 'glpi-guia-IMA.html'],
  ].map(([slug, legacy]) => ({
    path: `/soporte/${slug}`,
    name: `soporte-${slug}`,
    alias: [`/${legacy}`, `/${slug}.html`],
    component: () => import('../modules/guias-ima/GuiaDocumentoView.vue'),
    props: { slug },
  })),
  {
    path: '/soporte/entrenamiento-phishing',
    name: 'soporte-entrenamiento-phishing',
    alias: ['/entrenamiento-phishing.html'],
    component: () => import('../modules/entrenamiento-phishing/EntrenamientoPhishingView.vue'),
  },

  // Alias del propio archivo Home original
  {
    path: '/_Centro_de_Mando.html',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
      }
    }
    if (savedPosition) {
      return savedPosition
    }
    return { top: 0 }
  },
})

export default router
