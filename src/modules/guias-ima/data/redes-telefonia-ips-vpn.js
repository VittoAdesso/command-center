export default {
  "slug": "redes-telefonia-ips-vpn",
  "legacyFile": "redes-telefonia-ips-vpn-IMA.html",
  "badgeFam": "REDES · VOIP & VPN",
  "eyebrow": "Centro de Formación · Redes y telefonía",
  "title": "Redes para telefonía: IP, enrutamiento y VPN",
  "titleHtml": "Redes para telefonía: <span>IP, enrutamiento y VPN</span>",
  "subtitle": "Aprende a identificar qué parte del trayecto afecta a una llamada y qué evidencia reunir antes de solicitar un cambio.",
  "jumps": [
    {
      "href": "#subredes",
      "label": "Subredes IPv4"
    },
    {
      "href": "#rutas",
      "label": "Enrutamiento"
    },
    {
      "href": "#calidad",
      "label": "VLAN de voz y QoS"
    },
    {
      "href": "#sip",
      "label": "NAT, firewall y SIP"
    },
    {
      "href": "#vpn",
      "label": "VPN y calidad de voz"
    },
    {
      "href": "#diagnostico",
      "label": "Diagnóstico sin cambios"
    },
    {
      "href": "#fuentes",
      "label": "Documentación oficial"
    }
  ],
  "bodyHtml": "<section id=\"subredes\" aria-labelledby=\"subredes-titulo\"><h2 id=\"subredes-titulo\">1. Subredes IPv4</h2><p>El prefijo CIDR indica cuántos bits identifican la red. Por ejemplo, <code>192.168.10.0/24</code> equivale a la máscara <code>255.255.255.0</code>.</p><div class=\"scroll\" tabindex=\"0\" role=\"region\" aria-label=\"Tabla de subredes IPv4\"><table><caption>Capacidad de las subredes IPv4 de ejemplo</caption><thead><tr><th scope=\"col\">Prefijo</th><th scope=\"col\">Máscara</th><th scope=\"col\">Direcciones totales</th><th scope=\"col\">Asignables a hosts</th></tr></thead><tbody><tr><th scope=\"row\">/24</th><td>255.255.255.0</td><td>256</td><td>254</td></tr><tr><th scope=\"row\">/25</th><td>255.255.255.128</td><td>128</td><td>126</td></tr><tr><th scope=\"row\">/26</th><td>255.255.255.192</td><td>64</td><td>62</td></tr><tr><th scope=\"row\">/27</th><td>255.255.255.224</td><td>32</td><td>30</td></tr><tr><th scope=\"row\">/28</th><td>255.255.255.240</td><td>16</td><td>14</td></tr><tr><th scope=\"row\">/30</th><td>255.255.255.252</td><td>4</td><td>2</td></tr></tbody></table></div><p>En los prefijos de la tabla, la primera dirección identifica la red y la última se usa para difusión. Esta regla no se aplica de la misma manera a prefijos /31 o /32.</p><p class=\"nota\"><strong>Ejemplo:</strong> <code>192.168.10.25/24</code> y <code>192.168.10.80/24</code> pertenecen a la misma subred. Eso no garantiza comunicación: también importa la segmentación. <code>192.168.11.5/24</code> pertenece a otra subred y requiere enrutamiento.</p></section><section id=\"rutas\" aria-labelledby=\"rutas-titulo\"><h2 id=\"rutas-titulo\">2. Enrutamiento</h2><p>El equipo selecciona la ruta más específica que coincide con el destino. Si no hay una ruta más específica, recurre a la ruta predeterminada si existe. Las rutas pueden configurarse manualmente o aprenderse mediante protocolos como OSPF o BGP.</p><pre><code>route print      # Muestra la tabla de rutas en Windows\nip route         # Muestra las rutas IPv4 en Linux\ntracert destino  # Ayuda a identificar saltos en Windows</code></pre><p class=\"nota\">Sustituye <code>destino</code> por un equipo autorizado. Un salto sin respuesta no demuestra un corte. La ruta de retorno puede ser distinta: al escalar, indica los extremos y el sentido afectado.</p></section><section id=\"calidad\" aria-labelledby=\"calidad-titulo\"><h2 id=\"calidad-titulo\">3. VLAN de voz y QoS</h2><dl class=\"concepts\"><div><dt>VLAN de voz</dt><dd>Separa el tráfico de voz cuando así lo define el diseño de red. Comprueba que el equipo esté en el segmento esperado.</dd></div><div><dt>QoS</dt><dd>Clasifica y prioriza tráfico sensible al retraso cuando hay congestión. Las marcas DSCP solo son útiles si los equipos del trayecto las tratan según la política prevista.</dd></div><div><dt>Calidad del audio</dt><dd>Revisa latencia, variación del retraso (jitter) y pérdida de paquetes. La QoS no sustituye la capacidad de red ni resuelve por sí sola el audio unidireccional.</dd></div></dl></section><section id=\"sip\" aria-labelledby=\"sip-titulo\"><h2 id=\"sip-titulo\">4. NAT, firewall y SIP</h2><p>SIP establece y controla la llamada; RTP suele transportar el audio. Una llamada puede establecerse aunque el flujo de audio falle en uno o ambos sentidos.</p><ul><li><strong>NAT:</strong> traduce direcciones, y en algunos casos puertos. Si los extremos anuncian destinos de audio que no son alcanzables, puede faltar audio.</li><li><strong>Firewall y puertos:</strong> confirma los flujos previstos con la documentación de la plataforma, el operador o el SBC. Los puertos de señalización y los rangos de audio dependen del despliegue; no abras puertos basándote en un ejemplo.</li><li><strong>SIP ALG y SBC:</strong> un ALG puede modificar mensajes SIP; un SBC puede gestionar señalización y medios entre redes según su configuración. Registra qué componentes intervienen y escala la revisión. No desactives el ALG ni cambies reglas sin un cambio autorizado.</li></ul></section><section id=\"vpn\" aria-labelledby=\"vpn-titulo\"><h2 id=\"vpn-titulo\">5. VPN y calidad de voz</h2><p>Una VPN puede conectar sedes o dar acceso remoto. Comprueba si el audio pasa por el túnel y compara los datos de calidad con una conexión de referencia autorizada. El recorrido y la carga del túnel pueden afectar la latencia, el jitter o la pérdida.</p><p class=\"nota\"><strong>Subredes superpuestas:</strong> dos sedes con el mismo rango pueden tener problemas de enrutamiento si el diseño no contempla el solapamiento. Documenta el caso y escala al equipo de redes; no cambies rutas ni la VPN para la prueba.</p></section><section id=\"diagnostico\" aria-labelledby=\"diagnostico-titulo\"><h2 id=\"diagnostico-titulo\">6. Diagnóstico sin cambios</h2><ol><li><strong>Delimita el síntoma:</strong> ¿la llamada no se establece, se corta, tiene audio entrecortado o se oye en un solo sentido?</li><li><strong>Identifica el recorrido:</strong> anota sede, segmento esperado, tipo de llamada y si usa VPN. Consulta IP, máscara y rutas en los equipos autorizados.</li><li><strong>Revisa la evidencia disponible:</strong> si la llamada conecta pero falta audio, diferencia señalización y medios. Si el audio se entrecorta, consulta latencia, jitter y pérdida cuando haya métricas; no atribuyas el fallo a la VPN solo porque está activa.</li><li><strong>Escala:</strong> registra hora, alcance, sentido del audio, resultados y equipo responsable. No compartas credenciales ni datos de llamadas innecesarios.</li></ol><details class=\"nota\"><summary><strong>Práctica: llamada con audio en un solo sentido</strong></summary><p>En un caso de ejemplo, una persona remota escucha a la sede, pero la sede no la escucha. Identifica el sentido afectado (remoto → sede), anota si usa VPN y qué datos faltan para descartar un problema del dispositivo o del trayecto de medios. No modifiques configuración ni des por confirmada la causa.</p></details></section><section id=\"fuentes\" aria-labelledby=\"fuentes-titulo\"><h2 id=\"fuentes-titulo\">7. Documentación oficial</h2><p>Las referencias se abren en otra pestaña. La de QoS es específica para Teams; usa la documentación de tu fabricante para configurar otros equipos.</p><ul><li><a href=\"https://learn.microsoft.com/es-es/troubleshoot/windows-client/networking/tcpip-addressing-and-subnetting\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: direccionamiento TCP/IP, máscaras y subredes</a></li><li><a href=\"https://learn.microsoft.com/es-es/microsoftteams/qos-in-teams\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: calidad de servicio y consideraciones de VPN en Teams</a></li><li><a href=\"https://learn.microsoft.com/es-es/training/modules/design-ip-addressing-for-azure/4-plan-design-ip-addressing\" target=\"_blank\" rel=\"noopener\">Microsoft Learn: servicios IP en Azure (lectura opcional)</a></li></ul></section>"
}
