const TOPOLOGIAS_DATA = [
  {
    id: "p2mp",
    titulo: "Ponto a Multiponto (P2MP / PON)",
    subtitulo: "Arquitetura em Árvore • GPON, EPON e XGS-PON",
    resumo: "Uma única porta óptica da central (OLT) é dividida passivamente por splitters ópticos para atender até 64 ou 128 assinantes.",
    meioFisico: "100% Fibra Óptica Monomodo (G.652.D / G.657.A2)",
    naturezaSinal: "TDMA (Upstream) e Broadcast criptografado (Downstream) em 1490nm/1310nm ou 1577nm/1270nm.",
    vantagens: [
      "Reduz drasticamente a quantidade de fibras saindo da central.",
      "Planta externa 100% passiva (sem necessidade de energia elétrica nos postes).",
      "Excelente custo-benefício para atendimento residencial e comercial em massa."
    ],
    limitacoes: [
      "Largura de banda da porta PON é compartilhada entre os assinantes do ramo.",
      "Atenuação elevada causada pelos divisores ópticos (ex: splitter 1:16 perde ~13,8 dB)."
    ],
    componentes: [
      { nome: "OLT (Central)", desc: "Equipamento ativo na central que controla o sincronismo TDMA, autentica ONTs e converte tráfego IP para sinal óptico." },
      { nome: "Cabo Troncal (Feeder)", desc: "Cabo óptico de alta capacidade que sai do DIO da central até o splitter primário." },
      { nome: "Splitter Óptico (1:N)", desc: "Divisor óptico passivo (PLC) que divide a potência luminosa em múltiplas saídas (1:2, 1:4, 1:8, 1:16, 1:32 ou 1:64)." },
      { nome: "ONT / ONU (Cliente)", desc: "Terminal óptico na residência do assinante que converte luz em sinal Ethernet/Wi-Fi." }
    ],
    svg: `
      <svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg">
        <line x1="150" y1="160" x2="340" y2="160" class="base-line-optical"/>
        <line x1="150" y1="160" x2="340" y2="160" class="signal-flow-optical"/>

        <path d="M 410 145 C 500 145, 520 55, 630 55" class="base-line-optical"/>
        <path d="M 410 145 C 500 145, 520 55, 630 55" class="signal-flow-optical"/>

        <path d="M 410 155 C 500 155, 520 125, 630 125" class="base-line-optical"/>
        <path d="M 410 155 C 500 155, 520 125, 630 125" class="signal-flow-optical"/>

        <path d="M 410 165 C 500 165, 520 195, 630 195" class="base-line-optical"/>
        <path d="M 410 165 C 500 165, 520 195, 630 195" class="signal-flow-optical"/>

        <path d="M 410 175 C 500 175, 520 265, 630 265" class="base-line-optical"/>
        <path d="M 410 175 C 500 175, 520 265, 630 265" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="30" y="105" width="120" height="110" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="90" y="152" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">OLT</text>
          <text x="90" y="172" fill="#94a3b8" font-size="11" text-anchor="middle">Central Office</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="200" y="132" width="90" height="22" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="1"/>
          <text x="245" y="147" fill="#38bdf8" font-size="11" text-anchor="middle">Cabo Feeder</text>
        </g>

        <g class="svg-node" data-node="2">
          <polygon points="340,120 410,140 410,180 340,200" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="375" y="164" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">Splitter</text>
          <text x="375" y="218" fill="#a855f7" font-size="11" text-anchor="middle">Divisor 1:N</text>
        </g>

        <g class="svg-node" data-node="3">
          <rect x="630" y="30" width="185" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="722" y="59" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">ONT Assinante 1</text>

          <rect x="630" y="100" width="185" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="722" y="129" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">ONT Assinante 2</text>

          <rect x="630" y="170" width="185" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="722" y="199" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">ONT Assinante 3</text>

          <rect x="630" y="240" width="185" height="48" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="722" y="269" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">ONT Assinante N</text>
        </g>
      </svg>
    `
  },
  {
    id: "p2p",
    titulo: "Ponto a Ponto (P2P Dedicado)",
    subtitulo: "Link Exclusivo • Metro Ethernet, Links Corporativos e Backhaul",
    resumo: "Cada cliente ou estação possui uma ou duas fibras exclusivas conectadas diretamente a uma porta dedicada na central.",
    meioFisico: "1 fibra (BiDi WDM) ou 2 fibras (TX/RX separados)",
    naturezaSinal: "Transmissão Ethernet óptica direta (1G, 10G, 25G, 100G) sem compartilhamento de meio.",
    vantagens: [
      "Banda 100% dedicada, simétrica e com latência baixíssima.",
      "Menor perda óptica (sem splitters no caminho), permitindo longas distâncias.",
      "Isolamento físico total, ideal para contratos SLA corporativos e ERBs."
    ],
    limitacoes: [
      "Alto consumo de portas ópticas (SFP/SFP+) na central.",
      "Maior ocupação de fibras nos cabos troncais da cidade."
    ],
    componentes: [
      { nome: "Switch Core / Roteador", desc: "Equipamento óptico de agregação na central com transceivers SFP/SFP+/QSFP dedicados por cliente." },
      { nome: "Fibra Dedicada", desc: "Via óptica exclusiva do DIO da central até o DIO/conversor no cliente, passando apenas por fusões." },
      { nome: "CPE Corporativo / ERB", desc: "Roteador empresarial, Data Center ou Estação Rádio Base (4G/5G) que recebe o enlace exclusivo." }
    ],
    svg: `
      <svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg">
        <line x1="190" y1="115" x2="620" y2="65" class="base-line-optical"/>
        <line x1="190" y1="115" x2="620" y2="65" class="signal-flow-optical"/>

        <line x1="190" y1="160" x2="620" y2="160" class="base-line-optical"/>
        <line x1="190" y1="160" x2="620" y2="160" class="signal-flow-optical"/>

        <line x1="190" y1="205" x2="620" y2="255" class="base-line-optical"/>
        <line x1="190" y1="205" x2="620" y2="255" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="40" y="85" width="150" height="150" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="115" y="152" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">Switch Metro</text>
          <text x="115" y="172" fill="#94a3b8" font-size="11" text-anchor="middle">Portas Dedicadas</text>
        </g>

        <g class="svg-node" data-node="1">
          <text x="405" y="75" fill="#38bdf8" font-size="11" text-anchor="middle">Fibra Exclusiva 10 Gbps</text>
          <text x="405" y="148" fill="#38bdf8" font-size="11" text-anchor="middle">Fibra Exclusiva 1 Gbps</text>
          <text x="405" y="246" fill="#38bdf8" font-size="11" text-anchor="middle">Fibra Exclusiva 25 Gbps</text>
        </g>

        <g class="svg-node" data-node="2">
          <rect x="620" y="38" width="195" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="717" y="70" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Empresa / Corporativo</text>

          <rect x="620" y="133" width="195" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="717" y="165" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Data Center / Cloud</text>

          <rect x="620" y="228" width="195" height="54" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="717" y="260" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Torre 5G / ERB</text>
        </g>
      </svg>
    `
  },
  {
    id: "anel",
    titulo: "Anel Óptico (Metro Ring / Backbone)",
    subtitulo: "Alta Disponibilidade • DWDM, OTN e SDH/MPLS-TP",
    resumo: "Conecta múltiplos POPs e centrais em circuito fechado com redundância automática de rota em menos de 50 milissegundos.",
    meioFisico: "Pares de Fibra Óptica em rotas geograficamente distintas",
    naturezaSinal: "Multiplexação por comprimento de onda (DWDM) ou quadros ópticos OTN com proteção 1+1.",
    vantagens: [
      "Proteção contra rompimento de cabo: se um lado rompe, o tráfego inverte o sentido.",
      "Altíssima capacidade de transporte (centenas de Gbps a vários Tbps).",
      "Facilita a interligação entre bairros e cidades."
    ],
    limitacoes: [
      "Exige planejamento de rotas físicas separadas para evitar ponto único de falha.",
      "Custo elevado de equipamentos ópticos (ROADM, transponders, EDFA)."
    ],
    componentes: [
      { nome: "POP Central (Core)", desc: "Nó principal de roteamento e agregação interligado ao backbone nacional." },
      { nome: "Nó de Trânsito / ROADM", desc: "Adiciona e extrai comprimentos de onda (lambdas) no anel sem conversão elétrica." },
      { nome: "Rota Principal & Proteção", desc: "Caminhos ópticos horário e anti-horário com comutação automática (< 50 ms)." }
    ],
    svg: `
      <svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="430" cy="160" rx="260" ry="105" class="base-line-optical"/>
        <ellipse cx="430" cy="160" rx="260" ry="105" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="105" y="130" width="130" height="60" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="170" y="165" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">POP Core A</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="365" y="25" width="130" height="54" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="430" y="57" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Nó Metro Norte</text>

          <rect x="625" y="130" width="130" height="60" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="690" y="165" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">POP Core B</text>

          <rect x="365" y="240" width="130" height="54" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="430" y="272" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Nó Metro Sul</text>
        </g>

        <g class="svg-node" data-node="2">
          <text x="430" y="155" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">ANEL ÓPTICO DWDM / OTN</text>
          <text x="430" y="176" fill="#94a3b8" font-size="11" text-anchor="middle">Proteção de Rota &lt; 50ms</text>
        </g>
      </svg>
    `
  },
  {
    id: "cascata",
    titulo: "Barramento / Cascata (Bus PON)",
    subtitulo: "Divisão Desbalanceada • Rodovias, Ruas Lineares e Áreas Rurais",
    resumo: "Splitters desbalanceados (ex: 10/90, 20/80) derivam pequenas frações do sinal ao longo de um único cabo tronco.",
    meioFisico: "Fibra Óptica Monomodo com Splitters Desbalanceados + Balanceados",
    naturezaSinal: "Sinal óptico PON distribuído sequencialmente ao longo de uma via extensa.",
    vantagens: [
      "Economiza cabos paralelos em ruas muito compridas ou estradas.",
      "Permite atender clientes espaçados quilômetros uns dos outros."
    ],
    limitacoes: [
      "Rompimento no início do tronco afeta todas as caixas subsequentes.",
      "Cálculo de potência óptica (orçamento de link) exige precisão por caixa."
    ],
    componentes: [
      { nome: "OLT / Tronco Linear", desc: "Porta PON configurada para longo alcance com orçamento óptico Classe C+ ou C++." },
      { nome: "Splitter Desbalanceado", desc: "Divide o sinal de forma assimétrica (ex: 10% para atendimento local, 90% segue no tronco)." },
      { nome: "CTO de Atendimento", desc: "Splitter balanceado (1:8 ou 1:16) conectado à derivação de 10% para atender os clientes locais." }
    ],
    svg: `
      <svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg">
        <line x1="140" y1="110" x2="760" y2="110" class="base-line-optical"/>
        <line x1="140" y1="110" x2="760" y2="110" class="signal-flow-optical"/>

        <line x1="290" y1="130" x2="290" y2="230" class="base-line-optical"/>
        <line x1="290" y1="130" x2="290" y2="230" class="signal-flow-optical"/>

        <line x1="500" y1="130" x2="500" y2="230" class="base-line-optical"/>
        <line x1="500" y1="130" x2="500" y2="230" class="signal-flow-optical"/>

        <line x1="710" y1="130" x2="710" y2="230" class="base-line-optical"/>
        <line x1="710" y1="130" x2="710" y2="230" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="30" y="80" width="110" height="60" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="85" y="115" fill="#f1f5f9" font-size="14" font-weight="bold" text-anchor="middle">OLT</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="245" y="85" width="90" height="48" rx="6" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="290" y="113" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">Split 10/90</text>

          <rect x="455" y="85" width="90" height="48" rx="6" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="500" y="113" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">Split 20/80</text>

          <rect x="665" y="85" width="90" height="48" rx="6" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="710" y="113" fill="#f1f5f9" font-size="11" font-weight="bold" text-anchor="middle">Final 1:8</text>
        </g>

        <g class="svg-node" data-node="2">
          <rect x="235" y="230" width="110" height="46" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="290" y="257" fill="#f1f5f9" font-size="12" text-anchor="middle">CTO 01 (1:8)</text>

          <rect x="445" y="230" width="110" height="46" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="500" y="257" fill="#f1f5f9" font-size="12" text-anchor="middle">CTO 02 (1:8)</text>

          <rect x="655" y="230" width="110" height="46" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
          <text x="710" y="257" fill="#f1f5f9" font-size="12" text-anchor="middle">CTO 03 (ONTs)</text>
        </g>
      </svg>
    `
  },
  {
    id: "hfc",
    titulo: "Topologia Híbrida Fibra-Coaxial (HFC)",
    subtitulo: "Fibra Troncal + Rede Coaxial RF • DOCSIS 3.0, 3.1 e 4.0",
    resumo: "Combina fibra óptica da central até o Nó Óptico no bairro e cabos coaxiais com amplificadores RF até os residenciais.",
    meioFisico: "Fibra Óptica (Headend → Nó Óptico) + Cabo Coaxial 75Ω (Nó → Assinante)",
    naturezaSinal: "Sinal óptico analógico/digital convertido em radiofrequência (RF QAM/OFDM) no Nó Óptico.",
    vantagens: [
      "Aproveita infraestrutura coaxial já instalada em edifícios e bairros densos.",
      "DOCSIS 3.1/4.0 entrega velocidades multi-gigabit sobre cabo coaxial."
    ],
    limitacoes: [
      "Planta externa ativa: amplificadores e nós ópticos exigem alimentação elétrica (fontes 60V/90V AC na rede).",
      "Suscetível a ruído de retorno (ingresso RF) e variações térmicas nos cabos coaxiais."
    ],
    componentes: [
      { nome: "CMTS / Headend", desc: "Controlador central que modula dados IP em portadoras RF e envia via transmissor óptico." },
      { nome: "Nó Óptico (Fiber Node)", desc: "Equipamento de poste que converte o sinal óptico em sinal elétrico RF (e vice-versa no retorno)." },
      { nome: "Amplificador RF & Tap", desc: "Compensa perdas do cabo coaxial (.500 / .750) e deriva o sinal pelos Taps para os cabos RG-6." },
      { nome: "Cable Modem (DOCSIS)", desc: "Modem na casa do assinante que demodula os canais OFDM/QAM." }
    ],
    svg: `
      <svg viewBox="0 0 860 320" xmlns="http://www.w3.org/2000/svg">
        <line x1="150" y1="160" x2="310" y2="160" class="base-line-optical"/>
        <line x1="150" y1="160" x2="310" y2="160" class="signal-flow-optical"/>

        <line x1="420" y1="160" x2="540" y2="160" class="base-line-coax"/>
        <line x1="420" y1="160" x2="540" y2="160" class="signal-flow-coax"/>

        <path d="M 615 150 L 700 85" class="base-line-coax"/>
        <path d="M 615 150 L 700 85" class="signal-flow-coax"/>

        <path d="M 615 170 L 700 235" class="base-line-coax"/>
        <path d="M 615 170 L 700 235" class="signal-flow-coax"/>

        <g class="svg-node" data-node="0">
          <rect x="25" y="115" width="125" height="90" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="87" y="155" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">CMTS</text>
          <text x="87" y="175" fill="#94a3b8" font-size="11" text-anchor="middle">Headend</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="310" y="115" width="110" height="90" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="365" y="153" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Nó Óptico</text>
          <text x="365" y="173" fill="#f59e0b" font-size="10" text-anchor="middle">Luz ↔ RF Coax</text>
        </g>

        <g class="svg-node" data-node="2">
          <polygon points="540,130 615,160 540,190" fill="#291d0a" stroke="#f59e0b" stroke-width="2"/>
          <text x="568" y="164" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">AMP</text>
          <text x="577" y="210" fill="#f59e0b" font-size="11" text-anchor="middle">Amp RF + Tap</text>
        </g>

        <g class="svg-node" data-node="3">
          <rect x="700" y="55" width="135" height="56" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="767" y="88" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">Cable Modem 1</text>

          <rect x="700" y="207" width="135" height="56" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8"/>
          <text x="767" y="240" fill="#f1f5f9" font-size="12" font-weight="bold" text-anchor="middle">Cable Modem 2</text>
        </g>
      </svg>
    `
  }
];

