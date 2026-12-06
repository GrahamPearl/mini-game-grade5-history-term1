/* =========================================================================
   BESPOKE SVG GENERATOR: REGIONAL RELIEF MAP & ARCHIVAL ILLUSTRATIONS
   ========================================================================= */
const NATAL_SVG = {
  renderTerrainBase() {
    return `
      <!-- Coastal Shelf & Landmass of Natal / Zululand -->
      <path d="M 60,40 L 790,40 L 790,140 C 745,210 695,295 620,415 C 575,485 545,525 535,532 C 525,538 518,530 526,522 C 534,515 532,535 510,565 C 470,615 435,650 410,670 L 60,670 Z"
            fill="var(--canvas-land)" stroke="var(--canvas-land-stroke)" stroke-width="2.5" />

      <!-- uKhahlamba / Drakensberg Escarpment Relief -->
      <g fill="var(--canvas-relief)" stroke="var(--canvas-land-stroke)" stroke-width="1">
        <polygon points="150,150 185,95 220,150" />
        <polygon points="180,190 220,120 260,190" />
        <polygon points="205,245 245,175 285,245" />
        <polygon points="195,305 235,235 275,305" />
        <polygon points="175,375 215,300 255,375" />
        <polygon points="145,450 185,380 225,450" />
      </g>
      <text x="145" y="135" class="hex-label" fill="var(--text-muted)" font-size="11" font-weight="700" transform="rotate(-24 145,135)">
        uKHAHLAMBA / DRAKENSBERG
      </text>

      <!-- Major Rivers: Thukela, Mngeni, Msunduzi, Mzimvubu -->
      <g fill="none" stroke="#4a7c8c" stroke-width="2.2" stroke-linecap="round" opacity="0.85">
        <!-- Thukela River -->
        <path d="M 235,245 Q 350,275 460,315 T 648,385" />
        <!-- Mngeni & Msunduzi -->
        <path d="M 355,435 Q 435,465 532,520" />
        <!-- Ncome / Buffalo Tributary -->
        <path d="M 485,145 Q 505,195 495,265" />
      </g>
      <text x="545" y="348" class="hex-label" fill="#366270" font-size="10" font-style="italic">Thukela River</text>
      <text x="580" y="545" class="hex-label" fill="#366270" font-size="11" font-weight="700">INDIAN OCEAN</text>

      <!-- Historical Trek & Trade Routes -->
      <g fill="none" stroke="var(--accent-gold)" stroke-width="2" stroke-dasharray="6,5">
        <!-- Retief Trek Route -->
        <path d="M 245,235 Q 315,295 380,345 T 530,530" />
        <!-- Northern Commando Route to Ncome -->
        <path d="M 380,345 Q 440,255 505,175" />
      </g>
    `;
  },

  getVisualPlate(visualId) {
    const plates = {
      "port-natal-bay": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <path d="M0,130 Q140,115 260,145 T420,135 L420,220 L0,220 Z" fill="#c7b899"/>
          <!-- The Bluff Headland -->
          <path d="M230,135 Q310,85 420,115 L420,140 Z" fill="#7d684c"/>
          <!-- Sailing Brig (Julia / Mary) -->
          <path d="M135,145 L175,145 L168,155 L142,155 Z" fill="#4a2e1b"/>
          <line x1="155" y1="145" x2="155" y2="105" stroke="#231911" stroke-width="2"/>
          <polygon points="155,108 175,135 155,135" fill="#fffdf8" stroke="#665340"/>
          <!-- Wattle-and-daub trading camp -->
          <polygon points="45,155 70,135 95,155" fill="#8b3a1e"/>
          <rect x="52" y="155" width="36" height="18" fill="#d9cbb0" stroke="#665340"/>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate I: Port Natal Lagoon &amp; Bluff Headland (1824)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Archival Reconstruction after Farewell &amp; Gardiner Sketches</text>
        </svg>`,
      "kwabulawayo-ikhanda": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <!-- Rolling Zululand Hills -->
          <path d="M0,95 Q120,55 240,90 T420,80 L420,220 L0,220 Z" fill="#d9cbb0"/>
          <!-- Elliptical Ikhanda Outer Ring -->
          <ellipse cx="210" cy="145" rx="145" ry="52" fill="none" stroke="#8b3a1e" stroke-width="10" stroke-dasharray="8,5"/>
          <!-- Inner Cattle Kraal (Isibaya) -->
          <ellipse cx="210" cy="145" rx="75" ry="26" fill="#cbb797" stroke="#5c4228" stroke-width="2"/>
          <text x="172" y="149" font-family="Georgia, serif" font-size="11" fill="#231911" font-weight="bold">Isibaya (Kraal)</text>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate II: KwaBulawayo Royal Ikhanda Layout (1824)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Concentric beehive dwellings (amaqhugwane) surrounding the royal cattle enclosure</text>
        </svg>`,
      "umgungundlovu-court": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <!-- kwaMatiwane Ridge -->
          <polygon points="270,130 345,65 420,130" fill="#9e7b56"/>
          <text x="305" y="118" font-family="Georgia, serif" font-size="10" fill="#fffdf8">kwaMatiwane</text>
          <!-- uMgungundlovu Ellipse -->
          <ellipse cx="165" cy="145" rx="115" ry="45" fill="#d9cbb0" stroke="#8b3a1e" stroke-width="6"/>
          <circle cx="165" cy="112" r="8" fill="#8b3a1e"/>
          <text x="122" y="148" font-family="Georgia, serif" font-size="11" fill="#231911">Isigodlo (Royal Enclosure)</text>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate III: uMgungundlovu &amp; kwaMatiwane Ridge (Feb 1838)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Site plan in the eMakhosini valley based on archaeological &amp; Rev. Owen surveys</text>
        </svg>`,
      "drakensberg-wagons": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <polygon points="0,40 165,40 285,185 0,185" fill="#8d6e4c"/>
          <!-- Kakebeenwa Ox-Wagon -->
          <g transform="translate(195,120) rotate(22)">
            <rect x="0" y="0" width="54" height="22" rx="8" fill="#fffdf8" stroke="#231911" stroke-width="1.5"/>
            <rect x="-4" y="18" width="62" height="10" fill="#6e2c15"/>
            <circle cx="10" cy="32" r="8" fill="none" stroke="#231911" stroke-width="2.5"/>
            <circle cx="46" cy="32" r="10" fill="none" stroke="#231911" stroke-width="2.5"/>
          </g>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate IV: Kakebeenwa Descent of uKhahlamba (Oct 1837)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Locked rear wheels and drag-branches slowed wagons down steep mountain passes</text>
        </svg>`,
      "bloukrans-laager": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <path d="M20,170 Q180,120 390,150" fill="none" stroke="#4a7c8c" stroke-width="6"/>
          <circle cx="110" cy="120" r="14" fill="none" stroke="#a67c1e" stroke-width="3" stroke-dasharray="4,3"/>
          <circle cx="215" cy="105" r="14" fill="none" stroke="#a67c1e" stroke-width="3" stroke-dasharray="4,3"/>
          <circle cx="315" cy="115" r="16" fill="none" stroke="#2c5e4f" stroke-width="3"/>
          <text x="275" y="92" font-family="sans-serif" font-size="10" fill="#231911" font-weight="bold">Rensburgkoppie Stand</text>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate V: Dispersed Camps along Bloukrans River (17 Feb 1838)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Dispersed family groups lacked a unified defensive wagon circle prior to the dawn attack</text>
        </svg>`,
      "ncome-laager-map": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <!-- Ncome River -->
          <path d="M270,30 L270,200" stroke="#4a7c8c" stroke-width="18"/>
          <!-- Deep Donga -->
          <path d="M90,155 L265,155" stroke="#7d684c" stroke-width="10"/>
          <!-- D-Shaped Wagon Laager -->
          <path d="M260,75 C165,75 165,150 260,150 Z" fill="#fffdf8" stroke="#8b3a1e" stroke-width="4" stroke-dasharray="6,2"/>
          <text x="182" y="116" font-family="Georgia, serif" font-size="10" fill="#231911" font-weight="bold">64 Wagons</text>
          <text x="285" y="116" font-family="sans-serif" font-size="10" fill="#231911" font-weight="bold">Ncome River</text>
          <text x="115" y="175" font-family="sans-serif" font-size="10" fill="#231911">Steep Donga</text>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate VI: Ncome / Blood River Tactical Laager (16 Dec 1838)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Natural river &amp; donga barriers protected two flanks of Pretorius's 64-wagon laager</text>
        </svg>`,
      "pmb-grid-1839": `
        <svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <rect width="420" height="220" fill="#efe3cb"/>
          <!-- Town Grid Parallelograms -->
          <g stroke="#8b3a1e" stroke-width="1.5" fill="#fffdf8">
            <rect x="75" y="65" width="270" height="22"/>
            <rect x="75" y="95" width="270" height="22"/>
            <rect x="75" y="125" width="270" height="22"/>
          </g>
          <rect x="185" y="95" width="48" height="22" fill="#a67c1e"/>
          <text x="188" y="110" font-family="sans-serif" font-size="9" fill="#fff" font-weight="bold">Market Sq</text>
          <path d="M40,175 Q210,165 385,180" fill="none" stroke="#4a7c8c" stroke-width="5"/>
          <text x="275" y="168" font-family="sans-serif" font-size="10" fill="#366270">Msunduzi River</text>
          <text x="14" y="24" font-family="Georgia, serif" font-size="12" fill="#231911" font-weight="bold">Plate VII: Pietermaritzburg Grid &amp; Water Sluits (1839)</text>
          <text x="14" y="208" font-family="sans-serif" font-size="10" fill="#665340">Long erven irrigated by gravity-fed water furrows from the Dorpspruit</text>
        </svg>`
    };
    return plates[visualId] || plates["port-natal-bay"];
  }
};