// =========================================================
// CAMINHO DO ARQUIVO JSON LOCAL (dentro da pasta do app)
// =========================================================
const QUESTIONS_JSON_URL = './dados/questoes.json';

// =========================================================
// ESTADO E PERSISTÊNCIA (localStorage)
// =========================================================
const KEYS = {
  questions: 'simula_questions_v2',
  history: 'simula_history_v1',
  stats: 'simula_stats_v1',
  theme: 'simula_theme_v1'
};

let questions = [];
let history = [];
let stats = { totalAnswered: 0, totalCorrect: 0, byMateria: {}, byBanca: {}, missedIds: [] };
let activeQuiz = null;

function normalizeQuestions(list) {
  if (!Array.isArray(list)) return [];
  return list
    .filter(item => item && item.enunciado && item.banca && item.materia && item.gabarito)
    .map((item, idx) => {
      const tipo = item.tipo === 'certo_errado' ? 'certo_errado' : 'multipla';
      return {
        id: item.id || `json-${idx + 1}-${Date.now()}`,
        banca: String(item.banca).trim(),
        materia: String(item.materia).trim(),
        ano: item.ano || 2026,
        tipo,
        enunciado: String(item.enunciado).trim(),
        alternativas: tipo === 'multipla' ? (item.alternativas || {}) : undefined,
        gabarito: String(item.gabarito).trim().toUpperCase(),
        comentario: item.comentario || '',
        exemplo: !!item.exemplo
      };
    });
}

async function fetchExternalQuestions() {
  try {
    const res = await fetch(QUESTIONS_JSON_URL, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const parsed = await res.json();
    const list = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.questions) ? parsed.questions : []);
    return normalizeQuestions(list);
  } catch (err) {
    console.warn('Não foi possível carregar o JSON externo:', err.message);
    return [];
  }
}

async function loadData() {
  try {
    const savedH = localStorage.getItem(KEYS.history);
    history = savedH ? JSON.parse(savedH) : [];

    const savedS = localStorage.getItem(KEYS.stats);
    if (savedS) {
      stats = { totalAnswered: 0, totalCorrect: 0, byMateria: {}, byBanca: {}, missedIds: [], ...JSON.parse(savedS) };
    }
  } catch (_) {
    history = [];
    stats = { totalAnswered: 0, totalCorrect: 0, byMateria: {}, byBanca: {}, missedIds: [] };
  }

  try {
    const savedQ = localStorage.getItem(KEYS.questions);
    if (savedQ) {
      const parsedQ = JSON.parse(savedQ);
      if (Array.isArray(parsedQ) && parsedQ.length > 0) {
        questions = normalizeQuestions(parsedQ);
        saveData();
        return;
      }
    }
  } catch (_) {
    // Se o localStorage estiver corrompido, tenta carregar do arquivo externo
  }

  questions = await fetchExternalQuestions();
  saveData();
}

function saveData() {
  localStorage.setItem(KEYS.questions, JSON.stringify(questions));
  localStorage.setItem(KEYS.history, JSON.stringify(history));
  localStorage.setItem(KEYS.stats, JSON.stringify(stats));
}

// =========================================================
// UI HELPERS
// =========================================================
function toast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px)';
    setTimeout(() => el.remove(), 300);
  }, 3000);
}

function customConfirm(title, message) {
  return new Promise((resolve) => {
    const modal = document.getElementById('confirm-modal');
    document.getElementById('confirm-title').textContent = title;
    document.getElementById('confirm-message').textContent = message;
    modal.classList.remove('hidden');

    const cleanup = (val) => {
      modal.classList.add('hidden');
      resolve(val);
    };
    document.getElementById('confirm-ok').onclick = () => cleanup(true);
    document.getElementById('confirm-cancel').onclick = () => cleanup(false);
  });
}

function initTheme() {
  const saved = localStorage.getItem(KEYS.theme) || 'dark';
  document.documentElement.classList.toggle('dark', saved === 'dark');
  document.getElementById('theme-toggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(KEYS.theme, isDark ? 'dark' : 'light');
  });
}