const TECNOLOGIAS_DATA = [
  {
    id: "gpon-xgspon",
    titulo: "Caminho Físico GPON / XGS-PON (FTTH)",
    subtitulo: "Fluxo completo da Central Óptica até a residência do assinante",
    resumo: "Trajeto 100% óptico desde a placa PON da OLT, passando por DIO, CEO (1º nível), CTO (2º nível), cabo drop e ONT.",
    meioFisico: "Fibra G.652.D (Tronco/Distribuição) + Fibra G.657.A2 Low-Friction (Drop)",
    naturezaSinal: "GPON: 2.5G Down / 1.25G Up • XGS-PON: 10G Down / 10G Up simétrico.",
    vantagens: [
      "Coexistência no mesmo cabo via WDM (GPON e XGS-PON operam simultaneamente).",
      "Alta imunidade a interferências eletromagnéticas."
    ],
    limitacoes: [
      "Orçamento máximo típico de 28 dB (Classe B+) a 32 dB (Classe C+)."
    ],
    componentes: [
      { nome: "1. OLT + DIO", desc: "Saída do transceiver SFP PON conectada ao Distribuidor Interno Óptico da central." },
      { nome: "2. CEO (Splitter 1:8)", desc: "Caixa de Emenda Óptica subterrânea ou aérea com primeiro estágio de divisão." },
      { nome: "3. CTO (Splitter 1:16)", desc: "Caixa de Terminação Óptica no poste com conectores de atendimento ao cliente." },
      { nome: "4. Drop + PTO + ONT", desc: "Cabo drop até a roseta óptica (PTO) e cordão até a ONT Wi-Fi." }
    ],
    svg: `
      <svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
        <line x1="70" y1="140" x2="790" y2="140" class="base-line-optical"/>
        <line x1="70" y1="140" x2="790" y2="140" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="25" y="100" width="130" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="90" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">OLT + DIO</text>
          <text x="90" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">1490nm / 1577nm</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="225" y="100" width="140" height="80" rx="8" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="295" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">CEO (1º Nível)</text>
          <text x="295" y="156" fill="#94a3b8" font-size="11" text-anchor="middle">Splitter 1:4 ou 1:8</text>
        </g>

        <g class="svg-node" data-node="2">
          <rect x="440" y="100" width="150" height="80" rx="8" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="515" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">CTO (2º Nível)</text>
          <text x="515" y="156" fill="#94a3b8" font-size="11" text-anchor="middle">Splitter 1:8 ou 1:16</text>
        </g>

        <g class="svg-node" data-node="3">
          <rect x="665" y="100" width="170" height="80" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="750" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">PTO → ONT</text>
          <text x="750" y="156" fill="#10b981" font-size="11" text-anchor="middle">Cabo Drop Residencial</text>
        </g>
      </svg>
    `
  },
  {
    id: "hfc-docsis",
    titulo: "Caminho do Sinal HFC / DOCSIS 3.1",
    subtitulo: "Conversão Óptico-Elétrica e Distribuição Coaxial RF",
    resumo: "Acompanha o trajeto desde o CMTS no Headend, enlace óptico até o Fiber Node, rede coaxial troncal, Taps e Cable Modem.",
    meioFisico: "Fibra Monomodo + Cabo Coaxial Troncal (.500) + Cabo Drop RG-6",
    naturezaSinal: "Downstream: 54 MHz a 1218 MHz (OFDM) • Upstream: 5 MHz a 85/204 MHz (OFDMA).",
    vantagens: [
      "Permite evolução gradual (Node Split / High-Split) para ampliar banda de upload."
    ],
    limitacoes: [
      "Exige balanceamento rigoroso de níveis de sinal RF (dBmV) e relação sinal-ruído (MER)."
    ],
    componentes: [
      { nome: "1. CMTS + Transmissor Óptico", desc: "Gera os canais DOCSIS e converte o espectro RF para luz (1310nm/1550nm)." },
      { nome: "2. Nó Óptico (Fiber Node)", desc: "Recebe a fibra e entrega sinal elétrico RF de alta potência para a rede coaxial." },
      { nome: "3. Amplificador + Tap", desc: "Mantém o ganho de RF e divide o sinal nos postes através de Taps direcionais." },
      { nome: "4. Cabo RG-6 + Cable Modem", desc: "Cabo coaxial até o divisor interno e modem DOCSIS 3.1." }
    ],
    svg: `
      <svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
        <line x1="155" y1="140" x2="295" y2="140" class="base-line-optical"/>
        <line x1="155" y1="140" x2="295" y2="140" class="signal-flow-optical"/>

        <line x1="435" y1="140" x2="750" y2="140" class="base-line-coax"/>
        <line x1="435" y1="140" x2="750" y2="140" class="signal-flow-coax"/>

        <g class="svg-node" data-node="0">
          <rect x="25" y="100" width="130" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="90" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">CMTS / TX</text>
          <text x="90" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">Saída Óptica</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="295" y="100" width="140" height="80" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
          <text x="365" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Nó Óptico</text>
          <text x="365" y="156" fill="#f59e0b" font-size="11" text-anchor="middle">Conversão O/E</text>
        </g>

        <g class="svg-node" data-node="2">
          <rect x="495" y="100" width="135" height="80" rx="8" fill="#291d0a" stroke="#f59e0b" stroke-width="2"/>
          <text x="562" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Amp RF + Tap</text>
          <text x="562" y="156" fill="#f59e0b" font-size="11" text-anchor="middle">Cabo Coax .500</text>
        </g>

        <g class="svg-node" data-node="3">
          <rect x="685" y="100" width="150" height="80" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
          <text x="760" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Cable Modem</text>
          <text x="760" y="156" fill="#94a3b8" font-size="11" text-anchor="middle">RG-6 • DOCSIS 3.1</text>
        </g>
      </svg>
    `
  },
  {
    id: "dwdm-otn",
    titulo: "Transporte Óptico DWDM / OTN",
    subtitulo: "Multiplexação Densa por Comprimento de Onda para Longa Distância",
    resumo: "Transporta dezenas de canais ópticos independentes (lambdas) na mesma fibra usando amplificadores ópticos EDFA.",
    meioFisico: "Fibra G.652.D ou G.655 (NZDSF) de baixíssima atenuação",
    naturezaSinal: "Banda C (1530nm a 1565nm) com espaçamento de 50 GHz ou 100 GHz (100G/400G/800G por canal).",
    vantagens: [
      "Multiplica a capacidade da fibra sem lançar novos cabos.",
      "Amplificação puramente óptica (EDFA) a cada 80–100 km."
    ],
    limitacoes: [
      "Exige controle de dispersão cromática e relação sinal-ruído óptica (OSNR)."
    ],
    componentes: [
      { nome: "1. Transponder / Muxponder", desc: "Converte sinais clientes (100GbE) em comprimentos de onda coerentes específicos." },
      { nome: "2. MUX / ROADM", desc: "Combina todos os lambdas em uma única fibra de transporte." },
      { nome: "3. Amplificador EDFA", desc: "Amplifica diretamente os fótons na fibra dopada com Érbio sem converter em eletricidade." },
      { nome: "4. DEMUX Coerente", desc: "Separa cada comprimento de onda no destino final." }
    ],
    svg: `
      <svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
        <line x1="160" y1="140" x2="730" y2="140" class="base-line-optical"/>
        <line x1="160" y1="140" x2="730" y2="140" class="signal-flow-optical"/>

        <g class="svg-node" data-node="0">
          <rect x="25" y="100" width="135" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="92" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Transponder</text>
          <text x="92" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">λ1, λ2, λ3... λ80</text>
        </g>

        <g class="svg-node" data-node="1">
          <rect x="235" y="100" width="140" height="80" rx="8" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="305" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">MUX / ROADM</text>
          <text x="305" y="156" fill="#94a3b8" font-size="11" text-anchor="middle">Banda C DWDM</text>
        </g>

        <g class="svg-node" data-node="2">
          <polygon points="465,100 565,140 465,180" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
          <text x="502" y="144" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">EDFA</text>
          <text x="515" y="198" fill="#94a3b8" font-size="11" text-anchor="middle">Amplificador Óptico</text>
        </g>

        <g class="svg-node" data-node="3">
          <rect x="650" y="100" width="185" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="742" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">DEMUX + Receptor</text>
          <text x="742" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">100G / 400G Coerente</text>
        </g>
      </svg>
    `
  },
  {
    id: "ptn-mplstp",
    titulo: "Rede de Transporte de Pacotes (PTN / MPLS-TP)",
    subtitulo: "Backhaul Móvel (4G/5G), Agregação Metro e Engenharia de Tráfego",
    resumo: "Transporte óptico orientado a pacotes com comutação por rótulos (MPLS-TP), QoS rigoroso, sincronismo PTP/SyncE e proteção de anel < 50ms.",
    meioFisico: "Fibra Óptica Monomodo (10GE / 25GE / 100GE)",
    naturezaSinal: "Quadros Ethernet encapsulados em túneis LSP (MPLS-TP) com OAM hardware-based.",
    vantagens: [
      "Proteção determinística (APS / ERPS) abaixo de 50 ms em topologias em anel.",
      "Sincronismo preciso de fase e frequência (SyncE e IEEE 1588v2 PTP) essencial para antenas 4G/5G.",
      "Garantia rígida de QoS (CIR/PIR) separando tráfego crítico de voz, dados e gerência."
    ],
    limitacoes: [
      "Exige configuração de planos de controle/gerência centralizados (SDN/NMS).",
      "Capacidade bruta menor por fibra que DWDM puro (costuma rodar sobre lambdas DWDM)."
    ],
    componentes: [
      { nome: "1. Nó de Acesso PTN (CSG)", desc: "Cell Site Gateway instalado junto à ERB (4G/5G) ou cliente corporativo para agregar tráfego e sincronismo." },
      { nome: "2. Anel de Agregação (ASG)", desc: "Aggregation Site Gateway que concentra vários anéis de acesso com túneis MPLS-TP redundantes." },
      { nome: "3. Túnel LSP Principal & Backup", desc: "Caminhos rotulados bidirecionais; se a fibra principal romper, o tráfego comuta para o túnel reserva em < 50ms." },
      { nome: "4. Nó Core PTN (RSG / BNG)", desc: "Radio Service Gateway na central que entrega o tráfego para o Core Móvel (EPC/5GC) ou Backbone IP." }
    ],
    svg: `
      <svg viewBox="0 0 860 280" xmlns="http://www.w3.org/2000/svg">
        <!-- Linha Principal Superior -->
        <path d="M 165 120 L 310 65 L 545 65 L 685 120" class="base-line-optical"/>
        <path d="M 165 120 L 310 65 L 545 65 L 685 120" class="signal-flow-optical"/>

        <!-- Rota de Proteção Inferior -->
        <path d="M 165 160 L 310 215 L 545 215 L 685 160" class="base-line-optical"/>
        <path d="M 165 160 L 310 215 L 545 215 L 685 160" class="signal-flow-optical"/>

        <!-- Nó 0: Acesso PTN / ERB -->
        <g class="svg-node" data-node="0">
          <rect x="25" y="100" width="140" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="95" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">PTN Acesso</text>
          <text x="95" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">CSG • ERB 4G/5G</text>
        </g>

        <!-- Nó 1: Agregação Metro -->
        <g class="svg-node" data-node="1">
          <rect x="310" y="30" width="235" height="64" rx="8" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
          <text x="427" y="58" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Anel Agregação (ASG)</text>
          <text x="427" y="78" fill="#94a3b8" font-size="11" text-anchor="middle">Túnel MPLS-TP Principal • SyncE/PTP</text>
        </g>

        <!-- Nó 2: Rota de Proteção -->
        <g class="svg-node" data-node="2">
          <rect x="310" y="186" width="235" height="64" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="427" y="214" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">Rota de Proteção (APS)</text>
          <text x="427" y="234" fill="#38bdf8" font-size="11" text-anchor="middle">Comutação Automática &lt; 50ms</text>
        </g>

        <!-- Nó 3: Core PTN -->
        <g class="svg-node" data-node="3">
          <rect x="685" y="100" width="150" height="80" rx="8" fill="#0f172a" stroke="#10b981" stroke-width="2"/>
          <text x="760" y="136" fill="#f1f5f9" font-size="13" font-weight="bold" text-anchor="middle">PTN Core (RSG)</text>
          <text x="760" y="156" fill="#38bdf8" font-size="11" text-anchor="middle">Backbone IP / Core 5G</text>
        </g>
      </svg>
    `
  }

];

