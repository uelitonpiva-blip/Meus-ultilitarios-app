// ==========================================
// 1. CONFIGURAÇÃO DE CREDENCIAIS E APPS
// ==========================================
//const USUARIO_CORRETO = "Junio967";
//const SENHA_CORRETA = "34053988tt";

const SUPABASE_URL = 'https://ifwdgiuvfmzvwgvmmspw.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Z5V2HBQzCfUfeXFgLA7QKQ_DRhL9sTQ';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

const loginScreen = document.getElementById('login-screen');
const dashboardScreen = document.getElementById('dashboard-screen');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const btnLogin = document.getElementById('btn-login');
const btnLogout = document.getElementById('btn-logout');
const errorMsg = document.getElementById('error-msg');
const togglePasswordBtn = document.getElementById('toggle-password');

function alternarTelas(autenticado) {
    loginScreen.style.display = autenticado ? 'none' : 'flex';
    dashboardScreen.style.display = autenticado ? 'flex' : 'none';
}

async function realizarLogin() {
    errorMsg.style.display = 'none';
    const email = usernameInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        errorMsg.textContent = 'Preencha e-mail e senha.';
        errorMsg.style.display = 'block';
        return;
    }

    btnLogin.disabled = true;
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    btnLogin.disabled = false;

    if (error) {
        errorMsg.textContent = 'E-mail ou senha incorretos!';
        errorMsg.style.display = 'block';
        return;
    }

    passwordInput.value = '';
    alternarTelas(true);
    inicializarDashboard()
}

function inicializarDashboard() {
    const abaAtiva = document.querySelector('.tab-btn.active')?.dataset.category || 'todos';
    if (typeof renderizarApps === 'function') {
        renderizarApps(abaAtiva);
    } else if (typeof renderApps === 'function') {
        renderApps(abaAtiva);
    } else {
        document.querySelector('.tab-btn')?.click();
    }
}

btnLogin.addEventListener('click', realizarLogin);

btnLogout.addEventListener('click', async () => {
    await supabaseClient.auth.signOut();
    alternarTelas(false);
});

supabaseClient.auth.onAuthStateChange((_event, session) => {
    alternarTelas(Boolean(session));
    inicializarDashboard()
});

// Lista vazia por enquanto. Quando criar novos apps, basta adicionar objetos aqui dentro:
// Exemplo:
// { titulo: "Calculadora", descricao: "Cálculos rápidos", categoria: "produtividade", arquivo: "calc.html" }
const MEUS_APPS = [
    {
        titulo: "Treino",
        descricao: "Aplicativo pessoal, para acompanhamento de treinos de musculação e atividades fisicas.",
        categoria: "produtividade", // ou "projetos"
        arquivo:"Meu treino app/Treino.html"
    },
  {
        titulo: "Planner de estudos",
        descricao:"Aplicativo pessoal, para acompanhar e organizar estudos",
        categoria: "produtividade", // ou "projetos"
        arquivo:"Planner de estudos/Estudos.html"
   },
{
        titulo: "Treinador de código de cores de FO",
        descricao:"Joguinho para menorizar as cores das fibras de cada tubo loose ",
        categoria: "projetos", // ou "projetos"
        arquivo:"Treinador de código de cores FO/CCFO.html"
    },
  {
        titulo: "Visualizador SVG de tecnologia de fibra",
        descricao:"App para visualizar topoligias e tecnologia em fibra óptica ",
        categoria: "projetos", // ou "projetos"
        arquivo:"redes_opticas_hfc/Topologias.html"
    },
    {
        titulo: "Simula concursos",
        descricao:"App para simular e gerar simulados para concursos ",
        categoria: "produtividade", // ou "projetos"
        arquivo:"Simula concursos/Simula.html"
    },
    {
        titulo: "Planner de estudos músicais",
        descricao:"App para manter um cronograma de estudos e prática de instrumentos musicais ",
        categoria: "produtividade", // ou "projetos"
        arquivo:"Estudos musicais/Música_app.html"
    },
];

// ==========================================
// 2. REFERÊNCIAS AOS ELEMENTOS DA TELA
// =========================================
const tabButtons = document.querySelectorAll(".tab-btn");
const tituloAba = document.getElementById("titulo-aba");
const appsContainer = document.getElementById("apps-container");

function fazerLogout() {
    sessionStorage.removeItem("logado");
    usernameInput.value = "";
    usernameInput.value = "";
    dashboardScreen.style.display = "none";
    loginScreen.style.display = "flex";
}

// ==========================================
// 4. CONTROLE DE ABAS E RENDERIZAÇÃO
// ==========================================
function renderizarApps(categoriaSelecionada) {
    // Filtra os apps conforme a aba clicada
    const appsFiltrados = categoriaSelecionada === "todos"
        ? MEUS_APPS
        : MEUS_APPS.filter(app => app.categoria === categoriaSelecionada);

    // Se a lista estiver vazia, exibe a mensagem de estado vazio
    if (appsFiltrados.length === 0) {
        appsContainer.innerHTML = `
            <div class="empty-state">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
                <h3>Nenhum aplicativo aqui ainda</h3>
                <p>Quando criarmos seus utilitários, eles aparecerão nesta aba.</p>
            </div>
        `;
        return;
    }

    // Se houver apps cadastrados no array MEUS_APPS, cria os cartões na tela
    const grade = document.createElement("div");
    grade.className = "apps-grid";

    appsFiltrados.forEach(app => {
        const card = document.createElement("div");
        card.className = "app-card";
        card.innerHTML = `
            <div>
                <h3>${app.titulo}</h3>
                <p>${app.descricao}</p>
            </div>
            <a href="${app.arquivo}" class="app-link">Abrir Aplicativo</a>
        `;
        grade.appendChild(card);
    });

    appsContainer.innerHTML = "";
    appsContainer.appendChild(grade);
}

// ==========================================
// 5. EVENTOS DE CLIQUE E TECLADO
// ==========================================
btnLogin.addEventListener("click", realizarLogin);
btnLogout.addEventListener("click", fazerLogout);

passwordInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        realizarLogin();
    }
});

tabButtons.forEach(botao => {
    botao.addEventListener("click", function() {
        // Remove a classe ativa de todas as abas e aplica na aba clicada
        tabButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        // Atualiza o título e o conteúdo da aba
        const categoria = this.getAttribute("data-categoria");
        tituloAba.textContent = this.textContent;
        renderizarApps(categoria);
    });
});


if (passwordInput && togglePasswordBtn) {
  togglePasswordBtn.addEventListener("click", () => {
    const estaOculta = passwordInput.type === "password";

    passwordInput.type = estaOculta ? "text" : "password";
    togglePasswordBtn.textContent = estaOculta ? "Ocultar" : "Mostrar";
    togglePasswordBtn.setAttribute("aria-pressed", String(estaOculta));
    togglePasswordBtn.setAttribute(
      "aria-label",
      estaOculta ? "Ocultar senha" : "Mostrar senha"
    );
  });
}

// Verifica se já existe uma sessão ativa ao abrir a página
window.addEventListener("DOMContentLoaded", function() {
    if (sessionStorage.getItem("logado") === "true") {
        mostrarPainel();
    }
});