function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) target.classList.remove('hidden');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('tab-active', btn.dataset.tab === tabName);
  });

  document.querySelectorAll('.nav-btn-mobile').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabName === 'inicio') renderHome();
  if (tabName === 'banco') renderBank();
  if (tabName === 'desempenho') renderPerformance();
}

// =========================================================
// ABA 1: INÍCIO
// =========================================================
function getFilteredQuestions() {
  const banca = document.getElementById('cfg-banca').value;
  const materia = document.getElementById('cfg-materia').value;
  const tipo = document.getElementById('cfg-tipo').value;
  const onlyMissed = document.getElementById('cfg-only-missed').checked;

  return questions.filter(q => {
    if (banca !== 'TODAS' && q.banca !== banca) return false;
    if (materia !== 'TODAS' && q.materia !== materia) return false;
    if (tipo !== 'TODAS' && q.tipo !== tipo) return false;
    if (onlyMissed && !stats.missedIds.includes(q.id)) return false;
    return true;
  });
}

function updateFilterMatchBadge() {
  const count = getFilteredQuestions().length;
  document.getElementById('available-match-badge').textContent =
    `${count} ${count === 1 ? 'questão disponível' : 'questões disponíveis'}`;
}

function renderHome() {
  document.getElementById('nav-count-badge').textContent = questions.length;
  document.getElementById('stat-home-total-q').textContent = questions.length;
  document.getElementById('stat-home-answered').textContent = stats.totalAnswered;
  const acc = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;
  document.getElementById('stat-home-acc').textContent = `${acc}%`;
  document.getElementById('stat-home-missed').textContent = stats.missedIds.length;

  const bancaSel = document.getElementById('cfg-banca');
  const matSel = document.getElementById('cfg-materia');
  const prevB = bancaSel.value;
  const prevM = matSel.value;

  const bancas = [...new Set(questions.map(q => q.banca))].sort();
  const materias = [...new Set(questions.map(q => q.materia))].sort();

  bancaSel.innerHTML = '<option value="TODAS">Todas as bancas</option>' + bancas.map(b => `<option value="${b}">${b}</option>`).join('');
  matSel.innerHTML = '<option value="TODAS">Todas as matérias</option>' + materias.map(m => `<option value="${m}">${m}</option>`).join('');

  if ([...bancaSel.options].some(o => o.value === prevB)) bancaSel.value = prevB;
  if ([...matSel.options].some(o => o.value === prevM)) matSel.value = prevM;

  updateFilterMatchBadge();
}

function startQuiz(customList = null) {
  let pool = customList ? [...customList] : getFilteredQuestions();
  if (pool.length === 0) {
    toast('Nenhuma questão encontrada com esses filtros.', 'error');
    return;
  }

  pool.sort(() => Math.random() - 0.5);

  const qtd = customList ? pool.length : Math.max(1, parseInt(document.getElementById('cfg-qtd').value || '10', 10));
  const selected = pool.slice(0, Math.min(qtd, pool.length));
  const timerMin = Math.max(0, parseInt(document.getElementById('cfg-timer').value || '0', 10));
  const immediate = document.getElementById('cfg-immediate').checked;

  if (activeQuiz && activeQuiz.interval) clearInterval(activeQuiz.interval);

  activeQuiz = {
    items: selected,
    index: 0,
    answers: {},
    flags: {},
    immediate,
    timerSec: timerMin * 60,
    remainingSec: timerMin * 60,
    interval: null,
    finished: false
  };

  if (activeQuiz.timerSec > 0) {
    activeQuiz.interval = setInterval(() => {
      if (!activeQuiz || activeQuiz.finished) return;
      activeQuiz.remainingSec--;
      renderTimer();
      if (activeQuiz.remainingSec <= 0) {
        clearInterval(activeQuiz.interval);
        toast('Tempo esgotado! Finalizando simulado.', 'info');
        finishQuiz(true);
      }
    }, 1000);
  }

  document.getElementById('nav-active-badge').classList.remove('hidden');
  document.getElementById('quiz-empty-state').classList.add('hidden');
  document.getElementById('quiz-result-container').classList.add('hidden');
  document.getElementById('quiz-active-container').classList.remove('hidden');

  renderQuizQuestion();
  switchTab('simulado');
}