const COMPARATIVO_DATA = [
  {
    tech: "GPON (ITU-T G.984)",
    cat: "pon",
    topologia: "Ponto a Multiponto (Árvore)",
    meio: "Fibra Monomodo",
    acesso: "Passivo (Splitter até 1:64 / 1:128)",
    taxa: "2,5 Gbps Down / 1,25 Gbps Up",
    alcance: "Até 20 km",
    uso: "Banda larga residencial e pequenas empresas (FTTH)",
    isHfc: false
  },
  {
    tech: "XGS-PON (ITU-T G.9807)",
    cat: "pon",
    topologia: "Ponto a Multiponto (Árvore)",
    meio: "Fibra Monomodo",
    acesso: "Passivo (Splitter até 1:128)",
    taxa: "10 Gbps Simétrico (Down/Up)",
    alcance: "Até 20–40 km",
    uso: "Planos multi-gigabit, empresas e backhaul small cells",
    isHfc: false
  },
  {
    tech: "Metro Ethernet P2P",
    cat: "p2p",
    topologia: "Ponto a Ponto Dedicado",
    meio: "1 ou 2 Fibras Monomodo",
    acesso: "Porta dedicada por cliente",
    taxa: "1 Gbps / 10 Gbps / 25 Gbps / 100 Gbps",
    alcance: "Até 80 km (conforme SFP)",
    uso: "Links corporativos SLA, ERBs 4G/5G e Data Centers",
    isHfc: false
  },
  {
    tech: "DWDM / OTN",
    cat: "dwdm",
    topologia: "Anel Óptico ou Malha (Mesh)",
    meio: "Fibra Monomodo (G.652 / G.655)",
    acesso: "Multiplexação por Comprimento de Onda",
    taxa: "100G / 400G / 800G por canal (Tbps total)",
    alcance: "Centenas/Milhares de km (com EDFA)",
    uso: "Backbone metropolitano, nacional e cabos submarinos",
    isHfc: false
  },
  {
    tech: "HFC / DOCSIS 3.1 & 4.0",
    cat: "hfc",
    topologia: "Híbrida (Fibra Troncal + Árvore Coaxial)",
    meio: "Fibra Óptica + Cabo Coaxial 75Ω",
    acesso: "Ativo (Nó Óptico + Amplificadores RF + Taps)",
    taxa: "Até 10 Gbps Down / 1–6 Gbps Up",
    alcance: "Fibra 20 km + Coaxial ~1–2 km",
    uso: "Operadoras de cabo e redes híbridas urbanas",
    isHfc: true
  },
  {
    tech: "PTN (MPLS-TP)",
    cat: "ptn",
    topologia: "Anel de Agregação / Malha",
    meio: "Fibra Monomodo (10G / 25G / 100G)",
    acesso: "Túneis LSP com QoS e OAM",
    taxa: "10 Gbps a 100 Gbps por enlace",
    alcance: "Até 40–80 km por salto",
    uso: "Backhaul móvel (4G/5G), agregação metro e serviços corporativos",
    isHfc: false
  }
];

