"use strict";

// Perfis simplificados: carroceria, vidro lateral traseiro e dianteiro.
const tintVehicles = {
  Sedan: { body: "M65 208 L85 171 L185 154 L256 104 Q310 82 403 101 L483 154 L574 170 L599 204 L592 235 L65 235 Z", rear: "210,151 266,111 326,108 326,151", front: "338,108 397,111 456,151 338,151" },
  SUV: { body: "M65 210 L79 145 L164 137 L205 73 L425 73 L487 140 L576 159 L598 200 L591 239 L65 239 Z", rear: "182,135 216,86 326,86 326,135", front: "339,86 417,86 463,135 339,135" },
  Sport: { body: "M61 212 L95 178 L219 153 Q309 88 390 116 L458 156 L562 172 L604 205 L592 235 L63 235 Z", rear: "244,151 294,119 326,116 326,151", front: "338,116 385,127 434,151 338,151" },
  Truck: { body: "M61 153 L225 153 L225 91 L393 91 L450 149 L565 164 L598 204 L590 239 L61 239 Z", rear: "240,104 298,104 298,145 240,145", front: "311,104 386,104 423,145 311,145" },
  Compact: { body: "M104 212 L120 151 L205 103 Q270 85 374 101 L450 155 L534 177 L556 211 L545 235 L103 235 Z", rear: "157,152 216,114 295,107 295,152", front: "308,107 367,113 425,152 308,152" },
  CUV: { body: "M78 210 L98 146 L187 130 L237 85 Q332 69 408 89 L477 146 L559 166 L586 206 L579 237 L78 237 Z", rear: "207,137 245,98 324,93 324,137", front: "337,94 400,102 450,143 337,143" },
};
const tintAreas = {
  rearSide: "Vidros laterais traseiros",
  frontSide: "Vidros laterais dianteiros",
  rear: "Vidro traseiro",
  windshield: "Para-brisa",
};
const tintTones = { clear: ["Sem película", "#bdd5df"], G70: ["Muito clara", "#95adb9"], G50: ["Clara", "#748c99"], G35: ["Média", "#536977"], G20: ["Escura", "#334652"], G5: ["Muito escura", "#17232d"] };
const tintState = { vehicle: "Sedan", area: "rearSide", tones: { rearSide: "clear", frontSide: "clear", rear: "clear", windshield: "clear" }, compare: false };

// Máscaras no mesmo sistema de coordenadas das imagens (1536 × 1024).
// Os recortes contornam os retrovisores e preservam as colunas entre os vidros.
const tintPhotos = {
  Sedan: {
    file: 'sedan',
    windshield: 'M422 350 Q498 280 593 229 Q737 211 930 230 L854 358 Q640 354 422 350Z',
    frontSide: 'M901 376 Q941 281 996 239 Q1025 220 1066 220 L1096 357 L1046 363 Q1046 335 1010 325 Q958 313 940 348 L931 373Z',
    rearSide: 'M1091 220 Q1152 224 1207 246 L1240 347 L1124 358Z M1224 251 Q1275 281 1308 316 L1300 338 L1254 345Z',
  },
  SUV: {
    file: 'suv',
    windshield: 'M455 304 L520 165 Q525 150 551 151 L908 142 Q925 143 918 165 L887 284 Q879 301 858 304Z',
    frontSide: 'M949 293 L974 169 Q978 158 991 159 L1061 164 Q1079 166 1081 184 L1091 339 L1057 341 Q1062 307 1045 298 Q1003 277 965 299Z',
    rearSide: 'M1135 169 L1232 177 Q1244 179 1248 194 L1267 333 Q1269 346 1253 347 L1165 346 Q1156 343 1153 327Z M1297 183 L1395 194 Q1405 196 1409 215 L1430 338 L1334 339 Q1325 339 1321 322Z',
  },
  Sport: {
    file: 'sport',
    windshield: 'M483 359 Q560 290 633 240 Q765 214 953 255 L897 375 Q692 369 483 359Z',
    frontSide: 'M963 382 L1016 266 Q1033 248 1060 249 L1136 261 L1157 362 L1117 370 Q1114 344 1089 340 Q1037 326 1006 362 L995 380Z',
    rearSide: 'M1168 272 Q1234 299 1264 328 Q1272 337 1258 340 L1186 356Z',
  },
  Truck: {
    file: 'truck',
    windshield: 'M376 340 Q459 267 525 230 Q689 211 866 228 L817 328 Q809 345 781 347Z',
    frontSide: 'M872 365 Q891 284 925 238 Q945 220 986 224 L1025 379 L1004 379 L998 331 Q970 322 904 328 L895 374Z',
    rearSide: 'M1028 223 L1134 234 L1171 353 Q1174 362 1153 374 L1071 376Z',
  },
  Compact: {
    file: 'compact',
    windshield: 'M378 340 Q483 258 578 207 Q739 186 917 204 L805 345Z',
    frontSide: 'M849 377 Q911 263 982 218 Q1021 197 1076 194 L1104 348 L1017 361 Q1013 336 979 328 Q934 317 909 342 L897 374Z',
    rearSide: 'M1110 194 Q1178 196 1234 209 L1268 329 L1147 346Z M1250 216 Q1298 241 1319 288 L1320 323 L1282 328Z',
  },
  CUV: {
    file: 'cuv',
    windshield: 'M403 335 Q491 257 586 206 Q740 181 920 208 L841 339Z',
    frontSide: 'M900 352 Q944 249 988 218 Q1018 198 1059 196 L1086 346 L1058 349 Q1060 318 1031 308 Q973 288 945 323 L934 353Z',
    rearSide: 'M1095 196 Q1166 198 1219 211 L1255 329 L1121 344Z M1239 217 L1281 231 Q1323 263 1348 294 Q1354 299 1342 303 L1291 319Z',
  },
};