function renderTimer() {
  const box = document.getElementById('quiz-timer-box');
  const txt = document.getElementById('quiz-timer-text');
  if (!activeQuiz || activeQuiz.timerSec <= 0) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  const m = String(Math.floor(activeQuiz.remainingSec / 60)).padStart(2, '0');
  const s = String(activeQuiz.remainingSec % 60).padStart(2, '0');
  txt.textContent = `${m}:${s}`;
  txt.classList.toggle('text-danger', activeQuiz.remainingSec <= 60);
}

// =========================================================
// ABA 2: SIMULADO
// =========================================================
function renderQuizQuestion() {
  if (!activeQuiz || activeQuiz.finished) return;
  const q = activeQuiz.items[activeQuiz.index];
  const total = activeQuiz.items.length;
  const answeredCount = Object.keys(activeQuiz.answers).length;

  document.getElementById('quiz-progress-label').textContent = `Questão ${activeQuiz.index + 1} de ${total}`;
  document.getElementById('quiz-answered-label').textContent = `${answeredCount} ${answeredCount === 1 ? 'respondida' : 'respondidas'}`;
  document.getElementById('quiz-progress-bar').style.width = `${((activeQuiz.index + 1) / total) * 100}%`;
  document.getElementById('btn-toggle-immediate-mode').textContent = `Gabarito: ${activeQuiz.immediate ? 'Imediato' : 'No final'}`;
  renderTimer();

  document.getElementById('q-tag-banca').textContent = q.banca;
  document.getElementById('q-tag-materia').textContent = q.materia;
  document.getElementById('q-tag-ano').textContent = q.ano || '—';
  document.getElementById('q-tag-exemplo').classList.toggle('hidden', !q.exemplo);

  const flagged = !!activeQuiz.flags[q.id];
  const flagBtn = document.getElementById('btn-flag-question');
  document.getElementById('flag-text').textContent = flagged ? 'Marcada para revisar' : 'Marcar para revisar';
  document.getElementById('flag-icon').setAttribute('fill', flagged ? 'currentColor' : 'none');
  flagBtn.classList.toggle('flagged', flagged);

  document.getElementById('q-enunciado').textContent = q.enunciado;

  const optsContainer = document.getElementById('q-options');
  const userAns = activeQuiz.answers[q.id];
  const showFeedback = activeQuiz.immediate && !!userAns;

  const entries = q.tipo === 'certo_errado'
    ? [['C', 'Certo'], ['E', 'Errado']]
    : Object.entries(q.alternativas || {}).filter(([, v]) => v && v.trim() !== '');

  optsContainer.innerHTML = entries.map(([key, text]) => {
    let cls = 'option-card';
    if (showFeedback) {
      if (key === q.gabarito) cls += ' correct';
      else if (key === userAns) cls += ' wrong';
      else cls += ' dimmed';
    } else if (key === userAns) {
      cls += ' selected';
    }

    return `
      <button type="button" data-opt="${key}" class="${cls}">
        <span class="option-badge">${key}</span>
        <span>${text}</span>
      </button>
    `;
  }).join('');

  optsContainer.querySelectorAll('button[data-opt]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeQuiz.answers[q.id] = btn.dataset.opt;
      renderQuizQuestion();
    });
  });

  const expBox = document.getElementById('q-explanation-box');
  if (showFeedback) {
    const isRight = userAns === q.gabarito;
    expBox.classList.remove('hidden');
    expBox.className = `explanation-box ${isRight ? 'ok' : 'err'}`;
    document.getElementById('q-explanation-status').textContent = isRight
      ? `✓ Você acertou! Gabarito: ${q.gabarito}`
      : `✗ Você marcou ${userAns}. Gabarito correto: ${q.gabarito}`;
    document.getElementById('q-explanation-text').textContent = q.comentario || 'Sem comentário cadastrado para esta questão.';
  } else {
    expBox.classList.add('hidden');
  }

  document.getElementById('btn-prev-q').disabled = activeQuiz.index === 0;
  document.getElementById('btn-next-q').disabled = activeQuiz.index === total - 1;

  const grid = document.getElementById('quiz-grid');
  grid.innerHTML = activeQuiz.items.map((item, idx) => {
    let cls = 'grid-btn';
    if (idx === activeQuiz.index) cls += ' current';
    else if (activeQuiz.flags[item.id]) cls += ' flagged';
    else if (activeQuiz.answers[item.id]) cls += ' answered';
    return `<button type="button" data-idx="${idx}" class="${cls}">${idx + 1}</button>`;
  }).join('');

  grid.querySelectorAll('button[data-idx]').forEach(b => {
    b.addEventListener('click', () => {
      activeQuiz.index = parseInt(b.dataset.idx, 10);
      renderQuizQuestion();
    });
  });
}