function renderCards(dataList, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  dataList.forEach((item) => {
    const card = document.createElement("article");
    card.className = "tech-card";
    card.dataset.id = item.id;
    card.dataset.zoom = "1";

    const vantagensHtml = item.vantagens.map((v) => `<li>${v}</li>`).join("");
    const limitacoesHtml = item.limitacoes.map((l) => `<li>${l}</li>`).join("");
    const pillsHtml = item.componentes
      .map(
        (comp, idx) =>
          `<button type="button" class="node-pill ${idx === 0 ? "active" : ""}" data-node-idx="${idx}">${comp.nome}</button>`
      )
      .join("");

    card.innerHTML = `
      <div class="card-header">
        <div class="card-title-group">
          <h2>${item.titulo}</h2>
          <p class="card-subtitle">${item.subtitulo}</p>
        </div>
        <div class="card-actions">
          <button type="button" class="btn-zoom zoom-out" title="Diminuir zoom" style="display:none;">−</button>
          <button type="button" class="btn-zoom zoom-in" title="Aumentar zoom" style="display:none;">+</button>
          <button type="button" class="btn-expand">Ampliar Diagrama</button>
        </div>
      </div>

      <div class="diagram-viewport">
        <div class="diagram-inner">
          ${item.svg}
        </div>
      </div>

      <div class="card-summary">
        ${item.resumo}
      </div>

      <div class="card-details">
        <div class="details-grid">
          <div class="detail-box ${item.id.includes("hfc") ? "coax" : ""}">
            <h4>Meio Físico</h4>
            <p>${item.meioFisico}</p>
          </div>
          <div class="detail-box ${item.id.includes("hfc") ? "coax" : ""}">
            <h4>Natureza do Sinal</h4>
            <p>${item.naturezaSinal}</p>
          </div>
          <div class="detail-box">
            <h4>Principais Vantagens</h4>
            <ul>${vantagensHtml}</ul>
          </div>
          <div class="detail-box">
            <h4>Pontos de Atenção</h4>
            <ul>${limitacoesHtml}</ul>
          </div>
        </div>

        <div class="nodes-inspector">
          <div class="nodes-inspector-header">Componentes do Caminho (clique para ver a função de cada etapa):</div>
          <div class="node-pills">${pillsHtml}</div>
          <div class="node-info-panel">
            <strong>${item.componentes[0].nome}:</strong> ${item.componentes[0].desc}
          </div>
        </div>
      </div>
    `;

    setupCardInteractions(card, item);
    container.appendChild(card);
  });
}

