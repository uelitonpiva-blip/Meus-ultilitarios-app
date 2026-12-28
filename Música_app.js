const STORAGE_KEY = 'musica_app_estudos_data_v2';
const CHECKS_KEY = 'musica_app_estudos_checks_v2';

const DEFAULT_DATA = {
  instruments: [
    {
      id: 'voice',
      emoji: '🎤',
      name: 'Voz',
      subtitle: 'Voz • Meta Sol 4 (G4) • Teto Sol#4 (G#4)',
      stages: [
        {
          id: 'v_s1',
          title: '1. Aquecimento',
          fullTitle: 'Aquecimento Vocal',
          desc: 'Soltura labial, língua, ressonância frontal e articulação das vogais.',
          durationMin: 3,
          color: '#6366f1',
          items: [
            { id: 'v1_1', title: 'Brrr (vibração labial)', desc: 'Solte o ar contínuo com lábios relaxados, sem forçar a garganta.' },
            { id: 'v1_2', title: 'Trrr (vibração de língua)', desc: 'Mantenha a língua leve para equilibrar a pressão do ar.' },
            { id: 'v1_3', title: 'Zzzz (zumbido frontal)', desc: 'Sinta a vibração nos lábios e na máscara facial.' },
            { id: 'v1_4', title: 'A-E-I-O-U (articulado)', desc: 'Transições claras entre as 5 vogais mantendo espaço interno confortável.' },
            { id: 'v1_5', title: 'A-E-I-O-U (vogais longas)', desc: 'Sustente cada vogal com estabilidade, apoio e afinação firme.' }
          ]
        },
        {
          id: 'v_s2',
          title: '2. Vocalizes',
          fullTitle: 'Vocalizes no Violão',
          desc: 'Afinação de quintas e escalas completas respeitando o teto vocal.',
          durationMin: 6,
          color: '#8b5cf6',
          items: [
            { id: 'v2_1', title: 'Quintas nos acordes (violão)', desc: 'Cante da tônica à 5ª justa (1 → 5 → 1) sobre os acordes.' },
            { id: 'v2_2', title: 'Escalas completas até Sol 4 (G4)', desc: 'Trabalhe com segurança um semitom abaixo do teto (Sol#4).' },
            { id: 'v2_3', title: 'Passagem leve (Mi 4 a Sol 4)', desc: 'Use sílabas suaves como "Vú" ou "Gô" para não empurrar peso.' }
          ]
        },
        {
          id: 'v_s3',
          title: '3. Respiração',
          fullTitle: 'Respiração & Apoio',
          desc: 'Controle diafragmático, staccato e desaquecimento final.',
          durationMin: 3,
          color: '#10b981',
          items: [
            { id: 'v3_1', title: 'Controle em "S"', desc: 'Inspiração baixa e saída contínua, uniforme e silenciosa.' },
            { id: 'v3_2', title: 'Staccato diafragmático', desc: 'Pulsos curtos em "S" ou "F" ativando o abdômen.' },
            { id: 'v3_3', title: 'Recuperação rápida', desc: 'Inspiração ágil e soltura relaxada para desaquecimento.' }
          ]
        }
      ]
    },
    {
      id: 'guitar',
      emoji: '🎸',
      name: 'Violão',
      subtitle: 'Violão • Técnica, Harmonia & Repertório',
      stages: [
        {
          id: 'g_s1',
          title: '1. Aquecimento',
          fullTitle: 'Aquecimento & Técnica',
          desc: 'Preparação muscular, sincronismo das mãos e agilidade de acordes.',
          durationMin: 5,
          color: '#f59e0b',
          items: [
            { id: 'g1_1', title: 'Alongamento de mãos/punhos', desc: 'Solte dedos, pulsos e antebraços com suavidade antes de tocar.' },
            { id: 'g1_2', title: 'Exercício cromático (1-2-3-4)', desc: 'Toque em todas as cordas no tempo do metrônomo priorizando limpeza.' },
            { id: 'g1_3', title: 'Coordenação P-I-M-A', desc: 'Dedilhado uniforme equilibrando o volume entre polegar e dedos.' },
            { id: 'g1_4', title: 'Alternância rápida de acordes', desc: 'Troque dois acordes mantendo a pulsação constante.' }
          ]
        },
        {
          id: 'g_s2',
          title: '2. Escalas',
          fullTitle: 'Escalas & Acordes',
          desc: 'Construção de digitações limpas, tríades e pestanas.',
          durationMin: 10,
          color: '#6366f1',
          items: [
            { id: 'g2_1', title: 'Escala Maior (sistema CAGED)', desc: 'Pratique em tempos lentos priorizando notas definidas.' },
            { id: 'g2_2', title: 'Tríades e acordes com 6ª / 7ª', desc: 'Explore inversões e novas digitações no braço.' },
            { id: 'g2_3', title: 'Prática de pestanas limpas', desc: 'Ajuste a pressão do polegar e a curvatura dos dedos.' }
          ]
        },
        {
          id: 'g_s3',
          title: '3. Ritmo',
          fullTitle: 'Ritmo & Repertório',
          desc: 'Levadas no metrônomo e aplicação prática em músicas.',
          durationMin: 10,
          color: '#10b981',
          items: [
            { id: 'g3_1', title: 'Batidas e levadas no metrônomo', desc: 'Mantenha a mão direita constante e relaxada.' },
            { id: 'g3_2', title: 'Execução de repertório em trechos', desc: 'Isole as partes difíceis antes de tocar inteiro.' },
            { id: 'g3_3', title: 'Revisão final (voz + violão)', desc: 'Una a execução rítmica com a afinação vocal.' }
          ]
        }
      ]
    }
  ]
};