async function finishQuiz(skipConfirm = false) {
  if (!activeQuiz || activeQuiz.finished) return;
  if (!skipConfirm) {
    const unanswered = activeQuiz.items.length - Object.keys(activeQuiz.answers).length;
    const msg = unanswered > 0
      ? `Você ainda tem ${unanswered} ${unanswered === 1 ? 'questão sem resposta' : 'questões sem resposta'}. Deseja finalizar mesmo assim?`
      : 'Deseja finalizar o simulado e ver seu gabarito comentado?';
    const ok = await customConfirm('Finalizar Simulado', msg);
    if (!ok) return;
  }

  if (activeQuiz.interval) clearInterval(activeQuiz.interval);
  activeQuiz.finished = true;
  document.getElementById('nav-active-badge').classList.add('hidden');

  let correct = 0;
  let wrong = 0;

  activeQuiz.items.forEach(q => {
    const userAns = activeQuiz.answers[q.id];
    if (!userAns) return;
    const isRight = userAns === q.gabarito;
    stats.totalAnswered++;
    if (isRight) {
      correct++;
      stats.totalCorrect++;
      stats.missedIds = stats.missedIds.filter(id => id !== q.id);
    } else {
      wrong++;
      if (!stats.missedIds.includes(q.id)) stats.missedIds.push(q.id);
    }

    if (!stats.byMateria[q.materia]) stats.byMateria[q.materia] = { answered: 0, correct: 0 };
    stats.byMateria[q.materia].answered++;
    if (isRight) stats.byMateria[q.materia].correct++;

    if (!stats.byBanca[q.banca]) stats.byBanca[q.banca] = { answered: 0, correct: 0 };
    stats.byBanca[q.banca].answered++;
    if (isRight) stats.byBanca[q.banca].correct++;
  });

  const total = activeQuiz.items.length;
  const pct = Math.round((correct / total) * 100);

  history.unshift({
    date: new Date().toLocaleString('pt-BR'),
    total,
    correct,
    wrong,
    pct
  });
  if (history.length > 30) history = history.slice(0, 30);
  saveData();

  document.getElementById('quiz-active-container').classList.add('hidden');
  document.getElementById('quiz-result-container').classList.remove('hidden');
  document.getElementById('res-correct').textContent = correct;
  document.getElementById('res-wrong').textContent = wrong;
  document.getElementById('res-pct').textContent = `${pct}%`;
  document.getElementById('res-subtitle').textContent = `Você acertou ${correct} de ${total} questões (${pct}%).`;

  document.getElementById('res-review-list').innerHTML = activeQuiz.items.map((q, i) => {
    const u = activeQuiz.answers[q.id];
    const isRight = u === q.gabarito;
    const statusBadge = !u
      ? '<span class="tag tag-muted">Em branco</span>'
      : isRight
        ? '<span class="tag tag-brand">Acertou</span>'
        : `<span class="tag tag-amber">Errou (marcou ${u})</span>`;
    return `
      <div class="review-card">
        <div class="review-meta">
          <strong>#${i + 1} • ${q.banca} • ${q.materia}</strong>
          ${statusBadge}
        </div>
        <p class="question-statement">${q.enunciado}</p>
        <p class="text-success"><strong>Gabarito: ${q.gabarito}</strong></p>
        <p class="explanation-text">${q.comentario || 'Sem comentário.'}</p>
      </div>
    `;
  }).join('');
}

