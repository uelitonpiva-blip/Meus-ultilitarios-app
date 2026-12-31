// Console de testes independente de CDN (temporário)
window.addEventListener('error', (e) => {
  showToast(`Erro JS: ${e.message} (linha ${e.lineno})`);
  console.error('Erro capturado:', e.error || e.message);
});

window.addEventListener('unhandledrejection', (e) => {
  showToast(`Promise falhou: ${e.reason}`);
  console.error('Promise rejeitada:', e.reason);
});

////////////////////////////////////////////////////////////////
const WORKOUT_DATA = {
  6: [
    {
      id: "r6_d1",
      shortName: "Dia 1 • Push",
      tagLabel: "Push",
      title: "Push (Peito, Ombro Lateral e Tríceps)",
      exercises: [
        { id: "r6_d1_e1", name: "Supino Inclinado com Halteres", sets: 4, reps: "8–10", focus: false, video: "videos/supino_inclinado_halteres.mp4", tip: "Banco a 30–45°. Desça os halteres até a linha do peitoral superior e empurre sem bater os pesos no topo." },
        { id: "r6_d1_e2", name: "Elevação Lateral com Halteres", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Cotovelos ligeiramente à frente do tronco. Suba até a linha dos ombros e controle a descida por 2 segundos." },
        { id: "r6_d1_e3", name: "Supino Reto na Máquina ou Barra", sets: 3, reps: "8–10", focus: false, video: "videos/supino_reto.mp4", tip: "Escápulas retraídas e firmes no banco. Foco em empurrar com o peitoral." },
        { id: "r6_d1_e4", name: "Elevação Lateral na Polia (Cabo por Trás)", sets: 3, reps: "12–15", focus: true, video: "videos/elevacao_lateral_polia.mp4", tip: "Passe o cabo por trás do corpo para manter tensão constante no deltoide lateral desde o início do movimento." },
        { id: "r6_d1_e5", name: "Tríceps Corda na Polia", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_corda.mp4", tip: "Mantenha os cotovelos colados ao lado do corpo e abra a corda no final da extensão." },
        { id: "r6_d1_e6", name: "Tríceps Francês", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_frances.mp4", tip: "Alongue bem a cabeça longa do tríceps atrás da cabeça sem abrir excessivamente os cotovelos." }
      ]
    },
    {
      id: "r6_d2",
      shortName: "Dia 2 • Pull",
      tagLabel: "Pull",
      title: "Pull (Costas, Posterior de Ombro e Bíceps)",
      exercises: [
        { id: "r6_d2_e1", name: "Puxada Alta (Puxador Frente)", sets: 4, reps: "8–10", focus: false, video: "videos/puxada_alta.mp4", tip: "Puxe a barra em direção ao peitoral superior, estufando o peito e baixando os ombros." },
        { id: "r6_d2_e2", name: "Remada Curvada ou Cavalinho", sets: 4, reps: "8–10", focus: false, video: "videos/remada_curvada.mp4", tip: "Coluna neutra e abdômen travado. Puxe o peso em direção ao umbigo." },
        { id: "r6_d2_e3", name: "Crucifixo Invertido na Máquina (Peck Deck)", sets: 4, reps: "12–15", focus: true, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Empurre as pegas para trás pensando em afastar as mãos, isolando o deltoide posterior sem fechar as escápulas cedo demais." },
        { id: "r6_d2_e4", name: "Remada Baixa com Triângulo", sets: 3, reps: "10–12", focus: false, video: "videos/remada_baixa_triangulo.mp4", tip: "Alongue os dorsais à frente sem arredondar a lombar e puxe até o abdômen." },
        { id: "r6_d2_e5", name: "Face Pull na Polia", sets: 3, reps: "15", focus: true, video: "videos/face_pull.mp4", tip: "Puxe a corda na direção da testa com os cotovelos altos e faça rotação externa no final." },
        { id: "r6_d2_e6", name: "Rosca Direta com Barra W", sets: 4, reps: "10–12", focus: false, video: "videos/rosca_direta.mp4", tip: "Evite balançar o tronco. Suba contraindo o bíceps e controle o retorno." }
      ]
    },
    {
      id: "r6_d3",
      shortName: "Dia 3 • Legs",
      tagLabel: "Legs",
      title: "Legs (Pernas Completo + Abdômen)",
      exercises: [
        { id: "r6_d3_e1", name: "Agachamento Livre ou Hack", sets: 4, reps: "6–8", focus: false, video: "videos/agachamento_hack.mp4", tip: "Desça controlando o movimento até quebrar a paralela, mantendo os joelhos alinhados com a ponta dos pés." },
        { id: "r6_d3_e2", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press.mp4", tip: "Não tire a lombar do encosto no final da descida e não trave totalmente os joelhos no topo." },
        { id: "r6_d3_e3", name: "Mesa Flexora", sets: 4, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Mantenha o quadril pressionado contra o banco durante toda a flexão." },
        { id: "r6_d3_e4", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "Segure 1 segundo no pico de contração em cima antes de descer." },
        { id: "r6_d3_e5", name: "Gêmeos em Pé", sets: 4, reps: "15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Amplitude máxima: alongue bem o calcanhar embaixo e suba na ponta dos pés." },
        { id: "r6_d3_e6", name: "Prancha + Abdominal Infra", sets: 3, reps: "Falha", focus: false, video: "videos/abdominal_infra.mp4", tip: "Contraia o abdômen como se fosse levar um soco, evitando arquear a lombar." }
      ]
    },
    {
      id: "r6_d4",
      shortName: "Dia 4 • Ombros",
      tagLabel: "Ombros",
      title: "Ombros (Especialização 3D) + Braços",
      exercises: [
        { id: "r6_d4_e1", name: "Desenvolvimento Militar (Barra ou Halteres)", sets: 4, reps: "6–8", focus: true, video: "videos/desenvolvimento_militar.mp4", tip: "Core travado e glúteos contraídos para não hiperextender a lombar. Empurre verticalmente." },
        { id: "r6_d4_e2", name: "Elevação Lateral Sentado com Halteres", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_sentado.mp4", tip: "Fazer sentado elimina o impulso das pernas e exige foco total do deltoide medial." },
        { id: "r6_d4_e3", name: "Elevação Lateral Unilateral na Polia", sets: 3, reps: "12–15", focus: true, video: "videos/elevacao_lateral_unilateral.mp4", tip: "Segure na estrutura da polia com a mão livre e incline ligeiramente o corpo para aumentar o alongamento." },
        { id: "r6_d4_e4", name: "Crucifixo Invertido com Halteres (Banco Inclinado)", sets: 4, reps: "12–15", focus: true, video: "videos/crucifixo_invertido_halteres.mp4", tip: "Peito apoiado no banco inclinado. Abra os braços com os polegares apontando ligeiramente para baixo." },
        { id: "r6_d4_e5", name: "Rosca Martelo", sets: 3, reps: "10–12", focus: false, video: "videos/rosca_martelo.mp4", tip: "Pegada neutra para trabalhar braquial e antebraço, dando mais espessura ao braço." },
        { id: "r6_d4_e6", name: "Tríceps Testa", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_testa.mp4", tip: "Desça a barra em direção à testa/topo da cabeça mantendo os cotovelos apontados para o teto." }
      ]
    },
    {
      id: "r6_d5",
      shortName: "Dia 5 • Upper",
      tagLabel: "Upper",
      title: "Upper (Tronco Completo - Tensão)",
      exercises: [
        { id: "r6_d5_e1", name: "Barra Fixa ou Puxada Supinada", sets: 3, reps: "8–10", focus: false, video: "videos/puxada_supinada.mp4", tip: "Pegada na largura dos ombros com palmas viradas para si, puxando até o peito." },
        { id: "r6_d5_e2", name: "Supino Reto com Halteres", sets: 3, reps: "8–10", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Desça bem os halteres nas laterais do peitoral para máxima amplitude." },
        { id: "r6_d5_e3", name: "Remada Unilateral (Serrote)", sets: 3, reps: "10–12", focus: false, video: "videos/remada_serrote.mp4", tip: "Puxe o haltere em direção ao quadril, mantendo o tronco paralelo ao chão." },
        { id: "r6_d5_e4", name: "Elevação Lateral na Máquina ou Halteres", sets: 4, reps: "15", focus: true, video: "videos/elevacao_lateral_maquina.mp4", tip: "Execução limpa e contínua, sem pausas longas embaixo." },
        { id: "r6_d5_e5", name: "Encolhimento de Ombros (Trapézio)", sets: 3, reps: "12–15", focus: true, video: "videos/encolhimento_ombros.mp4", tip: "Eleve os ombros na direção das orelhas, segure 1 segundo no topo e desça devagar." }
      ]
    },
    {
      id: "r6_d6",
      shortName: "Dia 6 • Lower",
      tagLabel: "Lower",
      title: "Lower (Foco Posterior de Coxa e Glúteo)",
      exercises: [
        { id: "r6_d6_e1", name: "Levantamento Terra Romeno (Stiff)", sets: 4, reps: "8–10", focus: false, video: "videos/stiff.mp4", tip: "Joelhos semi-flexionados e fixos. Empurre o quadril para trás até sentir alongar bem o posterior." },
        { id: "r6_d6_e2", name: "Cadeira Flexora", sets: 3, reps: "10–12", focus: false, video: "videos/cadeira_flexora.mp4", tip: "Ajuste o apoio sobre as coxas para evitar que o quadril levante." },
        { id: "r6_d6_e3", name: "Afundo ou Búlgaro com Halteres", sets: 3, reps: "10 cada", focus: false, video: "videos/bulgaro.mp4", tip: "Tronco ligeiramente inclinado à frente para maior ativação de glúteo e quadríceps." },
        { id: "r6_d6_e4", name: "Cadeira Abdutora", sets: 3, reps: "15", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Abra os joelhos com força e controle o fecho sem deixar as placas baterem." },
        { id: "r6_d6_e5", name: "Gêmeos Sentado", sets: 4, reps: "15", focus: false, video: "videos/gemeos_sentado.mp4", tip: "Foco no músculo sóleo. Pausa de 1 segundo no alongamento máximo." },
        { id: "r6_d6_e6", name: "Abdominal Supra na Polia", sets: 4, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Enrole a coluna puxando o peso com o abdômen, não com o quadril." }
      ]
    }
  ],
  5: [
    {
      id: "r5_d1",
      shortName: "Dia 1 • Upper A",
      tagLabel: "Upper A",
      title: "Upper A (Foco Empurrar e Ombro Lateral)",
      exercises: [
        { id: "r5_d1_e1", name: "Desenvolvimento com Halteres ou na Máquina", sets: 4, reps: "8–10", focus: true, video: "videos/desenvolvimento_máquina.mp4", tip: "Banco a 80°. Empurre os halteres acima da cabeça sem bater um no outro." },
        { id: "r5_d1_e2", name: "Supino Inclinado na Máquina ou Barra", sets: 4, reps: "8–10", focus: false, video: "videos/supino_inclinado_barra.mp4", tip: "Cotovelos a cerca de 45° em relação ao tronco para proteger a articulação do ombro." },
        { id: "r5_d1_e3", name: "Puxada Alta Aberta", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Foco em abrir as costas, puxando os cotovelos para baixo e para trás." },
        { id: "r5_d1_e4", name: "Elevação Lateral com Halteres", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Lidere o movimento com os cotovelos, mantendo os punhos neutros." },
        { id: "r5_d1_e5", name: "Remada Baixa", sets: 3, reps: "10–12", focus: false, video: "videos/remada_baixa.mp4", tip: "Mantenha o peito aberto e aperte o meio das costas no final." },
        { id: "r5_d1_e6", name: "Bi-set: Tríceps Polia + Rosca Direta", sets: 3, reps: "12 cada", focus: false, video: "videos/triceps_corda.mp4", tip: "Faça as 12 repetições de tríceps e passe imediatamente para a rosca direta sem descanso." }
      ]
    },
    {
      id: "r5_d2",
      shortName: "Dia 2 • Lower A",
      tagLabel: "Lower A",
      title: "Lower A (Foco Quadríceps)",
      exercises: [
        { id: "r5_d2_e1", name: "Agachamento Livre, no Smith ou no Hack", sets: 4, reps: "6–8", focus: false, video: "videos/agachamento_hack.mp4", tip: "Respire fundo antes de descer, trave o abdômen e suba explosivo." },
        { id: "r5_d2_e2", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press.mp4", tip: "Pés na largura dos ombros no meio da plataforma." },
        { id: "r5_d2_e3", name: "Cadeira Extensora", sets: 4, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "Suba até estender completamente os joelhos e controle a descida." },
        { id: "r5_d2_e4", name: "Mesa Flexora", sets: 3, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Evite dar arrancos no início da subida." },
        { id: "r5_d2_e5", name: "Gêmeos em Pé", sets: 4, reps: "15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Amplitude total em todas as repetições." },
        { id: "r5_d2_e6", name: "Abdominal Infra na Paralela", sets: 3, reps: "15", focus: false, video: "videos/abdominal_infra.mp4", tip: "Eleve os joelhos ou pernas estendidas enrolando a pelve para cima." }
      ]
    },
    {
      id: "r5_d3",
      shortName: "Dia 3 • Upper B",
      tagLabel: "Upper B",
      title: "Upper B (Foco Puxar e Posterior de Ombro)",
      exercises: [
        { id: "r5_d3_e1", name: "Remada Curvada ou Cavalinho", sets: 4, reps: "8–10", focus: false, video: "videos/remada_curvada.mp4", tip: "Carga alta com boa postura para construir densidade nas costas." },
        { id: "r5_d3_e2", name: "Supino Reto com Halteres", sets: 3, reps: "8–10", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Controle total na fase excêntrica." },
        { id: "r5_d3_e3", name: "Puxada Triângulo", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_triangulo.mp4", tip: "Incline ligeiramente o tronco para trás e puxe o triângulo até o esterno." },
        { id: "r5_d3_e4", name: "Crucifixo Invertido na Máquina", sets: 4, reps: "12–15", focus: true, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Foco total na parte de trás dos ombros. Não use impulso." },
        { id: "r5_d3_e5", name: "Elevação Lateral na Polia", sets: 3, reps: "12–15", focus: true, video: "videos/elevacao_lateral_polia.mp4", tip: "Tensão contínua para dar volume lateral." },
        { id: "r5_d3_e6", name: "Bi-set: Rosca Martelo + Tríceps Francês", sets: 3, reps: "12 cada", focus: false, video: "videos/rosca_martelo.mp4", tip: "Execute os dois exercícios seguidos para máximo pump nos braços." }
      ]
    },
    {
      id: "r5_d4",
      shortName: "Dia 4 • Lower B",
      tagLabel: "Lower B",
      title: "Lower B (Foco Posterior e Glúteo)",
      exercises: [
        { id: "r5_d4_e1", name: "Levantamento Terra Romeno (Stiff)", sets: 4, reps: "8–10", focus: false, video: "videos/stiff.mp4", tip: "Mantenha a barra/halteres sempre rentes às pernas durante a descida." },
        { id: "r5_d4_e2", name: "Cadeira Flexora", sets: 4, reps: "10–12", focus: false, video: "videos/cadeira_flexora.mp4", tip: "Segure 1 segundo na contração máxima." },
        { id: "r5_d4_e3", name: "Passada / Afundo com Halteres", sets: 3, reps: "10 cada", focus: false, video: "videos/bulgaro.mp4", tip: "Passos largos para enfatizar glúteos e posteriores." },
        { id: "r5_d4_e4", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "Estímulo metabólico final para quadríceps." },
        { id: "r5_d4_e5", name: "Gêmeos Sentado", sets: 4, reps: "15", focus: false, video: "videos/gemeos_sentado.mp4", tip: "Movimento lento e controlado." },
        { id: "r5_d4_e6", name: "Abdominal Supra na Polia", sets: 4, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Expire todo o ar ao contrair o abdômen embaixo." }
      ]
    },
    {
      id: "r5_d5",
      shortName: "Dia 5 • Ombros",
      tagLabel: "Ombros",
      title: "Especialização Ombros e Braços",
      exercises: [
        { id: "r5_d5_e1", name: "Desenvolvimento Militar na Máquina", sets: 3, reps: "8–10", focus: true, video: "videos/desenvolvimento_militar.mp4", tip: "Estabilidade da máquina permite levar as séries bem próximas da falha com segurança." },
        { id: "r5_d5_e2", name: "Elevação Lateral Halteres (Drop-set na última)", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Na 4ª série, faça até a falha, reduza 30% do peso e faça mais 10–12 reps." },
        { id: "r5_d5_e3", name: "Elevação Frontal com Corda na Polia", sets: 3, reps: "12", focus: true, video: "videos/elevacao_frontal_polia.mp4", tip: "Passe a corda por entre as pernas e suba até a linha dos olhos." },
        { id: "r5_d5_e4", name: "Face Pull na Polia", sets: 4, reps: "15", focus: true, video: "videos/face_pull.mp4", tip: "Essencial para saúde articular e aspecto 3D da parte posterior." },
        { id: "r5_d5_e5", name: "Rosca Scott", sets: 3, reps: "10–12", focus: false, video: "videos/rosca_scott.mp4", tip: "Não estenda totalmente o cotovelo de forma brusca no fundo." },
        { id: "r5_d5_e6", name: "Tríceps Corda", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_corda.mp4", tip: "Foco na contração lateral do tríceps." }
      ]
    }
  ],
    coleman_5: [
    {
      id: "rc_d1",
      shortName: "SEG",
      tagLabel: "Costas",
      title: "Costas e Trapézio",
      exercises: [
        { id: "rc_d1_e1", name: "Levantamento Terra ou Rack Pull (progressão técnica)", sets: 3, reps: "4–6", focus: false, video: "videos/terra_do_ronnie.mp4", tip: "Sem buscar PR toda semana; priorize execução limpa." },
        { id: "rc_d1_e2", name: "Remada Curvada ou Cavalinho", sets: 4, reps: "6–10", focus: false, video: "videos/remada_curvada.mp4", tip: "Mantenha o tronco firme e controle a descida." },
        { id: "rc_d1_e3", name: "Remada Unilateral (Serrote) ou Remada Baixa", sets: 3, reps: "8–12", focus: false, video: "videos/remada_serrote.mp4", tip: "Puxe com o cotovelo e segure 1s na contração." },
        { id: "rc_d1_e4", name: "Puxada Alta Aberta", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Evite jogar o tronco excessivamente para trás." },
        { id: "rc_d1_e5", name: "Encolhimento (Barra ou Halteres)", sets: 4, reps: "10–12", focus: false, video: "videos/encolhimento_ombros.mp4", tip: "Eleve os ombros em direção às orelhas sem rolar." }
      ]
    },
    {
      id: "rc_d2",
      shortName: "TER",
      tagLabel: "Peito",
      title: "Peito e Tríceps",
      exercises: [
        { id: "rc_d2_e1", name: "Supino Inclinado com Halteres ou Máquina", sets: 4, reps: "6–10", focus: false, video: "videos/supino_inclinado_halteres_ronnie.mp4", tip: "Controle a fase excêntrica e evite bater os halteres no topo." },
        { id: "rc_d2_e2", name: "Supino Reto com Halteres", sets: 3, reps: "8–10", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Escápulas retraídas e punhos alinhados." },
        { id: "rc_d2_e3", name: "Crucifixo ou Peck Deck", sets: 3, reps: "10–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Foco no alongamento do peitoral sem forçar o ombro." },
        { id: "rc_d2_e4", name: "Tríceps Testa ou Francês", sets: 3, reps: "8–12", focus: false, video: "videos/triceps_testa.mp4", tip: "Mantenha os cotovelos apontados para cima/frente." },
        { id: "rc_d2_e5", name: "Tríceps Polia (barra ou corda)", sets: 3, reps: "10–15", focus: false, video: "videos/triceps_corda.mp4", tip: "Trave a extensão sem soltar os ombros." }
      ]
    },
    {
      id: "rc_d3",
      shortName: "QUA",
      tagLabel: "Pernas",
      title: "Pernas (Quadríceps) e Panturrilhas",
      exercises: [
        { id: "rc_d3_e1", name: "Agachamento Livre, Smith ou Hack", sets: 4, reps: "6–8", focus: false, video: "videos/agachamento_hack.mp4", tip: "Desça com controle mantendo o core ativo." },
        { id: "rc_d3_e2", name: "Leg Press", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press.mp4", tip: "Não tire a lombar do encosto no fundo do movimento." },
        { id: "rc_d3_e3", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "Pausa curta no pico de contração." },
        { id: "rc_d3_e4", name: "Panturrilha em Pé", sets: 4, reps: "10–15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Alongue bem embaixo e pause no topo." },
        { id: "rc_d3_e5", name: "Panturrilha Sentado", sets: 3, reps: "12–15", focus: false, video: "videos/gemeos_sentado.mp4", tip: "Ênfase no sóleo com amplitude completa." }
      ]
    },
    {
      id: "rc_d4",
      shortName: "QUI",
      tagLabel: "Ombros",
      title: "Ombros e Bíceps",
      exercises: [
        { id: "rc_d4_e1", name: "Desenvolvimento com Halteres ou Máquina", sets: 4, reps: "6–10", focus: true, video: "videos/desenvolvimento_militar.mp4", tip: "Evite arquear a lombar na subida." },
        { id: "rc_d4_e2", name: "Elevação Lateral (cabo ou halteres)", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Conduza o movimento com os cotovelos." },
        { id: "rc_d4_e3", name: "Face Pull ou Crucifixo Inverso", sets: 4, reps: "12–15", focus: true, video: "videos/face_pull.mp4", tip: "Foco em deltoide posterior e estabilidade escapular." },
        { id: "rc_d4_e4", name: "Rosca Direta (barra W ou reta)", sets: 3, reps: "8–12", focus: false, video: "videos/rosca_direta.mp4", tip: "Sem balanço de quadril." },
        { id: "rc_d4_e5", name: "Rosca Martelo ou Scott", sets: 3, reps: "10–12", focus: false, video: "videos/rosca_martelo.mp4", tip: "Controle a descida até quase estender." }
      ]
    },
    {
      id: "rc_d5",
      shortName: "SEX",
      tagLabel: "Posterior",
      title: "Posterior, Glúteos, Core e Reforço",
      exercises: [
        { id: "rc_d5_e1", name: "Stiff ou Levantamento Terra Romeno", sets: 4, reps: "8–10", focus: false, video: "videos/stiff.mp4", tip: "Quadril para trás mantendo coluna neutra." },
        { id: "rc_d5_e2", name: "Mesa ou Cadeira Flexora", sets: 3, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Evite levantar o quadril do banco." },
        { id: "rc_d5_e3", name: "Elevação Pélvica ou Abdutora (ênfase em glúteo)", sets: 3, reps: "10–15", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Segure a contração máxima por 1 segundo." },
        { id: "rc_d5_e4", name: "Abdominal na Polia", sets: 4, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Flexione o tronco sem puxar com os braços." },
        { id: "rc_d5_e5", name: "Reforço opcional (15 min): Elevação lateral leve + tríceps/bíceps (pump)", sets: 2, reps: "15–20", focus: true, video: "videos/elevacao_lateral_maquina.mp4", tip: "Carga leve e foco em metabólico/pump." }
      ]
    }
  ],
    cbum_5: [
    {
      id: "cb_d1",
      shortName: "Dia 1 • Inf. A",
      tagLabel: "Inf. A",
      title: "Dia 1 • Inferiores A (Quadríceps e Panturrilhas)",
      exercises: [
        { id: "cb_d1_e1", name: "Aquecimento: Cadeira Extensora Leve + Mobilidade", sets: 2, reps: "15–20", focus: false, video: "videos/cadeira_extensora_cbum_aquecimento.mp4", tip: "2 séries leves sem falha + mobilidade de tornozelo e quadril." },
        { id: "cb_d1_e2", name: "Agachamento (Livre, Smith ou Hack)", sets: 4, reps: "5–8", focus: false, video: "videos/agachamento_hack_cbum.mp4", tip: "RIR 1–2; desça com controle e mantenha o tronco firme." },
        { id: "cb_d1_e3", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press_cbum.mp4", tip: "Amplitude segura sem tirar a lombar do encosto." },
        { id: "cb_d1_e4", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora_cbum.mp4", tip: "Pausa curta no pico de contração antes de descer." },
        { id: "cb_d1_e5", name: "Panturrilha em Pé ou no Leg Press", sets: 4, reps: "12–15", focus: false, video: "videos/gemeos_em_pe_cbum.mp4", tip: "Alongue bem embaixo e controle o retorno." }
      ]
    },
    {
      id: "cb_d2",
      shortName: "Dia 2 • Sup. A",
      tagLabel: "Sup. A",
      title: "Dia 2 • Superior A (Empurrar / Força Controlada)",
      exercises: [
        { id: "cb_d2_e1", name: "Supino Inclinado (Halteres ou Máquina)", sets: 4, reps: "6–10", focus: false, video: "videos/supino_inclinado_halteres_cbum.mp4", tip: "RIR 1–2; foco na porção superior do peitoral." },
        { id: "cb_d2_e2", name: "Supino Reto máquina", sets: 3, reps: "6–10", focus: false, video: "videos/supino_reto_maquina_cbum.mp4", tip: "Escápulas estáveis e execução limpa." },
        { id: "cb_d2_e3", name: "Desenvolvimento com halter ou máquina", sets: 4, reps: "6–10", focus: true, video: "videos/desenvolvimento_com_maquina_cbum.mp4", tip: "Evite arquear a lombar na subida." },
        { id: "cb_d2_e4", name: "Crucifixo / Peck Deck", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_maquina_cbum.mp4", tip: "Foco no alongamento seguro, sem forçar a articulação." },
        { id: "cb_d2_e5", name: "Tríceps na Polia (Barra ou Corda)", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_corda_cbum.mp4", tip: "Cotovelos fixos ao lado do tronco." },
        { id: "cb_d2_e6", name: "Extensão de Tríceps (Cabo ou Francês leve)", sets: 2, reps: "12–15", focus: false, video: "videos/triceps_frances_cbum.mp4", tip: "Sem forçar o cotovelo; controle a descida." }
      ]
    },
    {
      id: "cb_d3",
      shortName: "Dia 3 • Costas/Bíc.",
      tagLabel: "Costas",
      title: "Dia 3 • Costas e Bíceps",
      exercises: [
        { id: "cb_d3_e1", name: "Remada Apoiada ou Cavalinho", sets: 4, reps: "6–10", focus: false, video: "videos/remada_curvada.mp4", tip: "Controle escapular e pausa curta na contração." },
        { id: "cb_d3_e2", name: "Puxada Alta Aberta ou Pulldown", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Desça o tronco com controle e abra o dorsal." },
        { id: "cb_d3_e3", name: "Remada Baixa no Cabo", sets: 3, reps: "10–15", focus: false, video: "videos/remada_baixa.mp4", tip: "Evite roubar com a lombar no final." },
        { id: "cb_d3_e4", name: "Rosca Direta (Barra W ou Cabo)", sets: 3, reps: "8–12", focus: false, video: "videos/rosca_direta.mp4", tip: "Sem balanço do quadril; tensão constante." },
        { id: "cb_d3_e5", name: "Rosca Martelo ou Scott", sets: 3, reps: "10–15", focus: false, video: "videos/rosca_martelo.mp4", tip: "Controle total na fase excêntrica." }
      ]
    },
    {
      id: "cb_d4",
      shortName: "Dia 4 • Inf. B",
      tagLabel: "Inf. B",
      title: "Dia 4 • Inferiores B (Posterior, Glúteos e Core)",
      exercises: [
        { id: "cb_d4_e1", name: "Levantamento Terra ou RDL (Stiff)", sets: 3, reps: "5–8", focus: false, video: "videos/stiff.mp4", tip: "Coluna neutra; se a lombar cansar, priorize RDL com halteres/barra." },
        { id: "cb_d4_e2", name: "Mesa ou Cadeira Flexora", sets: 4, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Quadril colado no banco durante toda a série." },
        { id: "cb_d4_e3", name: "Cadeira Abdutora ou Elevação Pélvica", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Segure a contração máxima por 1 segundo." },
        { id: "cb_d4_e4", name: "Abdominal na Polia ou Prancha com Carga", sets: 3, reps: "12–15 (ou 30–45s)", focus: false, video: "videos/abdominal_polia.mp4", tip: "Mantenha o core travado sem compensar na lombar." }
      ]
    },
    {
      id: "cb_d5",
      shortName: "Dia 5 • Sup. B",
      tagLabel: "Sup. B",
      title: "Dia 5 • Superior B (Ombros, Braços e Fechamento)",
      exercises: [
        { id: "cb_d5_e1", name: "Elevação Lateral (Polia ou Halteres)", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Eleve conduzindo pelo cotovelo com tensão constante." },
        { id: "cb_d5_e2", name: "Crucifixo Inverso / Face Pull", sets: 4, reps: "12–15", focus: true, video: "videos/face_pull.mp4", tip: "Foco em deltoide posterior e rotação externa." },
        { id: "cb_d5_e3", name: "Bi-set de Braços (Rosca + Tríceps na polia)", sets: 3, reps: "10–15", focus: false, video: "videos/triceps_corda.mp4", tip: "3 voltas sem descanso entre os dois movimentos." },
        { id: "cb_d5_e4", name: "Cardio / Condicionamento leve (opcional)", sets: 1, reps: "10–20 min", focus: false, video: "c.bum_esteira", tip: "Tiro leve/intervalado ou caminhada inclinada, se sobrar perna e energia." }
      ]
    }
  ],
    arnold_6: [
    {
      id: "ar_d1",
      shortName: "Dia 1 • Peito/Costas A",
      tagLabel: "Peito/Costas A",
      title: "Dia 1 • Peito e Costas (A)",
      exercises: [
        { id: "ar_d1_e1", name: "Supino Reto (Barra ou Halteres)", sets: 4, reps: "6–10", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Descanso 2 min; escápulas firmes e controle na descida." },
        { id: "ar_d1_e2", name: "Supino Inclinado (Halteres ou Máquina)", sets: 3, reps: "8–12", focus: false, video: "videos/supino_inclinado_halteres.mp4", tip: "Descanso 90s; foco na porção superior do peitoral." },
        { id: "ar_d1_e3", name: "Crucifixo no Cabo ou Peck Deck", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Descanso 60–90s; alongamento seguro sem perder tensão." },
        { id: "ar_d1_e4", name: "Puxada Alta Aberta (ou Barra Fixa)", sets: 4, reps: "8–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Descanso 90–120s; puxe com os cotovelos direcionados ao quadril." },
        { id: "ar_d1_e5", name: "Remada Curvada ou Cavalinho", sets: 4, reps: "8–10", focus: true, video: "videos/remada_curvada.mp4", tip: "Descanso 2 min; tronco estável e pausa breve no pico." },
        { id: "ar_d1_e6", name: "Remada Baixa no Cabo", sets: 3, reps: "10–12", focus: false, video: "videos/remada_baixa.mp4", tip: "Descanso 90s; sem roubar com a lombar." }
      ]
    },
    {
      id: "ar_d2",
      shortName: "Dia 2 • Braços/Ombros A",
      tagLabel: "Braços A",
      title: "Dia 2 • Ombros, Braços e Antebraço (A)",
      exercises: [
        { id: "ar_d2_e1", name: "Desenvolvimento (Halteres ou Máquina)", sets: 4, reps: "8–10", focus: false, video: "videos/desenvolvimento_halteres.mp4", tip: "Descanso 90–120s; controle na descida sem arquear excessivamente." },
        { id: "ar_d2_e2", name: "Elevação Lateral (Halteres)", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Descanso 60s; conduza o movimento pelos cotovelos." },
        { id: "ar_d2_e3", name: "Crucifixo Inverso no Peck Deck", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Descanso 60s; foco em deltoide posterior." },
        { id: "ar_d2_e4", name: "Superset 1: Rosca Direta (Barra W/Reta) + Tríceps Testa/Francês", sets: 3, reps: "8–12", focus: false, video: "videos/rosca_direta.mp4", tip: "3 voltas; descanso 90s após a dupla." },
        { id: "ar_d2_e5", name: "Superset 2: Rosca Martelo + Tríceps Polia (Corda/Barra)", sets: 3, reps: "10–15", focus: false, video: "videos/rosca_martelo.mp4", tip: "3 voltas; descanso 60–90s após a dupla." },
        { id: "ar_d2_e6", name: "Rosca de Punho (Antebraço)", sets: 3, reps: "15–20", focus: false, video: "videos/rosca_punho.mp4", tip: "Descanso 45–60s; amplitude completa e controlada." }
      ]
    },
    {
      id: "ar_d3",
      shortName: "Dia 3 • Pernas A",
      tagLabel: "Pernas A",
      title: "Dia 3 • Pernas e Abdômen (A • Foco Quadríceps)",
      exercises: [
        { id: "ar_d3_e1", name: "Agachamento (Livre, Smith ou Hack)", sets: 4, reps: "6–10", focus: true, video: "videos/agachamento_hack.mp4", tip: "Descanso 2–3 min; desça com controle mantendo o core firme." },
        { id: "ar_d3_e2", name: "Leg Press 45°", sets: 3, reps: "10–15", focus: false, video: "videos/leg_press.mp4", tip: "Descanso 90–120s; sem tirar a lombar do encosto." },
        { id: "ar_d3_e3", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "Descanso 60–90s; pausa curta no pico de contração." },
        { id: "ar_d3_e4", name: "Mesa Flexora", sets: 3, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Descanso 60–90s; quadril colado no banco." },
        { id: "ar_d3_e5", name: "Panturrilha em Pé", sets: 4, reps: "12–15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Descanso 60s; alongue embaixo e pause no topo." },
        { id: "ar_d3_e6", name: "Abdominal Supra na Polia", sets: 4, reps: "15–20", focus: false, video: "videos/abdominal_polia.mp4", tip: "Descanso 60s; flexão do tronco sem puxar pelo pescoço." }
      ]
    },
    {
      id: "ar_d4",
      shortName: "Dia 4 • Peito/Costas B",
      tagLabel: "Peito/Costas B",
      title: "Dia 4 • Peito e Costas (B • Controle e Apoio)",
      exercises: [
        { id: "ar_d4_e1", name: "Supino Inclinado na Máquina ou Smith", sets: 4, reps: "8–10", focus: false, video: "videos/supino_inclinado_halteres.mp4", tip: "Descanso 90–120s; cadência firme." },
        { id: "ar_d4_e2", name: "Supino Reto com Halteres", sets: 3, reps: "10–12", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Descanso 90s; boa amplitude sem bater os halteres no topo." },
        { id: "ar_d4_e3", name: "Cross-over / Cabo Baixo para Peitoral", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Descanso 60s; foco na adução horizontal." },
        { id: "ar_d4_e4", name: "Remada com Apoio de Peito (ou Máquina)", sets: 4, reps: "8–12", focus: true, video: "videos/remada_baixa.mp4", tip: "Descanso 90s; peito apoiado para tirar sobrecarga da lombar." },
        { id: "ar_d4_e5", name: "Puxada Triângulo / Fechada", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Descanso 90s; traga o triângulo até a linha do esterno." },
        { id: "ar_d4_e6", name: "Pullover na Polia (Corda/Barra)", sets: 3, reps: "12–15", focus: false, video: "videos/triceps_corda.mp4", tip: "Descanso 60s; braços quase estendidos e foco no dorsal." }
      ]
    },
    {
      id: "ar_d5",
      shortName: "Dia 5 • Braços/Ombros B",
      tagLabel: "Braços B",
      title: "Dia 5 • Ombros, Braços e Antebraço (B)",
      exercises: [
        { id: "ar_d5_e1", name: "Desenvolvimento na Máquina (ou Arnold Press leve)", sets: 3, reps: "8–12", focus: false, video: "videos/desenvolvimento_halteres.mp4", tip: "Descanso 90s; rotação suave se usar halteres." },
        { id: "ar_d5_e2", name: "Elevação Lateral na Polia", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Descanso 60s; tensão contínua desde a base." },
        { id: "ar_d5_e3", name: "Face Pull na Polia Alta", sets: 3, reps: "15–20", focus: false, video: "videos/face_pull.mp4", tip: "Descanso 60s; rotação externa e saúde escapular." },
        { id: "ar_d5_e4", name: "Superset 1: Rosca Scott + Tríceps Polia (Barra Reta)", sets: 3, reps: "10–12", focus: false, video: "videos/rosca_direta.mp4", tip: "3 voltas; descanso 90s após a dupla." },
        { id: "ar_d5_e5", name: "Superset 2: Rosca no Cabo/Concentrada + Tríceps Francês Corda", sets: 3, reps: "12–15", focus: false, video: "videos/triceps_frances.mp4", tip: "3 voltas; descanso 60s após a dupla." },
        { id: "ar_d5_e6", name: "Rosca de Punho Inversa", sets: 3, reps: "15–20", focus: false, video: "videos/rosca_punho.mp4", tip: "Descanso 45–60s; controle na descida." }
      ]
    },
    {
      id: "ar_d6",
      shortName: "Dia 6 • Pernas B",
      tagLabel: "Pernas B",
      title: "Dia 6 • Pernas e Abdômen (B • Foco Posterior e Glúteo)",
      exercises: [
        { id: "ar_d6_e1", name: "Stiff / Levantamento Terra Romeno", sets: 4, reps: "8–10", focus: true, video: "videos/stiff.mp4", tip: "Descanso 2 min; coluna neutra e quadril empurrando para trás." },
        { id: "ar_d6_e2", name: "Cadeira Flexora", sets: 3, reps: "10–15", focus: false, video: "videos/mesa_flexora.mp4", tip: "Descanso 60–90s; controle na fase excêntrica." },
        { id: "ar_d6_e3", name: "Cadeira Abdutora ou Elevação Pélvica", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Descanso 60–90s; pico de contração de 1 segundo." },
        { id: "ar_d6_e4", name: "Passada / Afundo ou Búlgaro (leve/moderado)", sets: 3, reps: "10/perna", focus: false, video: "videos/leg_press.mp4", tip: "Descanso 90s; tronco levemente inclinado para glúteo/posterior." },
        { id: "ar_d6_e5", name: "Panturrilha Sentado", sets: 4, reps: "12–20", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Descanso 60s; foco no sóleo." },
        { id: "ar_d6_e6", name: "Elevação de Pernas / Infra", sets: 4, reps: "12–20", focus: false, video: "videos/abdominal_polia.mp4", tip: "Descanso 60s; controle sem balanço excessivo." }
      ]
    }
  ],
    mbj_6: [
    {
      id: "mbj_d1",
      shortName: "Dia 1 • Tronco A",
      tagLabel: "Tronco A",
      title: "Dia 1 • Tronco A (Peito, Ombro Lateral e Tríceps)",
      exercises: [
        { id: "mbj_d1_e1", name: "Supino Inclinado (Halteres ou Máquina)", sets: 4, reps: "8–10", focus: true, video: "videos/supino_inclinado_halteres.mp4", tip: "3–4 séries com RIR 1–2; controle na descida." },
        { id: "mbj_d1_e2", name: "Supino Reto com Halteres", sets: 3, reps: "8–12", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Amplitude firme sem perder estabilidade escapular." },
        { id: "mbj_d1_e3", name: "Crucifixo / Peck Deck", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "2–3 séries; alongamento controlado sem estourar ombro." },
        { id: "mbj_d1_e4", name: "Elevação Lateral (Polia ou Halteres)", sets: 4, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Conduza pelos cotovelos mantendo tensão constante." },
        { id: "mbj_d1_e5", name: "Tríceps na Polia (Barra/Corda)", sets: 3, reps: "10–15", focus: false, video: "videos/triceps_corda.mp4", tip: "Sem falha extrema para preservar o desempenho no tatame." },
        { id: "mbj_d1_e6", name: "Tríceps Francês ou Coice Leve", sets: 2, reps: "12–15", focus: false, video: "videos/triceps_frances.mp4", tip: "2–3 séries leves a moderadas; foco na cabeça longa." }
      ]
    },
    {
      id: "mbj_d2",
      shortName: "Dia 2 • Inferiores A",
      tagLabel: "Inferiores A",
      title: "Dia 2 • Inferiores A (Quadríceps, Unilateral e Core)",
      exercises: [
        { id: "mbj_d2_e1", name: "Agachamento (Hack, Smith ou Livre)", sets: 4, reps: "6–10", focus: true, video: "videos/agachamento_hack.mp4", tip: "3–4 séries; base estável e tronco controlado." },
        { id: "mbj_d2_e2", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press.mp4", tip: "Lombar apoiada sem arredondar no fundo." },
        { id: "mbj_d2_e3", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_extensora.mp4", tip: "2–3 séries; pausa curta no pico de contração." },
        { id: "mbj_d2_e4", name: "Afundo / Búlgaro", sets: 3, reps: "8–10/perna", focus: true, video: "videos/leg_press.mp4", tip: "Controle de equilíbrio e profundidade por perna." },
        { id: "mbj_d2_e5", name: "Panturrilha em Pé", sets: 4, reps: "12–15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Alongue embaixo e segure 1s no topo." },
        { id: "mbj_d2_e6", name: "Prancha com Pausa / Anti-rotação", sets: 3, reps: "30–45s", focus: false, video: "videos/abdominal_polia.mp4", tip: "Quadril alinhado e respiração curta sob tensão." }
      ]
    },
    {
      id: "mbj_d3",
      shortName: "Dia 3 • Tronco B",
      tagLabel: "Tronco B",
      title: "Dia 3 • Tronco B (Costas, Densidade e Bíceps)",
      exercises: [
        { id: "mbj_d3_e1", name: "Puxada Alta Aberta", sets: 4, reps: "8–12", focus: true, video: "videos/puxada_alta.mp4", tip: "3–4 séries; inicie o movimento depressando escápulas." },
        { id: "mbj_d3_e2", name: "Remada Baixa ou Cavalinho", sets: 4, reps: "8–12", focus: true, video: "videos/remada_baixa.mp4", tip: "3–4 séries; tronco firme sem balanço." },
        { id: "mbj_d3_e3", name: "Remada Unilateral (Serrote ou Apoiada)", sets: 3, reps: "10–12", focus: false, video: "videos/remada_curvada.mp4", tip: "Puxe cotovelo para trás e para fora com controle." },
        { id: "mbj_d3_e4", name: "Pullover na Polia ou Remada Alta Leve", sets: 3, reps: "12–15", focus: false, video: "videos/triceps_corda.mp4", tip: "2–3 séries; amplitude limpa sem forçar articulação." },
        { id: "mbj_d3_e5", name: "Rosca Martelo", sets: 3, reps: "12–15", focus: false, video: "videos/rosca_martelo.mp4", tip: "2–3 séries; carga moderada para preservar o antebraço." },
        { id: "mbj_d3_e6", name: "Rosca Direta no Cabo ou Scott Leve", sets: 3, reps: "12–15", focus: false, video: "videos/rosca_direta.mp4", tip: "2–3 séries; sem roubar com o ombro." }
      ]
    },
    {
      id: "mbj_d4",
      shortName: "Dia 4 • Inferiores B",
      tagLabel: "Inferiores B",
      title: "Dia 4 • Inferiores B (Posterior, Glúteo e Core)",
      exercises: [
        { id: "mbj_d4_e1", name: "Levantamento Terra Romeno (Stiff)", sets: 3, reps: "8–10", focus: true, video: "videos/stiff.mp4", tip: "Coluna neutra e quadril empurrando para trás." },
        { id: "mbj_d4_e2", name: "Mesa Flexora", sets: 4, reps: "10–15", focus: true, video: "videos/mesa_flexora.mp4", tip: "3–4 séries; quadril colado no banco." },
        { id: "mbj_d4_e3", name: "Cadeira Flexora", sets: 3, reps: "12–15", focus: false, video: "videos/mesa_flexora.mp4", tip: "2–3 séries; controle na volta." },
        { id: "mbj_d4_e4", name: "Cadeira Abdutora", sets: 3, reps: "15–20", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Foco em glúteo médio e estabilidade de quadril." },
        { id: "mbj_d4_e5", name: "Panturrilha Sentado", sets: 4, reps: "12–20", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Cadência lenta para enfatizar o sóleo." },
        { id: "mbj_d4_e6", name: "Abdominal na Polia", sets: 3, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Flexão do tronco sem puxar pelo cabo com os braços." }
      ]
    },
    {
      id: "mbj_d5",
      shortName: "Dia 5 • Ombros/Braços",
      tagLabel: "Acabamento",
      title: "Dia 5 • Ombros, Trapézio e Braços (Acabamento Pecadores)",
      exercises: [
        { id: "mbj_d5_e1", name: "Desenvolvimento com Halteres ou Máquina", sets: 4, reps: "8–10", focus: true, video: "videos/desenvolvimento_halteres.mp4", tip: "3–4 séries; controle na descida." },
        { id: "mbj_d5_e2", name: "Elevação Lateral no Cabo (acabamento)", sets: 3, reps: "15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Tensão contínua na base para acabamento." },
        { id: "mbj_d5_e3", name: "Crucifixo Inverso / Face Pull", sets: 4, reps: "15", focus: false, video: "videos/face_pull.mp4", tip: "Rotação externa e postura escapular." },
        { id: "mbj_d5_e4", name: "Encolhimento (Halteres ou Barra)", sets: 3, reps: "12–15", focus: false, video: "videos/remada_curvada.mp4", tip: "Suba os ombros sem jogar a cabeça à frente." },
        { id: "mbj_d5_e5", name: "Rosca Direta ou Alternada", sets: 3, reps: "10–15", focus: false, video: "videos/rosca_direta.mp4", tip: "Controle excêntrico sem perder a postura." },
        { id: "mbj_d5_e6", name: "Tríceps Corda ou Paralela Leve", sets: 3, reps: "10–15", focus: false, video: "videos/triceps_corda.mp4", tip: "Deixe margem de segurança para recuperação." }
      ]
    },
    {
      id: "mbj_d6",
      shortName: "Dia 6 • Atléticos/Carries",
      tagLabel: "Atléticos",
      title: "Dia 6 • Atléticos, Mobilidade e Carries",
      exercises: [
        { id: "mbj_d6_e1", name: "Farmer's Walk (halteres moderados)", sets: 3, reps: "30–40s", focus: true, video: "videos/remada_baixa.mp4", tip: "Sem estourar a pegada; postura alta e passos firmes." },
        { id: "mbj_d6_e2", name: "Elevação de Pernas / Infra", sets: 3, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Controle sem balançar o tronco." },
        { id: "mbj_d6_e3", name: "Flexão de Braço com Pausa (ou Paralela Leve)", sets: 3, reps: "10–15", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Pausa breve embaixo mantendo core travado." },
        { id: "mbj_d6_e4", name: "Remada Invertida ou Face Pull Leve", sets: 3, reps: "12–15", focus: false, video: "videos/face_pull.mp4", tip: "Volume leve para equilíbrio postural." },
        { id: "mbj_d6_e5", name: "Mobilidade de Quadril, Torácica e Ombros", sets: 1, reps: "6–8 min", focus: false, video: "", tip: "Soltura articular antes do fechamento." },
        { id: "mbj_d6_e6", name: "Condicionamento Leve (bike/esteira moderada)", sets: 1, reps: "12–15 min", focus: false, video: "", tip: "Alternativa se não tiver tatame pesado no dia." }
      ]
    }
  ],
    hemsworth_6: [
    {
      id: "ch6_d1",
      shortName: "Dia 1 • Costas",
      tagLabel: "Costas",
      title: "Dia 1 • Costas",
      exercises: [
        { id: "ch6_d1_e1", name: "Puxada Alta Aberta (ou Barra Fixa)", sets: 4, reps: "8–12", focus: true, video: "videos/puxada_alta.mp4", tip: "Descanso 90s; inicie depressando as escápulas." },
        { id: "ch6_d1_e2", name: "Remada Curvada com Barra", sets: 4, reps: "6–10", focus: true, video: "videos/remada_curvada.mp4", tip: "Descanso 2 min; tronco firme sem balanço." },
        { id: "ch6_d1_e3", name: "Remada na Máquina (ou Cavalinho)", sets: 4, reps: "10–12", focus: false, video: "videos/remada_baixa.mp4", tip: "Pausa curta no pico de contração." },
        { id: "ch6_d1_e4", name: "Remada Unilateral com Halter (Serrote)", sets: 3, reps: "10–12", focus: false, video: "videos/remada_curvada.mp4", tip: "Cotovelo para trás e para fora com controle." },
        { id: "ch6_d1_e5", name: "Flexão de Braço (aquecimento/contraste)", sets: 3, reps: "15–20", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Ritmo fluido para contraste articular." },
        { id: "ch6_d1_e6", name: "Extensão Lombar (Hiperextensão)", sets: 3, reps: "15", focus: false, video: "videos/stiff.mp4", tip: "Controle de coluna; sem hiperextender no topo." }
      ]
    },
    {
      id: "ch6_d2",
      shortName: "Dia 2 • Peito",
      tagLabel: "Peito",
      title: "Dia 2 • Peito",
      exercises: [
        { id: "ch6_d2_e1", name: "Supino Reto (Barra ou Halteres)", sets: 4, reps: "6–10", focus: true, video: "videos/supino_reto_halteres.mp4", tip: "Descanso 2 min; escápulas estáveis." },
        { id: "ch6_d2_e2", name: "Supino Inclinado com Halteres", sets: 4, reps: "8–12", focus: true, video: "videos/supino_inclinado_halteres.mp4", tip: "Foco na porção superior sem perder o arco." },
        { id: "ch6_d2_e3", name: "Supino na Máquina Articulada", sets: 3, reps: "10–15", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Cadência controlada até o fim." },
        { id: "ch6_d2_e4", name: "Mergulho nas Paralelas (ou Máquina)", sets: 3, reps: "8–12", focus: false, video: "videos/triceps_corda.mp4", tip: "Inclinação moderada para peitoral sem dor no ombro." },
        { id: "ch6_d2_e5", name: "Crucifixo no Cabo (Cross-over / Peck Deck)", sets: 3, reps: "12–15", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Alongamento seguro e pico limpo." },
        { id: "ch6_d2_e6", name: "Abdominal na Polia (Supra)", sets: 3, reps: "15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Flexão do tronco sem puxar pelo pescoço." }
      ]
    },
    {
      id: "ch6_d3",
      shortName: "Dia 3 • Pernas",
      tagLabel: "Pernas",
      title: "Dia 3 • Pernas",
      exercises: [
        { id: "ch6_d3_e1", name: "Agachamento (Hack, Smith ou Livre)", sets: 4, reps: "6–10", focus: true, video: "videos/agachamento_hack.mp4", tip: "Descanso 2–3 min; base firme e descida controlada." },
        { id: "ch6_d3_e2", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: false, video: "videos/leg_press.mp4", tip: "Lombar apoiada sem arredondar no fundo." },
        { id: "ch6_d3_e3", name: "Levantamento Terra Romeno (Stiff)", sets: 4, reps: "8–10", focus: true, video: "videos/stiff.mp4", tip: "Quadril para trás mantendo coluna neutra." },
        { id: "ch6_d3_e4", name: "Passada / Afundo com Halteres", sets: 3, reps: "10/perna", focus: false, video: "videos/leg_press.mp4", tip: "Estabilidade e controle por perna." },
        { id: "ch6_d3_e5", name: "Mesa ou Cadeira Flexora", sets: 3, reps: "12–15", focus: false, video: "videos/mesa_flexora.mp4", tip: "Excêntrica limpa sem tirar o quadril." },
        { id: "ch6_d3_e6", name: "Panturrilha em Pé", sets: 4, reps: "15–20", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "Alongue bem embaixo e pause no topo." }
      ]
    },
    {
      id: "ch6_d4",
      shortName: "Dia 4 • Ombros/Trapézio",
      tagLabel: "Ombros",
      title: "Dia 4 • Ombros e Trapézio",
      exercises: [
        { id: "ch6_d4_e1", name: "Desenvolvimento Militar (Barra ou Máquina)", sets: 4, reps: "6–10", focus: true, video: "videos/desenvolvimento_halteres.mp4", tip: "Core travado sem exagerar na lombar." },
        { id: "ch6_d4_e2", name: "Arnold Press com Halteres", sets: 3, reps: "10–12", focus: false, video: "videos/desenvolvimento_halteres.mp4", tip: "Rotação suave e amplitude confortável." },
        { id: "ch6_d4_e3", name: "Encolhimento (Barra ou Halteres)", sets: 4, reps: "10–12", focus: false, video: "videos/remada_curvada.mp4", tip: "Suba os ombros sem jogar a cabeça à frente." },
        { id: "ch6_d4_e4", name: "Elevação Lateral (Halteres ou Polia)", sets: 3, reps: "12–15", focus: true, video: "videos/elevacao_lateral_halteres.mp4", tip: "Tensão contínua pelos cotovelos." },
        { id: "ch6_d4_e5", name: "Elevação Frontal (Halteres ou Cabo)", sets: 3, reps: "12–15", focus: false, video: "videos/elevacao_lateral_halteres.mp4", tip: "Sem balanço do tronco." },
        { id: "ch6_d4_e6", name: "Crucifixo Inverso / Face Pull", sets: 3, reps: "15", focus: false, video: "videos/face_pull.mp4", tip: "Rotação externa e saúde escapular." }
      ]
    },
    {
      id: "ch6_d5",
      shortName: "Dia 5 • Braços/Antebraço",
      tagLabel: "Braços",
      title: "Dia 5 • Braços e Antebraço",
      exercises: [
        { id: "ch6_d5_e1", name: "Rosca Direta (Barra W ou Reta)", sets: 3, reps: "10", focus: false, video: "videos/rosca_direta.mp4", tip: "Controle na descida sem roubar." },
        { id: "ch6_d5_e2", name: "Tríceps Testa (Barra W)", sets: 3, reps: "10", focus: false, video: "videos/triceps_frances.mp4", tip: "Cotovelos apontados para cima e firmes." },
        { id: "ch6_d5_e3", name: "Rosca Scott (Barra W ou Máquina)", sets: 3, reps: "10", focus: false, video: "videos/rosca_direta.mp4", tip: "Sem estender o cotovelo no tranco." },
        { id: "ch6_d5_e4", name: "Tríceps Francês com Halter ou Cabo", sets: 3, reps: "10–12", focus: false, video: "videos/triceps_frances.mp4", tip: "Amplitude segura para o cotovelo." },
        { id: "ch6_d5_e5", name: "Rosca Martelo", sets: 3, reps: "12", focus: true, video: "videos/rosca_martelo.mp4", tip: "Boa transferência para pegada e antebraço." },
        { id: "ch6_d5_e6", name: "Tríceps Corda na Polia", sets: 3, reps: "12", focus: false, video: "videos/triceps_corda.mp4", tip: "Se tiver Jiu-Jítsu no mesmo dia, deixe 2 reps na reserva." }
      ]
    },
    {
      id: "ch6_d6",
      shortName: "Dia 6 • Circuito Funcional",
      tagLabel: "Funcional",
      title: "Dia 6 • Circuito Funcional e Core",
      exercises: [
        { id: "ch6_d6_e1", name: "Kettlebell Swing (ou Elevação de Quadril Explosiva)", sets: 4, reps: "15", focus: true, video: "videos/stiff.mp4", tip: "Potência de quadril; não puxe com os braços." },
        { id: "ch6_d6_e2", name: "Flexão de Braço com Pausa", sets: 3, reps: "12–15", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Pausa breve na base mantendo o core travado." },
        { id: "ch6_d6_e3", name: "Remada Baixa ou Invertida", sets: 3, reps: "12", focus: false, video: "videos/remada_baixa.mp4", tip: "Escápulas firmes e ritmo constante." },
        { id: "ch6_d6_e4", name: "Prancha com Pausa (ou Anti-rotação na Polia)", sets: 3, reps: "40–60s", focus: false, video: "videos/abdominal_polia.mp4", tip: "Estabilidade anti-rotação sem deixar o quadril cair." },
        { id: "ch6_d6_e5", name: "Farmer's Walk (caminhada com halteres moderados)", sets: 3, reps: "30–40s", focus: true, video: "videos/remada_baixa.mp4", tip: "Caminhada firme sem estourar a pegada." },
        { id: "ch6_d6_e6", name: "Cardio Moderado (esteira inclinada ou bike)", sets: 1, reps: "15–20 min", focus: false, video: "", tip: "Opcional se não tiver tatame no dia." }
      ]
    }
  ],
    rehab_5: [
    {
      id: "rh_d1",
      shortName: "Dia 1 • Full Body A",
      tagLabel: "Full Body A",
      title: "Dia 1 • Full Body A (Fechamento: 15 min Zona 2)",
      exercises: [
        { id: "rh_d1_e1", name: "Agachamento (Hack, Smith ou Livre)", sets: 3, reps: "6–8", focus: true, video: "videos/agachamento_hack.mp4", tip: "Descanso 2 min; amplitude sem dor e controle excêntrico." },
        { id: "rh_d1_e2", name: "Supino Inclinado (Máquina ou Halteres)", sets: 3, reps: "8–10", focus: false, video: "videos/supino_inclinado_halteres.mp4", tip: "Descanso 90s; escápulas firmes." },
        { id: "rh_d1_e3", name: "Puxada Alta Aberta", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta.mp4", tip: "Descanso 90s; inicie depressando as escápulas." },
        { id: "rh_d1_e4", name: "Elevação Lateral (Halteres ou Polia)", sets: 3, reps: "12–15", focus: false, video: "videos/elevacao_lateral_halteres.mp4", tip: "2–3 séries; descanso 60–75s; tensão limpa." },
        { id: "rh_d1_e5", name: "Prancha com Pausa", sets: 3, reps: "30–40s", focus: false, video: "videos/prancha_pausa.mp4", tip: "Descanso 60s; tronco alinhado e respiração curta." }
      ]
    },
    {
      id: "rh_d2",
      shortName: "Dia 2 • Full Body B",
      tagLabel: "Full Body B",
      title: "Dia 2 • Full Body B (Fechamento: 10–15 min Zona 2)",
      exercises: [
        { id: "rh_d2_e1", name: "Leg Press 45°", sets: 3, reps: "10–12", focus: true, video: "videos/leg_press.mp4", tip: "Descanso 90–120s; lombar apoiada sem arredondar." },
        { id: "rh_d2_e2", name: "Remada Baixa no Cabo", sets: 3, reps: "10–12", focus: false, video: "videos/remada_baixa.mp4", tip: "Descanso 90s; pausa breve no pico." },
        { id: "rh_d2_e3", name: "Supino Reto com Halteres", sets: 3, reps: "8–10", focus: false, video: "videos/supino_reto_halteres.mp4", tip: "Descanso 90s; controle na descida." },
        { id: "rh_d2_e4", name: "Mesa Flexora", sets: 3, reps: "10–12", focus: false, video: "videos/mesa_flexora.mp4", tip: "Descanso 75s; quadril colado no banco." },
        { id: "rh_d2_e5", name: "Tríceps Polia com corda", sets: 3, reps: "12–15", focus: false, video: "videos/triceps_corda.mp4", tip: "2–3 séries; descanso 60–75s; sem falha extrema." }
      ]
    },
    {
      id: "rh_d3",
      shortName: "Dia 3 • Full Body C",
      tagLabel: "Full Body C",
      title: "Dia 3 • Full Body C (Fechamento: 15–20 min Zona 2)",
      exercises: [
        { id: "rh_d3_e1", name: "Levantamento Terra Romeno (Stiff)", sets: 3, reps: "8–10", focus: true, video: "videos/stiff.mp4", tip: "Descanso 2 min; coluna neutra e quadril para trás." },
        { id: "rh_d3_e2", name: "Remada Curvada, Cavalinho ou Apoiada", sets: 3, reps: "8–10", focus: false, video: "videos/remada_curvada.mp4", tip: "Descanso 90–120s; tronco estável." },
        { id: "rh_d3_e3", name: "Desenvolvimento (Máquina ou Halteres)", sets: 3, reps: "8–10", focus: false, video: "videos/desenvolvimento_halteres.mp4", tip: "2–3 séries; descanso 90s; carga moderada." },
        { id: "rh_d3_e4", name: "Rosca Direta ou Martelo", sets: 3, reps: "10–12", focus: false, video: "videos/rosca_martelo.mp4", tip: "2–3 séries; descanso 75s; preserva antebraço." },
        { id: "rh_d3_e5", name: "Abdominal Supra na Polia", sets: 3, reps: "12–15", focus: false, video: "videos/abdominal_polia.mp4", tip: "Descanso 60s; flexão do tronco sem puxar pelo pescoço." }
      ]
    },
    {
      id: "rh_d4",
      shortName: "Dia 4 • Full Body D",
      tagLabel: "Full Body D",
      title: "Dia 4 • Full Body D (Mobilidade + 10 min Caminhada)",
      exercises: [
        { id: "rh_d4_e1", name: "Cadeira Extensora", sets: 3, reps: "12–15", focus: true, video: "videos/cadeira_extensora.mp4", tip: "Descanso 75s; pausa curta no topo." },
        { id: "rh_d4_e2", name: "Supino na Máquina ou Cross-over", sets: 3, reps: "10–12", focus: false, video: "videos/crucifixo_invertido_maquina.mp4", tip: "Descanso 75–90s; amplitude confortável." },
        { id: "rh_d4_e3", name: "Puxada Triângulo", sets: 3, reps: "10–12", focus: false, video: "videos/puxada_alta_triangulo.mp4", tip: "Descanso 90s; controle na volta." },
        { id: "rh_d4_e4", name: "Cadeira Abdutora", sets: 3, reps: "12–15", focus: false, video: "videos/cadeira_abdutora.mp4", tip: "Descanso 60s; estabilidade de quadril." },
        { id: "rh_d4_e5", name: "Face Pull ou Crucifixo Inverso", sets: 3, reps: "15", focus: false, video: "videos/face_pull.mp4", tip: "Descanso 60s; rotação externa e postura." }
      ]
    },
    {
      id: "rh_d5",
      shortName: "Dia 5 • Full Body E",
      tagLabel: "Full Body E",
      title: "Dia 5 • Full Body E (Fechamento: 15–20 min Zona 2)",
      exercises: [
        { id: "rh_d5_e1", name: "Cadeira Flexora", sets: 3, reps: "12–15", focus: true, video: "videos/cadeira_flexora.mp4", tip: "Descanso 75s; excêntrica limpa." },
        { id: "rh_d5_e2", name: "Remada Unilateral (Serrote ou Apoiada)", sets: 3, reps: "10–12", focus: false, video: "videos/remada_serrote.mp4", tip: "Descanso 90s; sem girar o tronco." },
        { id: "rh_d5_e3", name: "Supino Inclinado com Halteres", sets: 3, reps: "10–12", focus: false, video: "videos/supino_inclinado_halteres.mp4", tip: "2–3 séries; descanso 90s; margem de segurança." },
        { id: "rh_d5_e4", name: "Panturrilha em Pé ou Sentado", sets: 4, reps: "12–15", focus: false, video: "videos/gemeos_em_pe.mp4", tip: "3–4 séries; descanso 60s; alongue na base." },
        { id: "rh_d5_e5", name: "Bi-set Leve (Rosca + Tríceps na Polia)", sets: 3, reps: "12", focus: false, video: "videos/biset_rosca+triceps_polia.mp4", tip: "2–3 séries; descanso 75–90s após a dupla." }
      ]
    }
  ],
    calistenia_corrida_retorno: [
    {
      id: 'cal_corr_d1',
      shortName: 'Dia 1 • A + Z2',
      tagLabel: 'Vetor 1 + 2',
      title: 'Dia 1 • Treino A (Força) + Corrida Zona 2',
      exercises: [
        { id: 'cal_d1_e1', name: 'Aquecimento (Círculos Ombro, Agach. Pausa 2x8, Cat-Cow)', sets: 1, reps: '3–4 min', focus: false, video: 'videos/aquec_calistenia_1.mp4', tip: 'Vetor 1 • Preparação articular rápida.' },
        { id: 'cal_d1_e2', name: 'Flexão de Braço (Inclinação / Pés Elevados)', sets: 4, reps: '8–15', focus: true, video: '', tip: 'Vetor 1 (Empurrar) • RIR 1–2, descanso 75–90s.' },
        { id: 'cal_d1_e3', name: 'Agachamento Búlgaro (Sofá / Cadeira)', sets: 3, reps: '8–12/perna', focus: true, video: '', tip: 'Vetor 1 (Quadríceps) • Descida 2–3s, descanso 90s.' },
        { id: 'cal_d1_e4', name: 'Pike Push-up (Ombros)', sets: 3, reps: '6–12', focus: false, video: '', tip: 'Vetor 1 (Empurrar) • Descanso 75s.' },
        { id: 'cal_d1_e5', name: 'Afundo Reverso Alternado', sets: 3, reps: '10/perna', focus: false, video: '', tip: 'Vetor 1 (Quadríceps) • Descanso 75s.' },
        { id: 'cal_d1_e6', name: 'Prancha com Deslocamento / Anti-Rotação', sets: 3, reps: '30–45s', focus: false, video: '', tip: 'Vetor 1 (Core) • Descanso 60s.' },
        { id: 'cal_d1_e7', name: 'Corrida Zona 2 (Trote Leve / 2–3m Trote + 1–2m Caminhada)', sets: 1, reps: '20–25 min', focus: true, video: '', tip: 'Vetor 2 (Condicionamento) • Conversa possível; recuo pós-virose.' }
      ]
    },
    {
      id: 'cal_corr_d2',
      shortName: 'Dia 2 • B + Z2',
      tagLabel: 'Vetor 1 + 2',
      title: 'Dia 2 • Treino B (Força) + Corrida Zona 2',
      exercises: [
        { id: 'cal_d2_e1', name: 'Aquecimento (Abertura Torácica, Good Morning 2x10, Posterior)', sets: 1, reps: '3–4 min', focus: false, video: '', tip: 'Vetor 1 • Mobilidade prévia.' },
        { id: 'cal_d2_e2', name: 'Stiff Unilateral (Peso Corporal ou Mochila)', sets: 3, reps: '8–12/perna', focus: true, video: '', tip: 'Vetor 1 (Posterior) • Descanso 75–90s.' },
        { id: 'cal_d2_e3', name: 'Remada Deitada sob Mesa / Toalha', sets: 4, reps: '8–12', focus: true, video: '', tip: 'Vetor 1 (Puxar/Pegada) • Descanso 90s.' },
        { id: 'cal_d2_e4', name: 'Elevação Pélvica Unilateral (Pausa 2s)', sets: 3, reps: '12–15/perna', focus: false, video: '', tip: 'Vetor 1 (Posterior/Glúteo) • Descanso 60s.' },
        { id: 'cal_d2_e5', name: 'Superman / Y-T-W no Chão', sets: 3, reps: '12–15', focus: false, video: 'videos/aquec_posterior_ombro.mp4', tip: 'Vetor 1 (Postura) • Descanso 60s.' },
        { id: 'cal_d2_e6', name: 'Hollow Body Hold ou Elevação de Pernas', sets: 3, reps: '10–15 (25–35s)', focus: false, video: '', tip: 'Vetor 1 (Core) • Descanso 60s.' },
        { id: 'cal_d2_e7', name: 'Corrida Zona 2 (Ritmo Estável)', sets: 1, reps: '20–25 min', focus: true, video: '', tip: 'Vetor 2 (Condicionamento) • Manter fala confortável.' }
      ]
    },
    {
      id: 'cal_corr_d3',
      shortName: 'Dia 3 • Base + Mob',
      tagLabel: 'Vetor 2',
      title: 'Dia 3 • Corrida Base + Mobilidade (Sem Força)',
      exercises: [
        { id: 'cal_d3_e1', name: 'Mobilidade (Quadril 90/90, Torácica e Ombros)', sets: 1, reps: '8–10 min', focus: true, video: 'videos/aquec_balanco_perna.mp4', tip: 'Vetor 2 (Mobilidade) • Base para Jiu-Jítsu.' },
        { id: 'cal_d3_e2', name: 'Corrida Zona 2 / 10–15m Caminhada', sets: 1, reps: '25–35 min', focus: true, video: '', tip: 'Vetor 2 (Condicionamento) • Ajustar pelo tatame.' }
      ]
    },
    {
      id: 'cal_corr_d4',
      shortName: 'Dia 4 • A + Z2',
      tagLabel: 'Vetor 1 + 2',
      title: 'Dia 4 • Treino A (Retorno) + Corrida Zona 2',
      exercises: [
        { id: 'cal_d4_e1', name: 'Aquecimento (Círculos Ombro, Agach. Pausa 2x8, Cat-Cow)', sets: 1, reps: '3–4 min', focus: false, video: '', tip: 'Vetor 1 • Mesmo protocolo do Dia 1.' },
        { id: 'cal_d4_e2', name: 'Flexão de Braço (Inclinação / Pés Elevados)', sets: 4, reps: '8–15', focus: true, video: '', tip: 'Vetor 1 • RIR 1–2, descanso 75–90s.' },
        { id: 'cal_d4_e3', name: 'Agachamento Búlgaro (Sofá / Cadeira)', sets: 3, reps: '8–12/perna', focus: true, video: '', tip: 'Vetor 1 • Descida 2–3s, descanso 90s.' },
        { id: 'cal_d4_e4', name: 'Pike Push-up (Ombros)', sets: 3, reps: '6–12', focus: false, video: '', tip: 'Vetor 1 • Descanso 75s.' },
        { id: 'cal_d4_e5', name: 'Afundo Reverso Alternado', sets: 3, reps: '10/perna', focus: false, video: '', tip: 'Vetor 1 • Descanso 75s.' },
        { id: 'cal_d4_e6', name: 'Prancha com Deslocamento / Anti-Rotação', sets: 3, reps: '30–45s', focus: false, video: '', tip: 'Vetor 1 • Descanso 60s.' },
        { id: 'cal_d4_e7', name: 'Corrida Zona 2 (Ajustar pelo Turno / Tatame)', sets: 1, reps: '15–25 min', focus: true, video: '', tip: 'Vetor 2 • Reduzir em fadiga alta.' }
      ]
    },
    {
      id: 'cal_corr_d5',
      shortName: 'Dia 5 • B + Z2',
      tagLabel: 'Vetor 1 + 2',
      title: 'Dia 5 • Treino B (Retorno) + Corrida/Técnica',
      exercises: [
        { id: 'cal_d5_e1', name: 'Aquecimento (Abertura Torácica, Good Morning 2x10, Posterior)', sets: 1, reps: '3–4 min', focus: false, video: '', tip: 'Vetor 1 • Mesmo protocolo do Dia 2.' },
        { id: 'cal_d5_e2', name: 'Stiff Unilateral (Peso Corporal ou Mochila)', sets: 3, reps: '8–12/perna', focus: true, video: '', tip: 'Vetor 1 • Descanso 75–90s.' },
        { id: 'cal_d5_e3', name: 'Remada Deitada sob Mesa / Toalha', sets: 4, reps: '8–12', focus: true, video: '', tip: 'Vetor 1 • Descanso 90s.' },
        { id: 'cal_d5_e4', name: 'Elevação Pélvica Unilateral (Pausa 2s)', sets: 3, reps: '12–15/perna', focus: false, video: '', tip: 'Vetor 1 • Descanso 60s.' },
        { id: 'cal_d5_e5', name: 'Superman / Y-T-W no Chão', sets: 3, reps: '12–15', focus: false, video: '', tip: 'Vetor 1 • Descanso 60s.' },
        { id: 'cal_d5_e6', name: 'Hollow Body Hold ou Elevação de Pernas', sets: 3, reps: '10–15 (25–35s)', focus: false, video: '', tip: 'Vetor 1 • Descanso 60s.' },
        { id: 'cal_d5_e7', name: 'Corrida Zona 2 ou Técnica Leve de Jiu-Jítsu / Caminhada', sets: 1, reps: '15–25 min', focus: true, video: '', tip: 'Vetor 2 • Sem rola exaustivo.' }
      ]
    },
    {
      id: 'cal_corr_d6',
      shortName: 'Dia 6 • Mob / JJ',
      tagLabel: 'Vetor 2',
      title: 'Dia 6 • Mobilidade / Técnica Leve de Jiu-Jítsu',
      exercises: [
        { id: 'cal_d6_e1', name: 'Mobilidade + Deslocamentos / Técnica Leve', sets: 1, reps: '10 min', focus: true, video: 'videos/aquec_balanco_perna.mp4', tip: 'Vetor 2 • Sem rola exaustivo.' }
      ]
    },
    {
      id: 'cal_corr_d7',
      shortName: 'Dia 7 • Descanso',
      tagLabel: 'Recuperação',
      title: 'Dia 7 • Descanso Total',
      exercises: [
        { id: 'cal_d7_e1', name: 'Recuperação Completa (Sono, Hidratação e Caminhada Livre)', sets: 1, reps: 'Livre', focus: false, video: '', tip: 'Sem força e sem corrida.' }
      ]
    }
  ],
    taf_hibrido_5d: [
    {
      id: 'taf_d1',
      shortName: 'Dia 1 • Sup + Z2',
      tagLabel: 'TAF • Força',
      title: 'Dia 1 • Superior + Base de Barra/Flexão',
      exercises: [
        { id: 'taf_d1_e1', name: 'Barra Fixa (Pronada ou Supinada • Edital)', sets: 4, reps: 'RIR 1 (apoio se preciso)', focus: true, video: '', tip: '4–5 séries, 1 rep na reserva, descanso 2 min.' },
        { id: 'taf_d1_e2', name: 'Supino Inclinado (Halteres ou Máquina)', sets: 4, reps: '6–10', focus: true, video: '', tip: 'RIR 1, descanso 90–120s.' },
        { id: 'taf_d1_e3', name: 'Remada Baixa ou Apoiada', sets: 4, reps: '8–12', focus: false, video: 'videos/aquec_remada_leve.mp4', tip: 'Descanso 90s.' },
        { id: 'taf_d1_e4', name: 'Flexão de Braço (Ritmo de Prova)', sets: 3, reps: '75–85% máx.', focus: true, video: '', tip: 'Amplitude completa, descanso 90s.' },
        { id: 'taf_d1_e5', name: 'Elevação Lateral (Halteres ou Polia)', sets: 4, reps: '12–15', focus: false, video: 'videos/aquec_elevacao_lateral.mp4', tip: 'Última série até falha limpa, descanso 60–75s.' },
        { id: 'taf_d1_e6', name: 'Fechamento • Corrida Zona 2', sets: 1, reps: '15–20 min', focus: false, video: '', tip: 'Opcional em dia de tatame intenso.' }
      ]
    },
    {
      id: 'taf_d2',
      shortName: 'Dia 2 • Z2 + Abd',
      tagLabel: 'TAF • Base',
      title: 'Dia 2 • Base Aeróbica + Abdominal TAF',
      exercises: [
        { id: 'taf_d2_e1', name: 'Aquecimento (Trote Leve + Quadril/Torácica)', sets: 1, reps: '5 min', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Mobilidade articular antes da corrida.' },
        { id: 'taf_d2_e2', name: 'Corrida Contínua (Zona 2 → Progressivo 5 min)', sets: 1, reps: '25–35 min', focus: true, video: '', tip: 'Base aeróbica e fechamento progressivo.' },
        { id: 'taf_d2_e3', name: 'Abdominal Remador / Supra (Padrão TAF)', sets: 5, reps: '45s / 30s desc.', focus: true, video: 'videos/aquec_ponte_core.mp4', tip: '4–5 blocos contando repetições válidas.' }
      ]
    },
    {
      id: 'taf_d3',
      shortName: 'Dia 3 • Inferiores',
      tagLabel: 'TAF • Força',
      title: 'Dia 3 • Inferiores (Força + Estabilidade)',
      exercises: [
        { id: 'taf_d3_e1', name: 'Agachamento (Hack, Smith ou Livre)', sets: 4, reps: '6–10', focus: true, video: 'videos/aquec_agachamento_livre.mp4', tip: 'RIR 1, descanso 2–3 min.' },
        { id: 'taf_d3_e2', name: 'Leg Press 45°', sets: 4, reps: '10–12', focus: true, video: '', tip: 'Descanso 90–120s.' },
        { id: 'taf_d3_e3', name: 'Levantamento Terra Romeno (Stiff)', sets: 4, reps: '8–10', focus: true, video: '', tip: 'RIR 1, descanso 2 min.' },
        { id: 'taf_d3_e4', name: 'Mesa ou Cadeira Flexora', sets: 4, reps: '10–15', focus: false, video: '', tip: 'Última série até falha limpa, descanso 75s.' },
        { id: 'taf_d3_e5', name: 'Panturrilha em Pé', sets: 4, reps: '12–15', focus: false, video: '', tip: 'Descanso 60s.' },
        { id: 'taf_d3_e6', name: 'Prancha / Anti-Rotação', sets: 3, reps: '40–60s', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Descanso 60s.' }
      ]
    },
    {
      id: 'taf_d4',
      shortName: 'Dia 4 • Tiros TAF',
      tagLabel: 'TAF • Pista',
      title: 'Dia 4 • Intervalado de Pista (Ritmo de Prova)',
      exercises: [
        { id: 'taf_d4_e1', name: 'Aquecimento (Trote Leve + Educativos)', sets: 1, reps: '8 min', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Educativos de passada antes dos tiros.' },
        { id: 'taf_d4_e2', name: 'Intervalado (400m ou 1–2 min Ritmo Alvo)', sets: 7, reps: '6–8 tiros (60–90s)', focus: true, video: '', tip: 'Caminhada/trote leve entre tiros.' },
        { id: 'taf_d4_e3', name: 'Desaquecimento (Caminhada Leve)', sets: 1, reps: '5 min', focus: false, video: '', tip: 'Redução gradual da frequência.' }
      ]
    },
    {
      id: 'taf_d5',
      shortName: 'Dia 5 • Circuito',
      tagLabel: 'TAF • Híbrido',
      title: 'Dia 5 • Circuito Híbrido TAF + Acabamento',
      exercises: [
        { id: 'taf_d5_e1', name: 'Circuito • Barra Fixa (Volume Controlado)', sets: 4, reps: '75–90s/volta', focus: true, video: '', tip: 'Evita estourar antebraço antes do Jiu-Jítsu.' },
        { id: 'taf_d5_e2', name: 'Circuito • Flexão de Braço (Bloqueio)', sets: 4, reps: '75–90s/volta', focus: true, video: '', tip: 'Qualidade e bloqueio completo de cotovelo.' },
        { id: 'taf_d5_e3', name: 'Circuito • Abdominal Cronometrado', sets: 4, reps: '75–90s/volta', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Ritmo de prova.' },
        { id: 'taf_d5_e4', name: 'Circuito • Face Pull ou Remada Invertida', sets: 4, reps: '12–15', focus: false, video: 'videos/aquec_posterior_ombro.mp4', tip: 'Pausa 75–90s entre voltas do circuito.' },
        { id: 'taf_d5_e5', name: 'Fechamento • Corrida Zona 2', sets: 1, reps: '15–20 min', focus: false, video: '', tip: 'Acabamento aeróbico leve.' }
      ]
    }
  ],
};

const CARDIO_MODALITIES = [
  { id: 'esteira_inclinada', name: 'Esteira (Caminhada Inclinada)', met: 6.0, icon: '⛰️', desc: 'Ritmo firme com inclinação 8–12%' },
  { id: 'esteira_corrida', name: 'Esteira (Corrida Moderada)', met: 9.8, icon: '🏃', desc: 'Trote contínuo ~8–10 km/h' },
  { id: 'caminhada_livre', name: 'Caminhada Livre (Rua)', met: 4.3, icon: '🚶', desc: 'Passo acelerado ao ar livre (~5,5 km/h)' },
  { id: 'corrida_livre', name: 'Corrida Livre (Rua)', met: 10.5, icon: '👟', desc: 'Corrida contínua externa (~9–11 km/h)' },
  { id: 'bike', name: 'Bicicleta Ergométrica', met: 7.0, icon: '🚴', desc: 'Cadência moderada/alta' },
  { id: 'eliptico', name: 'Elíptico / Transport', met: 8.0, icon: '⚡', desc: 'Baixo impacto articular' },
  { id: 'escada', name: 'Escada / Simulador', met: 9.0, icon: '🪜', desc: 'Alta intensidade e gasto calórico' }
];

const DEFAULT_ROUTINES = [
  // Rotinas de musculação//
  {
    id: 'routine_6_days',
    name: 'Rotina 6 Dias (PPL + Ombros 3D)',
    isBuiltIn: true,
    goalFocus: 'Recomposição',
    muscleFocus: 'Ombro',
    days: WORKOUT_DATA[6],
    fromCode: true
  },
  {
    id: 'routine_5_days',
    name: 'Rotina 5 Dias (Upper/Lower + Ombros)',
    isBuiltIn: true,
    goalFocus: 'Recomposição',
    muscleFocus: 'Ombro',
    days: WORKOUT_DATA[5],
    fromCode: true
  },
  {
    id: 'routine_ronnie_coleman',
    name: 'Rotina do Ronnie Coleman',
    isBuiltIn: true,
    goalFocus: 'Hipertrofia',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.coleman_5,
    fromCode: true
  },
  {
    id: 'routine_cbum',
    name: 'Rotina do CBum (5 Dias)',
    isBuiltIn: true,
    goalFocus: 'Recomposição',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.cbum_5,
    fromCode: true
  },
    {
    id: 'routine_arnold',
    name: 'Rotina do Arnold (6 Dias)',
    isBuiltIn: true,
    goalFocus: 'Hipertrofia',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.arnold_6,
    fromCode: true
  },
    {
    id: 'routine_mbj',
    name: 'Rotina do Michael B. Jordan (6 Dias)',
    isBuiltIn: true,
    goalFocus: 'Recomposição',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.mbj_6,
    fromCode: true
  },
    {
    id: 'routine_hemsworth_6d',
    name: 'Rotina do Chris Hemsworth (6 Dias)',
    isBuiltIn: true,
    goalFocus: 'Condicionamento',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.hemsworth_6,
    fromCode: true
  },
    {
    id: 'routine_rehab',
    name: 'Rotina de Reabilitação (5 Dias)',
    isBuiltIn: true,
    goalFocus: 'Reabilitação',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.rehab_5,
    fromCode: true
  },
      {
    id: 'routine_calistenia_corrida',
    name: 'Calistenia + Corrida (Retorno 15–30d)',
    isBuiltIn: true,
    goalFocus: 'Reabilitação',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.calistenia_corrida_retorno,
    fromCode: true
  },
      {
    id: 'routine_taf_hibrido',
    name: 'TAF Híbrido • Força + Corrida (5 Dias)',
    isBuiltIn: true,
    goalFocus: 'Condicionamento',
    muscleFocus: 'Corpo todo',
    days: WORKOUT_DATA.taf_hibrido_5d,
    fromCode: true
  },

  
// Rotinas de aquecimento,alongamentos e mobilidade//
    {
    id: 'routine_warmup',
    name: 'Aquecimento',
    category: 'prep',
    alwaysActive: true,
    isBuiltIn: true,
    goalFocus: 'Recomposição',
    muscleFocus: 'Cardiopulmonar',
    fromCode: true,
    days: [
      {
        id: 'warm_full',
        shortName: 'Aquec. • Corpo todo',
        tagLabel: 'Corpo todo',
        title: 'Aquecimento • Corpo Todo',
        exercises: [
          { id: 'warm_full_e1', name: 'Polichinelo ou Esteira Leve', sets: 1, reps: '3 min', focus: false, video: '', tip: 'Eleva a temperatura corporal e ativa o cardio.' },
          { id: 'warm_full_e2', name: 'Rotação de Ombros e Punhos', sets: 1, reps: '15 cada', focus: false, video: 'videos/aquec_rotacao_ombros.mp4', tip: 'Soltura articular leve antes das cargas.' },
          { id: 'warm_full_e3', name: 'Agachamento Livre Controlado', sets: 2, reps: '10', focus: false, video: 'videos/aquec_agachamento_livre.mp4', tip: 'Foco em amplitude e postura neutra.' },
          { id: 'warm_full_e4', name: 'Flexão Inclinada ou no Solo Leve', sets: 1, reps: '10', focus: false, video: '', tip: 'Ativa peitoral, tríceps e core.' }
        ]
      },
      {
        id: 'warm_chest',
        shortName: 'Aquec. • Peito',
        tagLabel: 'Peito',
        title: 'Aquecimento • Peito',
        exercises: [
          { id: 'warm_chest_e1', name: 'Rotação de Ombros (Elástico / Bastão)', sets: 2, reps: '12', focus: true, video: 'videos/aquec_rotacao_ombros.mp4', tip: 'Prepara manguito e cápsula anterior.' },
          { id: 'warm_chest_e2', name: 'Abertura Escapular sem Carga', sets: 2, reps: '15', focus: false, video: 'videos/aquec_escapulas.mp4', tip: 'Mobilidade peitoral sem forçar o ombro.' },
          { id: 'warm_chest_e3', name: 'Flexão de Braço Pausada', sets: 2, reps: '8–10', focus: false, video: '', tip: 'Ativação progressiva de peito e estabilidade.' }
        ]
      },
      {
        id: 'warm_shoulder',
        shortName: 'Aquec. • Ombro',
        tagLabel: 'Ombro',
        title: 'Aquecimento • Ombro',
        exercises: [
          { id: 'warm_shoulder_e1', name: 'Rotação Externa (Elástico / Polia Baixa)', sets: 2, reps: '15 cada', focus: true, video: 'videos/aquec_rotacao_externa.mp4', tip: 'Ativação direta do manguito rotador.' },
          { id: 'warm_shoulder_e2', name: 'Circundução de Braços (Frente e Trás)', sets: 2, reps: '12 cada', focus: false, video: 'videos/aquec_rotacao_ombros.mp4', tip: 'Movimento amplo e controlado.' },
          { id: 'warm_shoulder_e3', name: 'Elevação Lateral Muito Leve', sets: 2, reps: '15', focus: true, video: 'videos/aquec_elevacao_lateral.mp4', tip: 'Fluxo sanguíneo no deltoide lateral sem fadigar.' }
        ]
      },
      {
        id: 'warm_arms',
        shortName: 'Aquec. • Braços',
        tagLabel: 'Braços',
        title: 'Aquecimento • Braços',
        exercises: [
          { id: 'warm_arms_e1', name: 'Rotação de Punhos e Cotovelos', sets: 1, reps: '15 cada', focus: false, video: 'videos/aquec_ombros_leve.mp4', tip: 'Lubrificação articular rápida.' },
          { id: 'warm_arms_e2', name: 'Extensão de Tríceps na Polia Leve', sets: 2, reps: '15', focus: false, video: 'videos/aquec_deltoide_bracos.mp4', tip: 'Aquece tendão do cotovelo sem carga alta.' },
          { id: 'warm_arms_e3', name: 'Rosca Alternada Leve', sets: 2, reps: '15', focus: false, video: 'videos/aquec_deltoide_bracos.mp4', tip: 'Ativação do bíceps e antebraço.' }
        ]
      },
      {
        id: 'warm_triceps',
        shortName: 'Aquec. • Tríceps',
        tagLabel: 'Tríceps',
        title: 'Aquecimento • Tríceps',
        exercises: [
          { id: 'warm_triceps_e1', name: 'Rotação de Cotovelos e Ombros', sets: 1, reps: '15 cada', focus: false, video: 'videos/aquec_ombros_leve.mp4', tip: 'Solta a articulação antes de estender.' },
          { id: 'warm_triceps_e2', name: 'Tríceps na Polia (Corda ou Barra) Leve', sets: 2, reps: '15', focus: true, video: 'videos/aquec_deltoide_bracos.mp4', tip: 'Extensão limpa sem trancos.' },
          { id: 'warm_triceps_e3', name: 'Flexão Fechada no Banco ou Solo', sets: 1, reps: '10', focus: false, video: '', tip: 'Ativação rápida sem fadigar.' }
        ]
      },
      {
        id: 'warm_biceps',
        shortName: 'Aquec. • Bíceps',
        tagLabel: 'Bíceps',
        title: 'Aquecimento • Bíceps',
        exercises: [
          { id: 'warm_biceps_e1', name: 'Rotação de Punhos e Antebraço', sets: 1, reps: '15 cada', focus: false, video: 'videos/aquec_ombros_leve.mp4', tip: 'Alivia tensão inicial nos flexores.' },
          { id: 'warm_biceps_e2', name: 'Rosca Direta Muito Leve', sets: 2, reps: '15', focus: true, video: 'videos/aquec_deltoide_bracos.mp4', tip: 'Cadência controlada para o tendão distal.' },
          { id: 'warm_biceps_e3', name: 'Rosca Martelo Leve', sets: 1, reps: '12', focus: false, video: 'videos/aquec_deltoide_bracos.mp4', tip: 'Envolve braquial e braquiorradial.' }
        ]
      },
      {
        id: 'warm_abs',
        shortName: 'Aquec. • Abdômen',
        tagLabel: 'Abdômen',
        title: 'Aquecimento • Abdômen e Core',
        exercises: [
          { id: 'warm_abs_e1', name: 'Gato-Vaca (Mobilidade de Coluna)', sets: 2, reps: '8', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Mobilidade torácica e lombar segura.' },
          { id: 'warm_abs_e2', name: 'Dead Bug Controlado', sets: 2, reps: '8 cada', focus: true, video: 'videos/aquec_ponte_core.mp4', tip: 'Ativação profunda do core sem trancos.' },
          { id: 'warm_abs_e3', name: 'Prancha Frontal Curta', sets: 2, reps: '20–30s', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Estabiliza lombar e transverso abdominal.' }
        ]
      },
      {
        id: 'warm_back',
        shortName: 'Aquec. • Costas',
        tagLabel: 'Costas',
        title: 'Aquecimento • Costas',
        exercises: [
          { id: 'warm_back_e1', name: 'Retração Escapular / Puxada Leve', sets: 2, reps: '12–15', focus: true, video: 'videos/aquec_escapulas.mp4', tip: 'Ativa romboides e dorsais antes da carga.' },
          { id: 'warm_back_e2', name: 'Remada Curvada / Cavalinho Leve', sets: 2, reps: '12–15', focus: false, video: 'videos/aquec_remada_leve.mp4', tip: 'Aquece dorsais, lombar estável e pegada.' },
          { id: 'warm_back_e3', name: 'Abdução Horizontal / Posterior de Ombro Leve', sets: 2, reps: '15', focus: false, video: 'videos/aquec_posterior_ombro.mp4', tip: 'Estabilidade posterior e manguito.' }
        ]
      },
      {
        id: 'warm_glutes',
        shortName: 'Aquec. • Glúteos',
        tagLabel: 'Glúteos',
        title: 'Aquecimento • Glúteos',
        exercises: [
          { id: 'warm_glutes_e1', name: 'Mobilidade de Quadril (90/90)', sets: 1, reps: '8 cada', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Solta rotação interna e externa do quadril.' },
          { id: 'warm_glutes_e2', name: 'Ponte de Glúteo com Pausa', sets: 2, reps: '12–15', focus: true, video: 'videos/aquec_ponte_core.mp4', tip: 'Segura 2s no topo para ativar glúteo máximo.' },
          { id: 'warm_glutes_e3', name: 'Abdução Lateral de Quadril Leve', sets: 2, reps: '15', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Acorda o glúteo médio.' }
        ]
      },
      {
        id: 'warm_legs',
        shortName: 'Aquec. • Pernas',
        tagLabel: 'Pernas',
        title: 'Aquecimento • Pernas',
        exercises: [
          { id: 'warm_legs_e1', name: 'Agachamento Livre sem Carga', sets: 2, reps: '12', focus: true, video: 'videos/aquec_agachamento_livre.mp4', tip: 'Lubrifique quadril, joelhos e tornozelos.' },
          { id: 'warm_legs_e2', name: 'Balanço de Perna (Frente e Lado)', sets: 2, reps: '10 cada', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Solte posteriores e adutores sem trancos.' },
          { id: 'warm_legs_e3', name: 'Ponte de Glúteo + Prancha Curta', sets: 2, reps: '12', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Ativa glúteos e estabiliza o tronco.' }
        ]
      },
      {
        id: 'warm_quads',
        shortName: 'Aquec. • Quadríceps',
        tagLabel: 'Quadríceps',
        title: 'Aquecimento • Quadríceps',
        exercises: [
          { id: 'warm_quads_e1', name: 'Bike Leve', sets: 1, reps: '3 min', focus: false, video: '', tip: 'Lubrifica joelhos com baixo impacto.' },
          { id: 'warm_quads_e2', name: 'Mobilidade de Tornozelo na Parede', sets: 2, reps: '10 cada', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Libera dorsiflexão para agachar melhor.' },
          { id: 'warm_quads_e3', name: 'Agachamento Livre ou Extensora Leve', sets: 2, reps: '12–15', focus: true, video: 'videos/aquec_agachamento_livre.mp4', tip: 'Prepara o tendão patelar antes da carga.' }
        ]
      },
      {
        id: 'warm_hams',
        shortName: 'Aquec. • Posteriores',
        tagLabel: 'Posteriores',
        title: 'Aquecimento • Posteriores',
        exercises: [
          { id: 'warm_hams_e1', name: 'Dobradiça de Quadril (Good Morning / Stiff Leve)', sets: 2, reps: '12', focus: true, video: 'videos/aquec_dobradica_quadril.mp4', tip: 'Alongamento suave do posterior e quadril neutro.' },
          { id: 'warm_hams_e2', name: 'Ponte de Glúteo / Elevação Pélvica Leve', sets: 2, reps: '12', focus: false, video: 'videos/aquec_ponte_core.mp4', tip: 'Ativa isquiotibiais e glúteos.' },
          { id: 'warm_hams_e3', name: 'Balanço de Perna (Frente e Trás)', sets: 1, reps: '10 cada', focus: false, video: 'videos/aquec_balanco_perna.mp4', tip: 'Amplitude dinâmica sem trancos.' }
        ]
      },
      {
        id: 'warm_cardio',
        shortName: 'Aquec. • Cardiopulmonar',
        tagLabel: 'Cardio',
        title: 'Aquecimento • Cardiopulmonar',
        exercises: [
          { id: 'warm_cardio_e1', name: 'Caminhada Leve ou Bike em Ritmo Suave', sets: 1, reps: '4 min', focus: true, video: '', tip: 'Elevação gradual da frequência cardíaca.' },
          { id: 'warm_cardio_e2', name: 'Respiração Diafragmática (Nariz/Boca)', sets: 2, reps: '5 ciclos', focus: false, video: '', tip: 'Controle ventilatório antes do esforço.' },
          { id: 'warm_cardio_e3', name: 'Mobilidade Dinâmica (Braços e Quadril)', sets: 1, reps: '1 min', focus: false, video: 'videos/aquec_rotacao_ombros.mp4', tip: 'Prepara o corpo para o ritmo principal.' }
        ]
      }
    ]
  },
  //rotinas de mobilidade//
    {
    id: 'routine_mobility',
    name: 'Mobilidade',
    category: 'prep',
    alwaysActive: false,
    isBuiltIn: true,
    goalFocus: 'Reabilitação',
    muscleFocus: 'Corpo todo',
    fromCode: true,
    days: [
      { id: 'mob_full', shortName: 'Mob. • Corpo todo', tagLabel: 'Corpo todo', title: 'Mobilidade • Corpo Todo', exercises: [
        { id: 'mob_full_e1', name: 'Gato-Vaca (Coluna Torácica e Lombar)', sets: 2, reps: '8–10', focus: true, video: '', tip: 'Respire profundo e evite forçar o fim da amplitude.' },
        { id: 'mob_full_e2', name: '90/90 de Quadril com Transição', sets: 2, reps: '8 cada', focus: false, video: '', tip: 'Tronco ereto para liberar rotação interna e externa.' },
        { id: 'mob_full_e3', name: 'Abertura Torácica Deitado (Open Book)', sets: 2, reps: '8 cada', focus: false, video: '', tip: 'Joelhos unidos para isolar a rotação do tronco.' }
      ]},
      { id: 'mob_chest', shortName: 'Mob. • Peito', tagLabel: 'Peito', title: 'Mobilidade • Peitoral e Cápsula Anterior', exercises: [
        { id: 'mob_chest_e1', name: 'Abertura Torácica (Open Book)', sets: 2, reps: '8 cada', focus: true, video: '', tip: 'Solta peitoral menor e torácica sem dor anterior.' },
        { id: 'mob_chest_e2', name: 'Deslizamento Escapular na Parede', sets: 2, reps: '10', focus: false, video: '', tip: 'Costelas baixas e controle escapular.' }
      ]},
      { id: 'mob_shoulder', shortName: 'Mob. • Ombro', tagLabel: 'Ombro', title: 'Mobilidade • Complexo do Ombro', exercises: [
        { id: 'mob_shoulder_e1', name: 'CARs de Ombro (Círculo Controlado)', sets: 2, reps: '4 cada', focus: true, video: '', tip: 'Amplitude máxima sem compensar com o tronco.' },
        { id: 'mob_shoulder_e2', name: 'Passagem com Bastão / Elástico', sets: 2, reps: '10', focus: false, video: '', tip: 'Abra a pegada se sentir pinçamento.' }
      ]},
      { id: 'mob_arms', shortName: 'Mob. • Braços', tagLabel: 'Braços', title: 'Mobilidade • Cotovelos e Punhos', exercises: [
        { id: 'mob_arms_e1', name: 'Pronação e Supinação com Controle', sets: 2, reps: '12 cada', focus: true, video: '', tip: 'Alivia tensão de antebraço e epicôndilos.' },
        { id: 'mob_arms_e2', name: 'Extensão/Flexão de Punho Apoiada', sets: 2, reps: '10', focus: false, video: '', tip: 'Carga corporal leve, sem dor aguda.' }
      ]},
      { id: 'mob_triceps', shortName: 'Mob. • Tríceps', tagLabel: 'Tríceps', title: 'Mobilidade • Cabeça Longa e Cotovelo', exercises: [
        { id: 'mob_triceps_e1', name: 'Flexão Controlada de Cotovelo com Apoio', sets: 2, reps: '10', focus: true, video: '', tip: 'Mantém o ombro estável durante o deslizamento.' },
        { id: 'mob_triceps_e2', name: 'Mobilidade Torácica em Extensão', sets: 2, reps: '8', focus: false, video: '', tip: 'Melhora a linha de trabalho acima da cabeça.' }
      ]},
      { id: 'mob_biceps', shortName: 'Mob. • Bíceps', tagLabel: 'Bíceps', title: 'Mobilidade • Bíceps e Antebraço', exercises: [
        { id: 'mob_biceps_e1', name: 'Supinação em Extensão de Cotovelo', sets: 2, reps: '12', focus: true, video: '', tip: 'Sem trancar o cotovelo com força.' },
        { id: 'mob_biceps_e2', name: 'Círculos de Punho em Supinação', sets: 2, reps: '10 cada', focus: false, video: '', tip: 'Solta flexores após treinos de puxada.' }
      ]},
      { id: 'mob_abs', shortName: 'Mob. • Abdômen', tagLabel: 'Abdômen', title: 'Mobilidade • Tronco e Core', exercises: [
        { id: 'mob_abs_e1', name: 'Gato-Vaca Lento', sets: 2, reps: '10', focus: true, video: '', tip: 'Coordene expiração na flexão.' },
        { id: 'mob_abs_e2', name: 'Rotação de Quadril em Decúbito Dorsal', sets: 2, reps: '8 cada', focus: false, video: '', tip: 'Escápulas coladas no chão.' }
      ]},
      { id: 'mob_back', shortName: 'Mob. • Costas', tagLabel: 'Costas', title: 'Mobilidade • Dorsal e Escápulas', exercises: [
        { id: 'mob_back_e1', name: 'Thread the Needle (Agulha)', sets: 2, reps: '8 cada', focus: true, video: '', tip: 'Ótima para rotação torácica.' },
        { id: 'mob_back_e2', name: 'Extensão Torácica sobre Rolo/Banco', sets: 2, reps: '8', focus: false, video: '', tip: 'Evite jogar a lombar.' }
      ]},
      { id: 'mob_glutes', shortName: 'Mob. • Glúteos', tagLabel: 'Glúteos', title: 'Mobilidade • Cápsula do Quadril', exercises: [
        { id: 'mob_glutes_e1', name: '90/90 de Quadril', sets: 2, reps: '8 cada', focus: true, video: '', tip: 'Foco em rotação interna sem travar.' },
        { id: 'mob_glutes_e2', name: 'Círculos de Quadril em 4 Apoios', sets: 2, reps: '8 cada', focus: false, video: '', tip: 'Mantém pelve neutra.' }
      ]},
      { id: 'mob_legs', shortName: 'Mob. • Pernas', tagLabel: 'Pernas', title: 'Mobilidade • Tornozelo, Joelho e Quadril', exercises: [
        { id: 'mob_legs_e1', name: 'Dorsiflexão na Parede (Joelho ao Alvo)', sets: 2, reps: '10 cada', focus: true, video: '', tip: 'Calcanhar colado no chão.' },
        { id: 'mob_legs_e2', name: 'Agachamento Profundo Assistido (Pausa)', sets: 2, reps: '20–30s', focus: false, video: '', tip: 'Distribua o peso no médio-pé.' }
      ]},
      { id: 'mob_quads', shortName: 'Mob. • Quadríceps', tagLabel: 'Quadríceps', title: 'Mobilidade • Joelho e Reto Femoral', exercises: [
        { id: 'mob_quads_e1', name: 'Dorsiflexão com Apoio', sets: 2, reps: '10 cada', focus: true, video: '', tip: 'Melhora o avanço do joelho sem dor.' },
        { id: 'mob_quads_e2', name: 'Balanço de Quadril em Pé', sets: 2, reps: '10 cada', focus: false, video: '', tip: 'Controle de tronco.' }
      ]},
      { id: 'mob_hams', shortName: 'Mob. • Posteriores', tagLabel: 'Posteriores', title: 'Mobilidade • Cadeia Posterior', exercises: [
        { id: 'mob_hams_e1', name: 'Inchworm (Caminhada de Mãos)', sets: 2, reps: '6–8', focus: true, video: '', tip: 'Joelho levemente destravado se puxar demais.' },
        { id: 'mob_hams_e2', name: 'Dobradiça de Quadril com Bastão', sets: 2, reps: '10', focus: false, video: '', tip: 'Três pontos de contato (cabeça, dorsal, sacro).' }
      ]},
      { id: 'mob_cardio', shortName: 'Mob. • Cardiopulmonar', tagLabel: 'Cardio', title: 'Mobilidade • Expansão Torácica e Ritmo', exercises: [
        { id: 'mob_cardio_e1', name: 'Respiração 360° com Mobilidade de Costelas', sets: 2, reps: '6 ciclos', focus: true, video: '', tip: 'Expanda laterais e costas na inspiração.' },
        { id: 'mob_cardio_e2', name: 'Passada com Rotação Torácica', sets: 2, reps: '6 cada', focus: false, video: '', tip: 'Mantém fluidez aeróbica.' }
      ]}
    ]
  },

  //rotinas de alomgamentos//
  {
    id: 'routine_stretching',
    name: 'Alongamento',
    category: 'prep',
    alwaysActive: false,
    isBuiltIn: true,
    goalFocus: 'Reabilitação',
    muscleFocus: 'Corpo todo',
    fromCode: true,
    days: [
      { id: 'str_full', shortName: 'Along. • Corpo todo', tagLabel: 'Corpo todo', title: 'Alongamento • Descompressão Geral', exercises: [
        { id: 'str_full_e1', name: 'Postura da Criança com Alcance Lateral', sets: 2, reps: '30–40s', focus: true, video: '', tip: 'Respire devagar para baixar o tônus.' },
        { id: 'str_full_e2', name: 'Figura 4 Deitado (Glúteo/Piriforme)', sets: 2, reps: '30s cada', focus: false, video: '', tip: 'Sem forçar a lombar.' }
      ]},
      { id: 'str_chest', shortName: 'Along. • Peito', tagLabel: 'Peito', title: 'Alongamento • Peitoral Maior e Menor', exercises: [
        { id: 'str_chest_e1', name: 'Peitoral no Batente / Parede', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Cotovelo em 90° e leve avanço do tronco.' }
      ]},
      { id: 'str_shoulder', shortName: 'Along. • Ombro', tagLabel: 'Ombro', title: 'Alongamento • Deltoide e Cápsula', exercises: [
        { id: 'str_shoulder_e1', name: 'Cross-Body de Ombro', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Mantenha a escápula baixa.' }
      ]},
      { id: 'str_arms', shortName: 'Along. • Braços', tagLabel: 'Braços', title: 'Alongamento • Braços e Antebraços', exercises: [
        { id: 'str_arms_e1', name: 'Extensão de Punho com Braço Estendido', sets: 2, reps: '25–30s cada', focus: true, video: '', tip: 'Tensão leve sem formigamento.' },
        { id: 'str_arms_e2', name: 'Flexão de Punho com Braço Estendido', sets: 2, reps: '25–30s cada', focus: false, video: '', tip: 'Solta flexores após treino.' }
      ]},
      { id: 'str_triceps', shortName: 'Along. • Tríceps', tagLabel: 'Tríceps', title: 'Alongamento • Tríceps', exercises: [
        { id: 'str_triceps_e1', name: 'Tríceps Atrás da Cabeça', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Costelas encaixadas para não arquear lombar.' }
      ]},
      { id: 'str_biceps', shortName: 'Along. • Bíceps', tagLabel: 'Bíceps', title: 'Alongamento • Bíceps', exercises: [
        { id: 'str_biceps_e1', name: 'Bíceps na Parede (Palma e Polegar)', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Giro suave até sentir alongamento anterior.' }
      ]},
      { id: 'str_abs', shortName: 'Along. • Abdômen', tagLabel: 'Abdômen', title: 'Alongamento • Linha Anterior do Tronco', exercises: [
        { id: 'str_abs_e1', name: 'Esfinge / Cobra Leve', sets: 2, reps: '30s', focus: true, video: '', tip: 'Pare antes de qualquer compressão lombar.' }
      ]},
      { id: 'str_back', shortName: 'Along. • Costas', tagLabel: 'Costas', title: 'Alongamento • Latíssimo e Lombar', exercises: [
        { id: 'str_back_e1', name: 'Criança com Mãos Deslocadas na Diagonal', sets: 2, reps: '35s cada', focus: true, video: '', tip: 'Alongamento lateral das dorsais.' }
      ]},
      { id: 'str_glutes', shortName: 'Along. • Glúteos', tagLabel: 'Glúteos', title: 'Alongamento • Glúteos e Rotadores', exercises: [
        { id: 'str_glutes_e1', name: 'Pomba / Figura 4', sets: 2, reps: '30–40s cada', focus: true, video: '', tip: 'Relaxe a mandíbula e o quadril.' }
      ]},
      { id: 'str_legs', shortName: 'Along. • Pernas', tagLabel: 'Pernas', title: 'Alongamento • Membros Inferiores', exercises: [
        { id: 'str_legs_e1', name: 'Avanço com Flexor de Quadril', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Retroversão leve da pelve.' },
        { id: 'str_legs_e2', name: 'Panturrilha na Parede', sets: 2, reps: '30s cada', focus: false, video: '', tip: 'Joelho estendido e depois levemente flexionado.' }
      ]},
      { id: 'str_quads', shortName: 'Along. • Quadríceps', tagLabel: 'Quadríceps', title: 'Alongamento • Quadríceps', exercises: [
        { id: 'str_quads_e1', name: 'Quadríceps em Pé ou de Lado', sets: 2, reps: '30s cada', focus: true, video: '', tip: 'Alinhe o joelho com o quadril.' }
      ]},
      { id: 'str_hams', shortName: 'Along. • Posteriores', tagLabel: 'Posteriores', title: 'Alongamento • Isquiotibiais', exercises: [
        { id: 'str_hams_e1', name: 'Posterior com Faixa / Elevado', sets: 2, reps: '30–40s cada', focus: true, video: '', tip: 'Coluna neutra, sem arredondar.' }
      ]},
      { id: 'str_cardio', shortName: 'Along. • Cardiopulmonar', tagLabel: 'Cardio', title: 'Alongamento • Volta à Calma', exercises: [
        { id: 'str_cardio_e1', name: 'Pernas Elevadas na Parede + Respiração', sets: 1, reps: '3–5 min', focus: true, video: '', tip: 'Reduz frequência cardíaca e fadiga periférica.' }
      ]}
    ]
  }
];

function safeJsonParse(raw, fallback) {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function cloneRoutine(r) {
  return {
    ...r,
    days: Array.isArray(r.days)
      ? r.days.map(d => ({
          ...d,
          exercises: Array.isArray(d.exercises) ? d.exercises.map(e => ({ ...e })) : []
        }))
      : []
  };
}

let currentDayIndex = parseInt(localStorage.getItem('recomp_day_idx'), 10) || 0;
let savedProgress = safeJsonParse(localStorage.getItem('recomp_progress'), {});
let userWeight = parseFloat(localStorage.getItem('recomp_weight')) || 96;
let userHeightCm = parseFloat(localStorage.getItem('recomp_height')) || 184;
let activityLog = safeJsonParse(localStorage.getItem('recomp_activity_log'), {});
let savedRoutines = safeJsonParse(localStorage.getItem('recomp_all_routines'), null);
let allRoutines = Array.isArray(savedRoutines) && savedRoutines.length > 0
  ? savedRoutines.map(cloneRoutine)
  : DEFAULT_ROUTINES.map(cloneRoutine);

const MAX_ACTIVE_ROUTINES = 5;

const ROUTINE_GOAL_OPTIONS = [
  'Recomposição',
  'Hipertrofia',
  'Fortalecimento',
  'Condição Física',
  'Resistência',
  'Definição',
  'Reabilitação'
];

const ROUTINE_MUSCLE_OPTIONS = [
  'Corpo todo',
  'Peito',
  'Ombro',
  'Braços',
  'Tríceps',
  'Bíceps',
  'Abdômen',
  'Costas',
  'Glúteos',
  'Pernas',
  'Quadríceps',
  'Posteriores',
  'Cardiopulmonar'
];

function getRoutineFocusLabel(routine) {
  if (!routine) return 'Recomposição • Ombro';
  const goal = routine.goalFocus || 'Recomposição';
  const muscle = routine.muscleFocus || (routine.category === 'prep' ? 'Cardiopulmonar' : 'Ombro');
  return `${goal} • ${muscle}`;
}

let savedActiveIds = safeJsonParse(localStorage.getItem('recomp_active_routine_ids'), null);
let activeRoutineIds = Array.isArray(savedActiveIds)
  ? savedActiveIds.filter(id => allRoutines.some(r => r.id === id)).slice(0, MAX_ACTIVE_ROUTINES)
  : ['routine_6_days', 'routine_5_days'].filter(id => allRoutines.some(r => r.id === id));

let primaryRoutineId = localStorage.getItem('recomp_primary_routine_id');
if (!primaryRoutineId || !activeRoutineIds.includes(primaryRoutineId)) {
  primaryRoutineId = activeRoutineIds[0] || null;
}

let editingRoutineId = primaryRoutineId || (allRoutines[0] ? allRoutines[0].id : null);
let openedEditorRoutineId = null;

let showInactiveRoutines = false;

function toggleInactiveRoutines() {
  showInactiveRoutines = !showInactiveRoutines;
  renderCustomRoutinesTab();
}


let restTimerInterval = null;
let restTimeRemaining = 0;

let selectedCardioId = 'esteira_inclinada';
let cardioMode = 'progressive';
let cardioTargetSeconds = 30 * 60;
let cardioElapsedSeconds = 0;
let cardioInterval = null;
let isCardioRunning = false;

let isGpsEnabled = false;
let gpsWatchId = null;
let lastCoords = null;
let totalDistanceKm = 0;
let currentSpeedKmh = 0;
let wakeLock = null;

let cardioMap = null;
let routePolyline = null;
let routeMarker = null;
let routeCoords = [];

let calendarViewDate = new Date();
let selectedCalendarDateStr = getTodayDateStr();
let isManualPickerOpen = false;

let workoutElapsedSeconds = 0;
let workoutTimerInterval = null;
let isWorkoutRunning = false;
let autoFinishedDayKey = '';

let currentNutritionGoal = localStorage.getItem('recomp_nutrition_goal') || 'recomp';
let customExerciseRests = safeJsonParse(localStorage.getItem('recomp_exercise_rests'), {});
let userGoalWeight = parseFloat(localStorage.getItem('recomp_goal_weight')) || 88;
let evolutionHistory = safeJsonParse(localStorage.getItem('recomp_evolution_history'), []);

const HIDDEN_CODE_WORKOUTS_KEY = 'recomp_hidden_code_workouts';

function getHiddenCodeWorkouts() {
  const parsed = safeJsonParse(localStorage.getItem(HIDDEN_CODE_WORKOUTS_KEY), []);
  return Array.isArray(parsed) ? parsed : [];
}

function setHiddenCodeWorkouts(ids) {
  localStorage.setItem(HIDDEN_CODE_WORKOUTS_KEY, JSON.stringify([...new Set(ids)]));
}

function isBuiltInCodeWorkout(item) {
  return Boolean(item && (item.fromCode === true || item.isBuiltIn === true || item.locked === true));
}

function restoreHiddenCodeWorkout(workoutId) {
  const updatedHidden = getHiddenCodeWorkouts().filter(id => id !== workoutId);
  setHiddenCodeWorkouts(updatedHidden);

  ensureBuiltInRoutine(workoutId);

  renderCustomRoutinesTab();
  updateRoutineButtons();
  renderDaysSelector();
  renderCurrentWorkout();
  showToast('Treino restaurado!');
}

function renderHiddenCodeWorkoutsSection() {
  const hiddenIds = getHiddenCodeWorkouts();
  if (!hiddenIds.length) return '';

  const sourceList = [...allRoutines, ...DEFAULT_ROUTINES];

  const itemsHtml = hiddenIds.map(id => {
    const found = sourceList.find(item => item.id === id);
    const title = (found && (found.title || found.name)) || id;

    return `
      <div class="hidden-workout-item" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:8px 10px; border-radius:8px; background:rgba(15,23,42,0.7); border:1px solid rgba(148,163,184,0.2); margin-bottom:6px;">
        <span style="font-size:13px; color:#e2e8f0;">${escapeRoutineHtml(String(title))}</span>
        <button type="button" onclick="restoreHiddenCodeWorkout('${escapeRoutineHtml(String(id))}')" class="btn-amber-sm">
          Restaurar
        </button>
      </div>
    `;
  }).join('');

  return `
    <div class="hidden-workouts-box" style="margin-top:14px; padding:10px; border-radius:10px; border:1px dashed rgba(251,191,36,0.35);">
      <p class="builder-label" style="margin-bottom:8px;">Treinos padrão ocultos (protegidos no código):</p>
      ${itemsHtml}
    </div>
  `;
}

const NUTRITION_GOALS = {
  cutting: {
    label: 'Emagrecimento',
    kcalFactor: 21.5,
    protPerKg: 2.2,
    fatPerKg: 0.7,
    desc: 'Déficit acentuado para redução rápida de gordura, com proteína elevada (2,2g/kg) para blindar a massa muscular.'
  },
  recomp: {
    label: 'Recomposição',
    kcalFactor: 24.5,
    protPerKg: 2.0,
    fatPerKg: 0.8,
    desc: 'Déficit leve estratégico: queima gordura gradualmente enquanto fornece energia e aminoácidos para hipertrofia dos ombros.'
  },
  bulking: {
    label: 'Massa Magra',
    kcalFactor: 31.0,
    protPerKg: 1.8,
    fatPerKg: 0.9,
    desc: 'Superávit limpo com carboidratos altos para maximizar força, volume de treino e ganho muscular com mínimo acúmulo de gordura.'
  }
};

function getTodayDateStr() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function ensureDayActivityLog(dateStr) {
  if (!activityLog[dateStr] || typeof activityLog[dateStr] !== 'object') {
    activityLog[dateStr] = { workout: null, cardio: [], prep: [], manualMark: false, manualWorkout: null };
  }
  if (!Array.isArray(activityLog[dateStr].cardio)) activityLog[dateStr].cardio = [];
  if (!Array.isArray(activityLog[dateStr].prep)) activityLog[dateStr].prep = [];
  return activityLog[dateStr];
}

function saveActivityLog() {
  localStorage.setItem('recomp_activity_log', JSON.stringify(activityLog));
  updateHeaderActiveDays();
}

let toastTimeoutId = null;
function showToast(text) {
  const box = document.getElementById('toast-box');
  const msg = document.getElementById('toast-msg');
  if (!box || !msg) return;
  msg.textContent = text;
  box.classList.add('show');
  if (toastTimeoutId) clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => box.classList.remove('show'), 2800);
}

function init() {
  normalizeActiveRoutinesState();
  const weightInput = document.getElementById('user-weight-input');
  if (weightInput) weightInput.value = userWeight;
  updateWeightLabels();
  updateRoutineButtons();
  renderDaysSelector();
  renderCurrentWorkout();
  renderCustomRoutinesTab();
  renderCardioModalities();
  renderCardioHistory();
  updateCardioDisplay();
  renderCalendar();
  updateHeaderActiveDays();
  updateHeaderYearWorkouts();
}

function selectNutritionGoal(goalKey) {
  currentNutritionGoal = goalKey;
  localStorage.setItem('recomp_nutrition_goal', goalKey);
  updateWeightLabels();
}

function updateWeightLabels() {
  const headerWeight = document.getElementById('header-weight-label');
  const guiaWeight = document.getElementById('guia-weight-label');
  if (headerWeight) headerWeight.textContent = userWeight;
  if (guiaWeight) guiaWeight.textContent = userWeight;

  const heightEl = document.getElementById('header-height-label');
  if (heightEl) {
    heightEl.textContent = (userHeightCm / 100).toFixed(2).replace('.', ',');
  }

  ['cutting', 'recomp', 'bulking'].forEach(g => {
    const btn = document.getElementById(`goal-btn-${g}`);
    if (btn) btn.classList.toggle('active', g === currentNutritionGoal);
  });

  const cfg = NUTRITION_GOALS[currentNutritionGoal] || NUTRITION_GOALS.recomp;
  const kcalTarget = Math.round((userWeight * cfg.kcalFactor) / 10) * 10;
  const protGrams = Math.round(userWeight * cfg.protPerKg);
  const fatGrams = Math.round(userWeight * cfg.fatPerKg);

  const remainingKcal = Math.max(0, kcalTarget - (protGrams * 4) - (fatGrams * 9));
  const carbGrams = Math.round(remainingKcal / 4);
  const carbPerKg = (carbGrams / userWeight).toFixed(1).replace('.', ',');

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('guia-goal-badge', cfg.label);
  setText('guia-kcal-target', kcalTarget.toLocaleString('pt-BR'));
  setText('guia-prot-target', `${protGrams}g`);
  setText('guia-prot-ratio', `${cfg.protPerKg.toFixed(1).replace('.', ',')}g / kg`);
  setText('guia-carb-target', `${carbGrams}g`);
  setText('guia-carb-ratio', `${carbPerKg}g / kg`);
  setText('guia-fat-target', `${fatGrams}g`);
  setText('guia-fat-ratio', `${cfg.fatPerKg.toFixed(1).replace('.', ',')}g / kg`);
  setText('guia-goal-desc', cfg.desc);
  updateHeaderFocusLabel();
}

function updateUserWeight(val) {
  const parsed = parseFloat(val);
  if (parsed && parsed >= 30 && parsed <= 300) {
    userWeight = parsed;
    localStorage.setItem('recomp_weight', userWeight);
    updateWeightLabels();
    updateCardioDisplay();
    showToast(`Peso atualizado para ${userWeight} kg`);
  }
}

function switchMainTab(tab) {
  ['treino', 'treinos', 'cardio', 'evolucao', 'calendario', 'guia'].forEach(t => {
    const view = document.getElementById(`view-${t}`);
    const nav = document.getElementById(`tab-${t}`);
    if (view) view.classList.toggle('hidden', t !== tab);
    if (nav) nav.classList.toggle('active', t === tab);
  });
  if (tab === 'treino') {
    updateRoutineButtons();
    renderDaysSelector();
    renderCurrentWorkout();
  }
  if (tab === 'treinos') {
    renderCustomRoutinesTab();
  }
  if (tab === 'calendario') {
    isManualPickerOpen = false;
    renderCalendar();
  }
  if (tab === 'cardio' && cardioMap) {
    setTimeout(() => cardioMap.invalidateSize(), 150);
  }
  if (tab === 'evolucao') {
    initEvolutionTab();
  }
}

function renderDaysSelector() {
  const container = document.getElementById('days-selector');
  if (!container) return;
  const days = getActiveDaysList();
  if (!days.length) {
    container.innerHTML = '';
    return;
  }
  if (currentDayIndex >= days.length) currentDayIndex = 0;
  container.innerHTML = days.map((day, idx) => `
    <button type="button" onclick="selectDay(${idx})" class="day-pill ${idx === currentDayIndex ? 'active' : ''}">
      ${escapeRoutineHtml(day.shortName)}
    </button>
  `).join('');
}

function selectDay(idx) {
  currentDayIndex = idx;
  localStorage.setItem('recomp_day_idx', currentDayIndex);
  renderDaysSelector();
  renderCurrentWorkout();
}

function renderMediaContainer(ex) {
  if (!ex.video) return '';
  const isGif = ex.video.toLowerCase().endsWith('.gif');

  if (isGif) {
    return `
      <div class="media-box">
        <img src="${escapeRoutineHtml(ex.video)}" alt="${escapeRoutineHtml(ex.name)}" onerror="handleMediaError(this)" />
        <div class="media-fallback hidden">
          <div class="fallback-icon">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
          </div>
          <p>Aguardando vídeo</p>
          <small>Salve como <code>${escapeRoutineHtml(ex.video)}</code></small>
        </div>
      </div>
    `;
  }

  return `
    <div class="media-box custom-video-player" onclick="toggleExerciseVideo(this, event)">
      <video
        src="${escapeRoutineHtml(ex.video)}"
        preload="metadata"
        loop
        muted
        playsinline
        onended="this.currentTime = 0; this.play().catch(() => {});"
        onerror="handleMediaError(this)">
      </video>

      <button type="button" class="video-play-overlay" aria-label="Reproduzir vídeo">
        ▶ Play
      </button>

      <div class="video-player-bar" onclick="event.stopPropagation()">
        <button type="button" class="video-bar-btn" onclick="toggleExerciseVideo(this.closest('.custom-video-player'), event)">▶ / ⏸</button>
        <button type="button" class="video-bar-btn" onclick="restartExerciseVideo(this.closest('.custom-video-player'))">↺ Repetir</button>
        <button type="button" class="video-bar-btn" onclick="fullscreenExerciseVideo(this.closest('.custom-video-player'))">⛶ Tela cheia</button>
      </div>

      <div class="media-fallback hidden">
        <div class="fallback-icon">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
        </div>
        <p>Aguardando vídeo</p>
        <small>Salve como <code>${escapeRoutineHtml(ex.video)}</code></small>
      </div>
    </div>
  `;
}

function toggleExerciseVideo(container, event) {
  if (!container) return;
  const video = container.querySelector('video');
  const overlay = container.querySelector('.video-play-overlay');
  if (!video || video.style.display === 'none') return;

  document.querySelectorAll('.custom-video-player').forEach(other => {
    if (other !== container) {
      other.classList.remove('is-playing');
      const otherVideo = other.querySelector('video');
      const otherOverlay = other.querySelector('.video-play-overlay');
      if (otherVideo && !otherVideo.paused) otherVideo.pause();
      if (otherOverlay) otherOverlay.classList.remove('hidden');
    }
  });

  if (video.paused) {
    video.play().then(() => {
      container.classList.add('is-playing');
      if (overlay) overlay.classList.add('hidden');
    }).catch(() => {});
  } else {
    video.pause();
    container.classList.remove('is-playing');
    if (overlay) overlay.classList.remove('hidden');
  }
}

function restartExerciseVideo(container) {
  if (!container) return;
  const video = container.querySelector('video');
  const overlay = container.querySelector('.video-play-overlay');
  if (!video) return;
  video.currentTime = 0;
  video.play().then(() => {
    if (overlay) overlay.classList.add('hidden');
  }).catch(() => {});
}

function fullscreenExerciseVideo(container) {
  if (!container) return;
  const video = container.querySelector('video');
  if (!video) return;
  if (video.requestFullscreen) {
    video.requestFullscreen().catch(() => {});
  } else if (video.webkitEnterFullscreen) {
    video.webkitEnterFullscreen();
  }
}

function handleMediaError(el) {
  if (!el || el.dataset.errorHandled) return;
  el.dataset.errorHandled = '1';
  el.style.display = 'none';
  const fallback = el.parentElement && el.parentElement.querySelector('.media-fallback');
  if (fallback) fallback.classList.remove('hidden');
}

function renderCurrentWorkout() {
  const days = getActiveDaysList();
  const listEl = document.getElementById('exercises-list');
  const badgeEl = document.getElementById('day-badge');
  const titleEl = document.getElementById('day-title');
  const progEl = document.getElementById('day-progress-text');
  if (!listEl) return;

  if (!days.length) {
    if (badgeEl) badgeEl.textContent = 'SEM TREINO';
    if (titleEl) titleEl.textContent = getActiveRoutine()
      ? 'Rotina ativa sem dias cadastrados'
      : 'Nenhuma rotina ativa selecionada';
    if (progEl) progEl.textContent = '0/0';
    listEl.innerHTML = `
      <div class="panel" style="text-align:center;">
        <p style="font-size:12px; color:#94a3b8; margin-bottom:10px;">
          Vá na aba <strong>Treinos</strong> para ativar uma rotina ou adicionar dias e exercícios.
        </p>
        <button type="button" onclick="switchMainTab('treinos')" class="btn-amber-sm">Abrir aba Treinos</button>
      </div>
    `;
    return;
  }

  if (currentDayIndex >= days.length) currentDayIndex = 0;
  const day = days[currentDayIndex];

  if (badgeEl) badgeEl.textContent = day.shortName;
  if (titleEl) titleEl.textContent = day.title;

  listEl.innerHTML = (day.exercises || []).map((ex, index) => {
    const exData = savedProgress[ex.id] || { weight: '', completedSets: [] };
    const focusBadge = ex.focus
      ? `<span class="badge-focus">★ Foco Ombro</span>`
      : `<span class="badge-base">Base</span>`;

    let setsButtonsHtml = '';
    for (let s = 1; s <= ex.sets; s++) {
      const isDone = exData.completedSets.includes(s);
      setsButtonsHtml += `
        <button type="button" onclick="toggleSet('${ex.id}', ${s})" class="set-btn ${isDone ? 'done' : ''}">S${s}</button>
      `;
    }

    const exRestSec = getExerciseRest(ex.id, 90);
    return `
      <article class="ex-card ${ex.focus ? 'focus' : ''}">
        <div class="ex-top">
          <div>
            <div class="ex-meta">
              <span class="ex-num">#${index + 1}</span>
              ${focusBadge}
              <label class="ex-rest-control" title="Descanso automático deste exercício (em segundos)">
                ⏱️<input type="number" inputmode="numeric" class="ex-rest-input" value="${exRestSec}" min="5" max="900" onchange="setExerciseRest('${ex.id}', this.value)" />s
              </label>
            </div>
            <h3 class="ex-title">${escapeRoutineHtml(ex.name)}</h3>
          </div>
          <div class="ex-sets-box">
            <strong>${ex.sets} séries</strong>
            <span>${escapeRoutineHtml(ex.reps)} reps</span>
          </div>
        </div>

        ${renderMediaContainer(ex)}

        <div class="ex-controls">
          <div class="weight-col">
            <label class="control-label">Carga (kg)</label>
            <input type="number" inputmode="decimal" placeholder="0" value="${escapeRoutineHtml(exData.weight)}" onchange="saveWeight('${ex.id}', this.value)" class="weight-input" />
          </div>
          <div class="sets-col">
            <label class="control-label">Marcar Séries</label>
            <div class="sets-row">${setsButtonsHtml}</div>
          </div>
        </div>

        <details class="tip-box">
          <summary>
            <span>Dica de execução</span>
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </summary>
          <p>${escapeRoutineHtml(ex.tip)}</p>
        </details>
      </article>
    `;
  }).join('');

  updateDayProgress();
}

function saveWeight(exId, val) {
  if (!savedProgress[exId]) savedProgress[exId] = { weight: '', completedSets: [] };
  savedProgress[exId].weight = val;
  localStorage.setItem('recomp_progress', JSON.stringify(savedProgress));
}

function toggleSet(exId, setNum) {
  if (!savedProgress[exId]) savedProgress[exId] = { weight: '', completedSets: [] };
  const idx = savedProgress[exId].completedSets.indexOf(setNum);
  const wasAdding = idx === -1;

  if (idx > -1) {
    savedProgress[exId].completedSets.splice(idx, 1);
  } else {
    savedProgress[exId].completedSets.push(setNum);
    if (!isWorkoutRunning && workoutElapsedSeconds === 0) {
      toggleWorkoutTimer();
    }
    const restSec = getExerciseRest(exId, 90);
    startTimer(restSec);
  }

  localStorage.setItem('recomp_progress', JSON.stringify(savedProgress));
  renderCurrentWorkout();
  syncTodayWorkoutToCalendar();

  
  const currentRoutineForCardio = getActiveRoutine();
  const currentDayForCardio = getActiveDaysList()[currentDayIndex];
  const currentExForCardio = currentDayForCardio && Array.isArray(currentDayForCardio.exercises)
    ? currentDayForCardio.exercises.find(e => e.id === exId)
    : null;
  if (currentRoutineForCardio && currentDayForCardio && currentExForCardio) {
    syncOptionalCardioToCalendar(currentRoutineForCardio, currentDayForCardio, currentExForCardio);
  }


  const activeRoutine = getActiveRoutine();
  const activeDayForPrep = getActiveDaysList()[currentDayIndex];
  if (activeRoutine && activeRoutine.category === 'prep' && activeDayForPrep) {
    syncTodayPrepToCalendar(activeRoutine, activeDayForPrep);
  }

  const days = getActiveDaysList();
  const activeDay = days[currentDayIndex];
  const dayKey = `${getTodayDateStr()}_${activeDay ? activeDay.id : currentDayIndex}`;
  const { doneSets, totalSets } = updateDayProgress();

  if (wasAdding && totalSets > 0 && doneSets >= totalSets) {
    if (autoFinishedDayKey !== dayKey) {
      autoFinishedDayKey = dayKey;
      finishWorkoutSession();
    }
  } else if (doneSets < totalSets && autoFinishedDayKey === dayKey) {
    autoFinishedDayKey = '';
  }
}

function parseAvgReps(repsStr) {
  const nums = String(repsStr).match(/\d+/g);
  if (!nums) return 12;
  if (nums.length >= 2) return Math.round((parseInt(nums[0], 10) + parseInt(nums[1], 10)) / 2);
  return parseInt(nums[0], 10);
}

function updateDayProgress() {
  const days = getActiveDaysList();
  const day = days[currentDayIndex];
  if (!day) return { totalSets: 0, doneSets: 0, totalReps: 0, totalVolume: 0, title: '', tagLabel: '' };

  let totalSets = 0;
  let doneSets = 0;
  let totalReps = 0;
  let totalVolume = 0;

  (day.exercises || []).forEach(ex => {
    totalSets += ex.sets;
    const prog = savedProgress[ex.id];
    if (prog && Array.isArray(prog.completedSets) && prog.completedSets.length > 0) {
      const setsCount = prog.completedSets.length;
      const weightVal = parseFloat(prog.weight) || 0;
      const avgReps = parseAvgReps(ex.reps);
      const exReps = setsCount * avgReps;

      doneSets += setsCount;
      totalReps += exReps;
      totalVolume += exReps * weightVal;
    }
  });

  const progEl = document.getElementById('day-progress-text');
  if (progEl) progEl.textContent = `${doneSets}/${totalSets}`;
  return { totalSets, doneSets, totalReps, totalVolume: Math.round(totalVolume), title: day.title, tagLabel: day.tagLabel || day.shortName };
}

function toggleWorkoutTimer() {
  const btn = document.getElementById('btn-workout-timer');
  if (!btn) return;

  if (isWorkoutRunning) {
    clearInterval(workoutTimerInterval);
    isWorkoutRunning = false;
    btn.textContent = '▶ Retomar';
    btn.style.background = '#f59e0b';
    btn.style.color = '#020617';
  } else {
    isWorkoutRunning = true;
    btn.textContent = '⏸ Pausar';
    btn.style.background = '#334155';
    btn.style.color = '#fbbf24';

    workoutTimerInterval = setInterval(() => {
      workoutElapsedSeconds++;
      const m = String(Math.floor(workoutElapsedSeconds / 60)).padStart(2, '0');
      const s = String(workoutElapsedSeconds % 60).padStart(2, '0');
      const timerEl = document.getElementById('workout-session-timer');
      if (timerEl) timerEl.textContent = `${m}:${s}`;
    }, 1000);
  }
}

function resetWorkoutTimer() {
  clearInterval(workoutTimerInterval);
  isWorkoutRunning = false;
  workoutElapsedSeconds = 0;

  const timerEl = document.getElementById('workout-session-timer');
  if (timerEl) timerEl.textContent = '00:00';
  const btn = document.getElementById('btn-workout-timer');
  if (btn) {
    btn.textContent = '▶ Iniciar';
    btn.style.background = '#0ea5e9';
    btn.style.color = '#020617';
  }

  showToast('Cronômetro da sessão zerado.');
}

function syncTodayWorkoutToCalendar(isFinalizing = false) {
  const today = getTodayDateStr();
  const { doneSets, totalSets, totalReps, totalVolume, title, tagLabel } = updateDayProgress();
  const dayLog = ensureDayActivityLog(today);
  const existingWorkout = dayLog.workout;

  if (doneSets > 0) {
    const durationMin = Math.max(1, Math.round(workoutElapsedSeconds / 60));
    const kcalBurned = Math.round(5.0 * userWeight * (workoutElapsedSeconds / 3600));

    dayLog.workout = {
      title,
      tagLabel,
      setsDone: doneSets,
      totalSets,
      totalReps,
      totalVolume,
      durationSec: workoutElapsedSeconds,
      durationMin,
      kcal: kcalBurned,
      saved: isFinalizing || Boolean(existingWorkout && existingWorkout.saved)
    };
  } else if (!existingWorkout || !existingWorkout.saved) {
    dayLog.workout = null;
  }

  saveActivityLog();
  if (isFinalizing) renderCalendar();
}

function getPrepCategoryFromRoutine(routine) {
  if (!routine) return null;
  if (routine.id === 'routine_warmup') return { type: 'warmup', label: 'Aquecimento', icon: '🔥' };
  if (routine.id === 'routine_mobility') return { type: 'mobility', label: 'Mobilidade', icon: '🌀' };
  if (routine.id === 'routine_stretching') return { type: 'stretching', label: 'Alongamento', icon: '🧘' };
  if (routine.category === 'prep') return { type: 'prep', label: routine.name || 'Preparação', icon: '✨' };
  return null;
}

function syncTodayPrepToCalendar(routine, day) {
  const prepMeta = getPrepCategoryFromRoutine(routine);
  if (!prepMeta || !day) return;

  const today = getTodayDateStr();
  const dayLog = ensureDayActivityLog(today);

  let doneSets = 0;
  let totalSets = 0;
  (day.exercises || []).forEach(ex => {
    totalSets += ex.sets || 0;
    const prog = savedProgress[ex.id];
    if (prog && Array.isArray(prog.completedSets)) {
      doneSets += prog.completedSets.length;
    }
  });

  const entryId = `${routine.id}_${day.id}`;
  const existingIdx = dayLog.prep.findIndex(item => item.id === entryId);

  if (doneSets === 0) {
    if (existingIdx > -1) {
      dayLog.prep.splice(existingIdx, 1);
      saveActivityLog();
    }
    return;
  }

  const record = {
    id: entryId,
    routineId: routine.id,
    type: prepMeta.type,
    icon: prepMeta.icon,
    label: prepMeta.label,
    dayTitle: day.title || day.shortName,
    setsDone: doneSets,
    totalSets,
    completedAll: totalSets > 0 && doneSets >= totalSets,
    updatedAt: Date.now()
  };

  if (existingIdx > -1) {
    dayLog.prep[existingIdx] = record;
  } else {
    dayLog.prep.push(record);
  }

  saveActivityLog();
}

function syncOptionalCardioToCalendar(routine, day, ex) {
  if (!routine || !day || !ex) return;
  if (routine.id !== 'routine_cbum' || ex.id !== 'cb_d5_e4') return;

  const today = getTodayDateStr();
  const dayLog = ensureDayActivityLog(today);
  const prog = savedProgress[ex.id];
  const isDone = Boolean(prog && Array.isArray(prog.completedSets) && prog.completedSets.length > 0);
  const autoId = `auto_cbum_cardio_${today}`;

  // Remove registro automático anterior do dia antes de reaplicar ou limpar
  dayLog.cardio = dayLog.cardio.filter(c => c.id !== autoId);

  if (isDone) {
    const seconds = 20 * 60;
    const modality = CARDIO_MODALITIES.find(m => m.id === 'esteira_inclinada') || CARDIO_MODALITIES[0];
    const kcal = Math.round(modality.met * userWeight * (seconds / 3600));

    dayLog.cardio.push({
      id: autoId,
      date: today,
      modalityName: `${modality.name} (CBum • Fechamento)`,
      icon: modality.icon,
      seconds,
      durationStr: '20:00',
      kcal,
      distanceKm: null,
      pace: null,
      autoFromWorkout: true
    });
  }

  saveActivityLog();
  renderCardioHistory();
  renderCalendar();
}

function removeAutoCbumCardioForDate(dateStr, clearSetCheck = false) {
  const dayLog = activityLog[dateStr];
  if (!dayLog || !Array.isArray(dayLog.cardio)) return;

  const autoId = `auto_cbum_cardio_${dateStr}`;
  const hadAuto = dayLog.cardio.some(c => c.id === autoId || c.autoFromWorkout);

  if (hadAuto) {
    dayLog.cardio = dayLog.cardio.filter(c => c.id !== autoId && !c.autoFromWorkout);
  }

  if (clearSetCheck && savedProgress && savedProgress['cb_d5_e4']) {
    savedProgress['cb_d5_e4'].completedSets = [];
    localStorage.setItem('recomp_progress', JSON.stringify(savedProgress));
  }

  if (hadAuto) {
    saveActivityLog();
    if (typeof renderCardioHistory === 'function') renderCardioHistory();
  }
}

function finishWorkoutSession() {
  const { doneSets, totalVolume, totalReps } = updateDayProgress();
  if (doneSets === 0) {
    showToast('Marque pelo menos uma série antes de finalizar.');
    return;
  }

  if (isWorkoutRunning) toggleWorkoutTimer();
  syncTodayWorkoutToCalendar(true);

  const today = getTodayDateStr();
  if (activityLog[today] && activityLog[today].workout) {
    activityLog[today].workout.saved = true;
    activityLog[today].workout.isSavedFinished = true;
    saveActivityLog();
    renderCalendar();
  }

  const durationMin = Math.max(1, Math.round(workoutElapsedSeconds / 60));
  const kcal = Math.round(5.0 * userWeight * (workoutElapsedSeconds / 3600));
  showToast(`🏆 Salvo: ${durationMin}min • ${kcal}kcal • ${totalVolume}kg • ${totalReps} reps!`);
}

function resetCurrentDay() {
  const day = getActiveDaysList()[currentDayIndex];
  if (!day) return;
  (day.exercises || []).forEach(ex => {
    if (savedProgress[ex.id]) savedProgress[ex.id].completedSets = [];
  });
  autoFinishedDayKey = '';
  localStorage.setItem('recomp_progress', JSON.stringify(savedProgress));
  renderCurrentWorkout();
  syncTodayWorkoutToCalendar(false);

  const activeRoutine = getActiveRoutine();
  if (activeRoutine && activeRoutine.category === 'prep') {
    syncTodayPrepToCalendar(activeRoutine, day);
  }

  showToast('Séries do dia limpas (treino salvo mantido no calendário).');
}

async function requestWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      wakeLock = await navigator.wakeLock.request('screen');
    }
  } catch {}
}

function releaseWakeLock() {
  if (wakeLock !== null) {
    wakeLock.release().then(() => { wakeLock = null; }).catch(() => {});
  }
}

function toggleCardioGPS() {
  const btn = document.getElementById('btn-gps-toggle');
  const grid = document.getElementById('gps-metrics-grid');
  if (!btn) return;

  if (isGpsEnabled) {
    if (gpsWatchId !== null) navigator.geolocation.clearWatch(gpsWatchId);
    gpsWatchId = null;
    isGpsEnabled = false;
    lastCoords = null;
    btn.textContent = '📍 Ativar Rastreamento GPS (Rua)';
    btn.style.borderColor = '#334155';
    btn.style.color = '#e2e8f0';
    if (grid) grid.classList.add('hidden');
    const mapCont = document.getElementById('cardio-map-container');
    if (mapCont) mapCont.classList.add('hidden');
    showToast('GPS desativado.');
    return;
  }

  if (!('geolocation' in navigator)) {
    showToast('Seu navegador não suporta GPS.');
    return;
  }

  btn.textContent = '🛰️ Buscando sinal de satélite...';

  gpsWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      isGpsEnabled = true;
      btn.textContent = '🟢 GPS Ativo (Rastreando)';
      btn.style.borderColor = '#10b981';
      btn.style.color = '#34d399';
      if (grid) grid.classList.remove('hidden');

      const { latitude, longitude, speed, accuracy } = pos.coords;
      if (accuracy > 35) return;

      if (speed !== null && speed >= 0) {
        currentSpeedKmh = (speed * 3.6).toFixed(1);
      }

      if (lastCoords && isCardioRunning) {
        const dist = calcHaversineKm(lastCoords.lat, lastCoords.lon, latitude, longitude);
        if (dist > 0.005) {
          totalDistanceKm += dist;
        }
      }

      lastCoords = { lat: latitude, lon: longitude };
      const distEl = document.getElementById('cardio-dist-display');
      const speedEl = document.getElementById('cardio-speed-display');
      if (distEl) distEl.textContent = totalDistanceKm.toFixed(2);
      if (speedEl) speedEl.textContent = currentSpeedKmh;

      if (typeof L !== 'undefined') {
        initOrUpdateMap(latitude, longitude);
      }
    },
    () => {
      showToast('Erro no GPS: ative a localização ou teste após subir o site (HTTPS).');
      btn.textContent = '📍 Ativar Rastreamento GPS (Rua)';
    },
    { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
  );
}

function initOrUpdateMap(lat, lon) {
  const mapContainer = document.getElementById('cardio-map-container');
  if (mapContainer) mapContainer.classList.remove('hidden');

  if (!cardioMap) {
    cardioMap = L.map('cardio-map').setView([lat, lon], 16);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(cardioMap);

    routePolyline = L.polyline([], { color: '#38bdf8', weight: 5 }).addTo(cardioMap);
    routeMarker = L.circleMarker([lat, lon], {
      radius: 7,
      fillColor: '#f59e0b',
      color: '#ffffff',
      weight: 2,
      fillOpacity: 1
    }).addTo(cardioMap);
  } else {
    cardioMap.setView([lat, lon]);
    routeMarker.setLatLng([lat, lon]);
  }

  if (isCardioRunning) {
    routeCoords.push([lat, lon]);
    routePolyline.setLatLngs(routeCoords);
  }
}

function calcHaversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatPace(seconds, km) {
  if (!km || km < 0.05) return null;
  const paceSeconds = Math.round(seconds / km);
  const pMin = Math.floor(paceSeconds / 60);
  const pSec = String(paceSeconds % 60).padStart(2, '0');
  return `${pMin}'${pSec}"/km`;
}

function renderCardioModalities() {
  const grid = document.getElementById('cardio-modalities-grid');
  if (!grid) return;
  grid.innerHTML = CARDIO_MODALITIES.map(m => `
    <button type="button" onclick="selectCardioModality('${m.id}')" class="mod-btn ${m.id === selectedCardioId ? 'selected' : ''}">
      <span class="mod-icon">${m.icon}</span>
      <div class="mod-info">
        <div class="mod-header">
          <p class="mod-name">${escapeRoutineHtml(m.name)}</p>
          <span class="mod-met">MET ${m.met.toFixed(1)}</span>
        </div>
        <p class="mod-desc">${escapeRoutineHtml(m.desc)}</p>
      </div>
    </button>
  `).join('');
}

function selectCardioModality(id) {
  selectedCardioId = id;
  renderCardioModalities();
  updateCardioDisplay();
}

function setCardioMode(mode) {
  if (isCardioRunning) stopCardioInterval();
  cardioMode = mode;
  cardioElapsedSeconds = 0;

  const progBtn = document.getElementById('btn-cardio-mode-prog');
  const regBtn = document.getElementById('btn-cardio-mode-reg');
  const presets = document.getElementById('cardio-presets');
  if (progBtn) progBtn.classList.toggle('active', mode === 'progressive');
  if (regBtn) regBtn.classList.toggle('active', mode === 'regressive');
  if (presets) presets.classList.toggle('hidden', mode !== 'regressive');
  updateCardioDisplay();
}

function setCardioTargetMinutes(mins) {
  if (isCardioRunning) stopCardioInterval();
  cardioTargetSeconds = mins * 60;
  cardioElapsedSeconds = 0;
  updateCardioDisplay();
}

function calculateCardioKcal(seconds) {
  const modality = CARDIO_MODALITIES.find(m => m.id === selectedCardioId) || CARDIO_MODALITIES[0];
  return Math.round(modality.met * userWeight * (seconds / 3600));
}

function updateCardioDisplay() {
  const displaySecs = cardioMode === 'progressive'
    ? cardioElapsedSeconds
    : Math.max(0, cardioTargetSeconds - cardioElapsedSeconds);

  const mins = String(Math.floor(displaySecs / 60)).padStart(2, '0');
  const secs = String(displaySecs % 60).padStart(2, '0');

  const timerEl = document.getElementById('cardio-timer-display');
  const kcalEl = document.getElementById('cardio-kcal-display');
  if (timerEl) timerEl.textContent = `${mins}:${secs}`;
  if (kcalEl) kcalEl.textContent = calculateCardioKcal(cardioElapsedSeconds);
}

function toggleCardioTimer() {
  const btnStart = document.getElementById('btn-cardio-start');
  if (!btnStart) return;

  if (isCardioRunning) {
    stopCardioInterval();
    releaseWakeLock();
    btnStart.textContent = '▶ Retomar Cardio';
    btnStart.className = 'btn-action btn-amber';
  } else {
    if (cardioMode === 'regressive' && cardioElapsedSeconds >= cardioTargetSeconds) cardioElapsedSeconds = 0;
    isCardioRunning = true;
    requestWakeLock();
    btnStart.textContent = '⏸ Pausar';
    btnStart.className = 'btn-action btn-paused';

    cardioInterval = setInterval(() => {
      cardioElapsedSeconds++;
      updateCardioDisplay();

      if (cardioMode === 'regressive' && cardioElapsedSeconds >= cardioTargetSeconds) {
        stopCardioInterval();
        releaseWakeLock();
        btnStart.textContent = '▶ Iniciar Cardio';
        btnStart.className = 'btn-action btn-sky';
        showToast('🎉 Meta concluída! Clique em Finalizar & Salvar.');
        if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
      }
    }, 1000);
  }
}

function stopCardioInterval() {
  clearInterval(cardioInterval);
  isCardioRunning = false;
}

function resetCardioTimer() {
  stopCardioInterval();
  releaseWakeLock();
  cardioElapsedSeconds = 0;
  totalDistanceKm = 0;
  currentSpeedKmh = 0;
  routeCoords = [];
  lastCoords = null;

  if (routePolyline) routePolyline.setLatLngs([]);
  const distEl = document.getElementById('cardio-dist-display');
  const speedEl = document.getElementById('cardio-speed-display');
  if (distEl) distEl.textContent = '0.00';
  if (speedEl) speedEl.textContent = '0.0';

  const btnStart = document.getElementById('btn-cardio-start');
  if (btnStart) {
    btnStart.textContent = '▶ Iniciar Cardio';
    btnStart.className = 'btn-action btn-sky';
  }
  updateCardioDisplay();
}

function saveCardioSession() {
  if (cardioElapsedSeconds < 10) {
    showToast('Faça pelo menos 10 segundos para salvar.');
    return;
  }

  stopCardioInterval();
  releaseWakeLock();
  const modality = CARDIO_MODALITIES.find(m => m.id === selectedCardioId) || CARDIO_MODALITIES[0];
  const kcal = calculateCardioKcal(cardioElapsedSeconds);
  const mins = String(Math.floor(cardioElapsedSeconds / 60)).padStart(2, '0');
  const secs = String(cardioElapsedSeconds % 60).padStart(2, '0');
  const today = getTodayDateStr();

  const distKm = totalDistanceKm >= 0.01 ? Number(totalDistanceKm.toFixed(2)) : null;
  const paceStr = formatPace(cardioElapsedSeconds, totalDistanceKm);

  const dayLog = ensureDayActivityLog(today);
  dayLog.cardio.push({
    id: Date.now().toString(),
    date: today,
    modalityName: modality.name,
    icon: modality.icon,
    seconds: cardioElapsedSeconds,
    durationStr: `${mins}:${secs}`,
    kcal,
    distanceKm: distKm,
    pace: paceStr
  });

  saveActivityLog();
  resetCardioTimer();
  renderCardioHistory();

  const extraMsg = distKm ? ` (${distKm} km • ${paceStr})` : '';
  showToast(`✅ Cardio salvo: ${kcal} kcal${extraMsg}!`);
}

function deleteCardioSession(dateStr, sessionId) {
  if (activityLog[dateStr] && Array.isArray(activityLog[dateStr].cardio)) {
    activityLog[dateStr].cardio = activityLog[dateStr].cardio.filter(s => s.id !== sessionId);
    saveActivityLog();
    renderCardioHistory();
    renderCalendar();
    showToast('Registro removido');
  }
}

function renderCardioHistory() {
  const container = document.getElementById('cardio-history-list');
  if (!container) return;

  let allSessions = [];
  let totalKcal = 0;

  Object.keys(activityLog).sort().reverse().forEach(dateStr => {
    const dayLog = activityLog[dateStr];
    if (dayLog && Array.isArray(dayLog.cardio)) {
      dayLog.cardio.forEach(sess => {
        allSessions.push({ ...sess, dateStr });
        totalKcal += sess.kcal || 0;
      });
    }
  });

  const totalEl = document.getElementById('cardio-total-week-kcal');
  if (totalEl) totalEl.textContent = `${totalKcal} kcal totais`;

  if (allSessions.length === 0) {
    container.innerHTML = `<p style="font-size:12px; color:#64748b; text-align:center; padding:16px 0;">Nenhuma sessão registrada ainda.</p>`;
    return;
  }

  container.innerHTML = allSessions.slice(0, 10).map(s => {
    const [y, m, d] = s.dateStr.split('-');
    const gpsInfo = s.distanceKm ? ` • <strong style="color:#38bdf8;">${s.distanceKm.toFixed(2)} km</strong> (${s.pace})` : '';
    return `
      <div class="history-item">
        <div style="display:flex; align-items:center; gap:10px; min-width:0;">
          <span style="font-size:18px;">${s.icon}</span>
          <div style="min-width:0;">
            <p style="font-size:12px; font-weight:700; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeRoutineHtml(s.modalityName)}</p>
            <p style="font-size:10px; color:#94a3b8;">${d}/${m}/${y} • Duração: <strong style="color:#e2e8f0;">${s.durationStr}</strong>${gpsInfo}</p>
          </div>
        </div>
        <div style="display:flex; align-items:center; gap:10px; flex-shrink:0;">
          <span style="font-size:12px; font-weight:800; color:#fbbf24;">-${s.kcal} kcal</span>
          <button type="button" onclick="deleteCardioSession('${s.dateStr}', '${s.id}')" style="color:#64748b; padding:4px; background:transparent; border:none; cursor:pointer;">✕</button>
        </div>
      </div>
    `;
  }).join('');
}

function getWorkoutSummaryForEntry(entry) {
  if (!entry) return null;
  if (entry.workout) {
    const label = entry.workout.tagLabel || entry.workout.title.split(' ')[0];
    const minStr = entry.workout.durationMin ? `${entry.workout.durationMin} min` : 'Tempo n/d';
    const kcalStr = entry.workout.kcal ? `${entry.workout.kcal} kcal` : '0 kcal';
    const volStr = entry.workout.totalVolume ? `${entry.workout.totalVolume.toLocaleString('pt-BR')} kg` : '0 kg';
    const repsStr = entry.workout.totalReps ? `${entry.workout.totalReps} reps` : '0 reps';

    return {
      shortLabel: label,
      fullTitle: entry.workout.title,
      detail: `${entry.workout.setsDone}/${entry.workout.totalSets} séries • ${repsStr}`,
      metrics: { minStr, kcalStr, volStr, repsStr },
      isManual: false,
      isSavedFinished: true
    };
  }
  if (entry.manualWorkout) {
    return {
      shortLabel: entry.manualWorkout.shortLabel,
      fullTitle: entry.manualWorkout.title,
      detail: 'Registrado manualmente no calendário',
      metrics: null,
      isManual: true,
      isSavedFinished: false
    };
  }
  if (entry.manualMark) {
    return {
      shortLabel: 'Treino',
      fullTitle: 'Treino de Musculação Concluído',
      detail: 'Marcado manualmente no calendário',
      metrics: null,
      isManual: true,
      isSavedFinished: false
    };
  }
  return null;
}

function updateHeaderActiveDays() {
  const year = calendarViewDate.getFullYear();
  const month = String(calendarViewDate.getMonth() + 1).padStart(2, '0');
  const prefix = `${year}-${month}-`;

  let count = 0;
  Object.keys(activityLog).forEach(dateKey => {
    if (dateKey.startsWith(prefix)) {
      const entry = activityLog[dateKey];
      const hasWorkout = !!getWorkoutSummaryForEntry(entry);
      const hasCardio = !!(entry.cardio && entry.cardio.length > 0);
      const hasPrep = !!(entry.prep && entry.prep.length > 0);
      if (hasWorkout || hasCardio || hasPrep) count++;
    }
  });
  updateHeaderYearWorkouts();
  const el = document.getElementById('header-active-days');
  if (el) el.textContent = count;
}

function updateHeaderYearWorkouts() {
  const year = new Date().getFullYear();
  const prefix = `${year}-`;
  let yearWorkoutsCount = 0;

  Object.keys(activityLog).forEach(dateKey => {
    if (dateKey.startsWith(prefix)) {
      const entry = activityLog[dateKey];
      if (getWorkoutSummaryForEntry(entry)) yearWorkoutsCount++;
    }
  });

  const el = document.getElementById('header-year-workouts');
  if (el) el.textContent = yearWorkoutsCount;
}

function changeCalendarMonth(delta) {
  calendarViewDate.setMonth(calendarViewDate.getMonth() + delta);
  isManualPickerOpen = false;
  renderCalendar();
  updateHeaderActiveDays();
}

function selectCalendarDay(dateStr) {
  selectedCalendarDateStr = dateStr;
  isManualPickerOpen = false;
  renderCalendar();
}

function toggleManualPicker() {
  isManualPickerOpen = !isManualPickerOpen;
  renderCalendarDayDetail();
}

function saveManualWorkout(dateStr, title, shortLabel) {
  const dayLog = ensureDayActivityLog(dateStr);
  dayLog.manualWorkout = { title, shortLabel };
  dayLog.manualMark = false;
  isManualPickerOpen = false;
  saveActivityLog();
  renderCalendar();
  showToast(`✅ ${shortLabel} registrado em ${dateStr.split('-').reverse().join('/')}!`);
}

function saveCustomManualWorkout(dateStr) {
  const inputEl = document.getElementById('custom-workout-input');
  if (!inputEl) return;
  const val = inputEl.value.trim();
  if (!val) {
    showToast('Digite o nome do treino (ex: Peito e Tríceps)');
    return;
  }
  const shortLabel = val.length > 9 ? val.slice(0, 8) + '.' : val;
  saveManualWorkout(dateStr, val, shortLabel);
}

function removeSavedWorkout(dateStr) {
  if (activityLog[dateStr] && activityLog[dateStr].workout) {
    activityLog[dateStr].workout = null;
    if (dateStr === getTodayDateStr()) {
      autoFinishedDayKey = '';
    }
    removeAutoCbumCardioForDate(dateStr, dateStr === getTodayDateStr());
    saveActivityLog();
    renderCalendar();
    showToast('Treino salvo e cardio automático removidos do calendário.');
  }
}

function removeManualWorkout(dateStr) {
  if (activityLog[dateStr]) {
    activityLog[dateStr].manualWorkout = null;
    activityLog[dateStr].manualMark = false;
    removeAutoCbumCardioForDate(dateStr, dateStr === getTodayDateStr());
    saveActivityLog();
    renderCalendar();
    showToast('Marcação manual removida.');
  }
}

function renderCalendar() {
  const gridEl = document.getElementById('calendar-days-grid');
  if (!gridEl) return;

  const year = calendarViewDate.getFullYear();
  const month = calendarViewDate.getMonth();
  const todayStr = getTodayDateStr();

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const monthYearEl = document.getElementById('calendar-month-year');
  if (monthYearEl) monthYearEl.textContent = `${monthNames[month]} ${year}`;

  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  let html = '';

  for (let i = 0; i < firstDayOfWeek; i++) html += `<div></div>`;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const entry = activityLog[dateStr];
    const workoutInfo = getWorkoutSummaryForEntry(entry);
    const hasWorkout = !!workoutInfo;
    const hasCardio = !!(entry && entry.cardio && entry.cardio.length > 0);

    let typeClass = '';
    let subLabel = '';

    if (hasWorkout && hasCardio) {
      typeClass = 'combo';
      subLabel = workoutInfo.shortLabel;
    } else if (hasWorkout) {
      typeClass = 'workout';
      subLabel = workoutInfo.shortLabel;
    } else if (hasCardio) {
      typeClass = 'cardio';
      subLabel = 'Cardio';
    }

    const classes = [
      'cal-day',
      typeClass,
      dateStr === selectedCalendarDateStr ? 'selected' : '',
      dateStr === todayStr ? 'today' : ''
    ].join(' ');

    html += `
      <button type="button" onclick="selectCalendarDay('${dateStr}')" class="${classes}">
        <span>${day}</span>
        ${subLabel ? `<span class="cal-day-label">${escapeRoutineHtml(subLabel)}</span>` : ''}
      </button>
    `;
  }

  gridEl.innerHTML = html;
  renderCalendarDayDetail();
}

function renderCalendarDayDetail() {
  const container = document.getElementById('calendar-day-detail');
  if (!container) return;

  const [y, m, d] = selectedCalendarDateStr.split('-');
  const entry = activityLog[selectedCalendarDateStr] || { workout: null, cardio: [], prep: [], manualMark: false, manualWorkout: null };
  const workoutInfo = getWorkoutSummaryForEntry(entry);

  let workoutHtml = `<p style="font-size:12px; color:#64748b;">Nenhum treino registrado neste dia.</p>`;
  if (workoutInfo) {
    const metricsGrid = workoutInfo.metrics ? `
      <div class="cal-metrics-grid">
        <div class="cal-metric-cell">
          <span>DURAÇÃO</span>
          <strong class="text-sky">${workoutInfo.metrics.minStr}</strong>
        </div>
        <div class="cal-metric-cell">
          <span>GASTO</span>
          <strong class="text-amber">${workoutInfo.metrics.kcalStr}</strong>
        </div>
        <div class="cal-metric-cell">
          <span>VOLUME</span>
          <strong class="text-emerald">${workoutInfo.metrics.volStr}</strong>
        </div>
        <div class="cal-metric-cell">
          <span>REPS</span>
          <strong>${workoutInfo.metrics.repsStr}</strong>
        </div>
      </div>
    ` : '';

    workoutHtml = `
      <div class="cal-workout-box">
        <p style="font-size:12px; font-weight:700; color:#fbbf24;">🏋️ ${escapeRoutineHtml(workoutInfo.fullTitle)}</p>
        <p style="font-size:11px; color:#cbd5e1; margin-top:2px;">${escapeRoutineHtml(workoutInfo.detail)}</p>
        ${metricsGrid}
      </div>
    `;
  }

  let cardioHtml = `<p style="font-size:12px; color:#64748b;">Nenhum cardio registrado.</p>`;
  if (entry.cardio && entry.cardio.length > 0) {
    cardioHtml = entry.cardio.map(c => {
      const gpsDetail = c.distanceKm ? ` • ${c.distanceKm.toFixed(2)} km (${c.pace})` : '';
      return `
        <div class="cal-cardio-box">
          <div>
            <p style="font-size:12px; font-weight:700; color:#7dd3fc;">${c.icon} ${escapeRoutineHtml(c.modalityName)}</p>
            <p style="font-size:10px; color:#94a3b8;">Duração: ${c.durationStr}${gpsDetail}</p>
          </div>
          <span style="font-size:12px; font-weight:800; color:#fbbf24;">-${c.kcal} kcal</span>
        </div>
      `;
    }).join('');
  }

  let prepHtml = '';
  if (entry.prep && entry.prep.length > 0) {
    prepHtml = entry.prep.map(p => {
      const statusText = p.completedAll ? 'Concluído' : `${p.setsDone}/${p.totalSets} séries`;
      return `
        <div class="cal-prep-box">
          <div>
            <p style="font-size:12px; font-weight:700; color:#a7f3d0;">${p.icon} ${escapeRoutineHtml(p.label)} • ${escapeRoutineHtml(p.dayTitle)}</p>
            <p style="font-size:10px; color:#94a3b8;">${statusText}</p>
          </div>
          <span style="font-size:11px; font-weight:800; color:#34d399;">${p.setsDone}/${p.totalSets}</span>
        </div>
      `;
    }).join('');
  }

  const routineOptions = getActiveDaysList().map(day => ({
    title: day.title,
    shortLabel: day.tagLabel || day.shortName,
    btnText: day.shortName
  }));

  const extraGroups = [
    { title: 'Peito e Tríceps', shortLabel: 'Peito', btnText: 'Peito' },
    { title: 'Costas e Bíceps', shortLabel: 'Costas', btnText: 'Costas' },
    { title: 'Ombros e Trapézio', shortLabel: 'Ombros', btnText: 'Ombros' },
    { title: 'Pernas Completo', shortLabel: 'Pernas', btnText: 'Pernas' }
  ];

  const pickerHtml = isManualPickerOpen ? `
    <div class="manual-picker-box">
      <p class="manual-picker-title">Escolha o treino realizado neste dia:</p>
      <div class="manual-options-grid">
        ${routineOptions.map(opt => `
          <button type="button" onclick="saveManualWorkout('${selectedCalendarDateStr}', '${opt.title.replace(/'/g, "\\'")}', '${opt.shortLabel.replace(/'/g, "\\'")}')" class="manual-opt-btn">
            ${escapeRoutineHtml(opt.btnText)}
          </button>
        `).join('')}
      </div>
      <p class="manual-picker-title" style="margin-top:8px;">Ou por grupo muscular:</p>
      <div class="manual-options-grid">
        ${extraGroups.map(grp => `
          <button type="button" onclick="saveManualWorkout('${selectedCalendarDateStr}', '${grp.title}', '${grp.shortLabel}')" class="manual-opt-btn">
            ${grp.btnText}
          </button>
        `).join('')}
      </div>
      <div class="manual-custom-row">
        <input type="text" id="custom-workout-input" placeholder="Outro (ex: Braços e Abdômen)" class="manual-custom-input" />
        <button type="button" onclick="saveCustomManualWorkout('${selectedCalendarDateStr}')" class="manual-custom-save">Salvar</button>
      </div>
    </div>
  ` : '';

  let actionBtnHtml = '';
  if (workoutInfo && workoutInfo.isManual) {
    actionBtnHtml = `
      <div style="display:flex; gap:6px;">
        <button type="button" onclick="toggleManualPicker()" style="font-size:11px; font-weight:700; padding:5px 9px; border-radius:8px; border:1px solid rgba(245,158,11,0.4); background:rgba(245,158,11,0.15); color:#fbbf24; cursor:pointer;">
          Alterar
        </button>
        <button type="button" onclick="removeManualWorkout('${selectedCalendarDateStr}')" style="font-size:11px; font-weight:700; padding:5px 9px; border-radius:8px; border:1px solid #334155; background:#1e293b; color:#cbd5e1; cursor:pointer;">
          Remover
        </button>
      </div>
    `;
  } else if (workoutInfo && !workoutInfo.isManual && workoutInfo.isSavedFinished) {
    actionBtnHtml = `
      <button type="button" onclick="removeSavedWorkout('${selectedCalendarDateStr}')" style="font-size:11px; font-weight:700; padding:5px 10px; border-radius:8px; border:1px solid rgba(244,63,94,0.4); background:rgba(244,63,94,0.14); color:#fda4af; cursor:pointer;">
        Remover treino
      </button>
    `;
  } else if (!workoutInfo) {
    actionBtnHtml = `
      <button type="button" onclick="toggleManualPicker()" style="font-size:11px; font-weight:700; padding:5px 10px; border-radius:8px; border:1px solid rgba(245,158,11,0.4); background:rgba(245,158,11,0.15); color:#fbbf24; cursor:pointer;">
        ${isManualPickerOpen ? 'Fechar' : '+ Marcar Treino'}
      </button>
    `;
  }

  container.innerHTML = `
    <div class="cal-detail-header">
      <h3>Resumo • ${d}/${m}/${y}</h3>
      ${actionBtnHtml}
    </div>
    <div class="cal-detail-list">
      ${workoutHtml}
      ${cardioHtml}
      ${prepHtml}
    </div>
    ${pickerHtml}
  `;
}

let audioCtx = null;
let alarmLoopInterval = null;

function unlockAudioContext() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();
  } catch {}
}

function playRestBeep() {
  try {
    unlockAudioContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    [0, 0.22, 0.44].forEach((offset, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(i === 2 ? 1046.5 : 880, now + offset);

      gain.gain.setValueAtTime(0.001, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.45, now + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.16);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + offset);
      osc.stop(now + offset + 0.17);
    });
  } catch {}
}

function startContinuousAlarm() {
  stopContinuousAlarm();
  playRestBeep();
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);

  alarmLoopInterval = setInterval(() => {
    playRestBeep();
    if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
  }, 1500);

  const stopBtn = document.getElementById('btn-timer-stop');
  if (stopBtn) {
    stopBtn.classList.remove('hidden');
    stopBtn.textContent = '🔕 Parar';
    stopBtn.style.backgroundColor = 'rgba(244, 63, 94, 0.25)';
    stopBtn.style.borderColor = '#f43f5e';
    stopBtn.style.color = '#fda4af';
  }
}

function stopContinuousAlarm() {
  if (alarmLoopInterval) {
    clearInterval(alarmLoopInterval);
    alarmLoopInterval = null;
  }
  const stopBtn = document.getElementById('btn-timer-stop');
  if (stopBtn) {
    stopBtn.textContent = '✕';
    stopBtn.style.backgroundColor = '';
    stopBtn.style.borderColor = '';
    stopBtn.style.color = '';
  }
}

function startTimer(seconds) {
  unlockAudioContext();
  stopContinuousAlarm();
  clearInterval(restTimerInterval);
  restTimeRemaining = seconds;
  const stopBtn = document.getElementById('btn-timer-stop');
  if (stopBtn) stopBtn.classList.remove('hidden');
  updateRestTimerDisplay();

  restTimerInterval = setInterval(() => {
    restTimeRemaining--;
    updateRestTimerDisplay();
    if (restTimeRemaining <= 0) {
      clearInterval(restTimerInterval);
      restTimerInterval = null;
      restTimeRemaining = 0;
      updateRestTimerDisplay();
      showToast('⏰ Descanso finalizado! Bora para a próxima série.');
      startContinuousAlarm();
    }
  }, 1000);
}

function stopTimer() {
  stopContinuousAlarm();
  clearInterval(restTimerInterval);
  restTimerInterval = null;
  restTimeRemaining = 0;
  const stopBtn = document.getElementById('btn-timer-stop');
  if (stopBtn) stopBtn.classList.add('hidden');
  updateRestTimerDisplay();
}

function updateRestTimerDisplay() {
  const mins = String(Math.floor(restTimeRemaining / 60)).padStart(2, '0');
  const secs = String(restTimeRemaining % 60).padStart(2, '0');
  const display = document.getElementById('timer-display');
  if (!display) return;
  display.textContent = `${mins}:${secs}`;
  if (restTimeRemaining > 0) display.style.color = '#fbbf24';
}

function getExerciseRest(exId, defaultSec = 90) {
  return customExerciseRests[exId] ? parseInt(customExerciseRests[exId], 10) : defaultSec;
}

function setExerciseRest(exId, val) {
  const sec = parseInt(val, 10);
  if (sec && sec > 0) {
    customExerciseRests[exId] = sec;
    localStorage.setItem('recomp_exercise_rests', JSON.stringify(customExerciseRests));
    showToast(`⏱️ Descanso salvo: ${formatSecondsLabel(sec)}`);
  }
}

function formatSecondsLabel(sec) {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return s === 0 ? `${m}min` : `${m}m${s}s`;
}

function promptCustomTimer() {
  const input = prompt('Digite o descanso em segundos (ex: 40, 180) ou em minutos com "m" (ex: 5m):', '300');
  if (!input) return;

  const clean = input.trim().toLowerCase();
  let seconds = 0;

  if (clean.endsWith('m')) {
    seconds = Math.round(parseFloat(clean.replace('m', '')) * 60);
  } else {
    seconds = parseInt(clean, 10);
  }

  if (seconds && seconds > 0) {
    startTimer(seconds);
    showToast(`⏱️ Descanso iniciado: ${formatSecondsLabel(seconds)}`);
  } else {
    showToast('Valor inválido. Digite apenas números ou ex: 5m.');
  }
}

function initEvolutionTab() {
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v;
  };

  setVal('evo-weight-input', userWeight);
  setVal('evo-height-input', userHeightCm);
  setVal('evo-goal-input', userGoalWeight);

  if (evolutionHistory.length > 0) {
    const last = evolutionHistory[0].measures || {};
    setVal('med-ombros', last.ombros || '');
    setVal('med-peito', last.peito || '');
    setVal('med-cintura', last.cintura || '');
    setVal('med-abdomen', last.abdomen || '');
    setVal('med-bracos', last.bracos || '');
    setVal('med-antebracos', last.antebracos || '');
    setVal('med-coxas', last.coxas || '');
    setVal('med-panturrilhas', last.panturrilhas || '');
  }

  calculateEvolutionMetrics();
  renderEvolutionHistory();
}

function calculateEvolutionMetrics() {
  const getNum = (id, fallback) => {
    const el = document.getElementById(id);
    return el ? (parseFloat(el.value) || fallback) : fallback;
  };

  const w = getNum('evo-weight-input', userWeight);
  const hCm = getNum('evo-height-input', userHeightCm);
  const goal = getNum('evo-goal-input', userGoalWeight);
  const cinturaEl = document.getElementById('med-cintura');
  const cintura = cinturaEl ? (parseFloat(cinturaEl.value) || 0) : 0;

  const hMeters = hCm / 100;
  const imc = w / (hMeters * hMeters);

  let imcStatus = 'Normal';
  if (imc < 18.5) imcStatus = 'Abaixo do peso';
  else if (imc < 25) imcStatus = 'Peso normal';
  else if (imc < 30) imcStatus = 'Sobrepeso / Forte';
  else imcStatus = 'Obesidade';

  const minIdeal = (21.5 * hMeters * hMeters).toFixed(1);
  const maxIdeal = (24.9 * hMeters * hMeters).toFixed(1);

  const diff = (w - goal).toFixed(1);
  let diffText = 'Na meta!';
  if (diff > 0) diffText = `-${diff} kg`;
  else if (diff < 0) diffText = `+${Math.abs(diff)} kg`;

  const rceText = cintura > 0 ? `RCE: ${(cintura / hCm).toFixed(2)}` : 'RCE: --';

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  setText('evo-imc-val', imc.toFixed(1));
  setText('evo-imc-status', imcStatus);
  setText('evo-ideal-range', `${minIdeal}–${maxIdeal}kg`);
  setText('evo-goal-diff', diffText);
  setText('evo-rce-val', rceText);
}

['evo-weight-input', 'evo-height-input', 'evo-goal-input', 'med-cintura'].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener('input', calculateEvolutionMetrics);
});

function saveEvolutionRecord() {
  const wEl = document.getElementById('evo-weight-input');
  const hEl = document.getElementById('evo-height-input');
  const gEl = document.getElementById('evo-goal-input');

  const w = wEl ? parseFloat(wEl.value) : NaN;
  const hCm = hEl ? parseFloat(hEl.value) : NaN;
  const goal = gEl ? parseFloat(gEl.value) : w;

  if (!w || !hCm) {
    showToast('Preencha pelo menos o seu peso e altura.');
    return;
  }

  userWeight = w;
  userHeightCm = hCm;
  userGoalWeight = goal || w;
  localStorage.setItem('recomp_weight', userWeight);
  localStorage.setItem('recomp_height', userHeightCm);
  localStorage.setItem('recomp_goal_weight', userGoalWeight);

  const topWeightInput = document.getElementById('user-weight-input');
  if (topWeightInput) topWeightInput.value = userWeight;
  updateWeightLabels();
  updateCardioDisplay();

  const hMeters = hCm / 100;
  const imc = Number((w / (hMeters * hMeters)).toFixed(1));

  const getMed = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
  };

  const measures = {
    ombros: getMed('med-ombros'),
    peito: getMed('med-peito'),
    cintura: getMed('med-cintura'),
    abdomen: getMed('med-abdomen'),
    bracos: getMed('med-bracos'),
    antebracos: getMed('med-antebracos'),
    coxas: getMed('med-coxas'),
    panturrilhas: getMed('med-panturrilhas')
  };

  const record = {
    id: Date.now().toString(),
    date: getTodayDateStr(),
    weight: w,
    height: hCm,
    imc,
    measures
  };

  evolutionHistory.unshift(record);
  localStorage.setItem('recomp_evolution_history', JSON.stringify(evolutionHistory));

  calculateEvolutionMetrics();
  renderEvolutionHistory();
  showToast(`✅ Avaliação registrada: ${w} kg (IMC ${imc})!`);
}

function deleteEvolutionRecord(id) {
  evolutionHistory = evolutionHistory.filter(r => r.id !== id);
  localStorage.setItem('recomp_evolution_history', JSON.stringify(evolutionHistory));
  renderEvolutionHistory();
  showToast('Registro de avaliação removido.');
}

function renderEvolutionHistory() {
  const container = document.getElementById('evo-history-list');
  if (!container) return;

  const countEl = document.getElementById('evo-records-count');
  if (countEl) countEl.textContent = `${evolutionHistory.length} registros`;

  if (evolutionHistory.length === 0) {
    container.innerHTML = `<p style="font-size:12px; color:#64748b; text-align:center; padding:16px 0;">Nenhuma avaliação corporal registrada ainda.</p>`;
    return;
  }

  container.innerHTML = evolutionHistory.map((rec, idx) => {
    const [y, m, d] = rec.date.split('-');

    let diffBadge = '';
    const prevRec = evolutionHistory[idx + 1];
    if (prevRec) {
      const delta = (rec.weight - prevRec.weight).toFixed(1);
      if (delta < 0) diffBadge = `<span style="color:#34d399; font-size:11px; margin-left:6px;">(${delta} kg)</span>`;
      else if (delta > 0) diffBadge = `<span style="color:#fbbf24; font-size:11px; margin-left:6px;">(+${delta} kg)</span>`;
    }

    const ms = rec.measures || {};
    const tags = [];
    if (ms.ombros) tags.push(`Ombros: ${ms.ombros}cm`);
    if (ms.peito) tags.push(`Peito: ${ms.peito}cm`);
    if (ms.cintura) tags.push(`Cintura: ${ms.cintura}cm`);
    if (ms.abdomen) tags.push(`Abdômen: ${ms.abdomen}cm`);
    if (ms.bracos) tags.push(`Braços: ${ms.bracos}cm`);
    if (ms.antebracos) tags.push(`Antebr.: ${ms.antebracos}cm`);
    if (ms.coxas) tags.push(`Coxas: ${ms.coxas}cm`);
    if (ms.panturrilhas) tags.push(`Panturr.: ${ms.panturrilhas}cm`);

    const tagsHtml = tags.length > 0
      ? `<div class="evo-tags-wrap">${tags.map(t => `<span class="evo-measure-tag">${escapeRoutineHtml(t)}</span>`).join('')}</div>`
      : `<p style="font-size:11px; color:#64748b;">Apenas peso e IMC registrados.</p>`;

    return `
      <div class="evo-record-card">
        <div class="evo-record-top">
          <div>
            <strong style="font-size:14px; color:#fff;">${rec.weight} kg</strong>${diffBadge}
            <span style="font-size:11px; color:#94a3b8; margin-left:8px;">IMC ${rec.imc}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:11px; color:#64748b;">${d}/${m}/${y}</span>
            <button type="button" onclick="deleteEvolutionRecord('${rec.id}')" style="color:#64748b; font-size:12px; background:transparent; border:none; cursor:pointer;">✕</button>
          </div>
        </div>
        ${tagsHtml}
      </div>
    `;
  }).join('');
}

function escapeRoutineHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function saveAllRoutines() {
  localStorage.setItem('recomp_all_routines', JSON.stringify(allRoutines));
}

function saveActiveRoutinesState() {
  localStorage.setItem('recomp_active_routine_ids', JSON.stringify(activeRoutineIds));
  if (primaryRoutineId) {
    localStorage.setItem('recomp_primary_routine_id', primaryRoutineId);
  } else {
    localStorage.removeItem('recomp_primary_routine_id');
  }
}

function ensureBuiltInRoutine(routineId) {
  const fallback = DEFAULT_ROUTINES.find(r => r.id === routineId);
  const existing = allRoutines.find(r => r.id === routineId);

  if (existing) {
    if (fallback && isBuiltInCodeWorkout(existing)) {
      if (!existing.goalFocus && fallback.goalFocus) existing.goalFocus = fallback.goalFocus;
      if (!existing.muscleFocus && fallback.muscleFocus) existing.muscleFocus = fallback.muscleFocus;
      if (!Array.isArray(existing.days) || existing.days.length === 0) {
        existing.days = cloneRoutine(fallback).days;
      }
    }
    return existing;
  }

  if (fallback) {
    const restored = cloneRoutine(fallback);
    allRoutines.push(restored);
    saveAllRoutines();
    return restored;
  }
  return null;
}

function normalizeActiveRoutinesState() {
  const hiddenIds = getHiddenCodeWorkouts();

  if (!Array.isArray(allRoutines) || allRoutines.length === 0) {
    allRoutines = DEFAULT_ROUTINES
      .filter(r => !hiddenIds.includes(r.id) || r.alwaysActive)
      .map(cloneRoutine);
    saveAllRoutines();
  }

  // Garante rotinas built-in / preparação sincronizadas sem sobrescrever edições manuais existentes
  DEFAULT_ROUTINES.forEach(defRoutine => {
    const found = allRoutines.find(r => r.id === defRoutine.id);
    if (!found) {
      allRoutines.push(cloneRoutine(defRoutine));
    } else if (defRoutine.category === 'prep') {
      found.category = 'prep';
      found.alwaysActive = Boolean(defRoutine.alwaysActive);
      if (!Array.isArray(found.days) || found.days.length === 0) {
        found.days = cloneRoutine(defRoutine).days;
      }
    }
  });

  if (!Array.isArray(activeRoutineIds)) {
    activeRoutineIds = [];
  }

  if (!activeRoutineIds.includes('routine_warmup')) {
    activeRoutineIds.push('routine_warmup');
  }

  activeRoutineIds = activeRoutineIds
    .filter((id, idx, arr) =>
      arr.indexOf(id) === idx &&
      (!hiddenIds.includes(id) || id === 'routine_warmup') &&
      allRoutines.some(r => r.id === id)
    )
    .slice(0, MAX_ACTIVE_ROUTINES);

  if (activeRoutineIds.length === 0 && allRoutines.length > 0) {
    const visibleRoutines = allRoutines.filter(r => !hiddenIds.includes(r.id));
    if (visibleRoutines.length > 0) {
      const defaultId = visibleRoutines.some(r => r.id === 'routine_6_days')
        ? 'routine_6_days'
        : visibleRoutines[0].id;
      activeRoutineIds = [defaultId];
    }
  }

  if (!primaryRoutineId || !activeRoutineIds.includes(primaryRoutineId)) {
    primaryRoutineId = activeRoutineIds[0] || null;
  }

  if (!editingRoutineId || !allRoutines.some(r => r.id === editingRoutineId)) {
    editingRoutineId = primaryRoutineId || (allRoutines[0] ? allRoutines[0].id : null);
  }

  if (openedEditorRoutineId && !allRoutines.some(r => r.id === openedEditorRoutineId)) {
    openedEditorRoutineId = null;
  }

  saveAllRoutines();
  saveActiveRoutinesState();
}

function mergeBuiltInVideosFromCode(routineId, sourceDays) {
  if (!Array.isArray(sourceDays)) return;

  const videoByExId = {};
  sourceDays.forEach(day => {
    (day.exercises || []).forEach(ex => {
      if (ex && ex.id) videoByExId[ex.id] = ex.video || '';
    });
  });

  const applyToList = (list) => {
    if (!Array.isArray(list)) return;
    const r = list.find(item => item && item.id === routineId);
    if (!r || !Array.isArray(r.days)) return;

    r.days = JSON.parse(JSON.stringify(sourceDays));
    r.days.forEach(day => {
      (day.exercises || []).forEach(ex => {
        if (Object.prototype.hasOwnProperty.call(videoByExId, ex.id)) {
          ex.video = videoByExId[ex.id];
        }
      });
    });
  };

  if (typeof allRoutines !== 'undefined') applyToList(allRoutines);

  try {
    const saved = JSON.parse(localStorage.getItem('recomp_all_routines') || '[]');
    applyToList(saved);
    localStorage.setItem('recomp_all_routines', JSON.stringify(saved));
  } catch (e) {}

  if (typeof WORKOUT_DATA !== 'undefined') {
  mergeBuiltInVideosFromCode('routine_ronnie_coleman', WORKOUT_DATA.coleman_5);
  mergeBuiltInVideosFromCode('routine_cbum', WORKOUT_DATA.cbum_5);
}
}

function getActiveRoutine() {
  normalizeActiveRoutinesState();
  if (primaryRoutineId) {
    const primary = allRoutines.find(r => r.id === primaryRoutineId);
    if (primary) return primary;
  }
  if (activeRoutineIds.length > 0) {
    return allRoutines.find(r => r.id === activeRoutineIds[0]) || null;
  }
  return null;
}

function getActiveDaysList() {
  const active = getActiveRoutine();
  return active && Array.isArray(active.days) ? active.days : [];
}

function isRoutineActive(routineId) {
  return activeRoutineIds.includes(routineId);
}

function focusOrActivateRoutine(routineId) {
  const hiddenIds = getHiddenCodeWorkouts();
  let target = allRoutines.find(r => r.id === routineId);
  if (!target && DEFAULT_ROUTINES.some(r => r.id === routineId)) {
    target = ensureBuiltInRoutine(routineId);
  }
  if (!target) {
    showToast('Rotina não encontrada.');
    normalizeActiveRoutinesState();
    updateRoutineButtons();
    renderDaysSelector();
    renderCurrentWorkout();
    return;
  }

  if (hiddenIds.includes(target.id)) {
    setHiddenCodeWorkouts(hiddenIds.filter(id => id !== target.id));
  }

  if (!activeRoutineIds.includes(target.id)) {
    if (activeRoutineIds.length >= MAX_ACTIVE_ROUTINES) {
      const removableIdx = activeRoutineIds.findIndex(id => {
        const r = allRoutines.find(item => item.id === id);
        return !(r && r.alwaysActive);
      });
      if (removableIdx > -1) activeRoutineIds.splice(removableIdx, 1);
      else activeRoutineIds.shift();
    }
    activeRoutineIds.push(target.id);
  }

  primaryRoutineId = target.id;
  editingRoutineId = target.id;
  currentDayIndex = 0;

  saveActiveRoutinesState();
  localStorage.setItem('recomp_day_idx', '0');

  updateWeightLabels();
  updateRoutineButtons();
  renderDaysSelector();
  renderCurrentWorkout();

  const treinosView = document.getElementById('view-treinos');
  if (treinosView && !treinosView.classList.contains('hidden')) {
    renderCustomRoutinesTab();
  }

  showToast(`"${target.name}" ativa e em foco (${activeRoutineIds.length}/${MAX_ACTIVE_ROUTINES})!`);
}

function selectRoutine(routineId) {
  focusOrActivateRoutine(routineId);
}

function activateEditingRoutine() {
  if (!editingRoutineId) {
    showToast('Selecione uma rotina para ativar.');
    return;
  }
  focusOrActivateRoutine(editingRoutineId);
}

function activateSelectedCustomRoutine() {
  activateEditingRoutine();
}

function deactivateRoutine(routineId) {
  const checkAlways = allRoutines.find(r => r.id === routineId);
  if (checkAlways && checkAlways.alwaysActive) {
    showToast('A rotina de Aquecimento fica sempre ativa.');
    return;
  }

  const target = allRoutines.find(r => r.id === routineId);
  activeRoutineIds = activeRoutineIds.filter(id => id !== routineId);

  if (primaryRoutineId === routineId) {
    primaryRoutineId = activeRoutineIds[0] || null;
  }

  currentDayIndex = 0;
  localStorage.setItem('recomp_day_idx', '0');
  normalizeActiveRoutinesState();

  updateWeightLabels();
  updateRoutineButtons();
  renderDaysSelector();
  renderCurrentWorkout();

  const treinosView = document.getElementById('view-treinos');
  if (treinosView && !treinosView.classList.contains('hidden')) {
    renderCustomRoutinesTab();
  }

  if (target) {
    showToast(`"${target.name}" desativada.`);
  }
}

function updateRoutineButtons() {
  normalizeActiveRoutinesState();
  const hiddenIds = getHiddenCodeWorkouts();
  const container = document.getElementById('active-routines-switcher');
  if (!container) return;

  const activeRoutines = activeRoutineIds
    .filter(id => !hiddenIds.includes(id) || id === 'routine_warmup')
    .map(id => allRoutines.find(r => r.id === id))
    .filter(Boolean);

  if (activeRoutines.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; background: var(--bg-panel); border: 1px dashed var(--border-muted); border-radius: 14px; padding: 12px; text-align: center;">
        <p style="font-size: 12px; font-weight: 700; color: var(--text-muted);">Nenhuma rotina ativa no momento.</p>
        <button type="button" onclick="switchMainTab('treinos')" class="btn-amber-sm" style="margin-top: 8px;">
          + Ativar Rotina na aba Treinos
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = activeRoutines.map(r => {
    const isFocused = r.id === primaryRoutineId;
    const daysCount = Array.isArray(r.days) ? r.days.length : 0;
    return `
      <button type="button" onclick="focusOrActivateRoutine('${r.id}')" class="routine-btn ${isFocused ? 'active' : ''}">
        <span>${escapeRoutineHtml(r.name)}</span>
        <small>${isFocused ? '● Em foco' : 'Ativa'} • ${daysCount} dia(s)</small>
      </button>
    `;
  }).join('');
}

function createCustomRoutine() {
  const input = document.getElementById('new-routine-name');
  if (!input) return;
  const name = input.value.trim();
  if (!name) {
    showToast('Digite um nome para a nova rotina.');
    return;
  }

  const newRoutine = {
    id: 'routine_' + Date.now(),
    name,
    isBuiltIn: false,
    fromCode: false,
    days: [],
    goalFocus: 'Hipertrofia',
    muscleFocus: 'Corpo todo'
  };

  allRoutines.unshift(newRoutine);
  editingRoutineId = newRoutine.id;
  openedEditorRoutineId = newRoutine.id;
  input.value = '';
  saveAllRoutines();
  renderCustomRoutinesTab();
  showToast(`Rotina "${name}" criada! Toque em Ativar ou Editar.`);
}

function syncRoutineFocusInputs(routine) {
  const goalEl = document.getElementById('routine-goal-select');
  const muscleEl = document.getElementById('routine-muscle-select');
  if (!routine || !goalEl || !muscleEl) return;

  const goalVal = ROUTINE_GOAL_OPTIONS.includes(routine.goalFocus) ? routine.goalFocus : 'Recomposição';
  const muscleVal = ROUTINE_MUSCLE_OPTIONS.includes(routine.muscleFocus) ? routine.muscleFocus : 'Ombro';

  goalEl.value = goalVal;
  muscleEl.value = muscleVal;
}

function updateRoutineFocusMeta() {
  if (!editingRoutineId) return;
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const goalEl = document.getElementById('routine-goal-select');
  const muscleEl = document.getElementById('routine-muscle-select');

  routine.goalFocus = goalEl ? goalEl.value : 'Recomposição';
  routine.muscleFocus = muscleEl ? muscleEl.value : 'Corpo todo';

  saveAllRoutines();
  updateHeaderFocusLabel();
  renderCustomRoutinesTab();
  showToast(`Foco atualizado: ${getRoutineFocusLabel(routine)}`);
}

function updateHeaderFocusLabel() {
  const el = document.getElementById('header-focus-label');
  if (!el) return;
  const activeRoutine = getActiveRoutine();
  el.textContent = getRoutineFocusLabel(activeRoutine);
}

function selectRoutineToEdit(routineId) {
  editingRoutineId = routineId;
  openedEditorRoutineId = (openedEditorRoutineId === routineId) ? null : routineId;
  renderCustomRoutinesTab();
}

function deleteCustomRoutine(routineId) {
  const checkAlways = allRoutines.find(r => r.id === routineId);
  if (checkAlways && checkAlways.alwaysActive) {
    showToast('A rotina de Aquecimento fica sempre ativa.');
    return;
  }

  const target = allRoutines.find(r => r.id === routineId);

  if (target && isBuiltInCodeWorkout(target)) {
    const hidden = getHiddenCodeWorkouts();
    if (!hidden.includes(routineId)) {
      hidden.push(routineId);
      setHiddenCodeWorkouts(hidden);
    }
    activeRoutineIds = activeRoutineIds.filter(id => id !== routineId);
    if (primaryRoutineId === routineId) {
      primaryRoutineId = activeRoutineIds[0] || null;
    }
    if (openedEditorRoutineId === routineId) {
      openedEditorRoutineId = null;
    }
    currentDayIndex = 0;
    localStorage.setItem('recomp_day_idx', '0');
    saveActiveRoutinesState();
    updateWeightLabels();
    updateRoutineButtons();
    renderDaysSelector();
    renderCurrentWorkout();
    renderCustomRoutinesTab();
    showToast(`"${target.name}" ocultada dos ativos (protegida no código).`);
    return;
  }

  allRoutines = allRoutines.filter(r => r.id !== routineId);
  activeRoutineIds = activeRoutineIds.filter(id => id !== routineId);

  if (primaryRoutineId === routineId) {
    primaryRoutineId = activeRoutineIds[0] || null;
  }

  if (openedEditorRoutineId === routineId) {
    openedEditorRoutineId = null;
  }

  if (editingRoutineId === routineId) {
    editingRoutineId = primaryRoutineId || (allRoutines[0] ? allRoutines[0].id : null);
  }

  currentDayIndex = 0;
  localStorage.setItem('recomp_day_idx', '0');

  saveAllRoutines();
  normalizeActiveRoutinesState();

  updateWeightLabels();
  updateRoutineButtons();
  renderDaysSelector();
  renderCurrentWorkout();
  renderCustomRoutinesTab();

  showToast(target ? `"${target.name}" excluída.` : 'Rotina removida.');
}

function addDayToCustomRoutine() {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const shortInput = document.getElementById('new-day-short');
  const titleInput = document.getElementById('new-day-title');
  const title = titleInput ? titleInput.value.trim() : '';

  if (!title) {
    showToast('Digite o título do treino (ex: Peito e Tríceps).');
    return;
  }

  const dayNumber = (routine.days || []).length + 1;
  const shortName = (shortInput && shortInput.value.trim()) || `Dia ${dayNumber}`;
  const tagLabel = shortName.split('•').pop().trim() || `Dia ${dayNumber}`;

  routine.days.push({
    id: `${routine.id}_d${Date.now()}`,
    shortName,
    tagLabel,
    title,
    exercises: []
  });

  if (shortInput) shortInput.value = '';
  if (titleInput) titleInput.value = '';
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    updateRoutineButtons();
    renderDaysSelector();
    renderCurrentWorkout();
  }

  showToast(`✅ Treino "${shortName}" adicionado!`);
}

function removeDayFromCustomRoutine(dayId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  routine.days = routine.days.filter(d => d.id !== dayId);
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    currentDayIndex = 0;
    updateRoutineButtons();
    renderDaysSelector();
    renderCurrentWorkout();
  }

  showToast('Treino removido da rotina.');
}

function normalizeVideoPath(rawPath = '') {
  const clean = String(rawPath).trim();
  if (!clean) return '';
  if (clean.startsWith('videos/') || clean.startsWith('./videos/') || clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean;
  }
  return `videos/${clean}`;
}

function addExerciseToCustomDay(dayId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day) return;

  const nameEl = document.getElementById(`ex-name-${dayId}`);
  const videoEl = document.getElementById(`ex-video-${dayId}`);
  const setsEl = document.getElementById(`ex-sets-${dayId}`);
  const repsEl = document.getElementById(`ex-reps-${dayId}`);
  const focusEl = document.getElementById(`ex-focus-${dayId}`);

  const name = nameEl ? nameEl.value.trim() : '';
  const video = videoEl ? normalizeVideoPath(videoEl.value) : '';
  const sets = setsEl ? (parseInt(setsEl.value, 10) || 3) : 3;
  const reps = (repsEl && repsEl.value.trim()) || '10–12';
  const focus = focusEl ? focusEl.checked : false;

  if (!name) {
    showToast('Digite o nome do exercício.');
    return;
  }

  day.exercises.push({
    id: `${day.id}_e${Date.now()}`,
    name,
    sets,
    reps,
    focus,
    video,
    tip: 'Execute com amplitude controlada e boa conexão mente-músculo.'
  });

  if (nameEl) nameEl.value = '';
  if (videoEl) videoEl.value = '';
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }

  showToast(`💪 "${name}" adicionado ao treino!`);
}

function editExerciseVideoInCustomDay(dayId, exId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day) return;

  const ex = (day.exercises || []).find(e => e.id === exId);
  if (!ex) return;

  const novoVideo = prompt(
    `Caminho do vídeo para "${ex.name}" (deixe vazio para remover):`,
    ex.video || 'videos/'
  );
  if (novoVideo === null) return;

  ex.video = normalizeVideoPath(novoVideo);
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }

  showToast(ex.video ? `Vídeo atualizado: ${ex.video}` : 'Vídeo removido do exercício.');
}

function removeExerciseFromCustomDay(dayId, exId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day) return;

  day.exercises = day.exercises.filter(e => e.id !== exId);
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }
}

function editExerciseNameInCustomDay(dayId, exId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day) return;

  const ex = (day.exercises || []).find(e => e.id === exId);
  if (!ex) return;

  const novoNome = prompt('Novo nome do exercício:', ex.name);
  if (novoNome === null) return;

  const limpo = novoNome.trim();
  if (!limpo) {
    showToast('O nome do exercício não pode ficar vazio.');
    return;
  }

  ex.name = limpo;
  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }

  showToast('Nome do exercício atualizado.');
}

function editExerciseDetailsInCustomDay(dayId, exId) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day) return;

  const ex = (day.exercises || []).find(e => e.id === exId);
  if (!ex) return;

  const novasSeriesRaw = prompt(`Número de séries para "${ex.name}" (atual: ${ex.sets}):`, String(ex.sets));
  if (novasSeriesRaw === null) return;

  const novasSeries = parseInt(novasSeriesRaw, 10);
  if (!novasSeries || novasSeries < 1 || novasSeries > 20) {
    showToast('Digite um número de séries válido (entre 1 e 20).');
    return;
  }

  const novasRepsRaw = prompt(`Repetições para "${ex.name}" (atual: ${ex.reps}):`, String(ex.reps));
  if (novasRepsRaw === null) return;

  const novasReps = novasRepsRaw.trim();
  if (!novasReps) {
    showToast('As repetições não podem ficar vazias.');
    return;
  }

  ex.sets = novasSeries;
  ex.reps = novasReps;

  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }

  showToast(`Atualizado: ${novasSeries}x ${novasReps}`);
}

function moveExerciseInCustomDay(dayId, exId, delta) {
  const routine = allRoutines.find(r => r.id === editingRoutineId);
  if (!routine) return;

  const day = routine.days.find(d => d.id === dayId);
  if (!day || !Array.isArray(day.exercises)) return;

  const idx = day.exercises.findIndex(e => e.id === exId);
  if (idx === -1) return;

  const novoIdx = idx + delta;
  if (novoIdx < 0 || novoIdx >= day.exercises.length) return;

  const [item] = day.exercises.splice(idx, 1);
  day.exercises.splice(novoIdx, 0, item);

  saveAllRoutines();
  renderCustomRoutinesTab();

  if (isRoutineActive(routine.id)) {
    renderCurrentWorkout();
  }
}

function renderCustomRoutinesTab() {
  normalizeActiveRoutinesState();
  const hiddenIds = getHiddenCodeWorkouts();
  const listEl = document.getElementById('custom-routines-list');
  const panelEl = document.getElementById('routine-editor-panel');
  if (!listEl) return;

  const visibleRoutines = allRoutines.filter(r => r.category !== 'prep' && !hiddenIds.includes(r.id));
  const prepRoutines = allRoutines.filter(r => r.category === 'prep');
  const hiddenSectionHtml = renderHiddenCodeWorkoutsSection();

  if (visibleRoutines.length === 0) {
    listEl.innerHTML = `<p style="font-size:12px; color:#64748b; text-align:center; padding:12px 0;">Nenhuma rotina visível no momento.</p>${hiddenSectionHtml}`;
    if (panelEl) panelEl.classList.add('hidden');
    return;
  }

    const activeList = visibleRoutines.filter(r => isRoutineActive(r.id));
    const inactiveList = visibleRoutines.filter(r => !isRoutineActive(r.id));
    const renderRoutineCard = (r) => {
    const isEditingOpen = r.id === openedEditorRoutineId;
    const active = isRoutineActive(r.id);
    const isPrimary = r.id === primaryRoutineId;
    const daysCount = Array.isArray(r.days) ? r.days.length : 0;

    const badgeHtml = isPrimary
      ? '<span style="font-size:10px; color:#34d399; margin-left:6px;">● ATIVA (EM FOCO)</span>'
      : active
        ? '<span style="font-size:10px; color:#38bdf8; margin-left:6px;">● ATIVA</span>'
        : '';

    const activeActionBtn = active
      ? `<button type="button" onclick="deactivateRoutine('${r.id}')" class="btn-secondary-sm" style="color:#fbbf24;">Desativar</button>`
      : `<button type="button" onclick="focusOrActivateRoutine('${r.id}')" class="btn-emerald-sm">Ativar</button>`;

    const deleteBtnLabel = isBuiltInCodeWorkout(r) ? 'Ocultar' : 'Excluir';

    return `
      <div class="routine-item-card ${isEditingOpen ? 'selected' : ''}">
        <div style="min-width:0;">
          <p style="font-size:13px; font-weight:800; color:#fff;">
            ${escapeRoutineHtml(r.name)}
            <span style="font-size:11px; font-weight:600; color:#94a3b8; margin-left:6px;">${escapeRoutineHtml(getRoutineFocusLabel(r))}</span>
            ${badgeHtml}
          </p>
          <p style="font-size:11px; color:#94a3b8;">${daysCount} treino(s) cadastrado(s)</p>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
          ${activeActionBtn}
          <button type="button" onclick="selectRoutineToEdit('${r.id}')" class="btn-secondary-sm">${isEditingOpen ? 'Fechar' : 'Editar'}</button>
          <button type="button" onclick="deleteCustomRoutine('${r.id}')" class="btn-secondary-sm" style="color:#fda4af;">${deleteBtnLabel}</button>
        </div>
      </div>
    `;
  };

  const activeHtml = activeList.length
    ? activeList.map(renderRoutineCard).join('')
    : `<p style="font-size:12px; color:#64748b; text-align:center; padding:8px 0;">Nenhuma rotina de musculação ativa.</p>`;

  const inactiveHtml = inactiveList.length
    ? `
      <div class="inactive-routines-box" style="margin-top:12px; border-radius:12px; border:1px solid rgba(148,163,184,0.22); background:rgba(15,23,42,0.55); overflow:hidden;">
        <button
          type="button"
          onclick="toggleInactiveRoutines()"
          aria-expanded="${showInactiveRoutines ? 'true' : 'false'}"
          style="width:100%; display:flex; justify-content:space-between; align-items:center; gap:10px; padding:11px 12px; background:transparent; border:none; color:#e2e8f0; font-size:12px; font-weight:800; cursor:pointer;">
          <span>▸ Rotinas inativas (${inactiveList.length})</span>
          <span style="font-size:11px; color:#94a3b8;">${showInactiveRoutines ? 'Ocultar' : 'Abrir'}</span>
        </button>
        ${showInactiveRoutines
          ? `<div style="padding:0 10px 10px; display:flex; flex-direction:column; gap:8px;">${inactiveList.map(renderRoutineCard).join('')}</div>`
          : ''}
      </div>
    ` : '';

  listEl.innerHTML = activeHtml + inactiveHtml + hiddenSectionHtml;

  const prepListEl = document.getElementById('prep-routines-list');
  if (prepListEl) {
    prepListEl.innerHTML = prepRoutines.map(r => {
      const isEditingOpen = r.id === openedEditorRoutineId;
      const active = isRoutineActive(r.id);
      const isPrimary = r.id === primaryRoutineId;
      const daysCount = Array.isArray(r.days) ? r.days.length : 0;

      const badgeHtml = r.alwaysActive
        ? '<span style="font-size:10px; color:#34d399; margin-left:6px;">● SEMPRE ATIVA</span>'
        : isPrimary
          ? '<span style="font-size:10px; color:#34d399; margin-left:6px;">● ATIVA (EM FOCO)</span>'
          : active
            ? '<span style="font-size:10px; color:#38bdf8; margin-left:6px;">● ATIVA</span>'
            : '<span style="font-size:10px; color:#94a3b8; margin-left:6px;">OPCIONAL</span>';

      const actionBtn = r.alwaysActive
        ? `<button type="button" onclick="focusOrActivateRoutine('${r.id}')" class="btn-sky-sm">Focar</button>`
        : active
          ? `<button type="button" onclick="deactivateRoutine('${r.id}')" class="btn-secondary-sm" style="color:#fbbf24;">Desativar</button>`
          : `<button type="button" onclick="focusOrActivateRoutine('${r.id}')" class="btn-emerald-sm">Ativar</button>`;

      return `
        <div class="routine-item-card prep-card ${isEditingOpen ? 'selected' : ''}">
          <div style="min-width:0;">
            <p style="font-size:13px; font-weight:800; color:#fff;">
              ${escapeRoutineHtml(r.name)}
              ${badgeHtml}
            </p>
            <p style="font-size:11px; color:#94a3b8;">${daysCount} dia(s) cadastrado(s) • ${escapeRoutineHtml(getRoutineFocusLabel(r))}</p>
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; justify-content:flex-end;">
            ${actionBtn}
            <button type="button" onclick="selectRoutineToEdit('${r.id}')" class="btn-secondary-sm">${isEditingOpen ? 'Fechar' : 'Editar'}</button>
          </div>
        </div>
      `;
    }).join('');
  }

  if (!panelEl) return;

  const currentEdit = allRoutines.find(r => r.id === openedEditorRoutineId && (!hiddenIds.includes(r.id) || r.alwaysActive));
  if (!currentEdit) {
    panelEl.classList.add('hidden');
    return;
  }

  editingRoutineId = currentEdit.id;
  panelEl.classList.remove('hidden');
  syncRoutineFocusInputs(currentEdit);

  const editTitleEl = document.getElementById('editing-routine-title');
  if (editTitleEl) editTitleEl.textContent = currentEdit.name;

  const daysManagerEl = document.getElementById('routine-days-manager');
  if (!daysManagerEl) return;

  if (!currentEdit.days || currentEdit.days.length === 0) {
    daysManagerEl.innerHTML = `<p style="font-size:12px; color:#64748b; text-align:center; padding:12px 0;">Nenhum treino adicionado nesta rotina ainda.</p>`;
    return;
  }

  daysManagerEl.innerHTML = currentEdit.days.map(day => {
    const exItemsHtml = (day.exercises || []).map((ex, idx, arr) => `
      <div class="ex-item-row">
        <span class="ex-item-info">
          <strong class="ex-item-name">${idx + 1}. ${escapeRoutineHtml(ex.name)}</strong>
          <span class="ex-item-meta"> • ${ex.sets}x ${escapeRoutineHtml(ex.reps)}</span>
          ${ex.focus ? '<span class="ex-item-focus"> ★</span>' : ''}
        </span>
        <div class="ex-item-actions">
          <button type="button" onclick="moveExerciseInCustomDay('${day.id}', '${ex.id}', -1)" ${idx === 0 ? 'disabled' : ''} class="ex-action-btn" title="Subir">↑</button>
          <button type="button" onclick="moveExerciseInCustomDay('${day.id}', '${ex.id}', 1)" ${idx === arr.length - 1 ? 'disabled' : ''} class="ex-action-btn" title="Descer">↓</button>
          <button type="button" onclick="editExerciseNameInCustomDay('${day.id}', '${ex.id}')" class="ex-action-btn ex-action-btn--name">Nome</button>
          <button type="button" onclick="editExerciseDetailsInCustomDay('${day.id}', '${ex.id}')" class="ex-action-btn ex-action-btn--sets">Séries/Reps</button>
          <button type="button" onclick="removeExerciseFromCustomDay('${day.id}', '${ex.id}')" class="ex-action-btn ex-action-btn--delete" title="Excluir">✕</button>
          <button type="button" onclick="editExerciseVideoInCustomDay('${day.id}', '${ex.id}')" class="ex-action-btn">Vídeo</button>
        </div>
      </div>
    `).join('');

    return `
      <div class="builder-subbox" style="margin-bottom:10px;">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:6px;">
          <div>
            <span style="font-size:10px; font-weight:800; color:#fbbf24;">${escapeRoutineHtml(day.shortName)}</span>
            <h4 style="font-size:13px; font-weight:800; color:#fff;">${escapeRoutineHtml(day.title)}</h4>
          </div>
          <button type="button" onclick="removeDayFromCustomRoutine('${day.id}')" class="btn-secondary-sm" style="padding:4px 8px; color:#fda4af;">Excluir dia</button>
        </div>

        <div style="margin-bottom:8px;">
          ${exItemsHtml || '<p style="font-size:11px; color:#64748b;">Sem exercícios neste treino.</p>'}
        </div>
        <p class="builder-label">Adicionar exercício neste treino:</p>
        <input type="text" id="ex-name-${day.id}" placeholder="Ex: Supino Inclinado Máquina" class="builder-input" style="margin-bottom:6px;" />
        <input type="text" id="ex-video-${day.id}" placeholder="Vídeo opcional (ex: videos/supino.mp4)" class="builder-input" style="margin-bottom:6px;" />
        <div style="display:grid; grid-template-columns:1fr 1fr auto; gap:6px; align-items:center;">
          <input type="number" id="ex-sets-${day.id}" value="3" min="1" max="15" placeholder="Séries" class="builder-input" />
          <input type="text" id="ex-reps-${day.id}" value="10–12" placeholder="Reps" class="builder-input" />
          <label style="display:flex; align-items:center; gap:4px; font-size:11px; color:#cbd5e1; white-space:nowrap;">
            <input type="checkbox" id="ex-focus-${day.id}" /> Ombro
          </label>
        </div>
        <button type="button" onclick="addExerciseToCustomDay('${day.id}')" class="btn-amber-sm" style="margin-top:8px; width:100%;">
          + Adicionar Exercício
        </button>
      </div>
    `;
  }).join('');
}

(() => {
  const SUPABASE_URL = 'https://wksrpotkbipmqkcvcqct.supabase.co';
  const SUPABASE__KEY = 'sb_publishable_pTuhK_APadGgNjLFlNrjlQ_Je5ZRphl';
  const ROW_ID = 'ueliton_treino_main';

  const sb = (window.supabase && SUPABASE_URL.includes('supabase.co'))
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE__KEY)
    : null;

  function snapshotLocal() {
    const allRoutines = JSON.parse(localStorage.getItem('recomp_all_routines') || '{}');
    const state = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k.startsWith('backup_treino_')) state[k] = localStorage.getItem(k);
    }
    return { allRoutines, state, updatedAt: new Date().toISOString() };
  }

  function aplicarNoLocal(payload) {
    if (!payload || typeof payload !== 'object') return;
    localStorage.setItem('backup_treino_' + Date.now(), JSON.stringify(snapshotLocal()));

    if (payload.state && typeof payload.state === 'object') {
      Object.entries(payload.state).forEach(([k, v]) => {
        if (typeof v === 'string') localStorage.setItem(k, v);
      });
    }

    if (payload.allRoutines && typeof payload.allRoutines === 'object') {
      const atual = JSON.parse(localStorage.getItem('recomp_all_routines') || '{}');
      const mesclado = { ...atual, ...payload.allRoutines };
      if (mesclado.routine_calistenia_corrida) {
        mesclado.routine_calistenia_corrida.alwaysActive = true;
      }
      localStorage.setItem('recomp_all_routines', JSON.stringify(mesclado));
    }
  }

  window.syncTreinoPull = async function syncTreinoPull() {
    if (!sb) return null;
    const { data, error } = await sb
      .from('treino_estado')
      .select('payload, updated_at')
      .eq('id', ROW_ID)
      .maybeSingle();

    if (error) {
      console.warn('[Supabase pull]', error.message);
      return null;
    }
    if (data?.payload) {
      aplicarNoLocal(data.payload);
      if (typeof window.renderApp === 'function') window.renderApp();
    }
    return data?.payload || null;
  };

  window.syncTreinoPush = async function syncTreinoPush() {
    if (!sb) return false;
    const payload = snapshotLocal();
    const { error } = await sb
      .from('treino_estado')
      .upsert({ id: ROW_ID, payload, updated_at: payload.updatedAt }, { onConflict: 'id' });

    if (error) {
      console.warn('[Supabase push]', error.message);
      return false;
    }
    return true;
  };

  // Engancha no fluxo existente sem quebrar o localStorage
  const originalSaveState = window.saveState;
  window.saveState = function wrappedSaveState(...args) {
    let res;
    if (typeof originalSaveState === 'function') {
      res = originalSaveState.apply(this, args);
    }
    window.syncTreinoPush();
    return res;
  };

  })();

window.addEventListener('DOMContentLoaded', async () => {
  if (typeof init === 'function') {
    await init();
  } else if (typeof window.init === 'function') {
    await window.init();
  }

  if (typeof window.syncTreinoPull === 'function') {
    await window.syncTreinoPull();
  }
});