function tintVehicleIcon(vehicle, area = '') {
  const p = tintVehicles[vehicle];
  const wheels = vehicle === 'Compact' ? [185, 471] : [164, 503];
  return `<svg viewBox="35 60 585 220" aria-hidden="true" class="tint-car-icon"><g fill="currentColor">
    <path d="${p.body}" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>
    ${wheels.map(x => `<circle cx="${x}" cy="232" r="39" stroke="white" stroke-width="9"/>`).join('')}
    </g><polygon points="${p.rear}" fill="${area === 'rearSide' ? '#087eb4' : 'white'}"/><polygon points="${p.front}" fill="${area === 'frontSide' ? '#087eb4' : 'white'}"/>
    ${area === 'windshield' ? '<path d="M410 108 L470 151" stroke="#087eb4" stroke-width="13"/>' : ''}
    ${area === 'rear' ? '<path d="M205 150 L257 110" stroke="#087eb4" stroke-width="13"/>' : ''}
  </svg>`;
}

function tintPhotoSvg(vehicle) {
  const p = tintPhotos[vehicle];
  return `<svg viewBox="0 0 1536 1024" role="img" aria-label="${vehicle} prata em vista de três quartos com simulação de película" class="tint-photo">
    <image href="assets/images/simulator-${p.file}.png" width="1536" height="1024"/>
    ${['windshield', 'frontSide', 'rearSide'].map(area => `<path d="${p[area]}" data-tint-glass="${area}" data-tint-photo="true" fill="transparent" stroke="transparent" stroke-width="2" stroke-linejoin="round"/>`).join('')}
  </svg>`;
}

function tintSideSvg(vehicle, miniature = false) {
  const p = tintVehicles[vehicle];
  const glass = (area, points) => `<polygon points="${points}" ${miniature ? 'fill="#648091"' : `data-tint-glass="${area}"`} stroke="#243d4b" stroke-width="5" stroke-linejoin="round"/>`;
  return `<svg viewBox="0 0 660 290" ${miniature ? 'aria-hidden="true"' : `role="img" aria-label="Vista lateral do ${vehicle}: vidros dianteiros e traseiros"`}>
    <ellipse cx="330" cy="255" rx="270" ry="13" fill="#193342" opacity=".1"/>
    <path d="${p.body}" fill="${miniature ? '#a8bac5' : '#dce5e9'}" stroke="#667e8d" stroke-width="4" stroke-linejoin="round"/>
    <path d="M112 182 H531 M249 164 V226 M340 162 V226" fill="none" stroke="#91a5b0" stroke-width="2"/>
    ${glass("rearSide", p.rear)}${glass("frontSide", p.front)}
    <path d="M306 172 h15 M408 172 h15" stroke="#607886" stroke-width="5" stroke-linecap="round"/>
    <path d="M81 187 h20" stroke="#c36c62" stroke-width="9"/><path d="M553 183 h22" stroke="#fff8da" stroke-width="9"/>
    ${[vehicle === 'Compact' ? 185 : 164, vehicle === 'Compact' ? 471 : 503].map(x => `<circle cx="${x}" cy="232" r="39" fill="#20333f"/><circle cx="${x}" cy="232" r="24" fill="#90a2ad"/><circle cx="${x}" cy="232" r="13" fill="#dce5e9"/><path d="M${x-21} 232 h42 M${x} 211 v42" stroke="#dce5e9" stroke-width="4"/>`).join("")}
  </svg>`;
}