function setupCardInteractions(card, item) {
  const expandBtn = card.querySelector(".btn-expand");
  const zoomInBtn = card.querySelector(".zoom-in");
  const zoomOutBtn = card.querySelector(".zoom-out");
  const diagramInner = card.querySelector(".diagram-inner");
  const pills = card.querySelectorAll(".node-pill");
  const infoPanel = card.querySelector(".node-info-panel");
  const svgNodes = card.querySelectorAll(".svg-node");

  function setZoom(newZoom) {
    const clamped = Math.min(1.6, Math.max(0.8, newZoom));
    card.dataset.zoom = clamped.toFixed(2);
    diagramInner.style.transform = `scale(${clamped})`;
  }

  function toggleExpand(forceState) {
    const willExpand = typeof forceState === "boolean" ? forceState : !card.classList.contains("expanded");

    // Fecha outros cards abertos na mesma grade para manter foco limpo
    document.querySelectorAll(".tech-card.expanded").forEach((otherCard) => {
      if (otherCard !== card) {
        otherCard.classList.remove("expanded");
        otherCard.querySelector(".btn-expand").textContent = "Ampliar Diagrama";
        otherCard.querySelector(".zoom-in").style.display = "none";
        otherCard.querySelector(".zoom-out").style.display = "none";
        otherCard.querySelector(".diagram-inner").style.transform = "scale(1)";
        otherCard.dataset.zoom = "1";
      }
    });

    if (willExpand) {
      card.classList.add("expanded");
      expandBtn.textContent = "Reduzir Diagrama";
      zoomInBtn.style.display = "inline-block";
      zoomOutBtn.style.display = "inline-block";
      setTimeout(() => {
        card.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    } else {
      card.classList.remove("expanded");
      expandBtn.textContent = "Ampliar Diagrama";
      zoomInBtn.style.display = "none";
      zoomOutBtn.style.display = "none";
      setZoom(1);
    }
  }

  // Clique no card fechado amplia diretamente
  card.addEventListener("click", (e) => {
    if (!card.classList.contains("expanded") && !e.target.closest("button")) {
      toggleExpand(true);
    }
  });

  expandBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleExpand();
  });

  zoomInBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(parseFloat(card.dataset.zoom) + 0.15);
  });

  zoomOutBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setZoom(parseFloat(card.dataset.zoom) - 0.15);
  });

  function selectComponent(idx) {
    const comp = item.componentes[idx];
    if (!comp) return;
    pills.forEach((p, i) => p.classList.toggle("active", i === idx));
    infoPanel.innerHTML = `<strong>${comp.nome}:</strong> ${comp.desc}`;
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", (e) => {
      e.stopPropagation();
      selectComponent(Number(pill.dataset.nodeIdx));
    });
  });

  svgNodes.forEach((node) => {
    node.addEventListener("click", (e) => {
      if (!card.classList.contains("expanded")) return;
      e.stopPropagation();
      selectComponent(Number(node.dataset.node));
    });
  });
}

function renderComparativo(filter = "all") {
  const tbody = document.getElementById("comparativo-tbody");
  tbody.innerHTML = "";

  const filtered = filter === "all" ? COMPARATIVO_DATA : COMPARATIVO_DATA.filter((row) => row.cat === filter);

  filtered.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${row.tech}</strong></td>
      <td>${row.topologia}</td>
      <td><span class="tag-badge ${row.isHfc ? "tag-hfc" : "tag-optical"}">${row.meio}</span></td>
      <td>${row.acesso}</td>
      <td>${row.taxa}</td>
      <td>${row.alcance}</td>
      <td>${row.uso}</td>
    `;
    tbody.appendChild(tr);
  });
}

// Alternância de Abas
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// Filtros da Tabela Comparativa
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderComparativo(btn.dataset.filter);
  });
});

// Inicialização
renderCards(TOPOLOGIAS_DATA, "grid-topologias");
renderCards(TECNOLOGIAS_DATA, "grid-tecnologias");
renderComparativo("all");
