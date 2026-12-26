/**
 * Dicionário de Cores por Norma (1 a 12)
 */
const STANDARDS = {
  ABNT: {
    label: 'ABNT / Telebrás',
    colors: [
      { id: 1, name: 'Verde', hex: '#16a34a' },
      { id: 2, name: 'Amarelo', hex: '#eab308' },
      { id: 3, name: 'Branco', hex: '#f8fafc' },
      { id: 4, name: 'Azul', hex: '#2563eb' },
      { id: 5, name: 'Vermelho', hex: '#dc2626' },
      { id: 6, name: 'Violeta', hex: '#9333ea' },
      { id: 7, name: 'Marrom', hex: '#854d0e' },
      { id: 8, name: 'Rosa', hex: '#f472b6' },
      { id: 9, name: 'Preto', hex: '#1e293b' },
      { id: 10, name: 'Cinza', hex: '#64748b' },
      { id: 11, name: 'Laranja', hex: '#f97316' },
      { id: 12, name: 'Aqua', hex: '#06b6d4' }
    ]
  },
  TIA: {
    label: 'TIA / EIA-598',
    colors: [
      { id: 1, name: 'Azul', hex: '#2563eb' },
      { id: 2, name: 'Laranja', hex: '#f97316' },
      { id: 3, name: 'Verde', hex: '#16a34a' },
      { id: 4, name: 'Marrom', hex: '#854d0e' },
      { id: 5, name: 'Cinza', hex: '#64748b' },
      { id: 6, name: 'Branco', hex: '#f8fafc' },
      { id: 7, name: 'Vermelho', hex: '#dc2626' },
      { id: 8, name: 'Preto', hex: '#1e293b' },
      { id: 9, name: 'Amarelo', hex: '#eab308' },
      { id: 10, name: 'Violeta', hex: '#9333ea' },
      { id: 11, name: 'Rosa', hex: '#f472b6' },
      { id: 12, name: 'Aqua', hex: '#06b6d4' }
    ]
  }
};

/**
 * Estado Global da Aplicação
 */
const state = {
  standard: 'ABNT',
  tubesCount: 12,
  fibersPerTube: 12,
  targetFiber: 87,
  selectedTube: null,
  selectedFiber: null,
  answered: false,
  soundEnabled: true,
  stats: {
    streak: 0,
    hits: 0,
    total: 0
  }
};

/**
 * Síntese de Áudio Web (Sem dependências externas)
 */
let audioCtx = null;

function playTone(type) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'roll') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.start(now);
      osc.stop(now + 0.15);
    } else if (type === 'success') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.09); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.18); // G5
      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.start(now);
      osc.stop(now + 0.38);
    } else if (type === 'error') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(150, now + 0.25);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    }
  } catch (e) {
    // Silencia erro caso bloqueado pelo navegador
  }
}

/**
 * Cálculos Ópticos
 */
function getTotalFibers() {
  return state.tubesCount * state.fibersPerTube;
}

function getColorInfo(positionIndex) {
  const palette = STANDARDS[state.standard].colors;
  const zeroBased = (positionIndex - 1) % 12;
  return palette[zeroBased];
}

function getTubeMeta(tubeIndex) {
  const baseColor = getColorInfo(tubeIndex);
  const ringCount = Math.floor((tubeIndex - 1) / 12); // 0 = sem faixa, 1 = 1 faixa (T13-T24), 2 = 2 faixas (T25-T36)
  let ringLabel = '';
  if (ringCount === 1) ringLabel = ' (1 faixa)';
  if (ringCount === 2) ringLabel = ' (2 faixas)';

  return {
    tubeIndex,
    name: `${baseColor.name}${ringLabel}`,
    shortName: baseColor.name,
    hex: baseColor.hex,
    ringCount
  };
}

function getCorrectSolution(fiberNumber) {
  const tubeIndex = Math.ceil(fiberNumber / state.fibersPerTube);
  const fiberPosInTube = ((fiberNumber - 1) % state.fibersPerTube) + 1;
  return {
    tubeIndex,
    fiberPosInTube,
    tubeMeta: getTubeMeta(tubeIndex),
    fiberMeta: getColorInfo(fiberPosInTube)
  };
}

/**
 * Referências do DOM
 */