function tintEndSvg(area) {
  const tall = ["SUV", "Truck", "CUV"].includes(tintState.vehicle);
  const y = tall ? 27 : 45;
  return `<svg viewBox="0 0 280 190" role="img" aria-label="${area === 'rear' ? 'Vista traseira' : 'Vista frontal'} do ${tintState.vehicle}">
    <ellipse cx="140" cy="173" rx="103" ry="9" fill="#193342" opacity=".1"/>
    <rect x="43" y="133" width="26" height="40" rx="8" fill="#20333f"/><rect x="211" y="133" width="26" height="40" rx="8" fill="#20333f"/>
    <path d="M40 151 L44 104 L70 ${y} Q140 ${y-15} 210 ${y} L236 104 L240 151 Q140 171 40 151Z" fill="#dce5e9" stroke="#667e8d" stroke-width="3"/>
    <path data-tint-glass="${area}" d="M62 98 L82 ${y+10} Q140 ${y} 198 ${y+10} L218 98Z" stroke="#243d4b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M54 119 h34 M192 119 h34" stroke="${area === 'rear' ? '#c36c62' : '#fff8da'}" stroke-width="10"/>
    <path d="M98 143 h84" stroke="#536b79" stroke-width="8"/><rect x="119" y="128" width="42" height="12" rx="2" fill="#fff"/>
  </svg>`;
}

function renderSimulatorSection() {
  return `<section class="section dark" id="simulador"><div class="wrap">
    <p class="eyebrow">SIMULADOR DE PELÍCULAS</p>
    <h2>Seu estilo. Sua tonalidade.</h2>
    <p>Escolha o veículo, selecione um vidro e experimente as tonalidades.</p>
    <div class="tint-app">
      <div class="tint-vehicles" role="group" aria-label="Tipo de carro">${Object.keys(tintVehicles).map(v => `<button type="button" data-tint-vehicle="${v}" aria-pressed="${v === 'Sedan'}">${tintVehicleIcon(v)}<span>${v}</span></button>`).join("")}</div>
      <div class="tint-layout">
        <div class="tint-controls">
          <div class="tint-controls-heading"><strong>Personalize os vidros</strong><button type="button" id="tint-reset">↺ Reiniciar</button></div>
          <fieldset><legend><b>01</b> Selecione a área</legend><p>Você pode usar uma tonalidade em cada área.</p>
            <div class="tint-areas">${Object.entries(tintAreas).map(([key, label]) => `<button type="button" data-tint-area="${key}" aria-pressed="${key === 'rearSide'}">${tintVehicleIcon('Sedan', key)}<span>${label}</span><small data-tint-label="${key}">Sem película</small></button>`).join("")}</div>
          </fieldset>
          <fieldset><legend><b>02</b> Escolha a tonalidade</legend><p id="tint-editing"></p>
            <div class="tint-tones">${Object.entries(tintTones).map(([key, [label, color]]) => `<button type="button" data-tint-tone="${key}" aria-pressed="${key === 'clear'}"><span class="tint-swatch" style="--swatch:${color}"></span><strong>${key === 'clear' ? 'Sem película' : key}</strong><small>${key === 'clear' ? 'Original' : label}</small></button>`).join("")}</div>
          </fieldset>
        </div>
        <div class="tint-preview">
          <div class="tint-preview-heading"><span id="tint-vehicle-name">Sedan</span><span>PRÉVIA ILUSTRATIVA</span></div>
          <div id="tint-drawing"></div>
          <div class="tint-preview-footer"><span>As áreas selecionadas aparecem contornadas em azul.</span><button type="button" id="tint-compare" aria-pressed="false">Ver sem película</button></div>
        </div>
      </div>
      <div class="tint-result"><div id="sim-summary" aria-live="polite"></div><a id="sim-whatsapp" class="button" target="_blank" rel="noopener">Solicitar essa configuração ↗</a></div>
    </div>
    <p class="notice">Simulação ilustrativa: as tonalidades não representam uma medição de transmissão de luz. A aparência varia conforme o vidro e a iluminação. Confirme com a equipe as opções adequadas para cada vidro.</p>
  </div></section>`;
}

