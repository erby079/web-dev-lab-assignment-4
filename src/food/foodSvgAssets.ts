export interface SvgAssetEntry {
  filename: string;
  alt: string;
  svg: string;
}

export const FOOD_SVG_ASSETS: Record<string, SvgAssetEntry> = {
  'hero-platter': {
    filename: 'hero-platter.svg',
    alt: 'Overhead culinary spread featuring wood-fired pizza, fresh greens, artisan bowls, and gourmet sides on a warm table',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 440" role="img" aria-label="Overhead culinary spread">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#292524"/>
      <stop offset="100%" stop-color="#1C1917"/>
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="#44403C" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#1C1917" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="640" height="440" rx="24" fill="url(#bg)"/>
  <rect width="640" height="440" rx="24" fill="url(#glow)"/>
  <!-- Subtle wood grain table lines -->
  <g stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="2">
    <line x1="0" y1="88" x2="640" y2="88"/>
    <line x1="0" y1="176" x2="640" y2="176"/>
    <line x1="0" y1="264" x2="640" y2="264"/>
    <line x1="0" y1="352" x2="640" y2="352"/>
  </g>
  <!-- Left bowl: Vibrant curry & rice -->
  <g transform="translate(135, 225)">
    <circle r="102" fill="#0C0A09" opacity="0.45" cy="8"/>
    <circle r="98" fill="#F5F5F4"/>
    <circle r="86" fill="#EA580C"/>
    <circle r="76" fill="#F97316"/>
    <circle cx="-20" cy="-16" r="14" fill="#FEF3C7"/>
    <circle cx="16" cy="-24" r="12" fill="#FEF3C7"/>
    <circle cx="24" cy="14" r="15" fill="#FEF3C7"/>
    <circle cx="-18" cy="22" r="13" fill="#FEF3C7"/>
    <circle cx="0" cy="0" r="11" fill="#FDE68A"/>
    <ellipse cx="-2" cy="-2" rx="18" ry="6" fill="#16A34A" transform="rotate(-25)"/>
    <ellipse cx="10" cy="6" rx="14" ry="5" fill="#15803D" transform="rotate(35)"/>
  </g>
  <!-- Center-right main plate: Wood-fired gourmet bowl -->
  <g transform="translate(365, 215)">
    <circle r="126" fill="#0C0A09" opacity="0.5" cy="10"/>
    <circle r="122" fill="#FAFAF9"/>
    <circle r="110" fill="#E7E5E4"/>
    <circle r="102" fill="#D97706"/>
    <circle r="88" fill="#DC2626"/>
    <!-- Mozzarella patches -->
    <circle cx="-36" cy="-22" r="20" fill="#FFFBEB"/>
    <circle cx="26" cy="-34" r="22" fill="#FFFBEB"/>
    <circle cx="38" cy="22" r="19" fill="#FFFBEB"/>
    <circle cx="-26" cy="36" r="21" fill="#FFFBEB"/>
    <circle cx="4" cy="2" r="18" fill="#FFFBEB"/>
    <!-- Basil leaves -->
    <ellipse cx="-32" cy="-20" rx="12" ry="6" fill="#15803D" transform="rotate(-30 -32 -20)"/>
    <ellipse cx="28" cy="-30" rx="13" ry="6" fill="#16A34A" transform="rotate(20 28 -30)"/>
    <ellipse cx="36" cy="22" rx="11" ry="5" fill="#15803D" transform="rotate(-15 36 22)"/>
    <ellipse cx="-24" cy="36" rx="12" ry="5" fill="#16A34A" transform="rotate(40 -24 36)"/>
    <ellipse cx="4" cy="2" rx="11" ry="5" fill="#15803D" transform="rotate(-40 4 2)"/>
    <!-- Slice lines -->
    <g stroke="#991B1B" stroke-opacity="0.25" stroke-width="2">
      <line x1="-88" y1="0" x2="88" y2="0"/>
      <line x1="0" y1="-88" x2="0" y2="88"/>
      <line x1="-62" y1="-62" x2="62" y2="62"/>
      <line x1="62" y1="-62" x2="-62" y2="62"/>
    </g>
  </g>
  <!-- Top right side plate: Sushi trio -->
  <g transform="translate(538, 118)">
    <rect x="-66" y="-44" width="132" height="100" rx="14" fill="#0C0A09" opacity="0.4"/>
    <rect x="-66" y="-50" width="132" height="100" rx="14" fill="#27272A" stroke="#52525B" stroke-width="2"/>
    <g transform="translate(-32, 0)">
      <circle r="21" fill="#18181B"/>
      <circle r="17" fill="#FAFAF9"/>
      <circle r="9" fill="#FB7185"/>
      <circle cx="4" cy="-3" r="4" fill="#4ADE80"/>
    </g>
    <g transform="translate(18, -16)">
      <circle r="18" fill="#18181B"/>
      <circle r="14" fill="#FAFAF9"/>
      <circle r="7" fill="#F97316"/>
    </g>
    <g transform="translate(22, 22)">
      <circle r="18" fill="#18181B"/>
      <circle r="14" fill="#FAFAF9"/>
      <circle r="7" fill="#FACC15"/>
    </g>
  </g>
  <!-- Bottom right ramekin: Dipping sauce -->
  <g transform="translate(540, 326)">
    <circle r="44" fill="#0C0A09" opacity="0.4" cy="6"/>
    <circle r="42" fill="#F5F5F4"/>
    <circle r="33" fill="#B91C1C"/>
    <circle cx="-6" cy="-6" r="6" fill="#FCA5A5" opacity="0.35"/>
  </g>
  <!-- Fresh herbs garnish accent -->
  <g transform="translate(226, 78)">
    <circle r="34" fill="#F5F5F4"/>
    <circle r="27" fill="#14532D"/>
    <circle cx="-6" cy="-4" r="9" fill="#22C55E"/>
    <circle cx="8" cy="6" r="8" fill="#4ADE80"/>
    <circle cx="6" cy="-8" r="6" fill="#16A34A"/>
  </g>
</svg>`,
  },
  'pizza-palace': {
    filename: 'pizza-palace.svg',
    alt: 'Wood-fired Margherita pizza with melted mozzarella and fresh basil leaves',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Wood-fired Margherita pizza">
  <rect width="480" height="320" fill="#FFF7ED"/>
  <circle cx="240" cy="166" r="118" fill="#7C2D12" opacity="0.12"/>
  <circle cx="240" cy="160" r="114" fill="#D97706"/>
  <circle cx="240" cy="160" r="102" fill="#F59E0B"/>
  <circle cx="240" cy="160" r="92" fill="#DC2626"/>
  <circle cx="198" cy="134" r="22" fill="#FFFBEB"/>
  <circle cx="272" cy="126" r="24" fill="#FFFBEB"/>
  <circle cx="282" cy="192" r="21" fill="#FFFBEB"/>
  <circle cx="204" cy="196" r="23" fill="#FFFBEB"/>
  <circle cx="240" cy="160" r="19" fill="#FFFBEB"/>
  <ellipse cx="198" cy="134" rx="13" ry="6" fill="#15803D" transform="rotate(-25 198 134)"/>
  <ellipse cx="274" cy="128" rx="13" ry="6" fill="#16A34A" transform="rotate(20 274 128)"/>
  <ellipse cx="282" cy="190" rx="12" ry="5" fill="#15803D" transform="rotate(-15 282 190)"/>
  <ellipse cx="204" cy="196" rx="12" ry="5" fill="#16A34A" transform="rotate(30 204 196)"/>
  <ellipse cx="240" cy="160" rx="11" ry="5" fill="#15803D" transform="rotate(-40 240 160)"/>
  <g stroke="#7F1D1D" stroke-opacity="0.2" stroke-width="2">
    <line x1="148" y1="160" x2="332" y2="160"/>
    <line x1="240" y1="68" x2="240" y2="252"/>
    <line x1="175" y1="95" x2="305" y2="225"/>
    <line x1="305" y1="95" x2="175" y2="225"/>
  </g>
</svg>`,
  },
  'burger-hub': {
    filename: 'burger-hub.svg',
    alt: 'Double smash burger with melted cheddar, crisp lettuce, and toasted sesame brioche bun',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Gourmet double smash burger">
  <rect width="480" height="320" fill="#FEF2F2"/>
  <ellipse cx="240" cy="248" rx="122" ry="18" fill="#18181B" opacity="0.12"/>
  <!-- Bottom bun -->
  <rect x="134" y="210" width="212" height="32" rx="14" fill="#D97706"/>
  <!-- Patty 2 -->
  <rect x="128" y="184" width="224" height="28" rx="12" fill="#572617"/>
  <!-- Cheddar melt -->
  <path d="M132 184 L348 184 L334 202 L292 192 L244 208 L192 192 L152 204 Z" fill="#FACC15"/>
  <!-- Patty 1 -->
  <rect x="130" y="158" width="220" height="26" rx="12" fill="#451A03"/>
  <!-- Tomato slices -->
  <rect x="142" y="144" width="196" height="14" rx="7" fill="#DC2626"/>
  <!-- Lettuce wave -->
  <path d="M126 144 Q152 128 178 142 T230 140 T282 142 T334 140 T354 144 L348 152 L132 152 Z" fill="#16A34A"/>
  <!-- Top brioche dome -->
  <path d="M134 138 C134 78 346 78 346 138 Z" fill="#EA580C"/>
  <path d="M142 134 C146 86 334 86 338 134 Z" fill="#F59E0B"/>
  <!-- Sesame seeds -->
  <g fill="#FEF3C7">
    <ellipse cx="196" cy="108" rx="6" ry="3" transform="rotate(-18 196 108)"/>
    <ellipse cx="232" cy="96" rx="6" ry="3" transform="rotate(8 232 96)"/>
    <ellipse cx="268" cy="104" rx="6" ry="3" transform="rotate(22 268 104)"/>
    <ellipse cx="216" cy="120" rx="6" ry="3" transform="rotate(-8 216 120)"/>
    <ellipse cx="256" cy="120" rx="6" ry="3" transform="rotate(14 256 120)"/>
    <ellipse cx="294" cy="118" rx="5" ry="2.5" transform="rotate(28 294 118)"/>
  </g>
</svg>`,
  },
  'sushi-world': {
    filename: 'sushi-world.svg',
    alt: 'Fresh Japanese sushi platter on slate board with maki rolls and pickled ginger',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Fresh sushi platter">
  <rect width="480" height="320" fill="#F8FAFC"/>
  <!-- Slate serving board -->
  <rect x="68" y="64" width="344" height="196" rx="18" fill="#1E293B"/>
  <rect x="78" y="74" width="324" height="176" rx="12" fill="#0F172A"/>
  <!-- Roll 1 -->
  <g transform="translate(152, 146)">
    <circle r="38" fill="#18181B"/>
    <circle r="32" fill="#F8FAFC"/>
    <circle r="16" fill="#FB7185"/>
    <circle cx="8" cy="-5" r="7" fill="#4ADE80"/>
  </g>
  <!-- Roll 2 -->
  <g transform="translate(240, 146)">
    <circle r="38" fill="#18181B"/>
    <circle r="32" fill="#F8FAFC"/>
    <circle r="16" fill="#F97316"/>
    <circle cx="-7" cy="6" r="7" fill="#FACC15"/>
  </g>
  <!-- Roll 3 -->
  <g transform="translate(328, 146)">
    <circle r="38" fill="#18181B"/>
    <circle r="32" fill="#F8FAFC"/>
    <circle r="16" fill="#FB7185"/>
    <circle cx="6" cy="6" r="7" fill="#4ADE80"/>
  </g>
  <!-- Soy sauce dish & wasabi -->
  <rect x="148" y="202" width="112" height="28" rx="14" fill="#334155"/>
  <rect x="156" y="208" width="96" height="16" rx="8" fill="#451A03"/>
  <circle cx="302" cy="216" r="14" fill="#84CC16"/>
  <circle cx="340" cy="216" r="14" fill="#FDA4AF"/>
</svg>`,
  },
  'spice-route': {
    filename: 'spice-route.svg',
    alt: 'Rich Indian curry bowl with paneer tikka, cilantro garnish, and warm garlic naan',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Indian curry bowl and garlic naan">
  <rect width="480" height="320" fill="#FFFBEB"/>
  <!-- Copper handi bowl -->
  <circle cx="204" cy="166" r="102" fill="#9A3412" opacity="0.16"/>
  <circle cx="204" cy="160" r="98" fill="#B45309"/>
  <circle cx="204" cy="160" r="88" fill="#EA580C"/>
  <circle cx="204" cy="160" r="78" fill="#F97316"/>
  <!-- Paneer cubes -->
  <rect x="166" y="124" width="26" height="22" rx="5" fill="#FEF3C7" transform="rotate(-12 179 135)"/>
  <rect x="216" y="118" width="24" height="22" rx="5" fill="#FEF3C7" transform="rotate(14 228 129)"/>
  <rect x="182" y="168" width="26" height="22" rx="5" fill="#FEF3C7" transform="rotate(8 195 179)"/>
  <rect x="224" y="162" width="24" height="22" rx="5" fill="#FEF3C7" transform="rotate(-16 236 173)"/>
  <!-- Cream swirl & coriander -->
  <path d="M168 158 Q204 128 240 158 T204 192" fill="none" stroke="#FFFBEB" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
  <ellipse cx="204" cy="156" rx="14" ry="6" fill="#15803D" transform="rotate(-20 204 156)"/>
  <ellipse cx="212" cy="162" rx="11" ry="5" fill="#16A34A" transform="rotate(30 212 162)"/>
  <!-- Garlic naan wedge -->
  <path d="M312 110 C370 96 410 154 392 214 C374 248 318 246 306 204 C298 172 292 126 312 110 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
  <circle cx="348" cy="152" r="8" fill="#B45309" opacity="0.4"/>
  <circle cx="364" cy="192" r="10" fill="#B45309" opacity="0.35"/>
  <circle cx="332" cy="184" r="6" fill="#15803D"/>
  <circle cx="356" cy="166" r="5" fill="#16A34A"/>
</svg>`,
  },
  'wok-roll': {
    filename: 'wok-roll.svg',
    alt: 'Steaming bowl of Sichuan wok-tossed noodles with crisp vegetables and chopsticks',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Wok-tossed noodles bowl">
  <rect width="480" height="320" fill="#FEF2F2"/>
  <circle cx="240" cy="168" r="104" fill="#18181B" opacity="0.12"/>
  <circle cx="240" cy="162" r="98" fill="#18181B"/>
  <circle cx="240" cy="162" r="86" fill="#991B1B"/>
  <circle cx="240" cy="162" r="78" fill="#FDE68A"/>
  <!-- Noodle strands -->
  <g fill="none" stroke="#D97706" stroke-width="5" stroke-linecap="round">
    <path d="M180 144 Q210 120 240 146 T300 144"/>
    <path d="M174 166 Q208 142 242 168 T306 164"/>
    <path d="M184 188 Q216 166 248 190 T296 186"/>
  </g>
  <!-- Peppers & scallions -->
  <circle cx="204" cy="148" r="8" fill="#DC2626"/>
  <circle cx="272" cy="154" r="8" fill="#16A34A"/>
  <circle cx="236" cy="184" r="7" fill="#DC2626"/>
  <circle cx="256" cy="134" r="7" fill="#22C55E"/>
  <!-- Chopsticks -->
  <line x1="256" y1="158" x2="412" y2="82" stroke="#78350F" stroke-width="7" stroke-linecap="round"/>
  <line x1="264" y1="176" x2="420" y2="112" stroke="#92400E" stroke-width="7" stroke-linecap="round"/>
</svg>`,
  },
  'sweet-cravings': {
    filename: 'sweet-cravings.svg',
    alt: 'Artisan Belgian dark chocolate ganache tart topped with berries and mint',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" role="img" aria-label="Belgian dark chocolate tart">
  <rect width="480" height="320" fill="#FDF2F8"/>
  <circle cx="240" cy="168" r="106" fill="#831843" opacity="0.1"/>
  <circle cx="240" cy="160" r="102" fill="#FFFFFF"/>
  <circle cx="240" cy="160" r="78" fill="#D97706"/>
  <circle cx="240" cy="160" r="68" fill="#451A03"/>
  <circle cx="240" cy="160" r="58" fill="#290F02"/>
  <!-- Gloss highlight -->
  <path d="M204 128 A48 48 0 0 1 268 122" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="6" stroke-linecap="round"/>
  <!-- Berries & mint -->
  <circle cx="228" cy="158" r="15" fill="#E11D48"/>
  <circle cx="254" cy="166" r="14" fill="#BE123C"/>
  <circle cx="242" cy="144" r="11" fill="#312E81"/>
  <ellipse cx="264" cy="144" rx="13" ry="6" fill="#16A34A" transform="rotate(-30 264 144)"/>
</svg>`,
  },
};

export function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