// =========================================================
// ABA 3: BANCO DE QUESTÕES
// =========================================================
function syncFormTypeUI() {
  const tipo = document.getElementById('f-tipo').value;
  const optContainer = document.getElementById('f-options-container');
  const gabSel = document.getElementById('f-gabarito');
  if (tipo === 'certo_errado') {
    optContainer.classList.add('hidden');
    gabSel.innerHTML = '<option value="C">C — Certo</option><option value="E">E — Errado</option>';
  } else {
    optContainer.classList.remove('hidden');
    gabSel.innerHTML = ['A', 'B', 'C', 'D', 'E'].map(l => `<option value="${l}">${l}</option>`).join('');
  }
}

function openQuestionFormPanel() {
  const panel = document.getElementById('question-form-panel');
  const toggleBtn = document.getElementById('btn-toggle-add-question');
  if (panel) panel.classList.remove('hidden');
  if (toggleBtn) toggleBtn.textContent = 'Fechar formulário';
}

function closeQuestionFormPanel() {
  const panel = document.getElementById('question-form-panel');
  const toggleBtn = document.getElementById('btn-toggle-add-question');
  if (panel) panel.classList.add('hidden');
  if (toggleBtn) toggleBtn.textContent = '+ Adicionar Questão';
}

function resetQuestionForm() {
  document.getElementById('question-form').reset();
  document.getElementById('f-id').value = '';
  document.getElementById('form-q-title').textContent = 'Adicionar Nova Questão';
  document.getElementById('btn-cancel-edit').classList.add('hidden');
  syncFormTypeUI();
  closeQuestionFormPanel();
}

function renderBank() {
  document.getElementById('nav-count-badge').textContent = questions.length;
  const query = (document.getElementById('bank-search').value || '').toLowerCase();
  const filtered = questions.filter(q =>
    q.enunciado.toLowerCase().includes(query) ||
    q.banca.toLowerCase().includes(query) ||
    q.materia.toLowerCase().includes(query)
  );

  const list = document.getElementById('bank-list');
  if (filtered.length === 0) {
    list.innerHTML = '<p class="muted">Nenhuma questão encontrada. Adicione pelo formulário ou edite dados/questoes.json no Acode.</p>';
    return;
  }

  list.innerHTML = filtered.map(q => `
    <div class="bank-item">
      <div class="bank-item-top">
        <div class="tags-row">
          <span class="tag tag-brand">${q.banca}</span>
          <span class="tag tag-neutral">${q.materia}</span>
          <span class="tag tag-muted">${q.tipo === 'certo_errado' ? 'Certo/Errado' : 'Múltipla'}</span>
          <span class="tag tag-brand">Gab: ${q.gabarito}</span>
          ${q.exemplo ? '<span class="tag tag-amber">Exemplo inédito</span>' : ''}
        </div>
        <div class="bank-actions">
          <button type="button" data-edit="${q.id}" class="btn btn-secondary btn-sm">Editar</button>
          <button type="button" data-del="${q.id}" class="btn btn-danger-soft btn-sm">Excluir</button>
        </div>
      </div>
      <p class="explanation-text">${q.enunciado}</p>
    </div>
  `).join('');

  list.querySelectorAll('button[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = questions.find(x => x.id === btn.dataset.edit);
      if (!q) return;
      document.getElementById('f-id').value = q.id;
      document.getElementById('f-banca').value = q.banca;
      document.getElementById('f-materia').value = q.materia;
      document.getElementById('f-ano').value = q.ano || 2026;
      document.getElementById('f-tipo').value = q.tipo;
      syncFormTypeUI();
      document.getElementById('f-enunciado').value = q.enunciado;
      if (q.tipo === 'multipla' && q.alternativas) {
        ['A', 'B', 'C', 'D', 'E'].forEach(l => {
          document.getElementById(`f-opt-${l}`).value = q.alternativas[l] || '';
        });
      }
      document.getElementById('f-gabarito').value = q.gabarito;
      document.getElementById('f-comentario').value = q.comentario || '';
      document.getElementById('f-exemplo').checked = !!q.exemplo;
      document.getElementById('form-q-title').textContent = 'Editar Questão';
      document.getElementById('btn-cancel-edit').classList.remove('hidden');
      openQuestionFormPanel();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  list.querySelectorAll('button[data-del]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await customConfirm('Excluir Questão', 'Tem certeza que deseja remover esta questão do banco?');
      if (!ok) return;
      questions = questions.filter(x => x.id !== btn.dataset.del);
      stats.missedIds = stats.missedIds.filter(id => id !== btn.dataset.del);
      saveData();
      renderBank();
      toast('Questão removida.', 'info');
    });
  });
}

