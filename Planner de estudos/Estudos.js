const STAGES = [
  "Fundamental II (6º ao 9º Ano)",
  "Ensino Médio (1º ao 3º EM)"
];

const SUBJECTS = [
  {
    name: "Matemática",
    focus: "Números, álgebra, grandezas e medidas, geometria, funções, trigonometria e probabilidade/estatística (BNCC/MEC).",
    defaultGoal: "Resolver 10 questões por sessão e revisar erros no fim da semana."
  },
  {
    name: "Língua Portuguesa",
    focus: "Leitura e interpretação de textos, gramática, ortografia, morfossintaxe, literatura e produção textual (BNCC/MEC).",
    defaultGoal: "Ler textos variados, analisar a estrutura e praticar redação."
  },
  {
    name: "Ciências da Natureza (Ciências / Biologia / Física / Química)",
    focus: "Matéria, energia, vida e evolução, corpo humano, ecologia, cinemática, termologia, eletromagnetismo, química e meio ambiente.",
    defaultGoal: "Conectar conceitos teóricos com fenômenos do cotidiano e questões."
  },
  {
    name: "História",
    focus: "Antiguidade, Idade Média, Idade Moderna, Idade Contemporânea, formação do Brasil e cidadania (BNCC/MEC).",
    defaultGoal: "Mapear contextos, processos históricos e linhas do tempo."
  },
  {
    name: "Geografia",
    focus: "Cartografia, dinâmicas da natureza, clima, recursos hídricos, urbanização, geopolítica e eventos climáticos extremos.",
    defaultGoal: "Relacionar mapas, gráficos e impactos socioambientais."
  },
  {
    name: "Língua Inglesa",
    focus: "Compreensão leitora, vocabulário em contexto, tempos verbais, conectivos e comunicação (BNCC/MEC).",
    defaultGoal: "Ler textos curtos em inglês e ampliar vocabulário prático."
  },
  {
    name: "Artes",
    focus: "Artes visuais, música, dança, teatro, linguagens artísticas, patrimônio cultural e história da arte (BNCC/MEC).",
    defaultGoal: "Explorar linguagens artísticas, referências culturais e criação/análise de obras."
  },
  {
    name: "Educação Física",
    focus: "Brincadeiras e jogos, esportes, ginásticas, danças, lutas, práticas corporais de aventura, saúde e corpo (BNCC/MEC).",
    defaultGoal: "Compreender regras, fundamentos motores, autocuidado e saúde física."
  },
  {
    name: "Ensino Religioso",
    focus: "Crenças religiosas, filosofias de vida, diversidade cultural, ética, convivência, símbolos e sagrado (BNCC/MEC).",
    defaultGoal: "Refletir sobre respeito, diversidade de crenças, ética e cidadania."
  },
  {
    name: "Temáticas Ambientais & Clima (Saber mais / MEC)",
    focus: "Estiagem, cheias, ondas de calor, prevenção de queimadas, qualidade do ar, resíduos sólidos, água e mudanças climáticas.",
    defaultGoal: "Estudar os eixos ambientais e relacionar com Ciências e Geografia."
  }
];

