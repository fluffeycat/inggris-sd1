/**
 * Cute Kawaii Storybook SVG Art Library for "My Fun English Adventure" (Kelas 1 SD)
 * Every icon & scene is crisp, colorful, adorable, and print-friendly.
 */

const CuteSVG = (() => {
  const kawaiiFace = (cx = 50, cy = 54, scale = 1, mood = 'happy') => {
    const s = scale;
    const eyeY = cy - 4 * s;
    const eyeDX = 10 * s;
    const cheekY = cy + 2 * s;
    const cheekDX = 15 * s;
    let mouth = `<path d="M ${cx - 6*s} ${cy + 2*s} Q ${cx} ${cy + 9*s} ${cx + 6*s} ${cy + 2*s}" fill="none" stroke="#3b2820" stroke-width="${2.4*s}" stroke-linecap="round"/>`;
    if (mood === 'sad') {
      mouth = `<path d="M ${cx - 6*s} ${cy + 7*s} Q ${cx} ${cy + 1*s} ${cx + 6*s} ${cy + 7*s}" fill="none" stroke="#3b2820" stroke-width="${2.4*s}" stroke-linecap="round"/>`;
    } else if (mood === 'wow') {
      mouth = `<ellipse cx="${cx}" cy="${cy + 5*s}" rx="${4*s}" ry="${5*s}" fill="#3b2820"/>`;
    }
    return `
      <circle cx="${cx - eyeDX}" cy="${eyeY}" r="${3.4*s}" fill="#3b2820"/>
      <circle cx="${cx - eyeDX - 1*s}" cy="${eyeY - 1.2*s}" r="${1.2*s}" fill="#fff"/>
      <circle cx="${cx + eyeDX}" cy="${eyeY}" r="${3.4*s}" fill="#3b2820"/>
      <circle cx="${cx + eyeDX - 1*s}" cy="${eyeY - 1.2*s}" r="${1.2*s}" fill="#fff"/>
      <ellipse cx="${cx - cheekDX}" cy="${cheekY}" rx="${4*s}" ry="${2.4*s}" fill="#ff8fab" opacity="0.65"/>
      <ellipse cx="${cx + cheekDX}" cy="${cheekY}" rx="${4*s}" ry="${2.4*s}" fill="#ff8fab" opacity="0.65"/>
      ${mouth}
    `;
  };

  const icons = {
    // === BAB 1: GREETINGS ===
    sun_morning: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e0f7ff"/>
        <path d="M0 78 Q50 62 100 78 L100 100 L0 100 Z" fill="#8ce99a"/>
        <g stroke="#ffb703" stroke-width="4.5" stroke-linecap="round">
          <line x1="50" y1="10" x2="50" y2="18"/><line x1="50" y1="68" x2="50" y2="75"/>
          <line x1="18" y1="43" x2="26" y2="43"/><line x1="74" y1="43" x2="82" y2="43"/>
          <line x1="27" y1="20" x2="33" y2="26"/><line x1="67" y1="26" x2="73" y2="20"/>
        </g>
        <circle cx="50" cy="43" r="20" fill="#ffd43b" stroke="#f59f00" stroke-width="2.5"/>
        ${kawaiiFace(50, 44, 0.72)}
      </svg>`,

    sun_afternoon: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff3bf"/>
        <circle cx="50" cy="46" r="24" fill="#ff922b" stroke="#e8590c" stroke-width="2.5"/>
        <path d="M12 78 Q30 68 48 78 T88 78" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.9"/>
        ${kawaiiFace(50, 47, 0.8)}
      </svg>`,

    sunset_evening: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ffc9c9"/>
        <rect y="58" width="100" height="42" rx="10" fill="#748ffc" opacity="0.55"/>
        <circle cx="50" cy="56" r="22" fill="#ff6b6b" stroke="#f03e3e" stroke-width="2"/>
        ${kawaiiFace(50, 54, 0.72)}
        <rect y="68" width="100" height="32" fill="#5c7cfa" opacity="0.7"/>
      </svg>`,

    moon_night: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#2b2d5c"/>
        <circle cx="22" cy="24" r="3" fill="#ffe066"/>
        <circle cx="80" cy="22" r="2.5" fill="#ffe066"/>
        <circle cx="76" cy="70" r="3" fill="#ffe066"/>
        <circle cx="24" cy="74" r="2" fill="#ffe066"/>
        <path d="M58 22 A28 28 0 1 0 76 68 A22 22 0 1 1 58 22 Z" fill="#ffe066" stroke="#fab005" stroke-width="2"/>
        <circle cx="42" cy="48" r="2.6" fill="#3b2820"/>
        <circle cx="52" cy="52" r="2.6" fill="#3b2820"/>
        <path d="M43 58 Q47 62 51 59" fill="none" stroke="#3b2820" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

    wave_hello: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <circle cx="50" cy="52" r="28" fill="#ffd8a8" stroke="#e8a87c" stroke-width="2.5"/>
        <path d="M24 44 Q32 22 50 22 Q68 22 76 44 Q64 34 50 36 Q36 34 24 44 Z" fill="#493129"/>
        ${kawaiiFace(50, 54, 0.9)}
        <circle cx="82" cy="42" r="9" fill="#ffd8a8" stroke="#e8a87c" stroke-width="2"/>
        <path d="M76 26 Q85 20 91 28" fill="none" stroke="#339af0" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    bye_hand: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <path d="M36 74 L36 40 Q36 34 41 34 Q46 34 46 40 L46 52 L48 30 Q48 24 53 24 Q58 24 58 30 L58 50 L60 32 Q60 27 65 27 Q70 27 70 32 L70 55 L74 44 Q78 40 82 44 Q85 48 80 54 L70 76 Q64 86 50 86 Q36 86 36 74 Z" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.5"/>
        <path d="M22 36 Q16 26 24 18" fill="none" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M78 24 Q86 18 90 28" fill="none" stroke="#ff6b6b" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,

    // === BAB 2: INTRODUCING SELF ===
    kid_girl: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <circle cx="24" cy="44" r="11" fill="#493129"/>
        <circle cx="76" cy="44" r="11" fill="#493129"/>
        <circle cx="26" cy="36" r="4" fill="#ff6b6b"/>
        <circle cx="74" cy="36" r="4" fill="#ff6b6b"/>
        <path d="M28 88 Q50 74 72 88 L72 100 L28 100 Z" fill="#fa5252"/>
        <circle cx="50" cy="52" r="26" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <path d="M24 48 Q30 22 50 22 Q70 22 76 48 Q64 34 50 38 Q36 34 24 48 Z" fill="#493129"/>
        ${kawaiiFace(50, 56, 0.85)}
      </svg>`,

    kid_boy: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <path d="M28 88 Q50 74 72 88 L72 100 L28 100 Z" fill="#339af0"/>
        <circle cx="50" cy="52" r="26" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <path d="M24 46 Q28 20 52 20 Q74 20 76 46 Q66 36 52 34 Q36 34 24 46 Z" fill="#3b2820"/>
        ${kawaiiFace(50, 56, 0.85)}
      </svg>`,

    name_card: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <rect x="14" y="24" width="72" height="54" rx="12" fill="#fff" stroke="#7950f2" stroke-width="3.5"/>
        <rect x="14" y="24" width="72" height="18" rx="10" fill="#7950f2"/>
        <circle cx="32" cy="58" r="10" fill="#ffd8a8"/>
        <rect x="48" y="51" width="28" height="6" rx="3" fill="#b197fc"/>
        <rect x="48" y="62" width="20" height="6" rx="3" fill="#d0bfff"/>
      </svg>`,

    birthday_cake: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff9db"/>
        <rect x="22" y="48" width="56" height="34" rx="8" fill="#ff8787" stroke="#fa5252" stroke-width="2.5"/>
        <path d="M22 56 Q31 64 40 56 Q50 64 60 56 Q69 64 78 56 L78 48 L22 48 Z" fill="#fff"/>
        <rect x="46" y="28" width="8" height="20" rx="3" fill="#4dabf7"/>
        <path d="M50 14 Q57 22 50 28 Q43 22 50 14 Z" fill="#ffd43b" stroke="#f59f00" stroke-width="1.5"/>
        ${kawaiiFace(50, 68, 0.65)}
      </svg>`,

    school_house: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e6fcf5"/>
        <polygon points="50,16 16,44 84,44" fill="#ff6b6b" stroke="#e03131" stroke-width="2.5"/>
        <rect x="24" y="44" width="52" height="40" rx="4" fill="#fff3bf" stroke="#f08c00" stroke-width="2.5"/>
        <rect x="42" y="58" width="16" height="26" rx="3" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="2"/>
        <circle cx="50" cy="34" r="5" fill="#ffd43b"/>
      </svg>`,

    // === BAB 3: NUMBERS ===
    numberBadge: (num, bg = '#ff6b6b') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="24" fill="${bg}"/>
        <circle cx="50" cy="50" r="38" fill="#ffffff" opacity="0.22"/>
        <text x="50" y="67" text-anchor="middle" font-family="Fredoka, Comic Sans MS, sans-serif" font-size="52" font-weight="700" fill="#ffffff" stroke="rgba(0,0,0,0.12)" stroke-width="2">${num}</text>
      </svg>`,

    star_item: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <polygon points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36" fill="#ffd43b" stroke="#f59f00" stroke-width="3" stroke-linejoin="round"/>
        ${kawaiiFace(50, 54, 0.7)}
      </svg>`,

    // === BAB 4: COLOURS ===
    colorBlob: (hex, strokeHex = '#333') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <path d="M50 12 C74 12 88 32 86 55 C84 78 68 90 48 88 C26 86 12 72 14 50 C16 26 30 12 50 12 Z" fill="${hex}" stroke="${strokeHex}" stroke-width="3"/>
        <ellipse cx="34" cy="30" rx="8" ry="5" fill="#fff" opacity="0.45" transform="rotate(-25 34 30)"/>
        ${kawaiiFace(50, 55, 0.8)}
      </svg>`,

    // === BAB 5: SHAPES ===
    shape_circle: (fill = '#ff6b6b') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <circle cx="50" cy="50" r="38" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
        ${kawaiiFace(50, 52, 0.85)}
      </svg>`,

    shape_square: (fill = '#4dabf7') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect x="14" y="14" width="72" height="72" rx="12" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
        ${kawaiiFace(50, 52, 0.85)}
      </svg>`,

    shape_triangle: (fill = '#51cf66') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <polygon points="50,12 88,84 12,84" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3" stroke-linejoin="round"/>
        ${kawaiiFace(50, 62, 0.75)}
      </svg>`,

    shape_rectangle: (fill = '#ffa94d') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect x="8" y="24" width="84" height="52" rx="10" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
        ${kawaiiFace(50, 52, 0.82)}
      </svg>`,

    shape_star: (fill = '#ffd43b') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <polygon points="50,8 62,36 92,38 69,58 76,88 50,72 24,88 31,58 8,38 38,36" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3" stroke-linejoin="round"/>
        ${kawaiiFace(50, 54, 0.72)}
      </svg>`,

    shape_heart: (fill = '#f06595') => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <path d="M50 86 C20 66 10 46 14 30 C18 16 34 12 46 24 L50 28 L54 24 C66 12 82 16 86 30 C90 46 80 66 50 86 Z" fill="${fill}" stroke="rgba(0,0,0,0.18)" stroke-width="3"/>
        ${kawaiiFace(50, 48, 0.72)}
      </svg>`,

    // === BAB 6: THINGS AROUND ===
    thing_book: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <rect x="20" y="18" width="60" height="66" rx="8" fill="#339af0" stroke="#1864ab" stroke-width="3"/>
        <rect x="26" y="18" width="8" height="66" fill="#1c7ed6"/>
        <rect x="40" y="30" width="30" height="12" rx="4" fill="#fff"/>
        ${kawaiiFace(54, 62, 0.65)}
      </svg>`,

    thing_pencil: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff9db"/>
        <g transform="rotate(-35 50 50)">
          <rect x="38" y="16" width="24" height="54" rx="4" fill="#ffd43b" stroke="#e67700" stroke-width="2.5"/>
          <rect x="38" y="12" width="24" height="12" rx="4" fill="#ff8787" stroke="#c92a2a" stroke-width="2"/>
          <polygon points="38,70 62,70 50,90" fill="#ffd8a8" stroke="#e67700" stroke-width="2"/>
          <polygon points="46,83 54,83 50,90" fill="#343a40"/>
          ${kawaiiFace(50, 46, 0.52)}
        </g>
      </svg>`,

    thing_bag: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <path d="M36 28 Q50 10 64 28" fill="none" stroke="#e03131" stroke-width="6" stroke-linecap="round"/>
        <rect x="20" y="26" width="60" height="58" rx="18" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3"/>
        <rect x="30" y="54" width="40" height="22" rx="8" fill="#ffc9c9" stroke="#c92a2a" stroke-width="2"/>
        ${kawaiiFace(50, 42, 0.72)}
      </svg>`,

    thing_eraser: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <g transform="rotate(-15 50 50)">
          <rect x="18" y="32" width="64" height="36" rx="10" fill="#faa2c1" stroke="#c2255c" stroke-width="2.5"/>
          <rect x="52" y="32" width="30" height="36" rx="8" fill="#74c0fc" stroke="#1864ab" stroke-width="2.5"/>
          ${kawaiiFace(38, 52, 0.58)}
        </g>
      </svg>`,

    thing_ruler: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ebfbee"/>
        <g transform="rotate(-28 50 50)">
          <rect x="12" y="36" width="76" height="28" rx="6" fill="#ffe066" stroke="#d9480f" stroke-width="2.5"/>
          <line x1="24" y1="36" x2="24" y2="46" stroke="#d9480f" stroke-width="2.5"/>
          <line x1="36" y1="36" x2="36" y2="43" stroke="#d9480f" stroke-width="2.5"/>
          <line x1="48" y1="36" x2="48" y2="46" stroke="#d9480f" stroke-width="2.5"/>
          <line x1="60" y1="36" x2="60" y2="43" stroke="#d9480f" stroke-width="2.5"/>
          <line x1="72" y1="36" x2="72" y2="46" stroke="#d9480f" stroke-width="2.5"/>
          ${kawaiiFace(50, 54, 0.45)}
        </g>
      </svg>`,

    thing_chair: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff4e6"/>
        <rect x="28" y="18" width="44" height="30" rx="8" fill="#d9822b" stroke="#8d4e15" stroke-width="2.5"/>
        <rect x="24" y="52" width="52" height="12" rx="5" fill="#f0a24b" stroke="#8d4e15" stroke-width="2.5"/>
        <rect x="28" y="64" width="8" height="24" rx="3" fill="#8d4e15"/>
        <rect x="64" y="64" width="8" height="24" rx="3" fill="#8d4e15"/>
        ${kawaiiFace(50, 34, 0.58)}
      </svg>`,

    // === BAB 7: ANIMALS ===
    animal_cat: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff4e6"/>
        <polygon points="24,42 20,16 42,30" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
        <polygon points="76,42 80,16 58,30" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
        <circle cx="50" cy="56" r="28" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
        <line x1="16" y1="54" x2="30" y2="56" stroke="#8d4e15" stroke-width="2"/>
        <line x1="16" y1="62" x2="30" y2="60" stroke="#8d4e15" stroke-width="2"/>
        <line x1="70" y1="56" x2="84" y2="54" stroke="#8d4e15" stroke-width="2"/>
        <line x1="70" y1="60" x2="84" y2="62" stroke="#8d4e15" stroke-width="2"/>
        ${kawaiiFace(50, 58, 0.85)}
      </svg>`,

    animal_dog: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <ellipse cx="22" cy="52" rx="11" ry="20" fill="#a67c52" stroke="#6b4423" stroke-width="2.5"/>
        <ellipse cx="78" cy="52" rx="11" ry="20" fill="#a67c52" stroke="#6b4423" stroke-width="2.5"/>
        <circle cx="50" cy="54" r="28" fill="#d4a373" stroke="#6b4423" stroke-width="2.5"/>
        <ellipse cx="50" cy="60" rx="12" ry="9" fill="#fff3e0"/>
        <ellipse cx="50" cy="56" rx="4.5" ry="3.2" fill="#3b2820"/>
        ${kawaiiFace(50, 56, 0.82)}
      </svg>`,

    animal_duck: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e3fafc"/>
        <circle cx="50" cy="54" r="28" fill="#ffe066" stroke="#f08c00" stroke-width="2.5"/>
        <path d="M44 26 Q50 14 58 26" fill="none" stroke="#f08c00" stroke-width="4" stroke-linecap="round"/>
        <circle cx="38" cy="48" r="3.5" fill="#3b2820"/>
        <circle cx="62" cy="48" r="3.5" fill="#3b2820"/>
        <ellipse cx="50" cy="58" rx="11" ry="6" fill="#ff922b" stroke="#d9480f" stroke-width="2"/>
      </svg>`,

    animal_rabbit: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <ellipse cx="36" cy="26" rx="9" ry="22" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/>
        <ellipse cx="36" cy="26" rx="4.5" ry="14" fill="#ffc9c9"/>
        <ellipse cx="64" cy="26" rx="9" ry="22" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/>
        <ellipse cx="64" cy="26" rx="4.5" ry="14" fill="#ffc9c9"/>
        <circle cx="50" cy="60" r="26" fill="#fff" stroke="#adb5bd" stroke-width="2.5"/>
        ${kawaiiFace(50, 62, 0.82)}
      </svg>`,

    animal_bird: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ebfbee"/>
        <ellipse cx="22" cy="58" rx="12" ry="8" fill="#339af0"/>
        <ellipse cx="78" cy="58" rx="12" ry="8" fill="#339af0"/>
        <circle cx="50" cy="54" r="26" fill="#4dabf7" stroke="#1864ab" stroke-width="2.5"/>
        <circle cx="40" cy="48" r="3.5" fill="#3b2820"/>
        <circle cx="60" cy="48" r="3.5" fill="#3b2820"/>
        <polygon points="44,54 56,54 50,64" fill="#ffd43b" stroke="#e67700" stroke-width="1.8"/>
      </svg>`,

    animal_fish: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#d0ebff"/>
        <polygon points="72,50 92,32 92,68" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
        <ellipse cx="46" cy="50" rx="30" ry="22" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.5"/>
        <circle cx="34" cy="46" r="4" fill="#fff"/>
        <circle cx="33" cy="46" r="2.2" fill="#3b2820"/>
        <path d="M24 56 Q30 61 36 56" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    animal_cow: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ebfbee"/>
        <ellipse cx="22" cy="40" rx="10" ry="6" fill="#343a40"/>
        <ellipse cx="78" cy="40" rx="10" ry="6" fill="#343a40"/>
        <circle cx="50" cy="54" r="27" fill="#fff" stroke="#495057" stroke-width="2.5"/>
        <circle cx="62" cy="40" r="8" fill="#343a40"/>
        <ellipse cx="50" cy="64" rx="17" ry="11" fill="#ffc9c9" stroke="#e64980" stroke-width="2"/>
        <circle cx="44" cy="63" r="2" fill="#862e9c"/>
        <circle cx="56" cy="63" r="2" fill="#862e9c"/>
        <circle cx="39" cy="48" r="3.4" fill="#3b2820"/>
        <circle cx="61" cy="48" r="3.4" fill="#3b2820"/>
      </svg>`,

    animal_elephant: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <circle cx="22" cy="52" r="18" fill="#adb5bd" stroke="#495057" stroke-width="2.5"/>
        <circle cx="78" cy="52" r="18" fill="#adb5bd" stroke="#495057" stroke-width="2.5"/>
        <circle cx="50" cy="52" r="25" fill="#ced4da" stroke="#495057" stroke-width="2.5"/>
        <path d="M45 56 Q45 78 58 78" fill="none" stroke="#868e96" stroke-width="10" stroke-linecap="round"/>
        <circle cx="40" cy="46" r="3.4" fill="#3b2820"/>
        <circle cx="60" cy="46" r="3.4" fill="#3b2820"/>
      </svg>`,

    // === BAB 8: DESCRIBE FRIENDS ===
    desc_tall: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <rect x="40" y="42" width="20" height="44" rx="8" fill="#339af0"/>
        <circle cx="50" cy="26" r="15" fill="#ffd8a8" stroke="#e09f70" stroke-width="2"/>
        ${kawaiiFace(50, 27, 0.52)}
        <path d="M80 80 L80 20 M74 28 L80 20 L86 28" fill="none" stroke="#2b8a3e" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,

    desc_short: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff4e6"/>
        <rect x="40" y="66" width="20" height="20" rx="7" fill="#ff922b"/>
        <circle cx="50" cy="52" r="15" fill="#ffd8a8" stroke="#e09f70" stroke-width="2"/>
        ${kawaiiFace(50, 53, 0.52)}
        <path d="M80 44 L80 82 M74 74 L80 82 L86 74" fill="none" stroke="#e03131" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,

    desc_happy: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff9db"/>
        <circle cx="50" cy="50" r="34" fill="#ffd43b" stroke="#f08c00" stroke-width="3"/>
        ${kawaiiFace(50, 52, 1.05, 'happy')}
      </svg>`,

    desc_sad: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <circle cx="50" cy="50" r="34" fill="#74c0fc" stroke="#1c7ed6" stroke-width="3"/>
        ${kawaiiFace(50, 52, 1.05, 'sad')}
        <path d="M36 56 Q33 64 36 67 Q39 64 36 56 Z" fill="#fff"/>
      </svg>`,

    desc_curly: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <circle cx="28" cy="36" r="12" fill="#3b2820"/><circle cx="72" cy="36" r="12" fill="#3b2820"/>
        <circle cx="38" cy="24" r="12" fill="#3b2820"/><circle cx="62" cy="24" r="12" fill="#3b2820"/>
        <circle cx="50" cy="22" r="12" fill="#3b2820"/>
        <circle cx="24" cy="52" r="10" fill="#3b2820"/><circle cx="76" cy="52" r="10" fill="#3b2820"/>
        <circle cx="50" cy="54" r="24" fill="#ffd8a8" stroke="#e09f70" stroke-width="2"/>
        ${kawaiiFace(50, 56, 0.8)}
      </svg>`,

    desc_glasses: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e6fcf5"/>
        <circle cx="50" cy="52" r="27" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <circle cx="38" cy="48" r="10" fill="#fff" opacity="0.5" stroke="#1971c2" stroke-width="3.2"/>
        <circle cx="62" cy="48" r="10" fill="#fff" opacity="0.5" stroke="#1971c2" stroke-width="3.2"/>
        <line x1="48" y1="48" x2="52" y2="48" stroke="#1971c2" stroke-width="3.2"/>
        ${kawaiiFace(50, 53, 0.78)}
      </svg>`,

    // === BAB 9: FAMILY ===
    fam_father: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e7f5ff"/>
        <path d="M24 90 Q50 74 76 90 L76 100 L24 100 Z" fill="#1c7ed6"/>
        <circle cx="50" cy="50" r="26" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <path d="M24 44 Q30 18 50 18 Q70 18 76 44 Q62 32 50 32 Q38 32 24 44 Z" fill="#343a40"/>
        <path d="M40 58 Q50 53 60 58" fill="none" stroke="#343a40" stroke-width="3.2" stroke-linecap="round"/>
        ${kawaiiFace(50, 52, 0.8)}
      </svg>`,

    fam_mother: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <path d="M22 90 Q50 72 78 90 L78 100 L22 100 Z" fill="#f06595"/>
        <ellipse cx="50" cy="52" rx="31" ry="30" fill="#493129"/>
        <circle cx="50" cy="52" r="24" fill="#ffd8a8" stroke="#e09f70" stroke-width="2"/>
        <path d="M26 46 Q40 28 74 44 Q64 26 50 26 Q34 26 26 46 Z" fill="#493129"/>
        ${kawaiiFace(50, 55, 0.8)}
      </svg>`,

    fam_brother: () => icons.kid_boy(),
    fam_sister: () => icons.kid_girl(),

    fam_grandpa: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ebfbee"/>
        <path d="M24 90 Q50 74 76 90 L76 100 L24 100 Z" fill="#2f9e44"/>
        <circle cx="50" cy="50" r="26" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <path d="M24 42 Q32 20 50 20 Q68 20 76 42 Q64 32 50 32 Q36 32 24 42 Z" fill="#ced4da"/>
        <circle cx="40" cy="48" r="8" fill="none" stroke="#495057" stroke-width="2.5"/>
        <circle cx="60" cy="48" r="8" fill="none" stroke="#495057" stroke-width="2.5"/>
        <line x1="48" y1="48" x2="52" y2="48" stroke="#495057" stroke-width="2.5"/>
        ${kawaiiFace(50, 52, 0.78)}
      </svg>`,

    fam_grandma: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <circle cx="50" cy="20" r="12" fill="#dee2e6" stroke="#adb5bd" stroke-width="2"/>
        <path d="M24 90 Q50 74 76 90 L76 100 L24 100 Z" fill="#9c36b5"/>
        <circle cx="50" cy="52" r="26" fill="#ffd8a8" stroke="#e09f70" stroke-width="2.2"/>
        <path d="M24 46 Q32 24 50 24 Q68 24 76 46 Q64 34 50 34 Q36 34 24 46 Z" fill="#dee2e6"/>
        ${kawaiiFace(50, 55, 0.8)}
      </svg>`,

    // === BAB 10: FRUITS ===
    fruit_apple: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff5f5"/>
        <path d="M50 26 Q54 14 64 14" fill="none" stroke="#795548" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="62" cy="22" rx="10" ry="5" fill="#51cf66" transform="rotate(-25 62 22)"/>
        <path d="M50 30 C30 22 16 40 20 62 C24 82 38 88 50 84 C62 88 76 82 80 62 C84 40 70 22 50 30 Z" fill="#ff595e" stroke="#c92a2a" stroke-width="2.5"/>
        ${kawaiiFace(50, 58, 0.82)}
      </svg>`,

    fruit_banana: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff9db"/>
        <path d="M22 68 Q46 92 78 58 Q86 44 76 24 Q72 48 48 56 Q30 62 22 68 Z" fill="#ffd43b" stroke="#e67700" stroke-width="3"/>
        <circle cx="54" cy="60" r="3" fill="#3b2820"/>
        <circle cx="66" cy="54" r="3" fill="#3b2820"/>
        <path d="M58 64 Q63 68 67 62" fill="none" stroke="#3b2820" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    fruit_orange: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff4e6"/>
        <ellipse cx="60" cy="20" rx="10" ry="5" fill="#40c057" transform="rotate(-20 60 20)"/>
        <circle cx="50" cy="56" r="31" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
        ${kawaiiFace(50, 58, 0.85)}
      </svg>`,

    fruit_mango: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#ebfbee"/>
        <ellipse cx="58" cy="20" rx="10" ry="5" fill="#40c057" transform="rotate(-25 58 20)"/>
        <path d="M52 24 C74 26 82 52 72 74 C64 88 42 88 30 76 C18 64 26 22 52 24 Z" fill="#fcc419" stroke="#e67700" stroke-width="2.5"/>
        ${kawaiiFace(50, 58, 0.8)}
      </svg>`,

    fruit_grapes: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#f3f0ff"/>
        <path d="M50 14 L50 28" stroke="#5c940d" stroke-width="4" stroke-linecap="round"/>
        <circle cx="38" cy="38" r="12" fill="#9c36b5" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="62" cy="38" r="12" fill="#9c36b5" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="32" cy="56" r="12" fill="#ae3ec9" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="50" cy="54" r="13" fill="#be4bdb" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="68" cy="56" r="12" fill="#ae3ec9" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="42" cy="72" r="11" fill="#9c36b5" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="58" cy="72" r="11" fill="#9c36b5" stroke="#5f3dc4" stroke-width="2"/>
        <circle cx="50" cy="82" r="10" fill="#862e9c" stroke="#5f3dc4" stroke-width="2"/>
        ${kawaiiFace(50, 55, 0.55)}
      </svg>`,

    fruit_watermelon: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#e6fcf5"/>
        <path d="M12 42 A38 38 0 0 0 88 42 Z" fill="#2b8a3e" stroke="#1b5e20" stroke-width="2.5"/>
        <path d="M18 42 A32 32 0 0 0 82 42 Z" fill="#ff6b6b"/>
        <circle cx="34" cy="52" r="2.2" fill="#212529"/>
        <circle cx="66" cy="52" r="2.2" fill="#212529"/>
        <circle cx="50" cy="64" r="2.2" fill="#212529"/>
        ${kawaiiFace(50, 52, 0.65)}
      </svg>`,

    fruit_strawberry: () => `
      <svg viewBox="0 0 100 100" class="cute-svg">
        <rect width="100" height="100" rx="22" fill="#fff0f6"/>
        <path d="M50 86 C26 74 20 46 28 32 C36 22 64 22 72 32 C80 46 74 74 50 86 Z" fill="#fa5252" stroke="#c92a2a" stroke-width="2.5"/>
        <polygon points="50,16 34,30 44,28 50,36 56,28 66,30" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
        ${kawaiiFace(50, 54, 0.72)}
      </svg>`
  };

  // Helper to embed a 100x100 cute icon cleanly inside a larger 800x420 SVG scene (with explicit width/height and transparent card bg)
  const embed = (svgStr, x, y, scale = 1) => {
    const cleaned = svgStr
      .replace('<svg viewBox="0 0 100 100" class="cute-svg">', '<svg width="100" height="100" viewBox="0 0 100 100">')
      .replace(/<rect width="100" height="100" rx="22" fill="[^"]*"\/>/, '');
    return `<g transform="translate(${x}, ${y}) scale(${scale})">${cleaned}</g>`;
  };

  // Rich 16:9 storybook SVG scenes for chapters without AI banners (fallback / guaranteed crisp art)
  const scenes = {
    bab6: () => `
      <svg viewBox="0 0 800 420" class="scene-svg">
        <defs>
          <linearGradient id="wall6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e7f5ff"/><stop offset="100%" stop-color="#fff9db"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#wall6)"/>
        <!-- Window -->
        <rect x="55" y="36" width="170" height="150" rx="16" fill="#a5d8ff" stroke="#fff" stroke-width="10"/>
        <circle cx="110" cy="90" r="28" fill="#ffd43b"/>
        <path d="M55 152 Q115 128 225 156 L225 186 L55 186 Z" fill="#8ce99a"/>
        <!-- Blackboard -->
        <rect x="275" y="34" width="465" height="165" rx="18" fill="#2b8a3e" stroke="#c07a3e" stroke-width="12"/>
        <text x="508" y="108" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="36" fill="#fff" opacity="0.95">MY CLASSROOM</text>
        <text x="508" y="152" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="22" fill="#ffe066">Book • Pencil • Bag • Ruler</text>
        <!-- Desk -->
        <rect x="60" y="295" width="680" height="34" rx="12" fill="#e89b48" stroke="#a65e1e" stroke-width="4"/>
        <rect x="105" y="329" width="32" height="86" rx="8" fill="#b86b24"/>
        <rect x="663" y="329" width="32" height="86" rx="8" fill="#b86b24"/>
        <!-- Cute Objects on Desk -->
        ${embed(icons.thing_bag(), 95, 195, 1.2)}
        ${embed(icons.thing_book(), 240, 200, 1.1)}
        ${embed(icons.thing_pencil(), 375, 200, 1.1)}
        ${embed(icons.thing_ruler(), 505, 205, 1.1)}
        ${embed(icons.thing_eraser(), 625, 210, 1.0)}
      </svg>`,

    bab7: () => `
      <svg viewBox="0 0 800 420" class="scene-svg">
        <defs>
          <linearGradient id="sky7" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#99e9f2"/><stop offset="100%" stop-color="#e3fafc"/>
          </linearGradient>
        </defs>
        <rect width="800" height="420" fill="url(#sky7)"/>
        <circle cx="705" cy="74" r="44" fill="#ffd43b"/>
        <!-- Clouds -->
        <ellipse cx="150" cy="75" rx="55" ry="26" fill="#fff"/>
        <ellipse cx="195" cy="68" rx="40" ry="22" fill="#fff"/>
        <ellipse cx="450" cy="62" rx="50" ry="22" fill="#fff"/>
        <!-- Rolling Green Hills -->
        <path d="M0 230 Q200 175 420 230 T800 215 L800 420 L0 420 Z" fill="#8ce99a"/>
        <path d="M0 295 Q260 255 520 305 T800 285 L800 420 L0 420 Z" fill="#51cf66"/>
        <!-- Pond -->
        <ellipse cx="645" cy="355" rx="120" ry="42" fill="#74c0fc" stroke="#a5d8ff" stroke-width="6"/>
        <!-- Cute Animals -->
        ${embed(icons.animal_cow(), 40, 205, 1.15)}
        ${embed(icons.animal_cat(), 175, 240, 1.05)}
        ${embed(icons.animal_dog(), 295, 235, 1.1)}
        ${embed(icons.animal_elephant(), 435, 200, 1.25)}
        ${embed(icons.animal_duck(), 585, 275, 1.0)}
        ${embed(icons.animal_bird(), 265, 95, 0.9)}
        ${embed(icons.animal_rabbit(), 75, 305, 0.95)}
      </svg>`,

    bab8: () => `
      <svg viewBox="0 0 800 420" class="scene-svg">
        <rect width="800" height="420" fill="#e7f5ff"/>
        <circle cx="95" cy="80" r="44" fill="#ffd43b"/>
        <path d="M0 290 Q400 240 800 290 L800 420 L0 420 Z" fill="#8ce99a"/>
        ${embed(icons.desc_tall(), 95, 200, 1.35)}
        ${embed(icons.desc_short(), 255, 225, 1.25)}
        ${embed(icons.desc_curly(), 410, 205, 1.3)}
        ${embed(icons.desc_glasses(), 565, 205, 1.3)}
      </svg>`,

    bab9: () => `
      <svg viewBox="0 0 800 420" class="scene-svg">
        <rect width="800" height="420" fill="#fff0f6"/>
        <circle cx="695" cy="72" r="40" fill="#ffd43b"/>
        <path d="M0 265 Q400 225 800 265 L800 420 L0 420 Z" fill="#8ce99a"/>
        <!-- Cozy Home -->
        <polygon points="400,40 250,145 550,145" fill="#ff6b6b" stroke="#e03131" stroke-width="4"/>
        <rect x="285" y="145" width="230" height="125" rx="10" fill="#fff3bf" stroke="#f08c00" stroke-width="4"/>
        <rect x="372" y="195" width="56" height="75" rx="6" fill="#a5d8ff" stroke="#1c7ed6" stroke-width="3"/>
        <!-- Family Members -->
        ${embed(icons.fam_grandpa(), 45, 235, 1.15)}
        ${embed(icons.fam_grandma(), 165, 235, 1.15)}
        ${embed(icons.fam_father(), 295, 225, 1.25)}
        ${embed(icons.fam_mother(), 425, 225, 1.25)}
        ${embed(icons.fam_brother(), 565, 250, 1.05)}
        ${embed(icons.fam_sister(), 675, 250, 1.05)}
      </svg>`,

    bab10: () => `
      <svg viewBox="0 0 800 420" class="scene-svg">
        <rect width="800" height="420" fill="#fff9db"/>
        <path d="M0 270 Q400 230 800 270 L800 420 L0 420 Z" fill="#b2f2bb"/>
        <rect x="120" y="295" width="560" height="90" rx="20" fill="#ff8787" stroke="#fff" stroke-width="6"/>
        ${embed(icons.fruit_apple(), 85, 165, 1.2)}
        ${embed(icons.fruit_banana(), 210, 150, 1.2)}
        ${embed(icons.fruit_orange(), 340, 165, 1.2)}
        ${embed(icons.fruit_grapes(), 470, 150, 1.2)}
        ${embed(icons.fruit_watermelon(), 595, 165, 1.2)}
      </svg>`
  };

  function get(name, ...args) {
    if (typeof icons[name] === 'function') {
      return icons[name](...args);
    }
    return icons.star_item();
  }

  function getScene(name) {
    if (typeof scenes[name] === 'function') {
      return scenes[name]();
    }
    return '';
  }

  return { get, getScene };
})();