const BREATH_PRESETS = [
  { in: 4, hold: 2, out: 10, label: 'Sopro "S" (s)', isStaccato: false },
  { in: 2, hold: 1, out: 8, label: 'Pulsos (total)', isStaccato: true },
  { in: 2, hold: 0, out: 6, label: 'Soltura (s)', isStaccato: false }
];

const PATTERNS = {
  fifths: ['Acorde', '1 (Tônica)', '5 (Quinta)', '1 (Tônica)'],
  scale: ['Dó', 'Ré', 'Mi', 'Fá', 'Sol 4', 'Fá', 'Mi', 'Ré', 'Dó']
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.instruments) && parsed.instruments.length > 0) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
}

function loadChecks() {
  try {
    return JSON.parse(localStorage.getItem(CHECKS_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function saveChecks() {
  localStorage.setItem(CHECKS_KEY, JSON.stringify(checks));
}

function uid(prefix = 'id') {
  return prefix + '_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
}

let appData = loadState();
let checks = loadChecks();
let currentInstIdx = 0;
let currentStageIdx = 0;
let remainingSec = 0;
let timerInterval = null;
let isRunning = false;
let bpm = 80;

function getInst() {
  if (currentInstIdx >= appData.instruments.length) currentInstIdx = 0;
  return appData.instruments[currentInstIdx];
}

function getStage() {
  const inst = getInst();
  if (!inst.stages.length) return null;
  if (currentStageIdx >= inst.stages.length) currentStageIdx = 0;
  return inst.stages[currentStageIdx];
}

// Web Audio API
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playClick(isAccent = false) {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = isAccent ? 980 : 660;
  gain.gain.setValueAtTime(isAccent ? 0.25 : 0.14, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.06);
}

function playStageBeep() {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = 523.25;
  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.35);
}

// Metrônomo
let metroOn = false;
let metroTimer = null;
let metroBeat = 0;

function buildMetroLeds() {
  const sig = parseInt(document.getElementById('metroSig').value, 10);
  const el = document.getElementById('metroLeds');
  el.innerHTML = '';
  for (let i = 0; i < sig; i++) {
    const d = document.createElement('div');
    d.className = 'led';
    d.id = 'led_' + i;
    el.appendChild(d);
  }
}

function stepMetronome() {
  const sig = parseInt(document.getElementById('metroSig').value, 10);
  for (let i = 0; i < sig; i++) {
    const led = document.getElementById('led_' + i);
    if (led) led.classList.remove('on', 'accent');
  }
  const isAccent = metroBeat === 0;
  const active = document.getElementById('led_' + metroBeat);
  if (active) {
    active.classList.add('on');
    if (isAccent) active.classList.add('accent');
  }
  playClick(isAccent);
  if (vocalGuideOn) advanceVocalGuide();
  metroBeat = (metroBeat + 1) % sig;
}

function startMetronomeLoop() {
  stopMetronomeLoop();
  metroBeat = 0;
  stepMetronome();
  metroTimer = setInterval(stepMetronome, (60 / bpm) * 1000);
}

function stopMetronomeLoop() {
  if (metroTimer) {
    clearInterval(metroTimer);
    metroTimer = null;
  }
  const sig = parseInt(document.getElementById('metroSig').value, 10);
  for (let i = 0; i < sig; i++) {
    const led = document.getElementById('led_' + i);
    if (led) led.classList.remove('on', 'accent');
  }
}

function toggleMetronome() {
  metroOn = !metroOn;
  document.getElementById('metroToggleBtn').classList.toggle('on', metroOn);
  document.getElementById('metroToggleText').textContent = 'Metrônomo: ' + (metroOn ? 'ON' : 'OFF');
  if (metroOn) startMetronomeLoop();
  else stopMetronomeLoop();
}

function setBpm(val) {
  bpm = Math.max(40, Math.min(200, parseInt(val, 10) || 80));
  document.getElementById('bpmValue').textContent = bpm;
  document.getElementById('metroSlider').value = bpm;
  if (metroOn) startMetronomeLoop();
}

function changeBpm(delta) {
  setBpm(bpm + delta);
}

function updateMetronomeSettings() {
  buildMetroLeds();
  if (metroOn) startMetronomeLoop();
}

// Guia de Vocalizes
let vocalPattern = 'fifths';
let vocalGuideOn = false;
let vocalStepIdx = 0;
let vocalFallbackTimer = null;

function renderVocalNodes() {
  const box = document.getElementById('pitchSteps');
  box.innerHTML = '';
  PATTERNS[vocalPattern].forEach((lbl, idx) => {
    const d = document.createElement('div');
    d.className = 'pitch-node' + (vocalGuideOn && idx === vocalStepIdx ? ' active' : '');
    d.textContent = lbl;
    box.appendChild(d);
  });
}

function setVocalPattern(pat) {
  vocalPattern = pat;
  vocalStepIdx = 0;
  document.getElementById('patFifthsBtn').classList.toggle('active', pat === 'fifths');
  document.getElementById('patScaleBtn').classList.toggle('active', pat === 'scale');
  renderVocalNodes();
}

function advanceVocalGuide() {
  const list = PATTERNS[vocalPattern];
  vocalStepIdx = (vocalStepIdx + 1) % list.length;
  renderVocalNodes();
}

function toggleVocalGuide() {
  vocalGuideOn = !vocalGuideOn;
  document.getElementById('vocalGuideToggleBtn').textContent = vocalGuideOn ? 'Parar Guia' : 'Iniciar Guia';
  if (vocalFallbackTimer) {
    clearInterval(vocalFallbackTimer);
    vocalFallbackTimer = null;
  }
  if (vocalGuideOn) {
    vocalStepIdx = 0;
    renderVocalNodes();
    if (!metroOn) vocalFallbackTimer = setInterval(advanceVocalGuide, (60 / bpm) * 1000);
  } else {
    renderVocalNodes();
  }
}

// Guia de Respiração
let activeBreathPreset = 0;
let breathOn = false;
let breathInterval = null;
let brPhase = 0;
let brTick = 0;

function selectBreathPreset(idx) {
  activeBreathPreset = idx;
  const p = BREATH_PRESETS[idx];
  document.getElementById('brIn').value = p.in;
  document.getElementById('brHold').value = p.hold;
  document.getElementById('brOut').value = p.out;
  document.getElementById('brOutLabel').textContent = p.label;
  for (let i = 0; i < 3; i++) {
    document.getElementById('brPreset' + i).classList.toggle('active', i === idx);
  }
  if (breathOn) toggleBreathGuide();
}

function toggleBreathGuide() {
  breathOn = !breathOn;
  document.getElementById('breathToggleBtn').textContent = breathOn ? 'Parar Respiração' : 'Iniciar Respiração';
  const circle = document.getElementById('breathCircle');
  const phaseEl = document.getElementById('breathPhase');
  const countEl = document.getElementById('breathCount');

  if (!breathOn) {
    clearInterval(breathInterval);
    breathInterval = null;
    circle.style.transform = 'scale(1)';
    phaseEl.textContent = 'Pronto';
    countEl.textContent = '-';
    return;
  }

  brPhase = 0;
  brTick = Math.max(1, parseInt(document.getElementById('brIn').value, 10) || 4);
  const isStaccato = BREATH_PRESETS[activeBreathPreset].isStaccato;

  const paint = () => {
    if (brPhase === 0) {
      phaseEl.textContent = 'Inspire';
      circle.style.transform = 'scale(1.15)';
    } else if (brPhase === 1) {
      phaseEl.textContent = 'Segure';
      circle.style.transform = 'scale(1.15)';
    } else {
      phaseEl.textContent = isStaccato ? 'Pulso S/F!' : 'Solte "S"';
      circle.style.transform = isStaccato
        ? (brTick % 2 === 0 ? 'scale(0.92)' : 'scale(1.04)')
        : 'scale(0.84)';
    }
    countEl.textContent = brTick;
  };

  paint();
  breathInterval = setInterval(() => {
    brTick--;
    if (brTick <= 0) {
      const dIn = Math.max(1, parseInt(document.getElementById('brIn').value, 10) || 4);
      const dHold = Math.max(0, parseInt(document.getElementById('brHold').value, 10) || 0);
      const dOut = Math.max(1, parseInt(document.getElementById('brOut').value, 10) || 8);
      if (brPhase === 0) {
        if (dHold > 0) { brPhase = 1; brTick = dHold; }
        else { brPhase = 2; brTick = dOut; }
      } else if (brPhase === 1) {
        brPhase = 2; brTick = dOut;
      } else {
        brPhase = 0; brTick = dIn;
      }
    }
    paint();
  }, 1000);
}

// Timer
function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
}

function updateTimerUI() {
  document.getElementById('timerDisplay').textContent = formatTime(remainingSec);
  const inst = getInst();
  const st = getStage();
  const total = st ? st.durationMin * 60 : 1;
  const pct = total > 0 ? Math.min(100, Math.max(0, ((total - remainingSec) / total) * 100)) : 0;

  const totalMin = inst.stages.reduce((acc, s) => acc + (Number(s.durationMin) || 0), 0);
  document.getElementById('totalTimeBadge').textContent = `Total: ${formatTime(Math.round(totalMin * 60))}`;

  const segs = document.getElementById('progressSegments');
  segs.innerHTML = '';
  inst.stages.forEach((s, idx) => {
    const seg = document.createElement('div');
    seg.className = 'segment';
    seg.onclick = () => selectStage(idx);
    const fill = document.createElement('div');
    fill.className = 'segment-fill';
    if (idx < currentStageIdx) fill.style.width = '100%';
    else if (idx === currentStageIdx) fill.style.width = pct + '%';
    else fill.style.width = '0%';
    seg.appendChild(fill);
    segs.appendChild(seg);
  });
}

function toggleTimer() {
  if (isRunning) pauseTimer();
  else startTimer();
}

function startTimer() {
  if (!getStage()) return;
  getAudioCtx();
  isRunning = true;
  document.getElementById('startPauseBtn').textContent = '⏸ Pausar';
  if (metroOn) startMetronomeLoop();
  timerInterval = setInterval(() => {
    if (remainingSec > 0) {
      remainingSec--;
      if (remainingSec <= 3 && remainingSec > 0) playClick(false);
      updateTimerUI();
    } else {
      playStageBeep();
      pauseTimer();
      const inst = getInst();
      if (currentStageIdx < inst.stages.length - 1) selectStage(currentStageIdx + 1);
    }
  }, 1000);
}

function pauseTimer() {
  isRunning = false;
  document.getElementById('startPauseBtn').textContent = '▶ Iniciar';
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  if (metroOn) stopMetronomeLoop();
}

function resetStageTimer() {
  pauseTimer();
  const st = getStage();
  remainingSec = st ? Math.round(st.durationMin * 60) : 0;
  updateTimerUI();
}

function adjustCurrentTime(delta) {
  remainingSec = Math.max(0, remainingSec + delta);
  updateTimerUI();
}

function selectStage(idx) {
  pauseTimer();
  currentStageIdx = idx;
  const st = getStage();
  remainingSec = st ? Math.round(st.durationMin * 60) : 0;
  renderAll();
}

function nextStage() {
  const inst = getInst();
  if (!inst.stages.length) return;
  selectStage((currentStageIdx + 1) % inst.stages.length);
}

// Settings
document.getElementById('toggleSettingsBtn').onclick = () => {
  document.getElementById('settingsPanel').classList.toggle('hidden');
};

function renderDurationInputs() {
  const inst = getInst();
  document.getElementById('settingsTitle').textContent = `AJUSTAR DURAÇÃO DAS ETAPAS • ${inst.name.toUpperCase()} (MINUTOS)`;
  const list = document.getElementById('durationInputsList');
  list.innerHTML = '';
  inst.stages.forEach((st, idx) => {
    const row = document.createElement('div');
    row.className = 'duration-row';
    row.innerHTML = `
      <div class="duration-label">
        <span class="duration-dot" style="background:${st.color || '#6366f1'}"></span>
        <span>${escapeHtml(st.title)}</span>
      </div>
      <div class="duration-input-wrap">
        <input type="number" id="durInput_${idx}" min="0.5" max="120" step="0.5" value="${st.durationMin}" />
        <span>min</span>
      </div>
    `;
    list.appendChild(row);
  });
}

function applyDurations() {
  getInst().stages.forEach((st, idx) => {
    const val = parseFloat(document.getElementById('durInput_' + idx).value);
    if (!isNaN(val) && val > 0) st.durationMin = val;
  });
  saveState();
  resetStageTimer();
  document.getElementById('settingsPanel').classList.add('hidden');
  renderStagesGrid();
}

function restoreDefaultDurations() {
  const inst = getInst();
  const def = DEFAULT_DATA.instruments.find(i => i.id === inst.id);
  if (def) {
    inst.stages.forEach((st, idx) => {
      if (def.stages[idx]) st.durationMin = def.stages[idx].durationMin;
    });
    saveState();
    resetStageTimer();
    renderAll();
  }
}

// Render
function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function renderInstruments() {
  const inst = getInst();
  document.body.classList.toggle('theme-guitar', inst.id === 'guitar');
  document.getElementById('instrumentSubtitle').textContent = inst.subtitle || `${inst.name} • Rotina de estudos`;

  const pills = document.getElementById('instrumentPills');
  pills.innerHTML = '';
  appData.instruments.forEach((item, idx) => {
    const b = document.createElement('button');
    b.className = 'inst-pill' + (idx === currentInstIdx ? ' active' : '');
    b.textContent = `${item.emoji || '🎵'} ${item.name}`;
    b.onclick = () => {
      pauseTimer();
      currentInstIdx = idx;
      currentStageIdx = 0;
      const st = getStage();
      remainingSec = st ? Math.round(st.durationMin * 60) : 0;
      renderAll();
    };
    pills.appendChild(b);
  });

  // Global progress
  let total = 0;
  let done = 0;
  inst.stages.forEach(s => {
    total += s.items.length;
    done += s.items.filter(it => !!checks[it.id]).length;
  });
  document.getElementById('globalProgressPill').textContent = `✓ ${done}/${total}`;
}

function renderStagesGrid() {
  const inst = getInst();
  const grid = document.getElementById('stagesGrid');
  grid.innerHTML = '';
  inst.stages.forEach((st, idx) => {
    const done = st.items.filter(it => !!checks[it.id]).length;
    const tile = document.createElement('button');
    tile.className = 'stage-tile' + (idx === currentStageIdx ? ' active' : '');
    tile.onclick = () => selectStage(idx);
    tile.innerHTML = `
      <div class="stage-tile-title">${escapeHtml(st.title)}</div>
      <div class="stage-tile-meta">${st.durationMin} min • ${done}/${st.items.length}</div>
    `;
    grid.appendChild(tile);
  });

  const addTile = document.createElement('button');
  addTile.className = 'stage-tile stage-tile-add';
  addTile.textContent = '+ Nova Etapa';
  addTile.onclick = openAddStageModal;
  grid.appendChild(addTile);
}

function renderChecklist() {
  const inst = getInst();
  const st = getStage();
  const kicker = document.getElementById('checklistKicker');
  const container = document.getElementById('checklistContainer');

  if (!st) {
    document.getElementById('stageBadge').textContent = `● ${inst.name.toUpperCase()}`;
    document.getElementById('heroStageTitle').textContent = 'Sem etapas';
    document.getElementById('heroStageDesc').textContent = 'Adicione uma nova etapa abaixo.';
    kicker.textContent = 'CHECKLIST';
    container.innerHTML = '<div class="empty-state">Clique em <strong>+ Nova Etapa</strong> para começar.</div>';
    document.getElementById('vocalGuideBox').classList.add('hidden');
    document.getElementById('breathGuideBox').classList.add('hidden');
    return;
  }

  document.getElementById('stageBadge').textContent = `● ETAPA ${currentStageIdx + 1} DE ${inst.stages.length}`;
  document.getElementById('heroStageTitle').textContent = st.fullTitle || st.title;
  document.getElementById('heroStageDesc').textContent = st.desc || '';
  kicker.textContent = `CHECKLIST • ${(st.fullTitle || st.title).toUpperCase()}`;

  container.innerHTML = '';
  if (!st.items.length) {
    container.innerHTML = '<div class="empty-state">Nenhuma rotina nesta etapa. Clique em <strong>+ Nova Rotina / Exercício</strong>.</div>';
  } else {
    st.items.forEach(item => {
      const isDone = !!checks[item.id];
      const card = document.createElement('div');
      card.className = 'check-card' + (isDone ? ' done' : '');
      card.innerHTML = `
        <div class="check-main" onclick="toggleCheck('${item.id}')">
          <div class="custom-check">${isDone ? '✓' : ''}</div>
          <div>
            <div class="check-title">${escapeHtml(item.title)}</div>
            <div class="check-desc">${escapeHtml(item.desc)}</div>
          </div>
        </div>
        <div class="check-actions">
          <button class="icon-btn" title="Editar" onclick="openEditRoutineModal('${item.id}')">✎</button>
          <button class="icon-btn" title="Excluir" onclick="confirmDeleteRoutine('${item.id}')">🗑</button>
        </div>
      `;
      container.appendChild(card);
    });
  }

  const isVoice = inst.id === 'voice';
  document.getElementById('vocalGuideBox').classList.toggle('hidden', !(isVoice && currentStageIdx === 1));
  document.getElementById('breathGuideBox').classList.toggle('hidden', !(isVoice && currentStageIdx === 2));
  if (isVoice && currentStageIdx === 1) renderVocalNodes();
}

function toggleCheck(id) {
  checks[id] = !checks[id];
  saveChecks();
  renderAll();
}

function clearCurrentChecks() {
  const st = getStage();
  if (!st) return;
  st.items.forEach(it => delete checks[it.id]);
  saveChecks();
  renderAll();
}

function renderAll() {
  renderInstruments();
  renderDurationInputs();
  renderStagesGrid();
  renderChecklist();
  updateTimerUI();
}

// Modals
const formModal = document.getElementById('formModal');
const confirmModal = document.getElementById('confirmModal');

function openFormModal({ title, bodyHtml, onSave, onDelete }) {
  document.getElementById('formModalTitle').textContent = title;
  document.getElementById('formModalBody').innerHTML = bodyHtml;
  document.getElementById('formModalSaveBtn').onclick = onSave;
  const delBtn = document.getElementById('formModalDeleteBtn');
  if (onDelete) {
    delBtn.classList.remove('hidden');
    delBtn.onclick = onDelete;
  } else {
    delBtn.classList.add('hidden');
    delBtn.onclick = null;
  }
  formModal.classList.remove('hidden');
}

function closeFormModal() {
  formModal.classList.add('hidden');
}

function openConfirmModal(title, text, onConfirm) {
  document.getElementById('confirmModalTitle').textContent = title;
  document.getElementById('confirmModalText').textContent = text;
  document.getElementById('confirmModalYesBtn').onclick = () => {
    closeConfirmModal();
    onConfirm();
  };
  confirmModal.classList.remove('hidden');
}

function closeConfirmModal() {
  confirmModal.classList.add('hidden');
}

// CRUD Instrumentos
document.getElementById('addInstrumentBtn').onclick = () => {
  openFormModal({
    title: 'Novo Instrumento',
    bodyHtml: `
      <div class="field">
        <label>Nome</label>
        <input type="text" id="mf_instName" placeholder="Ex: Teclado, Bateria, Teoria" />
      </div>
      <div class="field">
        <label>Emoji</label>
        <input type="text" id="mf_instEmoji" value="🎵" />
      </div>
    `,
    onSave: () => {
      const name = document.getElementById('mf_instName').value.trim();
      const emoji = document.getElementById('mf_instEmoji').value.trim() || '🎵';
      if (!name) return;
      appData.instruments.push({
        id: uid('inst'),
        emoji,
        name,
        subtitle: `${name} • Rotina de estudos`,
        stages: [
          { id: uid('st'), title: '1. Aquecimento', fullTitle: 'Aquecimento', desc: 'Preparação inicial.', durationMin: 5, color: '#6366f1', items: [] }
        ]
      });
      currentInstIdx = appData.instruments.length - 1;
      currentStageIdx = 0;
      remainingSec = 5 * 60;
      saveState();
      closeFormModal();
      renderAll();
    }
  });
};

document.getElementById('editInstrumentBtn').onclick = () => {
  const inst = getInst();
  openFormModal({
    title: 'Editar Instrumento',
    bodyHtml: `
      <div class="field">
        <label>Nome</label>
        <input type="text" id="mf_instName" value="${escapeHtml(inst.name)}" />
      </div>
      <div class="field">
        <label>Emoji</label>
        <input type="text" id="mf_instEmoji" value="${escapeHtml(inst.emoji || '🎵')}" />
      </div>
    `,
    onSave: () => {
      const name = document.getElementById('mf_instName').value.trim();
      if (!name) return;
      inst.name = name;
      inst.emoji = document.getElementById('mf_instEmoji').value.trim() || '🎵';
      saveState();
      closeFormModal();
      renderAll();
    },
    onDelete: appData.instruments.length > 1 ? () => {
      closeFormModal();
      openConfirmModal('Excluir Instrumento', `Deseja excluir "${inst.name}"?`, () => {
        appData.instruments.splice(currentInstIdx, 1);
        currentInstIdx = 0;
        currentStageIdx = 0;
        const st = getStage();
        remainingSec = st ? Math.round(st.durationMin * 60) : 0;
        saveState();
        renderAll();
      });
    } : null
  });
};

// CRUD Etapas
function openAddStageModal() {
  openFormModal({
    title: 'Nova Etapa',
    bodyHtml: `
      <div class="field">
        <label>Título</label>
        <input type="text" id="mf_stTitle" placeholder="Ex: 4. Improvisação" />
      </div>
      <div class="field">
        <label>Descrição</label>
        <input type="text" id="mf_stDesc" placeholder="Objetivo desta etapa..." />
      </div>
      <div class="field">
        <label>Duração (minutos)</label>
        <input type="number" id="mf_stDur" min="0.5" max="120" step="0.5" value="5" />
      </div>
    `,
    onSave: () => {
      const title = document.getElementById('mf_stTitle').value.trim();
      const desc = document.getElementById('mf_stDesc').value.trim();
      const dur = parseFloat(document.getElementById('mf_stDur').value) || 5;
      if (!title) return;
      const inst = getInst();
      inst.stages.push({ id: uid('st'), title, fullTitle: title, desc, durationMin: dur, color: '#6366f1', items: [] });
      currentStageIdx = inst.stages.length - 1;
      remainingSec = Math.round(dur * 60);
      saveState();
      closeFormModal();
      renderAll();
    }
  });
}

document.getElementById('editStageBtn').onclick = () => {
  const st = getStage();
  if (!st) return;
  openFormModal({
    title: 'Editar Etapa',
    bodyHtml: `
      <div class="field">
        <label>Título</label>
        <input type="text" id="mf_stTitle" value="${escapeHtml(st.fullTitle || st.title)}" />
      </div>
      <div class="field">
        <label>Descrição</label>
        <input type="text" id="mf_stDesc" value="${escapeHtml(st.desc || '')}" />
      </div>
      <div class="field">
        <label>Duração (minutos)</label>
        <input type="number" id="mf_stDur" min="0.5" max="120" step="0.5" value="${st.durationMin}" />
      </div>
    `,
    onSave: () => {
      const title = document.getElementById('mf_stTitle').value.trim();
      if (!title) return;
      st.title = title;
      st.fullTitle = title;
      st.desc = document.getElementById('mf_stDesc').value.trim();
      st.durationMin = parseFloat(document.getElementById('mf_stDur').value) || st.durationMin;
      remainingSec = Math.round(st.durationMin * 60);
      saveState();
      closeFormModal();
      renderAll();
    },
    onDelete: () => {
      closeFormModal();
      openConfirmModal('Excluir Etapa', `Deseja excluir "${st.title}"?`, () => {
        const inst = getInst();
        inst.stages.splice(currentStageIdx, 1);
        currentStageIdx = Math.max(0, currentStageIdx - 1);
        const nextSt = getStage();
        remainingSec = nextSt ? Math.round(nextSt.durationMin * 60) : 0;
        saveState();
        renderAll();
      });
    }
  });
};

// CRUD Rotinas
document.getElementById('addRoutineBtn').onclick = () => {
  const st = getStage();
  if (!st) return;
  openFormModal({
    title: 'Nova Rotina / Exercício',
    bodyHtml: `
      <div class="field">
        <label>Nome</label>
        <input type="text" id="mf_rtTitle" placeholder="Ex: Arpejos em Sol Maior" />
      </div>
      <div class="field">
        <label>Descrição</label>
        <textarea id="mf_rtDesc" rows="3" placeholder="Como executar..."></textarea>
      </div>
    `,
    onSave: () => {
      const title = document.getElementById('mf_rtTitle').value.trim();
      const desc = document.getElementById('mf_rtDesc').value.trim();
      if (!title) return;
      st.items.push({ id: uid('rt'), title, desc });
      saveState();
      closeFormModal();
      renderAll();
    }
  });
};

function openEditRoutineModal(itemId) {
  const st = getStage();
  if (!st) return;
  const item = st.items.find(i => i.id === itemId);
  if (!item) return;
  openFormModal({
    title: 'Editar Rotina',
    bodyHtml: `
      <div class="field">
        <label>Nome</label>
        <input type="text" id="mf_rtTitle" value="${escapeHtml(item.title)}" />
      </div>
      <div class="field">
        <label>Descrição</label>
        <textarea id="mf_rtDesc" rows="3">${escapeHtml(item.desc)}</textarea>
      </div>
    `,
    onSave: () => {
      const title = document.getElementById('mf_rtTitle').value.trim();
      if (!title) return;
      item.title = title;
      item.desc = document.getElementById('mf_rtDesc').value.trim();
      saveState();
      closeFormModal();
      renderAll();
    }
  });
}

function confirmDeleteRoutine(itemId) {
  const st = getStage();
  if (!st) return;
  const item = st.items.find(i => i.id === itemId);
  if (!item) return;
  openConfirmModal('Excluir Rotina', `Deseja excluir "${item.title}"?`, () => {
    st.items = st.items.filter(i => i.id !== itemId);
    delete checks[itemId];
    saveChecks();
    saveState();
    renderAll();
  });
}

// Inicialização
buildMetroLeds();
const initialStage = getStage();
remainingSec = initialStage ? Math.round(initialStage.durationMin * 60) : 0;
renderAll();