// =========================================================
// ABA 4: DESEMPENHO
// =========================================================
function renderBreakdown(containerId, map) {
  const el = document.getElementById(containerId);
  const entries = Object.entries(map || {});
  if (entries.length === 0) {
    el.innerHTML = '<p class="muted">Responda a um simulado para ver esta métrica.</p>';
    return;
  }
  el.innerHTML = entries
    .sort((a, b) => b[1].answered - a[1].answered)
    .map(([name, val]) => {
      const pct = val.answered > 0 ? Math.round((val.correct / val.answered) * 100) : 0;
      const barClass = pct >= 75 ? 'bar-ok' : pct >= 50 ? 'bar-mid' : 'bar-low';
      return `
        <div class="bar-row">
          <div class="bar-labels">
            <span>${name}</span>
            <span>${val.correct}/${val.answered} (${pct}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${barClass}" style="width:${pct}%;"></div>
          </div>
        </div>
      `;
    }).join('');
}

function renderPerformance() {
  document.getElementById('perf-total').textContent = stats.totalAnswered;
  document.getElementById('perf-correct').textContent = stats.totalCorrect;
  document.getElementById('perf-wrong').textContent = Math.max(0, stats.totalAnswered - stats.totalCorrect);
  const acc = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;
  document.getElementById('perf-acc').textContent = `${acc}%`;

  renderBreakdown('perf-by-materia', stats.byMateria);
  renderBreakdown('perf-by-banca', stats.byBanca);

  const missedEl = document.getElementById('perf-missed-list');
  const missedItems = questions.filter(q => stats.missedIds.includes(q.id));
  missedEl.innerHTML = missedItems.length === 0
    ? '<p class="muted">Nenhuma questão errada pendente de revisão.</p>'
    : missedItems.map(q => `
      <div class="history-row">
        <div>
          <strong class="text-danger">${q.banca} • ${q.materia}</strong>
          <p class="explanation-text">${q.enunciado}</p>
        </div>
      </div>
    `).join('');

  const histEl = document.getElementById('perf-history-list');
  histEl.innerHTML = history.length === 0
    ? '<p class="muted">Nenhum simulado concluído ainda.</p>'
    : history.map(h => `
      <div class="history-row">
        <span class="muted">${h.date}</span>
        <strong>${h.correct}/${h.total} acertos</strong>
        <span class="tag ${h.pct >= 70 ? 'tag-brand' : 'tag-amber'}">${h.pct}%</span>
      </div>
    `).join('');
}

