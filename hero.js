// Ti To: chu nhen con tu ve, mau xanh ngoc, khan cam. Phu kien mo dan khi con len level.
function hero(mood = 'idle', up = 0) {
  const ink = '#1F3A4A', leg = (d) => `<path d="${d}"/>`;
  const eyes = mood === 'sleep'
    ? `<path d="M70 92q11 9 22 0M108 92q11 9 22 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`
    : `<g class="eyes"><circle cx="80" cy="90" r="17" fill="#fff"/><circle cx="120" cy="90" r="17" fill="#fff"/>
       <circle cx="83" cy="${mood === 'think' ? 84 : 92}" r="9" fill="${ink}"/><circle cx="117" cy="${mood === 'think' ? 84 : 92}" r="9" fill="${ink}"/>
       <circle cx="86" cy="${mood === 'think' ? 81 : 88}" r="3" fill="#fff"/><circle cx="120" cy="${mood === 'think' ? 81 : 88}" r="3" fill="#fff"/></g>`;
  const mouth = mood === 'happy' ? `<path d="M84 113q16 22 32 0z" fill="#8C2F39" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>`
    : mood === 'think' ? `<circle cx="100" cy="117" r="5" fill="${ink}"/>`
    : `<path d="M88 114q12 10 24 0" fill="none" stroke="${ink}" stroke-width="5" stroke-linecap="round"/>`;
  const boots = up >= 2 ? [[24, 172], [56, 184], [144, 184], [176, 172]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="13" ry="9" fill="#F4B92E" stroke="${ink}" stroke-width="4"/>`).join('') : '';
  const goggles = up >= 1 ? `<path d="M46 66q54-22 108 0" fill="none" stroke="#F4B92E" stroke-width="9" stroke-linecap="round"/><circle cx="84" cy="57" r="11" fill="#BFE9F5" stroke="${ink}" stroke-width="4"/><circle cx="116" cy="57" r="11" fill="#BFE9F5" stroke="${ink}" stroke-width="4"/>` : '';
  const hat = up >= 3 ? `<path d="M74 44q26-40 52 0z" fill="#7A5BC7" stroke="${ink}" stroke-width="4"/><circle cx="100" cy="22" r="8" fill="#FFF3D6" stroke="${ink}" stroke-width="4"/>` : '';
  return `<svg class="hero ${mood}" viewBox="0 0 200 200" aria-hidden="true">
    <g fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round">
      <g class="legsL">${leg('M52 96Q20 80 14 52')}${leg('M48 112Q14 108 6 92')}${leg('M52 128Q24 140 24 170')}${leg('M66 142Q54 156 56 182')}</g>
      <g class="legsR">${leg('M148 96Q180 80 186 52')}${leg('M152 112Q186 108 194 92')}${leg('M148 128Q176 140 176 170')}${leg('M134 142Q146 156 144 182')}</g></g>
    ${boots}
    <ellipse cx="100" cy="100" rx="58" ry="56" fill="#2FB5A5" stroke="${ink}" stroke-width="5"/>
    <ellipse cx="100" cy="112" rx="42" ry="36" fill="#C9F2E6"/>
    <circle cx="62" cy="112" r="8" fill="#FF9E9E"/><circle cx="138" cy="112" r="8" fill="#FF9E9E"/>
    ${eyes}${mouth}
    <path class="tail" d="M128 142q34 2 44 26q-22 4-50-14z" fill="#F07A1E" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M54 130q46 32 92 0l-4 18q-42 24-84 0z" fill="#FF9130" stroke="${ink}" stroke-width="4" stroke-linejoin="round"/>
    ${goggles}${hat}</svg>`;
}