function getSimulation() {
  return { vehicle: tintState.vehicle, area: tintState.area, tones: { ...tintState.tones } };
}

function updateVehiclePreview() {
  document.querySelectorAll('[data-tint-glass]').forEach(glass => {
    const area = glass.dataset.tintGlass;
    glass.style.fill = tintTones[tintState.compare ? 'clear' : tintState.tones[area]][1];
    glass.style.stroke = area === tintState.area ? '#008dcc' : '#243d4b';
    if (glass.dataset.tintPhoto) {
      const opacity = { clear: 0, G70: .16, G50: .3, G35: .46, G20: .62, G5: .8 };
      glass.style.fill = `rgba(8, 15, 21, ${opacity[tintState.compare ? 'clear' : tintState.tones[area]]})`;
      glass.style.stroke = area === tintState.area ? '#008dcc' : 'transparent';
    }
  });
  for (const [attribute, selected] of [['vehicle', tintState.vehicle], ['area', tintState.area], ['tone', tintState.tones[tintState.area]]]) {
    document.querySelectorAll(`[data-tint-${attribute}]`).forEach(button => button.setAttribute('aria-pressed', String(button.getAttribute(`data-tint-${attribute}`) === selected)));
  }
  document.querySelectorAll('[data-tint-label]').forEach(label => {
    const tone = tintState.tones[label.dataset.tintLabel];
    label.textContent = tone === 'clear' ? 'Sem película' : tone;
  });
  document.querySelector('#tint-editing').textContent = tintAreas[tintState.area];
  document.querySelector('#tint-vehicle-name').textContent = tintState.vehicle;
  const compare = document.querySelector('#tint-compare');
  compare.setAttribute('aria-pressed', String(tintState.compare));
  compare.textContent = tintState.compare ? 'Voltar à configuração' : 'Ver sem película';
  const choices = Object.entries(tintAreas).map(([key, label]) => `${label}: ${tintState.tones[key] === 'clear' ? 'Sem película' : tintState.tones[key]}`);
  document.querySelector('#sim-summary').textContent = `${tintState.vehicle} • ${choices.join(' • ')}`;
  document.querySelector('#sim-whatsapp').href = generateWhatsAppMessage(`Olá! Gostaria de um orçamento para um ${tintState.vehicle}.\n${choices.join('\n')}`);
}

function renderTintVehicle() {
  document.querySelector('#tint-drawing').innerHTML = `<div class="tint-side">${tintPhotoSvg(tintState.vehicle)}</div><div class="tint-rear-detail"><figure>${tintEndSvg('rear')}<figcaption>Vidro traseiro · vista esquemática</figcaption></figure><p>Laterais e para-brisa na imagem principal.<br>Vidro traseiro nesta vista complementar.</p></div>`;
  updateVehiclePreview();
}

function setTintTone(tone) {
  if (!Object.hasOwn(tintTones, tone)) throw new Error('Tonalidade inválida');
  tintState.tones[tintState.area] = tone;
  tintState.compare = false;
  updateVehiclePreview();
}

function initSimulator() {
  document.querySelectorAll('[data-tint-vehicle]').forEach(button => button.addEventListener('click', () => {
    tintState.vehicle = button.dataset.tintVehicle;
    renderTintVehicle();
  }));
  document.querySelectorAll('[data-tint-area]').forEach(button => button.addEventListener('click', () => {
    tintState.area = button.dataset.tintArea;
    updateVehiclePreview();
  }));
  document.querySelectorAll('[data-tint-tone]').forEach(button => button.addEventListener('click', () => setTintTone(button.dataset.tintTone)));
  document.querySelector('#tint-compare').addEventListener('click', () => { tintState.compare = !tintState.compare; updateVehiclePreview(); });
  document.querySelector('#tint-reset').addEventListener('click', () => {
    tintState.vehicle = 'Sedan'; tintState.area = 'rearSide'; tintState.compare = false;
    Object.keys(tintAreas).forEach(area => { tintState.tones[area] = 'clear'; });
    renderTintVehicle();
  });
  renderTintVehicle();
}