// =========================================================
// INICIALIZAÇÃO
// =========================================================
document.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  await loadData();
  syncFormTypeUI();
  renderHome();

  document.getElementById('btn-toggle-add-question').addEventListener('click', () => {
    const panel = document.getElementById('question-form-panel');
    const isHidden = panel.classList.contains('hidden');
    if (isHidden) {
      openQuestionFormPanel();
    } else {
      resetQuestionForm();
    }
  });

  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelectorAll('[data-goto]').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.goto));
  });

  ['cfg-banca', 'cfg-materia', 'cfg-tipo', 'cfg-only-missed'].forEach(id => {
    document.getElementById(id).addEventListener('change', updateFilterMatchBadge);
  });
  document.getElementById('btn-start-quiz').addEventListener('click', () => startQuiz());

  const retryMissedFn = () => {
    const list = questions.filter(q => stats.missedIds.includes(q.id));
    if (list.length === 0) return toast('Você ainda não tem questões erradas para refazer!', 'info');
    startQuiz(list);
  };
  document.getElementById('btn-quick-retry-missed').addEventListener('click', retryMissedFn);
  document.getElementById('btn-perf-retry-missed').addEventListener('click', retryMissedFn);

  document.getElementById('btn-prev-q').addEventListener('click', () => {
    if (activeQuiz && activeQuiz.index > 0) { activeQuiz.index--; renderQuizQuestion(); }
  });
  document.getElementById('btn-next-q').addEventListener('click', () => {
    if (activeQuiz && activeQuiz.index < activeQuiz.items.length - 1) { activeQuiz.index++; renderQuizQuestion(); }
  });
  document.getElementById('btn-flag-question').addEventListener('click', () => {
    if (!activeQuiz) return;
    const q = activeQuiz.items[activeQuiz.index];
    activeQuiz.flags[q.id] = !activeQuiz.flags[q.id];
    renderQuizQuestion();
  });
  document.getElementById('btn-toggle-immediate-mode').addEventListener('click', () => {
    if (!activeQuiz) return;
    activeQuiz.immediate = !activeQuiz.immediate;
    renderQuizQuestion();
  });
  document.getElementById('btn-finish-quiz').addEventListener('click', () => finishQuiz(false));

  document.getElementById('f-tipo').addEventListener('change', syncFormTypeUI);
  document.getElementById('btn-cancel-edit').addEventListener('click', resetQuestionForm);
  document.getElementById('question-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = document.getElementById('f-id').value;
    const tipo = document.getElementById('f-tipo').value;
    const item = {
      id: id || `user-${Date.now()}`,
      banca: document.getElementById('f-banca').value.trim(),
      materia: document.getElementById('f-materia').value.trim(),
      ano: parseInt(document.getElementById('f-ano').value || '2026', 10),
      tipo,
      enunciado: document.getElementById('f-enunciado').value.trim(),
      alternativas: tipo === 'multipla' ? {
        A: document.getElementById('f-opt-A').value.trim(),
        B: document.getElementById('f-opt-B').value.trim(),
        C: document.getElementById('f-opt-C').value.trim(),
        D: document.getElementById('f-opt-D').value.trim(),
        E: document.getElementById('f-opt-E').value.trim()
      } : undefined,
      gabarito: document.getElementById('f-gabarito').value,
      comentario: document.getElementById('f-comentario').value.trim(),
      exemplo: document.getElementById('f-exemplo').checked
    };

    if (id) {
      const idx = questions.findIndex(x => x.id === id);
      if (idx >= 0) questions[idx] = item;
      toast('Questão atualizada!', 'success');
    } else {
      questions.unshift(item);
      toast('Questão adicionada ao banco!', 'success');
    }
    saveData();
    resetQuestionForm();
    renderBank();
  });

  document.getElementById('bank-search').addEventListener('input', renderBank);

  document.getElementById('btn-clear-stats').addEventListener('click', async () => {
    const ok = await customConfirm('Zerar Estatísticas', 'Seu histórico e taxas de acerto serão apagados. As questões do banco permanecerão intactas.');
    if (!ok) return;
    stats = { totalAnswered: 0, totalCorrect: 0, byMateria: {}, byBanca: {}, missedIds: [] };
    history = [];
    saveData();
    renderPerformance();
    toast('Estatísticas zeradas.', 'info');
  });
});
