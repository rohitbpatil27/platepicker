// Bespoke SVG Food-Art Generator for PlatePicker (Zero external dependencies, crisp at any resolution)
window.renderDishArt = function renderDishArt(artType, dishName) {
  const palettes = {
    thali:    { bg1: "#FBE5C8", bg2: "#F2C69B", accent: "#B84A27", plate: "#E8E2DA" },
    rotti:    { bg1: "#F9E7CC", bg2: "#EED0A7", accent: "#9E3C1D", plate: "#EAE4DC" },
    girmit:   { bg1: "#FFE8C2", bg2: "#F8CA88", accent: "#C94A29", plate: "#F3EDE4" },
    mirchi:   { bg1: "#FDE3C8", bg2: "#F5BA85", accent: "#3E6343", plate: "#EFE9E0" },
    mandakki: { bg1: "#FFF0D4", bg2: "#F6D59B", accent: "#B84A27", plate: "#EFEAE2" },
    susla:    { bg1: "#FFF3C4", bg2: "#F5DC87", accent: "#D97706", plate: "#F4EFE6" },
    paddu:    { bg1: "#FBE4C6", bg2: "#EEBC8A", accent: "#8C3B1E", plate: "#3B312B" },
    poha:     { bg1: "#FFF4CC", bg2: "#F7DC88", accent: "#C2591B", plate: "#EFEAE2" },
    uppittu:  { bg1: "#FCEAD0", bg2: "#F0CD98", accent: "#B84A27", plate: "#F1ECE4" },
    jhunka:   { bg1: "#FDE7B2", bg2: "#F3C56B", accent: "#B84A27", plate: "#EFEAE2" },
    kaalu:    { bg1: "#EBF3E4", bg2: "#CEE0BF", accent: "#3E6343", plate: "#EFEAE2" },
    palya:    { bg1: "#E4F1DF", bg2: "#C2DEC0", accent: "#2F5233", plate: "#EFEAE2" },
    bhajji:   { bg1: "#FDE2BF", bg2: "#F4B974", accent: "#B84A27", plate: "#EFEAE2" },
    chakoli:  { bg1: "#FCE5C4", bg2: "#F1C186", accent: "#B84A27", plate: "#EFEAE2" },
    khichdi:  { bg1: "#FFF0BF", bg2: "#F4D57A", accent: "#B84A27", plate: "#EFEAE2" },
    chooda:   { bg1: "#FFF2C9", bg2: "#F5D98E", accent: "#B84A27", plate: "#EFEAE2" },
    shenga:   { bg1: "#F8E1C4", bg2: "#E7BD8B", accent: "#8B4513", plate: "#EFEAE2" },
    ambali:   { bg1: "#F2EFE9", bg2: "#E0D7C8", accent: "#3E6343", plate: "#D6C5B0" },
    laddu:    { bg1: "#FAE0C0", bg2: "#EBB87E", accent: "#8B4513", plate: "#EFEAE2" }
  };

  const p = palettes[artType] || palettes.thali;

  // Different hero plate/bowl compositions depending on dish family
  let heroSvg = "";
  if (artType === "thali" || artType === "rotti") {
    heroSvg = `
      <circle cx="240" cy="135" r="95" fill="${p.plate}" stroke="#D5CCC0" stroke-width="4"/>
      <circle cx="240" cy="135" r="82" fill="none" stroke="#DFD7CC" stroke-width="1.5" stroke-dasharray="4 4"/>
      <!-- Jolada Rotti -->
      <circle cx="210" cy="145" r="46" fill="#E6D2B5" stroke="#C9AD88" stroke-width="2"/>
      <circle cx="200" cy="136" r="4" fill="#9C7A54" opacity="0.5"/>
      <circle cx="222" cy="154" r="5" fill="#9C7A54" opacity="0.45"/>
      <circle cx="195" cy="158" r="3" fill="#9C7A54" opacity="0.5"/>
      <circle cx="226" cy="132" r="3.5" fill="#9C7A54" opacity="0.4"/>
      <!-- Ennegayi / Palya Katori -->
      <circle cx="275" cy="105" r="26" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="2"/>
      <circle cx="275" cy="105" r="21" fill="#A93E1E"/>
      <ellipse cx="270" cy="103" rx="7" ry="9" fill="#5D2448"/>
      <ellipse cx="282" cy="108" rx="6" ry="8" fill="#5D2448"/>
      <!-- Shenga Hindi & Curd Katoris -->
      <circle cx="285" cy="162" r="20" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="2"/>
      <circle cx="285" cy="162" r="15" fill="#C94B24"/>
      <circle cx="240" cy="78" r="18" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="2"/>
      <circle cx="240" cy="78" r="13" fill="#FFFDF8"/>
      <!-- Raw Onion Rings -->
      <circle cx="170" cy="95" r="11" fill="none" stroke="#B85D78" stroke-width="3"/>
      <circle cx="170" cy="95" r="6" fill="none" stroke="#D4889E" stroke-width="2"/>
    `;
  } else if (artType === "mirchi" || artType === "bhajji") {
    heroSvg = `
      <ellipse cx="240" cy="145" rx="105" ry="72" fill="${p.plate}" stroke="#D5CCC0" stroke-width="4"/>
      <!-- Golden Fritters / Mirchi Bajji -->
      <ellipse cx="215" cy="135" rx="38" ry="16" transform="rotate(-20 215 135)" fill="#D9822B" stroke="#B56114" stroke-width="2"/>
      <ellipse cx="245" cy="148" rx="40" ry="17" transform="rotate(-12 245 148)" fill="#E29335" stroke="#B56114" stroke-width="2"/>
      <ellipse cx="268" cy="128" rx="36" ry="15" transform="rotate(8 268 128)" fill="#CC7320" stroke="#A65410" stroke-width="2"/>
      <!-- Green chilli stems -->
      <path d="M178 148 Q168 152 164 146" stroke="#3E6343" stroke-width="4" stroke-linecap="round" fill="none"/>
      <path d="M204 156 Q194 162 190 155" stroke="#3E6343" stroke-width="4" stroke-linecap="round" fill="none"/>
      <!-- Chutney bowl -->
      <circle cx="305" cy="168" r="22" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="2"/>
      <circle cx="305" cy="168" r="17" fill="#5D8A4E"/>
      <!-- Lemon wedge -->
      <path d="M168 165 A18 18 0 0 0 198 175 Z" fill="#F4D03F" stroke="#D4AC0D" stroke-width="2"/>
    `;
  } else if (artType === "paddu") {
    heroSvg = `
      <!-- Cast-iron Paddu Pan -->
      <circle cx="240" cy="135" r="88" fill="#2E2622" stroke="#1E1815" stroke-width="5"/>
      <circle cx="240" cy="135" r="18" fill="#D9822B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="240" cy="86" r="18" fill="#E3943B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="240" cy="184" r="18" fill="#D9822B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="196" cy="110" r="18" fill="#E3943B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="284" cy="110" r="18" fill="#D9822B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="196" cy="160" r="18" fill="#D9822B" stroke="#B85C14" stroke-width="2"/>
      <circle cx="284" cy="160" r="18" fill="#E3943B" stroke="#B85C14" stroke-width="2"/>
      <!-- Chutney side -->
      <circle cx="355" cy="175" r="26" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="2"/>
      <circle cx="355" cy="175" r="20" fill="#EAE6D7"/>
    `;
  } else if (artType === "ambali") {
    heroSvg = `
      <!-- Rustic Tumbler -->
      <rect x="195" y="75" width="90" height="120" rx="14" fill="#D4C2AD" stroke="#A69076" stroke-width="3"/>
      <ellipse cx="240" cy="75" rx="45" ry="14" fill="#F2ECE1" stroke="#A69076" stroke-width="3"/>
      <ellipse cx="240" cy="78" rx="38" ry="10" fill="#E5DEC9"/>
      <!-- Coriander & Onion Garnish -->
      <circle cx="232" cy="77" r="3" fill="#3E6343"/>
      <circle cx="248" cy="79" r="3.5" fill="#3E6343"/>
      <circle cx="240" cy="75" r="2.5" fill="#B85D78"/>
    `;
  } else {
    // Bowl composition for Girmit, Susla, Poha, Khichdi, Palya, Chakoli, Chooda
    heroSvg = `
      <circle cx="240" cy="135" r="88" fill="#FFFFFF" stroke="#D5CCC0" stroke-width="4"/>
      <circle cx="240" cy="135" r="76" fill="${p.bg2}"/>
      <!-- Textured food dots -->
      <circle cx="215" cy="120" r="10" fill="${p.accent}" opacity="0.8"/>
      <circle cx="255" cy="115" r="8" fill="#D9822B" opacity="0.85"/>
      <circle cx="235" cy="145" r="12" fill="${p.accent}" opacity="0.75"/>
      <circle cx="268" cy="150" r="9" fill="#3E6343" opacity="0.8"/>
      <circle cx="205" cy="155" r="7" fill="#D9822B" opacity="0.8"/>
      <circle cx="242" cy="105" r="6" fill="#3E6343" opacity="0.85"/>
      <!-- Peanuts / Sev lines -->
      <ellipse cx="222" cy="134" rx="6" ry="4" fill="#9C5A25"/>
      <ellipse cx="258" cy="132" rx="6" ry="4" fill="#9C5A25"/>
      <path d="M210 140 Q240 125 270 142" stroke="#F3C64F" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M220 125 Q245 112 265 128" stroke="#F3C64F" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `;
  }

  return `
    <svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${dishName}">
      <defs>
        <linearGradient id="bgGrad-${artType}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${p.bg1}"/>
          <stop offset="100%" stop-color="${p.bg2}"/>
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#bgGrad-${artType})"/>
      <!-- Subtle warm tabletop pattern -->
      <circle cx="50" cy="40" r="60" fill="#FFFFFF" opacity="0.22"/>
      <circle cx="430" cy="230" r="70" fill="${p.accent}" opacity="0.08"/>
      ${heroSvg}
    </svg>
  `;
};
