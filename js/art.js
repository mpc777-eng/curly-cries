/* Storybook SVG art for Curly Cries. Classes are the animation hooks. */
(function () {
  const Art = {};

  Art.curlyStand = function () {
    return `
<svg class="char-svg" viewBox="0 0 240 280" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <ellipse cx="128" cy="268" rx="64" ry="10" fill="rgba(70,40,20,.18)"/>
  <g class="tail">
    <path d="M78 178 C42 168 18 128 40 96 C56 72 92 88 84 118 C76 144 48 136 58 112" fill="none" stroke="#2a2730" stroke-width="18" stroke-linecap="round"/>
    <path d="M74 170 C48 160 34 130 48 108" fill="none" stroke="#4a4554" stroke-width="6" stroke-linecap="round" opacity=".55"/>
  </g>
  <rect x="92" y="214" width="22" height="46" rx="11" fill="#241f28"/>
  <rect x="118" y="218" width="20" height="42" rx="10" fill="#1e1a22"/>
  <ellipse cx="132" cy="190" rx="70" ry="48" fill="#2a2730"/>
  <ellipse cx="148" cy="200" rx="40" ry="28" fill="#3b3744"/>
  <ellipse cx="112" cy="176" rx="22" ry="14" fill="#4a4556" opacity=".45"/>
  <rect x="146" y="216" width="20" height="44" rx="10" fill="#2a2730"/>
  <rect x="172" y="214" width="20" height="46" rx="10" fill="#322e38"/>
  <ellipse cx="102" cy="258" rx="14" ry="8" fill="#241f28"/>
  <ellipse cx="128" cy="258" rx="13" ry="8" fill="#1e1a22"/>
  <ellipse cx="156" cy="258" rx="13" ry="8" fill="#2a2730"/>
  <ellipse cx="182" cy="258" rx="13" ry="8" fill="#322e38"/>
  <g class="head">
    <g class="ear ear-l">
      <path d="M98 78 C58 86 42 140 68 176 C84 196 110 164 112 124 C114 96 110 78 98 78 Z" fill="#2a2730"/>
      <path d="M96 96 C74 104 68 140 82 164 C94 156 102 126 100 104 Z" fill="#f3a8b8"/>
    </g>
    <g class="ear ear-r">
      <path d="M172 72 C214 66 232 122 206 162 C190 180 164 150 164 112 C164 88 166 72 172 72 Z" fill="#241f28"/>
      <path d="M176 90 C200 92 208 128 192 152 C180 144 174 116 176 98 Z" fill="#f3a8b8"/>
    </g>
    <ellipse cx="136" cy="108" rx="58" ry="54" fill="#2a2730"/>
    <ellipse cx="120" cy="86" rx="26" ry="16" fill="#4e4a58" opacity=".5"/>
    <path d="M124 58 C128 40 148 38 154 56" fill="none" stroke="#2a2730" stroke-width="8" stroke-linecap="round"/>
    <g class="brows">
      <path d="M100 84 Q116 92 130 86" fill="none" stroke="#1a1420" stroke-width="4" stroke-linecap="round"/>
      <path d="M142 84 Q156 92 172 84" fill="none" stroke="#1a1420" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g class="eye-white">
      <ellipse cx="116" cy="104" rx="17" ry="19" fill="#fff"/>
      <ellipse cx="156" cy="102" rx="17" ry="19" fill="#fff"/>
    </g>
    <g class="pupil">
      <circle cx="120" cy="108" r="8" fill="#1a1420"/>
      <circle cx="160" cy="106" r="8" fill="#1a1420"/>
      <circle cx="116" cy="102" r="3.2" fill="#fff"/>
      <circle cx="156" cy="100" r="3.2" fill="#fff"/>
    </g>
    <g class="closed-eyes">
      <path d="M100 106 Q116 96 132 106" fill="none" stroke="#1a1420" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M140 104 Q156 94 174 104" fill="none" stroke="#1a1420" stroke-width="4.5" stroke-linecap="round"/>
    </g>
    <ellipse cx="96" cy="126" rx="9" ry="6" fill="#e08090" opacity=".55"/>
    <ellipse cx="176" cy="124" rx="9" ry="6" fill="#e08090" opacity=".5"/>
    <ellipse cx="138" cy="132" rx="26" ry="18" fill="#3a3642"/>
    <ellipse cx="138" cy="126" rx="9" ry="7" fill="#1a1420"/>
    <ellipse cx="135" cy="124" rx="3" ry="2" fill="#6a6574" opacity=".8"/>
    <path class="mouth-happy" d="M124 140 Q138 154 154 138" fill="none" stroke="#1a1420" stroke-width="3.2" stroke-linecap="round"/>
    <path class="mouth-sad" d="M126 150 Q138 138 152 150" fill="none" stroke="#1a1420" stroke-width="3.2" stroke-linecap="round"/>
    <path class="mouth-calm" d="M128 142 Q138 148 150 142" fill="none" stroke="#1a1420" stroke-width="3" stroke-linecap="round"/>
    <ellipse class="mouth-open" cx="138" cy="146" rx="8" ry="7" fill="#1a1420"/>
    <path class="tongue" d="M130 142 Q138 160 148 142" fill="#ef6d86"/>
    <g class="tears">
      <ellipse class="tear t1" cx="108" cy="122" rx="6" ry="8" fill="#9fd7ff"/>
      <ellipse class="tear t2" cx="164" cy="120" rx="6" ry="8" fill="#9fd7ff"/>
      <ellipse class="tear t3" cx="102" cy="122" rx="4.5" ry="6.5" fill="#d4efff"/>
      <ellipse class="tear t4" cx="170" cy="120" rx="4.5" ry="6.5" fill="#d4efff"/>
    </g>
  </g>
  <rect x="108" y="154" width="58" height="13" rx="6" fill="#e0a23a"/>
  <circle cx="138" cy="172" r="10" fill="#f0c14a"/>
  <path d="M138 168 l1.6 3.2 3.4.4-2.6 2.4.8 3.4-3.2-1.8-3.2 1.8.8-3.4-2.6-2.4 3.4-.4z" fill="#c4554a"/>
</svg>`;
  };

  Art.curlySleep = function () {
    return `
<svg class="char-svg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <ellipse cx="124" cy="82" rx="58" ry="28" fill="#2a2730"/>
  <ellipse cx="156" cy="88" rx="26" ry="14" fill="#3b3744"/>
  <path d="M172 74 C198 66 198 98 174 104" fill="none" stroke="#2a2730" stroke-width="13" stroke-linecap="round"/>
  <path d="M42 46 C18 54 16 90 40 100 C54 106 66 84 64 60 Z" fill="#2a2730"/>
  <path d="M44 58 C32 64 32 86 44 94 C52 88 54 68 50 60 Z" fill="#f3a8b8"/>
  <ellipse cx="86" cy="64" rx="42" ry="38" fill="#2a2730"/>
  <ellipse cx="72" cy="50" rx="16" ry="10" fill="#4e4a58" opacity=".5"/>
  <path d="M64 62 Q78 52 92 62" fill="none" stroke="#d7d2de" stroke-width="4" stroke-linecap="round"/>
  <path d="M96 60 Q110 50 124 60" fill="none" stroke="#d7d2de" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="94" cy="82" rx="20" ry="14" fill="#4a4554"/>
  <ellipse cx="94" cy="76" rx="7" ry="5" fill="#1a1420"/>
  <path d="M84 88 Q94 96 106 88" fill="none" stroke="#d7d2de" stroke-width="3" stroke-linecap="round"/>
  <ellipse cx="64" cy="78" rx="7" ry="4.5" fill="#e08090" opacity=".7"/>
  <ellipse cx="122" cy="76" rx="7" ry="4.5" fill="#e08090" opacity=".65"/>
  <ellipse cx="108" cy="104" rx="13" ry="7" fill="#2a2730"/>
</svg>`;
  };

  Art.babyStand = function () {
    return `
<svg class="char-svg" viewBox="0 0 200 280" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <ellipse cx="100" cy="268" rx="48" ry="9" fill="rgba(70,40,20,.18)"/>
  <g class="legs-stand">
    <rect x="68" y="206" width="24" height="52" rx="12" fill="#ffd0b0"/>
    <rect x="108" y="206" width="24" height="52" rx="12" fill="#f6c3a4"/>
    <ellipse cx="80" cy="258" rx="16" ry="8" fill="#ffd0b0"/>
    <ellipse cx="120" cy="258" rx="16" ry="8" fill="#f6c3a4"/>
  </g>
  <g class="legs-sit">
    <ellipse cx="62" cy="236" rx="34" ry="18" fill="#ffd0b0"/>
    <ellipse cx="138" cy="236" rx="34" ry="18" fill="#f6c3a4"/>
    <ellipse cx="42" cy="246" rx="14" ry="9" fill="#ffd0b0"/>
    <ellipse cx="158" cy="246" rx="14" ry="9" fill="#f6c3a4"/>
  </g>
  <rect x="58" y="142" width="84" height="86" rx="34" fill="#7fd1cb"/>
  <rect x="58" y="176" width="84" height="20" rx="8" fill="#5eb8b2"/>
  <path d="M100 162 l3 6 6.4.6-4.8 4.4 1.4 6.2-6-3.4-6 3.4 1.4-6.2-4.8-4.4 6.4-.6z" fill="#ffe08a"/>
  <g class="arm arm-l">
    <rect x="36" y="150" width="26" height="58" rx="13" fill="#ffd0b0"/>
    <circle cx="49" cy="210" r="12" fill="#ffd0b0"/>
  </g>
  <g class="arm arm-r">
    <rect x="138" y="150" width="26" height="58" rx="13" fill="#f6c3a4"/>
    <circle cx="151" cy="210" r="12" fill="#f6c3a4"/>
  </g>
  <circle cx="100" cy="86" r="56" fill="#ffd0b0"/>
  <ellipse cx="100" cy="108" rx="40" ry="28" fill="#f6c3a4" opacity=".35"/>
  <ellipse cx="48" cy="92" rx="10" ry="14" fill="#f6c3a4"/>
  <ellipse cx="152" cy="92" rx="10" ry="14" fill="#f0b492"/>
  <path d="M92 36 C96 16 118 14 122 34 C116 28 104 30 100 40 Z" fill="#8a5a3b"/>
  <path d="M108 28 C118 18 132 24 128 36" fill="none" stroke="#8a5a3b" stroke-width="7" stroke-linecap="round"/>
  <g class="eye-white">
    <ellipse cx="80" cy="84" rx="14" ry="16" fill="#fff"/>
    <ellipse cx="120" cy="84" rx="14" ry="16" fill="#fff"/>
  </g>
  <g class="pupil">
    <circle cx="84" cy="88" r="7" fill="#2a2030"/>
    <circle cx="124" cy="88" r="7" fill="#2a2030"/>
    <circle cx="81" cy="84" r="2.6" fill="#fff"/>
    <circle cx="121" cy="84" r="2.6" fill="#fff"/>
  </g>
  <g class="closed-eyes">
    <path d="M68 86 Q80 78 92 86" fill="none" stroke="#2a2030" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M108 86 Q120 78 132 86" fill="none" stroke="#2a2030" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <ellipse cx="66" cy="104" rx="8" ry="5" fill="#ff9aa8" opacity=".8"/>
  <ellipse cx="134" cy="104" rx="8" ry="5" fill="#ff9aa8" opacity=".75"/>
  <circle cx="100" cy="100" r="3" fill="#e0a090"/>
  <path class="mouth-happy" d="M86 112 Q100 126 116 112" fill="none" stroke="#c45c6a" stroke-width="3.2" stroke-linecap="round"/>
  <path class="mouth-sad" d="M88 122 Q100 112 114 122" fill="none" stroke="#c45c6a" stroke-width="3.2" stroke-linecap="round"/>
  <path class="mouth-calm" d="M90 114 Q100 120 112 114" fill="none" stroke="#c45c6a" stroke-width="3" stroke-linecap="round"/>
  <ellipse class="mouth-open" cx="100" cy="116" rx="7" ry="6" fill="#c45c6a"/>
  <path class="tongue" d="M94 116 Q100 128 108 116" fill="#ef6d86"/>
  <g class="tears">
    <ellipse class="tear t1" cx="74" cy="102" rx="5" ry="7" fill="#9fd7ff"/>
    <ellipse class="tear t2" cx="126" cy="102" rx="5" ry="7" fill="#9fd7ff"/>
  </g>
</svg>`;
  };

  Art.babySleep = function () {
    return `
<svg class="char-svg" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <ellipse cx="100" cy="86" rx="54" ry="28" fill="#7fd1cb"/>
  <circle cx="100" cy="58" r="42" fill="#ffd0b0"/>
  <ellipse cx="62" cy="62" rx="8" ry="11" fill="#f6c3a4"/>
  <ellipse cx="138" cy="62" rx="8" ry="11" fill="#f0b492"/>
  <path d="M94 22 C98 8 116 8 118 24 C112 18 102 20 98 28 Z" fill="#8a5a3b"/>
  <path d="M78 60 Q90 52 102 60" fill="none" stroke="#2a2030" stroke-width="3.5" stroke-linecap="round"/>
  <path d="M104 60 Q116 52 128 60" fill="none" stroke="#2a2030" stroke-width="3.5" stroke-linecap="round"/>
  <ellipse cx="74" cy="72" rx="7" ry="4.5" fill="#ff9aa8" opacity=".8"/>
  <ellipse cx="126" cy="72" rx="7" ry="4.5" fill="#ff9aa8" opacity=".75"/>
  <circle cx="100" cy="70" r="2.5" fill="#e0a090"/>
  <path d="M88 80 Q100 88 114 80" fill="none" stroke="#c45c6a" stroke-width="3" stroke-linecap="round"/>
  <path d="M100 96 l2.4 4.6 5 .4-3.8 3.4 1.1 4.8-4.7-2.6-4.7 2.6 1.1-4.8-3.8-3.4 5-.4z" fill="#ffe08a"/>
</svg>`;
  };

  Art.momStand = function () {
    return `
<svg class="char-svg" viewBox="0 0 220 400" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
  <ellipse cx="110" cy="388" rx="52" ry="10" fill="rgba(70,40,20,.18)"/>
  <rect x="84" y="292" width="20" height="84" rx="10" fill="#f6c3a4"/>
  <rect x="116" y="292" width="20" height="84" rx="10" fill="#efb894"/>
  <ellipse cx="94" cy="378" rx="16" ry="8" fill="#6b4a3a"/>
  <ellipse cx="126" cy="378" rx="16" ry="8" fill="#5c3e30"/>
  <path d="M62 168 C58 150 74 138 110 138 C146 138 162 150 158 168 L172 300 C174 318 150 328 110 328 C70 328 46 318 48 300 Z" fill="#ef7d8b"/>
  <path d="M62 168 C70 200 150 200 158 168" fill="#d86478"/>
  <path d="M86 148 C96 168 124 168 134 148" fill="#fff6ea"/>
  <circle cx="148" cy="214" r="7" fill="#f0c14a"/>
  <path d="M148 211 l1.2 2.4 2.6.3-2 1.8.6 2.6-2.4-1.4-2.4 1.4.6-2.6-2-1.8 2.6-.3z" fill="#c4554a"/>
  <g class="arm arm-l">
    <rect x="42" y="168" width="24" height="92" rx="12" fill="#f6c3a4"/>
    <circle cx="54" cy="262" r="12" fill="#f6c3a4"/>
  </g>
  <g class="arm arm-r">
    <rect x="154" y="168" width="24" height="92" rx="12" fill="#efb894"/>
    <circle cx="166" cy="262" r="12" fill="#efb894"/>
  </g>
  <rect x="98" y="118" width="24" height="28" rx="10" fill="#f6c3a4"/>
  <circle cx="110" cy="78" r="48" fill="#f6c3a4"/>
  <ellipse cx="68" cy="84" rx="10" ry="14" fill="#efb894"/>
  <ellipse cx="152" cy="84" rx="10" ry="14" fill="#e8aa88"/>
  <path d="M64 78 C58 40 84 18 110 22 C140 18 166 42 158 78 C150 52 132 40 110 42 C88 40 72 54 64 78 Z" fill="#6b3a2a"/>
  <circle cx="110" cy="28" r="22" fill="#6b3a2a"/>
  <circle cx="110" cy="28" r="10" fill="#7ec8c3"/>
  <path d="M78 48 C90 34 128 32 146 50" fill="none" stroke="#8a5340" stroke-width="6" stroke-linecap="round" opacity=".7"/>
  <g class="brows">
    <path d="M78 62 Q90 56 102 64" fill="none" stroke="#5c3e30" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M118 64 Q130 56 142 62" fill="none" stroke="#5c3e30" stroke-width="3.5" stroke-linecap="round"/>
  </g>
  <g class="eye-white">
    <ellipse cx="90" cy="78" rx="12" ry="14" fill="#fff"/>
    <ellipse cx="130" cy="78" rx="12" ry="14" fill="#fff"/>
  </g>
  <g class="pupil">
    <circle cx="93" cy="81" r="6" fill="#2a2030"/>
    <circle cx="133" cy="81" r="6" fill="#2a2030"/>
    <circle cx="90" cy="77" r="2.2" fill="#fff"/>
    <circle cx="130" cy="77" r="2.2" fill="#fff"/>
  </g>
  <g class="closed-eyes">
    <path d="M78 80 Q90 72 102 80" fill="none" stroke="#2a2030" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M118 80 Q130 72 142 80" fill="none" stroke="#2a2030" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <path d="M78 66 Q90 60 102 66" fill="none" stroke="#5c3e30" stroke-width="2.4" stroke-linecap="round" opacity=".0"/>
  <ellipse cx="76" cy="94" rx="8" ry="5" fill="#f0999a" opacity=".75"/>
  <ellipse cx="144" cy="94" rx="8" ry="5" fill="#f0999a" opacity=".7"/>
  <path d="M110 86 Q114 92 110 94" fill="none" stroke="#d08a78" stroke-width="2" stroke-linecap="round"/>
  <path class="mouth-happy" d="M96 100 Q110 114 126 100" fill="none" stroke="#c45c6a" stroke-width="3.2" stroke-linecap="round"/>
  <path class="mouth-sad" d="M98 110 Q110 100 124 110" fill="none" stroke="#c45c6a" stroke-width="3.2" stroke-linecap="round"/>
  <path class="mouth-calm" d="M100 102 Q110 108 122 102" fill="none" stroke="#c45c6a" stroke-width="3" stroke-linecap="round"/>
  <ellipse class="mouth-open" cx="110" cy="104" rx="7" ry="6" fill="#c45c6a"/>
  <path class="tongue" d="M104 104 Q110 116 118 104" fill="#ef6d86"/>
  <g class="tears">
    <ellipse class="tear t1" cx="84" cy="92" rx="5" ry="7" fill="#9fd7ff"/>
    <ellipse class="tear t2" cx="136" cy="92" rx="5" ry="7" fill="#9fd7ff"/>
  </g>
</svg>`;
  };

  Art.momSleep = function () {
    return `
<svg class="char-svg" viewBox="0 0 220 130" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <path d="M48 78 C40 40 70 22 110 24 C154 22 184 46 176 82 C168 108 140 118 110 116 C78 118 54 106 48 78 Z" fill="#6b3a2a"/>
  <circle cx="168" cy="40" r="18" fill="#6b3a2a"/>
  <circle cx="168" cy="40" r="8" fill="#7ec8c3"/>
  <ellipse cx="110" cy="72" rx="46" ry="40" fill="#f6c3a4"/>
  <ellipse cx="70" cy="78" rx="9" ry="12" fill="#efb894"/>
  <ellipse cx="150" cy="78" rx="9" ry="12" fill="#e8aa88"/>
  <path d="M86 72 Q100 64 114 72" fill="none" stroke="#2a2030" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M118 72 Q132 64 146 72" fill="none" stroke="#2a2030" stroke-width="3.2" stroke-linecap="round"/>
  <ellipse cx="82" cy="84" rx="7" ry="4.5" fill="#f0999a" opacity=".75"/>
  <ellipse cx="138" cy="84" rx="7" ry="4.5" fill="#f0999a" opacity=".7"/>
  <path d="M98 92 Q110 100 124 92" fill="none" stroke="#c45c6a" stroke-width="3" stroke-linecap="round"/>
  <path d="M70 108 C80 124 140 124 152 108" fill="#ef7d8b"/>
</svg>`;
  };

  function toyWrap(inner) {
    return `<svg viewBox="0 0 140 140" aria-hidden="true">${inner}</svg>`;
  }

  Art.bone = function () {
    return toyWrap(`
      <ellipse cx="70" cy="118" rx="40" ry="8" fill="rgba(70,40,20,.15)"/>
      <rect x="40" y="58" width="60" height="26" rx="12" fill="#f3e2c0"/>
      <circle cx="42" cy="52" r="18" fill="#f3e2c0"/>
      <circle cx="42" cy="90" r="18" fill="#f3e2c0"/>
      <circle cx="98" cy="52" r="18" fill="#f3e2c0"/>
      <circle cx="98" cy="90" r="18" fill="#f3e2c0"/>
      <ellipse cx="54" cy="62" rx="10" ry="6" fill="#fff" opacity=".7"/>
      <circle cx="70" cy="71" r="5" fill="#e7c98a"/>
    `);
  };

  Art.ball = function () {
    return toyWrap(`
      <ellipse cx="70" cy="120" rx="36" ry="8" fill="rgba(70,40,20,.15)"/>
      <circle cx="70" cy="68" r="48" fill="#e23b3b"/>
      <path d="M28 68 H112" stroke="#fff" stroke-width="12"/>
      <path d="M70 22 C48 46 48 90 70 114" stroke="#fff" stroke-width="9" fill="none"/>
      <ellipse cx="50" cy="46" rx="12" ry="8" fill="#fff" opacity=".45" transform="rotate(-28 50 46)"/>
    `);
  };

  Art.duck = function () {
    return toyWrap(`
      <ellipse cx="68" cy="120" rx="40" ry="8" fill="rgba(70,40,20,.15)"/>
      <ellipse cx="62" cy="82" rx="40" ry="30" fill="#ffd23f"/>
      <circle cx="98" cy="56" r="24" fill="#ffd23f"/>
      <ellipse cx="122" cy="60" rx="16" ry="8" fill="#f29a2e"/>
      <ellipse cx="58" cy="86" rx="18" ry="12" fill="#f0c020"/>
      <circle cx="106" cy="50" r="6" fill="#fff"/>
      <circle cx="108" cy="50" r="3" fill="#222"/>
      <ellipse cx="50" cy="72" rx="10" ry="6" fill="#fff" opacity=".4"/>
    `);
  };

  Art.bear = function () {
    return toyWrap(`
      <ellipse cx="70" cy="122" rx="36" ry="8" fill="rgba(70,40,20,.15)"/>
      <circle cx="40" cy="48" r="16" fill="#c4864a"/>
      <circle cx="100" cy="48" r="16" fill="#c4864a"/>
      <circle cx="40" cy="48" r="8" fill="#e8b888"/>
      <circle cx="100" cy="48" r="8" fill="#e8b888"/>
      <circle cx="70" cy="62" r="34" fill="#c4864a"/>
      <ellipse cx="70" cy="108" rx="32" ry="22" fill="#b87840"/>
      <ellipse cx="70" cy="74" rx="16" ry="12" fill="#f0d2a8"/>
      <circle cx="70" cy="70" r="4" fill="#5c3e30"/>
      <path d="M62 78 Q70 84 78 78" fill="none" stroke="#5c3e30" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="58" cy="58" r="4" fill="#2a2030"/>
      <circle cx="82" cy="58" r="4" fill="#2a2030"/>
      <circle cx="56" cy="56" r="1.5" fill="#fff"/>
      <circle cx="80" cy="56" r="1.5" fill="#fff"/>
      <ellipse cx="70" cy="108" rx="14" ry="10" fill="#f0d2a8"/>
    `);
  };

  Art.treats = function () {
    return toyWrap(`
      <ellipse cx="70" cy="122" rx="34" ry="8" fill="rgba(70,40,20,.15)"/>
      <path d="M42 58 Q34 60 36 78 L44 112 Q70 124 96 112 L104 78 Q106 60 98 58 Z" fill="#d08a45"/>
      <ellipse cx="70" cy="58" rx="28" ry="12" fill="#e0a25a"/>
      <rect x="62" y="34" width="16" height="26" rx="6" fill="#c47a38"/>
      <rect x="52" y="78" width="36" height="12" rx="6" fill="#f3e2c0"/>
      <circle cx="54" cy="78" r="7" fill="#f3e2c0"/>
      <circle cx="54" cy="90" r="7" fill="#f3e2c0"/>
      <circle cx="86" cy="78" r="7" fill="#f3e2c0"/>
      <circle cx="86" cy="90" r="7" fill="#f3e2c0"/>
      <path d="M70 48 l2 4 4.4.4-3.4 3 1 4.2-4-2.2-4 2.2 1-4.2-3.4-3 4.4-.4z" fill="#c4554a"/>
    `);
  };

  Art.bowl = function () {
    return `<svg viewBox="0 0 160 90" aria-hidden="true">
      <ellipse cx="80" cy="70" rx="62" ry="16" fill="#7ec8c3"/>
      <path d="M22 48 Q80 78 138 48 L132 62 Q80 86 28 62 Z" fill="#5eb8b2"/>
      <ellipse cx="80" cy="48" rx="58" ry="16" fill="#9fe0db"/>
      <g fill="#f3e2c0">
        <rect x="42" y="38" width="22" height="8" rx="4"/>
        <circle cx="42" cy="38" r="5"/><circle cx="42" cy="46" r="5"/>
        <circle cx="64" cy="38" r="5"/><circle cx="64" cy="46" r="5"/>
        <rect x="78" y="34" width="22" height="8" rx="4"/>
        <circle cx="78" cy="34" r="5"/><circle cx="78" cy="42" r="5"/>
        <circle cx="100" cy="34" r="5"/><circle cx="100" cy="42" r="5"/>
        <rect x="58" y="46" width="22" height="8" rx="4"/>
        <circle cx="58" cy="46" r="5"/><circle cx="58" cy="54" r="5"/>
        <circle cx="80" cy="46" r="5"/><circle cx="80" cy="54" r="5"/>
      </g>
    </svg>`;
  };

  Art.hand = function () {
    return `<svg viewBox="0 0 120 140" aria-hidden="true">
      <path d="M48 78 C40 78 36 70 40 62 L48 40 C50 34 58 34 60 42 L62 58 L64 28 C66 20 76 20 78 30 L78 60 L82 36 C84 28 94 28 94 38 L92 68 L98 52 C102 44 112 48 108 58 L96 92 C92 106 78 116 62 114 L50 110 C40 106 36 94 40 86 Z" fill="#ffd0b0" stroke="#e0a888" stroke-width="3"/>
      <path d="M52 70 C58 66 70 68 74 76" fill="none" stroke="#f0b492" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="58" cy="96" rx="16" ry="10" fill="#f6c3a4"/>
    </svg>`;
  };

  Art.heart = function () {
    return `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 28 C16 28 4 20 4 12 C4 7 8 4 12 4 C14.5 4 16 6 16 6 C16 6 17.5 4 20 4 C24 4 28 7 28 12 C28 20 16 28 16 28 Z" fill="#ff6b8a"/></svg>`;
  };

  Art.star = function () {
    return `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2 L19.5 11.5 L30 12 L22 18.5 L24.5 29 L16 23 L7.5 29 L10 18.5 L2 12 L12.5 11.5 Z" fill="#ffe08a" stroke="#f0b429" stroke-width="1"/></svg>`;
  };

  Art.timeout = function () {
    return `<svg viewBox="0 0 200 110" aria-hidden="true">
      <ellipse cx="100" cy="70" rx="88" ry="32" fill="#cbb6f0"/>
      <ellipse cx="100" cy="64" rx="78" ry="26" fill="#e4d6ff"/>
      <path d="M100 28 L108 48 L130 50 L113 64 L118 86 L100 74 L82 86 L87 64 L70 50 L92 48 Z" fill="#ffe08a" stroke="#f0b429" stroke-width="2"/>
    </svg>`;
  };

  Art.basket = function () {
    return `<svg viewBox="0 0 160 120" aria-hidden="true">
      <ellipse cx="80" cy="108" rx="52" ry="8" fill="rgba(70,40,20,.15)"/>
      <path d="M28 48 L40 104 Q80 118 120 104 L132 48 Z" fill="#d08a45"/>
      <path d="M28 48 Q80 68 132 48" fill="none" stroke="#b87338" stroke-width="6"/>
      <path d="M36 68 H124 M40 84 H120" stroke="#b87338" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 48 C48 22 112 22 112 48" fill="none" stroke="#c47a38" stroke-width="8" stroke-linecap="round"/>
    </svg>`;
  };

  Art.plant = function () {
    return `<svg viewBox="0 0 120 180" aria-hidden="true">
      <path d="M60 118 C40 86 28 58 46 32 C58 56 58 86 60 118 Z" fill="#7dae6a"/>
      <path d="M60 118 C80 80 96 56 78 28 C64 54 62 84 60 118 Z" fill="#5f9a52"/>
      <path d="M60 120 C36 108 18 90 22 66 C42 82 52 100 60 120 Z" fill="#8ec98a"/>
      <path d="M60 122 C86 110 104 90 100 66 C80 84 70 102 60 122 Z" fill="#6aaa5c"/>
      <path d="M42 128 L48 172 H72 L78 128 Z" fill="#d4784a"/>
      <rect x="36" y="116" width="48" height="18" rx="6" fill="#e08a5a"/>
    </svg>`;
  };

  Art.windowLiving = function () {
    return `<svg viewBox="0 0 280 220" aria-hidden="true">
      <rect x="8" y="8" width="264" height="204" rx="18" fill="#fff8ee"/>
      <rect x="22" y="22" width="236" height="176" rx="8" fill="#9fd8ff"/>
      <circle cx="196" cy="62" r="26" fill="#ffe08a"/>
      <circle cx="70" cy="78" r="18" fill="#fff" opacity=".85"/>
      <circle cx="92" cy="72" r="22" fill="#fff" opacity=".9"/>
      <ellipse cx="140" cy="170" rx="90" ry="28" fill="#8ec98a"/>
      <rect x="136" y="22" width="8" height="176" fill="#fff8ee"/>
      <rect x="22" y="106" width="236" height="8" fill="#fff8ee"/>
      <path d="M22 22 C48 40 48 90 22 120 Z" fill="#ef7d8b"/>
      <path d="M258 22 C232 40 232 90 258 120 Z" fill="#ef7d8b"/>
      <rect x="8" y="198" width="264" height="14" rx="4" fill="#f2d2a8"/>
    </svg>`;
  };

  Art.windowNight = function () {
    return `<svg viewBox="0 0 280 220" aria-hidden="true">
      <rect x="8" y="8" width="264" height="204" rx="18" fill="#d9c4a4"/>
      <rect x="22" y="22" width="236" height="176" rx="8" fill="#0e1730"/>
      <circle cx="188" cy="70" r="28" fill="#ffe7a8"/>
      <circle cx="176" cy="62" r="22" fill="#0e1730" opacity=".15"/>
      <circle cx="70" cy="52" r="2.5" fill="#fff"/>
      <circle cx="110" cy="40" r="2" fill="#fff"/>
      <circle cx="150" cy="58" r="2.2" fill="#fff"/>
      <circle cx="90" cy="90" r="1.8" fill="#fff"/>
      <circle cx="210" cy="110" r="2" fill="#fff"/>
      <circle cx="60" cy="120" r="1.6" fill="#fff"/>
      <rect x="136" y="22" width="8" height="176" fill="#d9c4a4"/>
      <rect x="22" y="106" width="236" height="8" fill="#d9c4a4"/>
      <path d="M22 22 C46 42 46 92 22 118 Z" fill="#3d4d7c"/>
      <path d="M258 22 C234 42 234 92 258 118 Z" fill="#3d4d7c"/>
      <rect x="8" y="198" width="264" height="14" rx="4" fill="#c4a882"/>
    </svg>`;
  };

  Art.crib = function () {
    return `<svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect x="36" y="36" width="18" height="250" rx="8" fill="#e7c59a"/>
      <rect x="346" y="36" width="18" height="250" rx="8" fill="#d4b184"/>
      <rect x="28" y="24" width="34" height="28" rx="10" fill="#f0d4ae"/>
      <rect x="338" y="24" width="34" height="28" rx="10" fill="#e7c59a"/>
      <rect x="54" y="70" width="292" height="16" rx="6" fill="#e7c59a"/>
      <rect x="70" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="110" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="150" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="190" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="230" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="270" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="310" y="86" width="10" height="90" rx="4" fill="#f0d4ae"/>
      <rect x="48" y="168" width="304" height="70" rx="12" fill="#f4f0ff"/>
      <rect x="70" y="150" width="110" height="46" rx="18" fill="#fff"/>
      <g class="blanket">
        <rect x="56" y="168" width="288" height="106" rx="16" fill="#b7c4f5"/>
        <circle cx="110" cy="230" r="6" fill="#fff" opacity=".7"/>
        <circle cx="170" cy="244" r="5" fill="#fff" opacity=".55"/>
        <circle cx="240" cy="226" r="6" fill="#fff" opacity=".65"/>
        <circle cx="300" cy="246" r="5" fill="#fff" opacity=".5"/>
      </g>
      <rect x="48" y="250" width="304" height="18" rx="8" fill="#e7c59a"/>
      <rect x="70" y="268" width="10" height="70" rx="4" fill="#f0d4ae"/>
      <rect x="110" y="268" width="10" height="40" rx="4" fill="#f0d4ae"/>
      <rect x="150" y="268" width="10" height="70" rx="4" fill="#f0d4ae"/>
      <rect x="190" y="268" width="10" height="40" rx="4" fill="#f0d4ae"/>
      <rect x="230" y="268" width="10" height="70" rx="4" fill="#f0d4ae"/>
      <rect x="270" y="268" width="10" height="40" rx="4" fill="#f0d4ae"/>
      <rect x="310" y="268" width="10" height="70" rx="4" fill="#f0d4ae"/>
      <rect x="48" y="286" width="304" height="16" rx="8" fill="#d4b184"/>
      <g class="mobile">
        <line x1="200" y1="8" x2="200" y2="36" stroke="#d4b184" stroke-width="4"/>
        <line x1="160" y1="36" x2="240" y2="36" stroke="#d4b184" stroke-width="4"/>
        <line x1="168" y1="36" x2="168" y2="58" stroke="#d4b184" stroke-width="3"/>
        <line x1="232" y1="36" x2="232" y2="58" stroke="#d4b184" stroke-width="3"/>
        <circle cx="168" cy="66" r="8" fill="#ffe08a"/>
        <circle cx="232" cy="66" r="8" fill="#ff9aa8"/>
        <circle cx="200" cy="52" r="7" fill="#9fd7ff"/>
      </g>
    </svg>`;
  };

  Art.bed = function () {
    return `<svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect x="24" y="28" width="432" height="70" rx="18" fill="#c48a62"/>
      <rect x="40" y="40" width="400" height="46" rx="12" fill="#d4a07a"/>
      <rect x="36" y="96" width="408" height="150" rx="16" fill="#f7f1ff"/>
      <rect x="56" y="78" width="150" height="54" rx="20" fill="#fff"/>
      <rect x="220" y="78" width="150" height="54" rx="20" fill="#fffaf4"/>
      <g class="blanket">
        <path d="M40 128 H440 V250 C440 268 420 278 400 278 H80 C60 278 40 268 40 250 Z" fill="#ef7d8b"/>
        <rect x="40" y="148" width="100" height="54" fill="#f2c14e"/>
        <rect x="140" y="148" width="100" height="54" fill="#7fd1cb"/>
        <rect x="240" y="148" width="100" height="54" fill="#f2c14e"/>
        <rect x="340" y="148" width="100" height="54" fill="#7fd1cb"/>
        <rect x="40" y="202" width="100" height="48" fill="#7fd1cb"/>
        <rect x="140" y="202" width="100" height="48" fill="#f2c14e"/>
        <rect x="240" y="202" width="100" height="48" fill="#7fd1cb"/>
        <rect x="340" y="202" width="100" height="48" fill="#f2c14e"/>
        <path d="M40 128 H440" stroke="#fff" stroke-width="10" opacity=".7"/>
      </g>
      <rect x="28" y="268" width="28" height="36" rx="8" fill="#a87450"/>
      <rect x="424" y="268" width="28" height="36" rx="8" fill="#a87450"/>
    </svg>`;
  };

  Art.nightlight = function () {
    return `<svg viewBox="0 0 120 140" aria-hidden="true">
      <ellipse cx="60" cy="128" rx="28" ry="8" fill="rgba(255,200,120,.35)"/>
      <rect x="48" y="78" width="24" height="46" rx="8" fill="#f2d2a8"/>
      <path d="M22 78 C22 40 98 40 98 78 Z" fill="#ef7d62"/>
      <circle cx="44" cy="62" r="5" fill="#ffe08a"/>
      <circle cx="68" cy="56" r="6" fill="#ffe08a"/>
      <circle cx="82" cy="68" r="4" fill="#ffe08a"/>
    </svg>`;
  };

  Art.speakerOn = function () {
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 26 H22 L36 14 V50 L22 38 H12 Z" fill="#6b3a16"/>
      <path d="M42 24 Q50 32 42 40" fill="none" stroke="#6b3a16" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 18 Q60 32 48 46" fill="none" stroke="#6b3a16" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  };

  Art.speakerOff = function () {
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M12 26 H22 L36 14 V50 L22 38 H12 Z" fill="#6b3a16"/>
      <path d="M42 24 L56 40 M56 24 L42 40" stroke="#6b3a16" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  };

  Art.paw = function () {
    return `<svg viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="40" rx="14" ry="12" fill="#7a3e12"/>
      <circle cx="16" cy="26" r="6" fill="#7a3e12"/>
      <circle cx="28" cy="18" r="6" fill="#7a3e12"/>
      <circle cx="42" cy="18" r="6" fill="#7a3e12"/>
      <circle cx="50" cy="28" r="6" fill="#7a3e12"/>
    </svg>`;
  };

  window.Art = Art;
})();