const DEFAULT_TOPICS = [
  // ================= FUNDAMENTAL II (6º AO 9º ANO) =================
  // 6º Ano
  { id: 601, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Matemática", title: "Sistema de Numeração Decimal, 4 Operações, Frações e Decimais", desc: "Operações fundamentais, múltiplos/divisores, frações, decimais e polígonos/ângulos (BNCC).", done: false },
  { id: 602, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Língua Portuguesa", title: "Leitura, Ortografia, Pontuação e Classes Gramaticais", desc: "Gêneros textuais, acentuação, substantivos, adjetivos, verbos e pronomes (BNCC).", done: false },
  { id: 603, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Terra no Universo, Propriedades da Matéria e Célula", desc: "Movimentos da Terra, misturas, separação de materiais e organização celular (BNCC).", done: false },
  { id: 604, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "História", title: "História, Fontes Históricas, Pré-História e Antiguidade", desc: "Trabalho e cultura, povos antigos, Egito, Mesopotâmia, Grécia e Roma (BNCC).", done: false },
  { id: 605, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Geografia", title: "Orientação, Cartografia, Relevo, Clima e Hidrografia", desc: "Coordenadas, escalas, mapas, formas de relevo e ciclos da água (BNCC).", done: false },
  { id: 606, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Língua Inglesa", title: "Vocabulário Básico, Verbo To Be e Compreensão Inicial", desc: "Apresentações, rotinas, números e leitura de frases simples (BNCC).", done: false },
  { id: 607, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Artes", title: "Elementos das Artes Visuais, Som, Corpo e Cena", desc: "Ponto, linha, forma, cor, ritmo, movimento, expressão teatral e patrimônio cultural (BNCC).", done: false },
  { id: 608, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Educação Física", title: "Brincadeiras, Jogos, Esportes de Marca/Precisão e Ginástica", desc: "Regras, cooperação, capacidades físicas, consciência corporal e hábitos saudáveis (BNCC).", done: false },
  { id: 609, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Ensino Religioso", title: "O Sagrado, Espaços e Rituais nas Diferentes Tradições", desc: "Símbolos, celebrações, respeito à diversidade e convivência na escola e na comunidade (BNCC).", done: false },
  { id: 610, stage: "Fundamental II (6º ao 9º Ano)", grade: "6º Ano", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Água, Tratamento, Rios e Ondas de Calor", desc: "Uso consciente da água, rios/nascentes, prevenção de doenças hídricas e cuidados no calor.", done: false },

  // 7º Ano
  { id: 701, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Matemática", title: "Números Inteiros, Racionais, Equação do 1º Grau e Proporcionalidade", desc: "Operações com negativos, razão, proporção, regra de três, porcentagem e ângulos (BNCC).", done: false },
  { id: 702, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Língua Portuguesa", title: "Coesão, Coerência, Sujeito, Predicado e Transitividade", desc: "Estrutura da oração, concordância, regência inicial e produção textual (BNCC).", done: false },
  { id: 703, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Seres Vivos, Microrganismos, Ecossistemas e Máquinas Simples", desc: "Vírus, bactérias, fungos, biodiversidade, cadeias alimentares, calor e som (BNCC).", done: false },
  { id: 704, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "História", title: "Idade Média, Feudalismo, Islamismo e Expansão Marítima", desc: "Sociedade medieval, comércio, renascimento e encontros culturais (BNCC).", done: false },
  { id: 705, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Geografia", title: "Formação do Território Brasileiro, Biomas e População", desc: "Regionalização do Brasil, dinâmica demográfica e impactos ambientais (BNCC).", done: false },
  { id: 706, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Língua Inglesa", title: "Presente Simples, Rotinas e Interpretação de Textos", desc: "Verbos no dia a dia, advérbios de frequência e leitura contextualizada (BNCC).", done: false },
  { id: 707, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Artes", title: "Linguagens Artísticas, Matrizes Culturais e Criação", desc: "Artes visuais, música, dança e teatro nas culturas locais, indígenas e afro-brasileiras.", done: false },
  { id: 708, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Educação Física", title: "Esportes de Rede/Parede, Campo/Taco, Danças e Lutas", desc: "Tática básica, ritmo, coordenação, respeito às regras e prevenção de lesões (BNCC).", done: false },
  { id: 709, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Ensino Religioso", title: "Místicas, Narrativas Sagradas e Valores Éticos", desc: "Textos e tradições orais/escritas, ética, solidariedade e diálogo intercultural (BNCC).", done: false },
  { id: 710, stage: "Fundamental II (6º ao 9º Ano)", grade: "7º Ano", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Estiagem, Cheias e Resíduos Sólidos", desc: "Impactos da seca e das cheias nas comunidades, consumo consciente e descarte correto.", done: false },

  // 8º Ano
  { id: 801, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Matemática", title: "Potenciação, Radiciação, Álgebra, Sistemas e Áreas", desc: "Notação científica, expressões algébricas, produtos notáveis, sistemas lineares e área (BNCC).", done: false },
  { id: 802, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Língua Portuguesa", title: "Complementos Verbais, Adjuntos, Concordância e Argumentação", desc: "Objeto direto/indireto, adjunto adverbial, pontuação expressiva e argumentação (BNCC).", done: false },
  { id: 803, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Sistemas do Corpo Humano, Sexualidade e Fontes de Energia", desc: "Sistemas fisiológicos, saúde, energia elétrica e transformação energética (BNCC).", done: false },
  { id: 804, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "História", title: "Iluminismo, Revoluções, Brasil Colônia e Independência", desc: "Revolução Industrial, Revolução Francesa, escravidão, resistências e formação nacional (BNCC).", done: false },
  { id: 805, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Geografia", title: "América, África, Urbanização e Migrações", desc: "Economia regional, redes urbanas, fluxos populacionais e desigualdades (BNCC).", done: false },
  { id: 806, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Língua Inglesa", title: "Passado Simples, Comparativos e Leitura Crítica", desc: "Narrativas no passado, comparações e inferência em textos curtos (BNCC).", done: false },
  { id: 807, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Artes", title: "Composição, Perspectiva, Dramaturgia e Expressão Musical", desc: "Espaço, volume, interpretação, improvisação e elementos da música.", done: false },
  { id: 808, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Educação Física", title: "Esportes de Invasão, Ginástica de Condicionamento e Danças Urbanas", desc: "Estratégia coletiva, resistência, flexibilidade, expressão corporal e inclusão (BNCC).", done: false },
  { id: 809, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Ensino Religioso", title: "Doutrinas, Tradições Religiosas e Direitos Humanos", desc: "Crenças, organização comunitária, liberdade de consciência e combate à intolerância (BNCC).", done: false },
  { id: 810, stage: "Fundamental II (6º ao 9º Ano)", grade: "8º Ano", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Qualidade do Ar, Queimadas e Urbanização", desc: "Efeitos da fumaça e queimadas na saúde, drenagem urbana e prevenção de riscos.", done: false },

  // 9º Ano
  { id: 901, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Matemática", title: "Equação do 2º Grau, Funções, Pitágoras, Trigonometria e Estatística", desc: "Equações quadráticas, grandezas, relações métricas, razões trigonométricas e gráficos (BNCC).", done: false },
  { id: 902, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Língua Portuguesa", title: "Período Composto, Orações, Crase e Produção de Textos", desc: "Coordenação e subordinação, regência, colocação pronominal e textos dissertativos (BNCC).", done: false },
  { id: 903, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Estrutura da Matéria, Tabela Periódica, Hereditariedade e Movimento", desc: "Átomos, ligações químicas, genética básica, cinemática e leis de Newton (BNCC).", done: false },
  { id: 904, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "História", title: "Século XX, Guerras Mundiais, Guerra Fria e Brasil República", desc: "Totalitarismos, movimentos sociais, ditadura, redemocratização e direitos (BNCC).", done: false },
  { id: 905, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Geografia", title: "Globalização, Blocos Econômicos, Geopolítica e Meio Ambiente", desc: "Cadeias produtivas, conflitos contemporâneos, clima e biodiversidade (BNCC).", done: false },
  { id: 906, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Língua Inglesa", title: "Tempos Verbais, Conectivos e Estratégias de Leitura", desc: "Leitura global e detalhada, conectores lógicos e vocabulário acadêmico inicial (BNCC).", done: false },
  { id: 907, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Artes", title: "Arte Contemporânea, Mídias, Patrimônio e Crítica Artística", desc: "Design, fotografia, audiovisual, cultura digital e preservação do patrimônio.", done: false },
  { id: 908, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Educação Física", title: "Práticas Corporais de Aventura, Lutas, Esportes e Saúde", desc: "Segurança em ambientes naturais, autocontrole, atividade física e qualidade de vida (BNCC).", done: false },
  { id: 909, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Ensino Religioso", title: "Princípios Éticos, Sentido da Vida e Pluralidade Religiosa", desc: "Moral, ética, filosofia de vida, laicidade e respeito mútuo na sociedade (BNCC).", done: false },
  { id: 910, stage: "Fundamental II (6º ao 9º Ano)", grade: "9º Ano", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Mudanças Climáticas, Desflorestamento e Mitigação", desc: "Causas e impactos de eventos climáticos extremos e ações de mitigação e adaptação.", done: false },

  // ================= ENSINO MÉDIO (1º AO 3º EM) =================
  // 1º Ano EM
  { id: 1001, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Matemática", title: "Conjuntos, Funções (Afim, Quadrática, Modular, Exponencial e Log)", desc: "Domínio, imagem, gráficos, crescimento/decrescimento e equações/inequações (BNCC).", done: false },
  { id: 1002, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Língua Portuguesa", title: "Linguagem, Variação Linguística, Redação e Literatura Inicial", desc: "Funções da linguagem, gêneros, coesão, Quinhentismo, Trovadorismo, Humanismo e Classicismo.", done: false },
  { id: 1003, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Citologia, Bioquímica, Cinemática/Dinâmica e Química Geral", desc: "Célula, metabolismo, MRU/MRUV, Leis de Newton, átomos, tabela e funções inorgânicas.", done: false },
  { id: 1004, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "História", title: "Antiguidade, Idade Média, Idade Moderna e Brasil Colônia", desc: "Processos políticos, econômicos e culturais da formação do mundo moderno (BNCC).", done: false },
  { id: 1005, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Geografia", title: "Cartografia, Estrutura da Terra, Clima, Vegetação e Hidrografia", desc: "Dinâmicas físico-naturais, bacias hidrográficas e relações com a sociedade (BNCC).", done: false },
  { id: 1006, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Língua Inglesa", title: "Interpretação de Textos, Cognatos, Falsos Cognatos e Gramática", desc: "Compreensão textual em diferentes suportes e estruturas verbais essenciais (BNCC).", done: false },
  { id: 1007, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Artes", title: "Fundamentos da Arte, Estética e História da Arte", desc: "Linguagens artísticas, processos criativos, antiguidade e renascimento.", done: false },
  { id: 1008, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Educação Física", title: "Corpo, Movimento, Saúde e Práticas Corporais na Cultura", desc: "Fisiologia básica do exercício, sedentarismo, esportes, ginásticas e danças (BNCC).", done: false },
  { id: 1009, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Ensino Religioso", title: "Identidade, Alteridade, Símbolos e Tradições Religiosas", desc: "Relações entre religião, cultura, identidade e convivência plural (BNCC).", done: false },
  { id: 1010, stage: "Ensino Médio (1º ao 3º EM)", grade: "1º Ano EM", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Eventos Climáticos Extremos, Seca/Cheia e Calor", desc: "Análise de cenários climáticos severos, impactos territoriais e prevenção.", done: false },

  // 2º Ano EM
  { id: 2001, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Matemática", title: "Trigonometria, Sequências (PA/PG), Matrizes, Combinatória e Probabilidade", desc: "Funções trigonométricas, progressões, contagem, probabilidade e geometria plana/espacial.", done: false },
  { id: 2002, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Língua Portuguesa", title: "Sintaxe, Figuras de Linguagem, Barroco, Arcadismo e Romantismo", desc: "Análise sintática aprofundada, argumentação e escolas literárias (BNCC).", done: false },
  { id: 2003, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Fisiologia, Diversidade da Vida, Termologia/Óptica/Ondas e Estequiometria", desc: "Sistemas biológicos, ecologia inicial, calor, luz, ondas, soluções, termoquímica e equilíbrio.", done: false },
  { id: 2004, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "História", title: "Idade Contemporânea, Século XIX, Brasil Império e Primeira República", desc: "Revoluções, imperialismo, abolição, República e transformações sociais (BNCC).", done: false },
  { id: 2005, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Geografia", title: "Geografia Agrária, Urbana, Industrialização, Energia e Meio Ambiente", desc: "Espaço urbano e rural, matriz energética, recursos hídricos e impactos socioambientais.", done: false },
  { id: 2006, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Língua Inglesa", title: "Leitura Analítica, Conectivos, Tempos Compostos e Vocabulário", desc: "Articulação de ideias, modal verbs, voz passiva e leitura crítica (BNCC).", done: false },
  { id: 2007, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Artes", title: "Movimentos Artísticos, Modernismo e Cultura Brasileira", desc: "Barroco, romantismo, modernismo, artes cênicas, música e artes visuais no Brasil.", done: false },
  { id: 2008, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Educação Física", title: "Desempenho Físico, Esportes Coletivos, Lutas e Práticas de Aventura", desc: "Treinamento, fair play, prevenção ao doping, análise tática e práticas corporais (BNCC).", done: false },
  { id: 2009, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Ensino Religioso", title: "Ética, Direitos Humanos, Espaço Público e Laicidade", desc: "Diálogo inter-religioso, cidadania, justiça social e convivência democrática (BNCC).", done: false },
  { id: 2010, stage: "Ensino Médio (1º ao 3º EM)", grade: "2º Ano EM", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Gestão de Resíduos, Qualidade do Ar e Recursos Hídricos", desc: "Políticas ambientais, saneamento, resíduos sólidos e prevenção de queimadas.", done: false },

  // 3º Ano EM
  { id: 3001, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Matemática", title: "Geometria Espacial, Geometria Analítica, Estatística e Matemática Financeira", desc: "Sólidos geométricos, retas/circunferências, medidas de tendência/dispersão e juros (BNCC).", done: false },
  { id: 3002, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Língua Portuguesa", title: "Redação Dissertativo-Argumentativa, Realismo, Simbolismo e Modernismo", desc: "Projeto de texto, repertório sociocultural, proposta de intervenção e literatura do séc. XX.", done: false },
  { id: 3003, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Ciências da Natureza (Ciências / Biologia / Física / Química)", title: "Genética, Evolução, Ecologia, Eletromagnetismo e Química Orgânica", desc: "DNA/RNA, hereditariedade, evolução, circuitos/eletromagnetismo, funções orgânicas e isomeria.", done: false },
  { id: 3004, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "História", title: "Mundo Contemporâneo, Brasil República e Historiografia", desc: "Conflitos globais, políticas públicas, cidadania e revisão histórica completa (BNCC).", done: false },
  { id: 3005, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Geografia", title: "Geopolítica Global, Blocos Econômicos, Clima e Questões Socioambientais", desc: "Ordem mundial, dinâmica populacional, questões ambientais e análise de mapas/gráficos.", done: false },
  { id: 3006, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Língua Inglesa", title: "Compreensão Leitora Avançada, Inferência e Vocabulário Temático", desc: "Leitura de textos argumentativos, jornalísticos e científicos em inglês (BNCC).", done: false },
  { id: 3007, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Artes", title: "Arte Contemporânea, Tecnologias Digitais e Poéticas Visuais", desc: "Instalação, performance, arte urbana, mídias digitais e leitura crítica de obras.", done: false },
  { id: 3008, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Educação Física", title: "Políticas de Saúde, Estilo de Vida Ativo e Práticas Corporais", desc: "Autonomia no cuidado corporal, ergonomia, lazer e promoção da saúde integral (BNCC).", done: false },
  { id: 3009, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Ensino Religioso", title: "Filosofias de Vida, Bioética, Paz e Construção Cidadã", desc: "Pluralismo, resolução pacífica de conflitos, responsabilidade social e sentido existencial (BNCC).", done: false },
  { id: 3010, stage: "Ensino Médio (1º ao 3º EM)", grade: "3º Ano EM", subject: "Temáticas Ambientais & Clima (Saber mais / MEC)", title: "Crises Climáticas, Sustentabilidade e Mitigação", desc: "Síntese dos impactos climáticos extremos, desenvolvimento sustentável e soluções ambientais.", done: false }
];

const STORAGE_KEY = "planner_6ao3em_dark_v5";

const DEFAULT_ROUTINE_2H = [
  {
    id: "bloco1",
    slot: "00:00 – 00:50 (50 min)",
    title: "Bloco 1: Teoria Base (1º Assunto)",
    text: "Ler/ver explicação do tópico do dia e anotar os pontos principais com as próprias palavras."
  },
  {
    id: "pausa1",
    slot: "00:50 – 01:00 (10 min)",
    title: "Pausa Curta",
    text: "Levantar, tomar água, alongar e descansar os olhos da tela."
  },
  {
    id: "bloco2",
    slot: "01:00 – 01:40 (40 min)",
    title: "Bloco 2: Prática & Exercícios",
    text: "Resolver questões do assunto estudado ou de uma segunda matéria (ex.: Matemática / Português)."
  },
  {
    id: "bloco3",
    slot: "01:40 – 02:00 (20 min)",
    title: "Bloco 3: Revisão & Registro",
    text: "Revisar o que errou, marcar tópicos concluídos na Trilha e registrar no Calendário."
  }
];

function buildDefaultSubjectGoals() {
  const goals = {};
  SUBJECTS.forEach(s => {
    goals[s.name] = s.defaultGoal;
  });
  return goals;
}

let state = {
  routine2h: DEFAULT_ROUTINE_2H.map(item => ({ ...item })),
  topics: [...DEFAULT_TOPICS],
  tasks: [],
  subjectGoals: buildDefaultSubjectGoals(),
  calendarLogs: {},
  pomodoroCount: 0,
  darkMode: true
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state = {
      routine2h: Array.isArray(parsed.routine2h) && parsed.routine2h.length > 0 ? parsed.routine2h : DEFAULT_ROUTINE_2H.map(item => ({ ...item })),
      topics: Array.isArray(parsed.topics) && parsed.topics.length > 0 ? parsed.topics : [...DEFAULT_TOPICS],
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      subjectGoals: { ...buildDefaultSubjectGoals(), ...(parsed.subjectGoals || {}) },
      calendarLogs: parsed.calendarLogs && typeof parsed.calendarLogs === "object" ? parsed.calendarLogs : {},
      pomodoroCount: Number(parsed.pomodoroCount) || 0,
      darkMode: typeof parsed.darkMode === "boolean" ? parsed.darkMode : true
    };
  } catch (e) {
    state.topics = [...DEFAULT_TOPICS];
    state.darkMode = true;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function applyTheme() {
  document.body.classList.toggle("dark", Boolean(state.darkMode));
}

document.getElementById("themeToggle")?.addEventListener("click", () => {
  state.darkMode = !state.darkMode;
  applyTheme();
  saveState();
});

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add("active");
  });
});

function populateSubjectSelects() {
  const names = SUBJECTS.map(s => s.name);
  const filterSubj = document.getElementById("filterSubject");
  const newTopicSubj = document.getElementById("newTopicSubject");
  const taskSubj = document.getElementById("taskSubject");

  if (filterSubj) {
    filterSubj.innerHTML = `<option value="all">Todas as Matérias</option>` +
      names.map(n => `<option value="${n}">${n}</option>`).join("");
  }
  if (newTopicSubj) {
    newTopicSubj.innerHTML = names.map(n => `<option value="${n}">${n}</option>`).join("");
  }
  if (taskSubj) {
    taskSubj.innerHTML = names.map(n => `<option value="${n}">${n}</option>`).join("") +
      `<option value="Geral">Geral</option>`;
  }
}

function populateGradeFilter() {
  const stageVal = document.getElementById("filterStage")?.value || "all";
  const gradeSelect = document.getElementById("filterGrade");
  if (!gradeSelect) return;
  const current = gradeSelect.value;

  const grades = [...new Set(
    state.topics
      .filter(t => stageVal === "all" || t.stage === stageVal)
      .map(t => t.grade)
  )];

  gradeSelect.innerHTML = `<option value="all">Todos os Anos (${grades.length})</option>`;
  grades.forEach(g => {
    const opt = document.createElement("option");
    opt.value = g;
    opt.textContent = g;
    gradeSelect.appendChild(opt);
  });

  if (grades.includes(current)) {
    gradeSelect.value = current;
  }
}

function renderRoutine2h() {
  const container = document.getElementById("routine2hContainer");
  if (!container) return;
  container.innerHTML = "";

  state.routine2h.forEach(item => {
    const box = document.createElement("div");
    box.className = "routine-box";
    box.innerHTML = `
      <div class="routine-box-top">
        <h4>${item.title}</h4>
        <span class="badge">${item.slot}</span>
      </div>
      <textarea data-routine-id="${item.id}" placeholder="Ajuste sua rotina desse bloco...">${item.text || ""}</textarea>
    `;

    box.querySelector("textarea").addEventListener("input", (e) => {
      item.text = e.target.value;
      saveState();
      renderCalendarRoutinePreview();
    });

    container.appendChild(box);
  });
}

function renderProgress() {
  const total = state.topics.length;
  const done = state.topics.filter(t => t.done).length;
  const pct = total === 0 ? 0 : Math.round((done / total) * 100);

  document.getElementById("overallPercent").textContent = `${pct}%`;
  document.getElementById("overallCount").textContent = `${done}/${total} tópicos concluídos`;
  document.getElementById("overallBar").style.width = `${pct}%`;

  const miniContainer = document.getElementById("stageMiniBars");
  miniContainer.innerHTML = "";

  STAGES.forEach(stage => {
    const list = state.topics.filter(t => t.stage === stage);
    const listDone = list.filter(t => t.done).length;
    const stagePct = list.length === 0 ? 0 : Math.round((listDone / list.length) * 100);
    const shortLabel = stage.startsWith("Fundamental") ? "Fundamental II (6º–9º)" : "Ensino Médio (1º–3º)";

    miniContainer.innerHTML += `
      <div class="mini-bar-item">
        <div class="mini-bar-header">
          <span>${shortLabel}</span>
          <span>${stagePct}% (${listDone}/${list.length})</span>
        </div>
        <div class="mini-bar-track">
          <div class="mini-bar-fill" style="width: ${stagePct}%"></div>
        </div>
      </div>
    `;
  });
}

function renderTopics() {
  const stageFilter = document.getElementById("filterStage")?.value || "all";
  const gradeFilter = document.getElementById("filterGrade")?.value || "all";
  const subjectFilter = document.getElementById("filterSubject")?.value || "all";
  const container = document.getElementById("topicsContainer");
  container.innerHTML = "";

  const stagesToShow = stageFilter === "all" ? STAGES : [stageFilter];
  let renderedCount = 0;

  stagesToShow.forEach(stageName => {
    const items = state.topics.filter(t => {
      const okStage = t.stage === stageName;
      const okGrade = gradeFilter === "all" || t.grade === gradeFilter;
      const okSubj = subjectFilter === "all" || t.subject === subjectFilter;
      return okStage && okGrade && okSubj;
    });

    if (items.length === 0) return;
    renderedCount += items.length;

    const doneCount = items.filter(t => t.done).length;
    const section = document.createElement("section");
    section.className = "block-section";
    section.innerHTML = `
      <div class="block-header">
        <h3>${stageName}</h3>
        <span class="block-badge-count">${doneCount}/${items.length} concluídos</span>
      </div>
      <div class="topics-grid"></div>
    `;

    const grid = section.querySelector(".topics-grid");
    items.forEach(topic => {
      const card = document.createElement("div");
      card.className = `topic-card ${topic.done ? "completed" : ""}`;
      card.innerHTML = `
        <div>
          <div class="topic-badges">
            <span class="badge">${topic.grade}</span>
            <span class="badge">${topic.subject}</span>
          </div>
          <div class="topic-title">${topic.title}</div>
          <div class="topic-desc">${topic.desc || ""}</div>
        </div>
        <div class="topic-footer">
          <label class="checkbox-label">
            <input type="checkbox" ${topic.done ? "checked" : ""} onchange="toggleTopic(${topic.id})" />
            <span>${topic.done ? "Concluído!" : "Marcar como estudado"}</span>
          </label>
          <button class="delete-btn" onclick="deleteTopic(${topic.id})" title="Excluir tópico">🗑️</button>
        </div>
      `;
      grid.appendChild(card);
    });

    container.appendChild(section);
  });

  if (renderedCount === 0) {
    container.innerHTML = `<div class="card"><p style="color: var(--text-muted);">Nenhum tópico encontrado com esses filtros.</p></div>`;
  }
}

window.toggleTopic = function(id) {
  const topic = state.topics.find(t => t.id === id);
  if (!topic) return;
  topic.done = !topic.done;
  saveState();
  renderTopics();
  renderProgress();
  renderStudyPlan();
};

window.deleteTopic = function(id) {
  if (!confirm("Remover este tópico da trilha?")) return;
  state.topics = state.topics.filter(t => t.id !== id);
  saveState();
  populateGradeFilter();
  renderTopics();
  renderProgress();
  renderStudyPlan();
};

document.getElementById("filterStage")?.addEventListener("change", () => {
  populateGradeFilter();
  renderTopics();
});
document.getElementById("filterGrade")?.addEventListener("change", renderTopics);
document.getElementById("filterSubject")?.addEventListener("change", renderTopics);

document.getElementById("openAddTopicBtn")?.addEventListener("click", () => {
  document.getElementById("addTopicForm")?.classList.remove("hidden");
});
document.getElementById("cancelTopicBtn")?.addEventListener("click", () => {
  document.getElementById("addTopicForm")?.classList.add("hidden");
});
document.getElementById("saveTopicBtn")?.addEventListener("click", () => {
  const stage = document.getElementById("newTopicStage").value;
  const grade = document.getElementById("newTopicGrade").value;
  const subject = document.getElementById("newTopicSubject").value;
  const title = document.getElementById("newTopicTitle").value.trim();
  const desc = document.getElementById("newTopicDesc").value.trim();

  if (!title) return alert("Digite o nome do assunto.");

  state.topics.push({
    id: Date.now(),
    stage,
    grade,
    subject,
    title,
    desc,
    done: false
  });

  document.getElementById("newTopicTitle").value = "";
  document.getElementById("newTopicDesc").value = "";
  document.getElementById("addTopicForm")?.classList.add("hidden");

  saveState();
  populateGradeFilter();
  renderTopics();
  renderProgress();
  renderStudyPlan();
});

function renderStudyPlan() {
  const container = document.getElementById("studyPlanContainer");
  if (!container) return;
  container.innerHTML = "";

  SUBJECTS.forEach(subj => {
    const subTopics = state.topics.filter(t => t.subject === subj.name);
    const subDone = subTopics.filter(t => t.done).length;
    const pct = subTopics.length === 0 ? 0 : Math.round((subDone / subTopics.length) * 100);
    const goalText = state.subjectGoals[subj.name] || subj.defaultGoal;

    const card = document.createElement("div");
    card.className = "plan-card";
    card.innerHTML = `
      <div class="plan-card-top">
        <h4>${subj.name}</h4>
        <span class="badge">${pct}% (${subDone}/${subTopics.length})</span>
      </div>
      <div class="progress-bar-bg" style="height: 8px;">
        <div class="progress-bar-fill" style="width: ${pct}%;"></div>
      </div>
      <p class="plan-focus">${subj.focus}</p>
      <label style="font-size: 0.78rem; font-weight: 700;">Plano / Meta pessoal:</label>
      <input type="text" class="input-text plan-goal-input" value="${goalText.replace(/"/g, "&quot;")}" data-subject="${subj.name}" />
    `;

    card.querySelector(".plan-goal-input").addEventListener("input", (e) => {
      state.subjectGoals[subj.name] = e.target.value;
      saveState();
    });

    container.appendChild(card);
  });
}

let viewDate = new Date();
let selectedDateKey = formatDateKey(new Date());

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatReadableDate(key) {
  const [y, m, d] = key.split("-");
  return `${d}/${m}/${y}`;
}

function renderCalendar() {
  const monthLabel = document.getElementById("calendarMonthLabel");
  const daysGrid = document.getElementById("calendarDaysGrid");
  if (!monthLabel || !daysGrid) return;

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
  monthLabel.textContent = `🗓️ ${monthName.charAt(0).toUpperCase() + monthName.slice(1)}`;

  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayKey = formatDateKey(new Date());

  daysGrid.innerHTML = "";

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "cal-day empty";
    daysGrid.appendChild(emptyDiv);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const mStr = String(month + 1).padStart(2, "0");
    const dStr = String(day).padStart(2, "0");
    const key = `${year}-${mStr}-${dStr}`;
    const log = state.calendarLogs[key];

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day";
    if (key === todayKey) btn.classList.add("today");
    if (key === selectedDateKey) btn.classList.add("selected");
    if (log && (log.studied || (log.note && log.note.trim()))) btn.classList.add("studied");
    btn.textContent = day;

    btn.addEventListener("click", () => {
      selectedDateKey = key;
      renderCalendar();
      syncDayPanel();
    });

    daysGrid.appendChild(btn);
  }

  syncDayPanel();
}

function getRoutineSummaryText() {
  const list = Array.isArray(state.routine2h) && state.routine2h.length > 0
    ? state.routine2h
    : DEFAULT_ROUTINE_2H;

  return list
    .map(item => `• ${item.title} (${item.slot}): ${item.text}`)
    .join("\n");
}

function renderCalendarRoutinePreview() {
  const box = document.getElementById("calendarRoutinePreview");
  if (!box) return;

  const list = Array.isArray(state.routine2h) && state.routine2h.length > 0
    ? state.routine2h
    : DEFAULT_ROUTINE_2H;

  box.innerHTML = `
    <h5>🕒 Rotina Diária (toque para adicionar ao dia)</h5>
    <ul class="calendar-routine-list"></ul>
  `;

  const ul = box.querySelector(".calendar-routine-list");

  list.forEach(item => {
    const li = document.createElement("li");
    li.className = "calendar-routine-item";
    li.title = "Toque para adicionar este tópico às anotações do dia";
    li.innerHTML = `
      <div class="calendar-routine-item-top">
        <strong>${item.title} (${item.slot})</strong>
        <span class="add-chip">+ Adicionar</span>
      </div>
      <span>${item.text}</span>
    `;

    li.addEventListener("click", () => {
      const noteInput = document.getElementById("dayNoteInput");
      const studiedCb = document.getElementById("dayStudiedCheckbox");
      if (!noteInput) return;

      const line = `• ${item.title} (${item.slot}): ${item.text}`;
      noteInput.value = noteInput.value.trim()
        ? `${noteInput.value.trim()}\n${line}`
        : line;

      if (studiedCb) studiedCb.checked = true;
    });

    ul.appendChild(li);
  });
}

function syncDayPanel() {
  const titleEl = document.getElementById("selectedDayTitle");
  const studiedCb = document.getElementById("dayStudiedCheckbox");
  const noteInput = document.getElementById("dayNoteInput");
  if (!titleEl || !studiedCb || !noteInput) return;

  const log = state.calendarLogs[selectedDateKey] || { studied: false, note: "" };
  titleEl.textContent = `Dia ${formatReadableDate(selectedDateKey)}`;
  studiedCb.checked = Boolean(log.studied);
  noteInput.value = log.note || "";
  renderCalendarRoutinePreview();
}

document.getElementById("prevMonthBtn")?.addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
  renderCalendar();
});

document.getElementById("nextMonthBtn")?.addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
  renderCalendar();
});

document.getElementById("todayMonthBtn")?.addEventListener("click", () => {
  const now = new Date();
  viewDate = new Date(now.getFullYear(), now.getMonth(), 1);
  selectedDateKey = formatDateKey(now);
  renderCalendar();
});

function saveCalendarDayNote(showAlert = true) {
  const studiedCb = document.getElementById("dayStudiedCheckbox");
  const noteInput = document.getElementById("dayNoteInput");

  const studied = studiedCb ? Boolean(studiedCb.checked) : false;
  const note = noteInput ? noteInput.value.trim() : "";

  if (!studied && !note) {
    delete state.calendarLogs[selectedDateKey];
  } else {
    state.calendarLogs[selectedDateKey] = { studied, note };
  }

  saveState();
  renderCalendar();
  if (showAlert) {
    alert(`Registro salvo para ${formatReadableDate(selectedDateKey)}!`);
  }
}

document.getElementById("saveDayNoteBtn")?.addEventListener("click", () => {
  saveCalendarDayNote(true);
});

document.getElementById("fillRoutineBtn")?.addEventListener("click", () => {
  const noteInput = document.getElementById("dayNoteInput");
  const studiedCb = document.getElementById("dayStudiedCheckbox");
  if (!noteInput) return;

  const routineText = getRoutineSummaryText();
  noteInput.value = noteInput.value.trim()
    ? `${noteInput.value.trim()}\n\n${routineText}`
    : routineText;

  if (studiedCb) studiedCb.checked = true;
  saveCalendarDayNote(true);
});

document.getElementById("clearDayNoteBtn")?.addEventListener("click", () => {
  const noteInput = document.getElementById("dayNoteInput");
  const studiedCb = document.getElementById("dayStudiedCheckbox");

  if (noteInput) noteInput.value = "";
  if (studiedCb) studiedCb.checked = false;

  delete state.calendarLogs[selectedDateKey];
  saveState();
  renderCalendar();
  alert(`Anotação de ${formatReadableDate(selectedDateKey)} limpa!`);
});

function renderTasks() {
  const list = document.getElementById("taskList");
  if (!list) return;
  list.innerHTML = "";

  const prioMap = { alta: "🔴 Alta", media: "🟡 Média", baixa: "🟢 Baixa" };

  state.tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `task-item ${task.done ? "done" : ""}`;
    li.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${task.id})" style="width:18px;height:18px;cursor:pointer;" />
        <span class="task-text">${task.text}</span>
      </div>
      <div class="task-meta">
        <span class="badge">${task.subject}</span>
        <span class="badge">${prioMap[task.priority] || "🟡 Média"}</span>
        <button class="delete-btn" onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    `;
    list.appendChild(li);
  });
}

document.getElementById("addTaskBtn")?.addEventListener("click", () => {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (!text) return;

  state.tasks.unshift({
    id: Date.now(),
    text,
    subject: document.getElementById("taskSubject").value,
    priority: document.getElementById("taskPriority").value,
    done: false
  });

  input.value = "";
  saveState();
  renderTasks();
});

window.toggleTask = function(id) {
  const task = state.tasks.find(t => t.id === id);
  if (!task) return;
  task.done = !task.done;
  saveState();
  renderTasks();
};

window.deleteTask = function(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  renderTasks();
};

document.getElementById("clearDoneTasksBtn")?.addEventListener("click", () => {
  state.tasks = state.tasks.filter(t => !t.done);
  saveState();
  renderTasks();
});

let timerInterval = null;
let modeMinutes = 25;
let secondsLeft = 25 * 60;
let currentMode = "focus";

function updateTimerDisplay() {
  const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const s = String(secondsLeft % 60).padStart(2, "0");
  const disp = document.getElementById("timerDisplay");
  const cnt = document.getElementById("pomodoroCount");
  if (disp) disp.textContent = `${m}:${s}`;
  if (cnt) cnt.textContent = state.pomodoroCount;
}

function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch (e) {}
}

document.querySelectorAll(".mode-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    modeMinutes = parseInt(btn.dataset.minutes, 10);
    currentMode = btn.dataset.mode;
    secondsLeft = modeMinutes * 60;
    updateTimerDisplay();
  });
});

document.getElementById("startTimerBtn")?.addEventListener("click", () => {
  if (timerInterval) return;
  timerInterval = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimerDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      playBeep();
      if (currentMode === "focus") {
        state.pomodoroCount++;
        saveState();
        updateTimerDisplay();
        alert("Sessão de foco concluída!");
      } else {
        alert("Pausa concluída!");
      }
    }
  }, 1000);
});

document.getElementById("pauseTimerBtn")?.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
});

document.getElementById("resetTimerBtn")?.addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  secondsLeft = modeMinutes * 60;
  updateTimerDisplay();
});

loadState();
applyTheme();
populateSubjectSelects();
populateGradeFilter();
renderProgress();
renderTopics();
renderStudyPlan();
renderCalendar();
renderTasks();
renderRoutine2h();
updateTimerDisplay();