const els = {
  statStreak: document.getElementById('stat-streak'),
  statHits: document.getElementById('stat-hits'),
  statAccuracy: document.getElementById('stat-accuracy'),
  btnStdAbnt: document.getElementById('btn-std-abnt'),
  btnStdTia: document.getElementById('btn-std-tia'),
  cableSelect: document.getElementById('cable-select'),
  customBuilder: document.getElementById('custom-builder'),
  customTubes: document.getElementById('custom-tubes'),
  customFibers: document.getElementById('custom-fibers'),
  customTotalBadge: document.getElementById('custom-total-badge'),
  btnApplyCustom: document.getElementById('btn-apply-custom'),
  cableSummaryBadge: document.getElementById('cable-summary-badge'),
  btnRoll: document.getElementById('btn-roll'),
  targetNumberBox: document.getElementById('target-number-box'),
  targetNumber: document.getElementById('target-number'),
  previewTube: document.getElementById('preview-tube'),
  previewTubeDot: document.getElementById('preview-tube-dot'),
  previewTubeText: document.getElementById('preview-tube-text'),
  previewFiber: document.getElementById('preview-fiber'),
  previewFiberDot: document.getElementById('preview-fiber-dot'),
  previewFiberText: document.getElementById('preview-fiber-text'),
  tubeRangeHint: document.getElementById('tube-range-hint'),
  fiberRangeHint: document.getElementById('fiber-range-hint'),
  tubeGrid: document.getElementById('tube-grid'),
  fiberGrid: document.getElementById('fiber-grid'),
  btnSubmit: document.getElementById('btn-submit'),
  feedbackPanel: document.getElementById('feedback-panel'),
  feedbackIcon: document.getElementById('feedback-icon'),
  feedbackTitle: document.getElementById('feedback-title'),
  feedbackSummary: document.getElementById('feedback-summary'),
  mathTrickText: document.getElementById('math-trick-text'),
  btnNext: document.getElementById('btn-next'),
  btnSound: document.getElementById('btn-sound'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  btnReference: document.getElementById('btn-reference'),
  referenceModal: document.getElementById('reference-modal'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  modalSubtitle: document.getElementById('modal-subtitle'),
  refTableHead: document.getElementById('ref-table-head'),
  refTableBody: document.getElementById('ref-table-body')
};

/**
 * Renderização das Grades de Seleção
 */
function renderGrids() {
  const totalFO = getTotalFibers();
  const stdLabel = STANDARDS[state.standard].label;

  els.cableSummaryBadge.textContent = `Cabo ${totalFO} FO (${state.tubesCount} × ${state.fibersPerTube}) • ${stdLabel}`;
  els.tubeRangeHint.textContent = state.tubesCount === 1 ? 'Tubo único' : `T1 a T${state.tubesCount}`;
  els.fiberRangeHint.textContent = state.fibersPerTube === 1 ? '1 fibra' : `F1 a F${state.fibersPerTube}`;

  // Grade de Tubos Loose
  els.tubeGrid.innerHTML = '';
  for (let t = 1; t <= state.tubesCount; t++) {
    const meta = getTubeMeta(t);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-option';
    btn.dataset.tube = t;

    if (state.selectedTube === t) {
      btn.classList.add('selected');
    }

    const ringClass = meta.ringCount === 1 ? 'ring-1' : meta.ringCount === 2 ? 'ring-2' : '';

    btn.innerHTML = `
      <span class="swatch ${ringClass}" style="background-color: ${meta.hex};"></span>
      <span class="option-info">
        <span class="option-index">Tubo ${t}</span>
        <span class="option-name">${meta.name}</span>
      </span>
    `;

    btn.addEventListener('click', () => selectTube(t));
    els.tubeGrid.appendChild(btn);
  }

  // Grade de Fibras (1 até state.fibersPerTube)
  els.fiberGrid.innerHTML = '';
  for (let f = 1; f <= state.fibersPerTube; f++) {
    const color = getColorInfo(f);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'color-option';
    btn.dataset.fiber = f;

    if (state.selectedFiber === f) {
      btn.classList.add('selected');
    }

    btn.innerHTML = `
      <span class="swatch" style="background-color: ${color.hex};"></span>
      <span class="option-info">
        <span class="option-index">Fibra ${f}</span>
        <span class="option-name">${color.name}</span>
      </span>
    `;

    btn.addEventListener('click', () => selectFiber(f));
    els.fiberGrid.appendChild(btn);
  }

  updateSelectionPreview();
}

function updateSelectionPreview() {
  if (state.selectedTube !== null) {
    const meta = getTubeMeta(state.selectedTube);
    els.previewTube.classList.add('selected');
    els.previewTubeDot.style.backgroundColor = meta.hex;
    els.previewTubeText.textContent = `T${meta.tubeIndex} • ${meta.name}`;
  } else {
    els.previewTube.classList.remove('selected');
    els.previewTubeDot.style.backgroundColor = 'var(--text-muted)';
    els.previewTubeText.textContent = '1. Selecione o Tubo';
  }

  if (state.selectedFiber !== null) {
    const color = getColorInfo(state.selectedFiber);
    els.previewFiber.classList.add('selected');
    els.previewFiberDot.style.backgroundColor = color.hex;
    els.previewFiberText.textContent = `F${color.id} • ${color.name}`;
  } else {
    els.previewFiber.classList.remove('selected');
    els.previewFiberDot.style.backgroundColor = 'var(--text-muted)';
    els.previewFiberText.textContent = '2. Selecione a Fibra';
  }

  els.btnSubmit.disabled = state.answered || state.selectedTube === null || state.selectedFiber === null;
}

/**
 * Interações do Usuário
 */
function selectTube(tubeIndex) {
  if (state.answered) return;
  playTone('click');
  state.selectedTube = tubeIndex;

  document.querySelectorAll('#tube-grid .color-option').forEach((btn) => {
    btn.classList.toggle('selected', Number(btn.dataset.tube) === tubeIndex);
  });

  updateSelectionPreview();
}

function selectFiber(fiberIndex) {
  if (state.answered) return;
  playTone('click');
  state.selectedFiber = fiberIndex;

  document.querySelectorAll('#fiber-grid .color-option').forEach((btn) => {
    btn.classList.toggle('selected', Number(btn.dataset.fiber) === fiberIndex);
  });

  updateSelectionPreview();
}

function rollNewNumber(avoidCurrent = true) {
  playTone('roll');
  const max = getTotalFibers();
  let nextNum = Math.floor(Math.random() * max) + 1;

  if (avoidCurrent && max > 1 && nextNum === state.targetFiber) {
    nextNum = (nextNum % max) + 1;
  }

  state.targetFiber = nextNum;
  state.selectedTube = null;
  state.selectedFiber = null;
  state.answered = false;

  // Animação visual do dado
  els.targetNumberBox.classList.add('rolling');
  setTimeout(() => {
    els.targetNumber.textContent = state.targetFiber;
    els.targetNumberBox.classList.remove('rolling');
  }, 120);

  // Auto-seleciona o tubo se houver apenas 1 tubo no cabo
  if (state.tubesCount === 1) {
    state.selectedTube = 1;
  }
  // Auto-seleciona a fibra se houver apenas 1 fibra por tubo
  if (state.fibersPerTube === 1) {
    state.selectedFiber = 1;
  }

  els.feedbackPanel.classList.add('hidden');
  els.feedbackPanel.classList.remove('is-correct', 'is-wrong');

  renderGrids();
}

function checkAnswer() {
  if (state.answered || state.selectedTube === null || state.selectedFiber === null) return;

  state.answered = true;
  const solution = getCorrectSolution(state.targetFiber);
  const isTubeCorrect = state.selectedTube === solution.tubeIndex;
  const isFiberCorrect = state.selectedFiber === solution.fiberPosInTube;
  const isAllCorrect = isTubeCorrect && isFiberCorrect;

  // Atualiza estatísticas
  state.stats.total += 1;
  if (isAllCorrect) {
    state.stats.hits += 1;
    state.stats.streak += 1;
    playTone('success');
  } else {
    state.stats.streak = 0;
    playTone('error');
  }
  updateStatsUI();

  // Destaca respostas nas grades e bloqueia botões
  document.querySelectorAll('#tube-grid .color-option').forEach((btn) => {
    const val = Number(btn.dataset.tube);
    btn.disabled = true;
    if (val === solution.tubeIndex) {
      btn.classList.add('correct-answer');
    } else if (val === state.selectedTube && !isTubeCorrect) {
      btn.classList.add('wrong-answer');
    }
  });

  document.querySelectorAll('#fiber-grid .color-option').forEach((btn) => {
    const val = Number(btn.dataset.fiber);
    btn.disabled = true;
    if (val === solution.fiberPosInTube) {
      btn.classList.add('correct-answer');
    } else if (val === state.selectedFiber && !isFiberCorrect) {
      btn.classList.add('wrong-answer');
    }
  });

  els.btnSubmit.disabled = true;

  // Monta feedback visual e explicação matemática
  els.feedbackPanel.classList.remove('hidden', 'is-correct', 'is-wrong');
  els.feedbackPanel.classList.add(isAllCorrect ? 'is-correct' : 'is-wrong');

  if (isAllCorrect) {
    els.feedbackIcon.textContent = '✓';
    els.feedbackTitle.textContent = 'Fusão Correta!';
  } else {
    els.feedbackIcon.textContent = '✕';
    els.feedbackTitle.textContent = 'Fusão Incorreta';
  }

  const userTubeMeta = getTubeMeta(state.selectedTube);
  const userFiberMeta = getColorInfo(state.selectedFiber);

  let summaryHTML = `A <strong>Fibra ${state.targetFiber}</strong> pertence ao <strong>Tubo ${solution.tubeIndex} (${solution.tubeMeta.name})</strong>, na cor <strong>${solution.fiberMeta.name} (${solution.fiberPosInTube}ª fibra)</strong>.`;
  if (!isAllCorrect) {
    summaryHTML += `<br><span style="color: #fca5a5;">Sua resposta: Tubo ${state.selectedTube} (${userTubeMeta.name}) • Fibra ${userFiberMeta.name} (${state.selectedFiber}ª).</span>`;
  }
  els.feedbackSummary.innerHTML = summaryHTML;

  // Explicação passo a passo pela tabuada do tubo
  const fpt = state.fibersPerTube;
  const completedTubes = solution.tubeIndex - 1;
  const baseMultiple = completedTubes * fpt;
  const tubeRangeStart = baseMultiple + 1;
  const tubeRangeEnd = solution.tubeIndex * fpt;

  let trickHTML = '';
  if (fpt === 1) {
    trickHTML = `Neste cabo há <strong>1 fibra por tubo</strong>, então o número da fibra (<strong>${state.targetFiber}</strong>) é exatamente o número do tubo (<strong>Tubo ${solution.tubeIndex}</strong>).`;
  } else if (completedTubes === 0) {
    trickHTML = `Como <strong>${state.targetFiber}</strong> é menor ou igual a <strong>${fpt}</strong>, ela está logo no <strong>1º Tubo</strong> (fibras ${tubeRangeStart} a ${tubeRangeEnd}), na posição <strong>${solution.fiberPosInTube} (${solution.fiberMeta.name})</strong>.`;
  } else {
    trickHTML = `Pela tabuada do <strong>${fpt}</strong>, o múltiplo anterior a ${state.targetFiber} é <strong>${baseMultiple}</strong> (${fpt} × ${completedTubes} = ${baseMultiple}).<br>` +
      `Isso fecha os <strong>${completedTubes} primeiros tubos</strong>. Logo, o <strong>Tubo ${solution.tubeIndex}</strong> vai da fibra <strong>${tubeRangeStart} até ${tubeRangeEnd}</strong>.<br>` +
      `Subtraindo: <strong>${state.targetFiber} − ${baseMultiple} = ${solution.fiberPosInTube}ª fibra (${solution.fiberMeta.name})</strong>.`;
  }
  els.mathTrickText.innerHTML = trickHTML;

  els.feedbackPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateStatsUI() {
  els.statStreak.textContent = state.stats.streak;
  els.statHits.textContent = `${state.stats.hits}/${state.stats.total}`;
  const pct = state.stats.total === 0 ? 0 : Math.round((state.stats.hits / state.stats.total) * 100);
  els.statAccuracy.textContent = `${pct}%`;
}

/**
 * Modal da Tabela de Referência (Cola)
 */
function openReferenceModal() {
  const stdLabel = STANDARDS[state.standard].label;
  const totalFO = getTotalFibers();
  els.modalSubtitle.textContent = `Padrão ${stdLabel} — Cabo ${totalFO} FO (${state.tubesCount} Tubos × ${state.fibersPerTube} Fibras)`;

  // Cabeçalho da Tabela
  let headHTML = '<th>Tubo Loose</th>';
  for (let f = 1; f <= state.fibersPerTube; f++) {
    const c = getColorInfo(f);
    headHTML += `<th><span class="table-dot" style="background:${c.hex}"></span>F${f} (${c.name})</th>`;
  }
  els.refTableHead.innerHTML = headHTML;

  // Linhas dos Tubos
  let bodyHTML = '';
  for (let t = 1; t <= state.tubesCount; t++) {
    const tMeta = getTubeMeta(t);
    bodyHTML += `<tr><td><span class="table-dot" style="background:${tMeta.hex}"></span>T${t} (${tMeta.name})</td>`;
    for (let f = 1; f <= state.fibersPerTube; f++) {
      const fiberNum = (t - 1) * state.fibersPerTube + f;
      const isCurrent = fiberNum === state.targetFiber;
      bodyHTML += `<td class="${isCurrent ? 'highlight-cell' : ''}">${fiberNum}</td>`;
    }
    bodyHTML += '</tr>';
  }
  els.refTableBody.innerHTML = bodyHTML;

  els.referenceModal.classList.remove('hidden');
}

function closeReferenceModal() {
  els.referenceModal.classList.add('hidden');
}

/**
 * Eventos e Inicialização
 */
function setStandard(std) {
  if (state.standard === std) return;
  playTone('click');
  state.standard = std;
  els.btnStdAbnt.classList.toggle('active', std === 'ABNT');
  els.btnStdTia.classList.toggle('active', std === 'TIA');

  if (state.answered) {
    rollNewNumber(false);
  } else {
    renderGrids();
  }
}

els.btnStdAbnt.addEventListener('click', () => setStandard('ABNT'));
els.btnStdTia.addEventListener('click', () => setStandard('TIA'));

els.cableSelect.addEventListener('change', (e) => {
  const val = e.target.value;
  if (val === 'custom') {
    els.customBuilder.classList.remove('hidden');
    updateCustomBadge();
    return;
  }

  els.customBuilder.classList.add('hidden');
  const [tubes, fibers] = val.split('x').map(Number);
  state.tubesCount = tubes;
  state.fibersPerTube = fibers;
  rollNewNumber(false);
});

function updateCustomBadge() {
  const t = Math.min(36, Math.max(1, Number(els.customTubes.value) || 1));
  const f = Number(els.customFibers.value) || 2;
  els.customTotalBadge.textContent = `Total: ${t * f} FO`;
}

els.customTubes.addEventListener('input', updateCustomBadge);
els.customFibers.addEventListener('change', updateCustomBadge);

els.btnApplyCustom.addEventListener('click', () => {
  const t = Math.min(36, Math.max(1, Number(els.customTubes.value) || 1));
  const f = Number(els.customFibers.value) || 2;
  els.customTubes.value = t;
  state.tubesCount = t;
  state.fibersPerTube = f;
  rollNewNumber(false);
});

els.btnRoll.addEventListener('click', () => rollNewNumber(true));
els.btnSubmit.addEventListener('click', checkAnswer);
els.btnNext.addEventListener('click', () => rollNewNumber(true));

els.btnSound.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  els.iconSoundOn.classList.toggle('hidden', !state.soundEnabled);
  els.iconSoundOff.classList.toggle('hidden', state.soundEnabled);
  if (state.soundEnabled) playTone('click');
});

els.btnReference.addEventListener('click', openReferenceModal);
els.btnCloseModal.addEventListener('click', closeReferenceModal);
els.referenceModal.addEventListener('click', (e) => {
  if (e.target === els.referenceModal) closeReferenceModal();
});

// Atalhos de Teclado (Enter para confirmar/avançar, Espaço para sortear, Esc para fechar modal)
document.addEventListener('keydown', (e) => {
  if (!els.referenceModal.classList.contains('hidden')) {
    if (e.key === 'Escape') closeReferenceModal();
    return;
  }

  if (e.key === 'Enter') {
    if (!state.answered && state.selectedTube !== null && state.selectedFiber !== null) {
      e.preventDefault();
      checkAnswer();
    } else if (state.answered) {
      e.preventDefault();
      rollNewNumber(true);
    }
  } else if (e.code === 'Space' && document.activeElement.tagName !== 'BUTTON' && document.activeElement.tagName !== 'SELECT' && document.activeElement.tagName !== 'INPUT') {
    e.preventDefault();
    rollNewNumber(true);
  }
});

// Inicializa com o exemplo clássico (Fibra 87 no cabo 144 FO 12x12)
renderGrids();
