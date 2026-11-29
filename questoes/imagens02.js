/* Título USG — questões com imagem, lote 2 (30): dias "Mista" 17/04, 30/04 e 01/05/2027. Esquemas próprios (window.USG). */
(function () {
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, CRANIO, FOICE, TORAX, ABD, modoM, P18, P19, P22, fig } = window.USG;
  const q = window.USG.lote("im2-");
  const A = "2027-04-17", B = "2027-04-30", C_ = "2027-05-01";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const cerv = `<path d="M30 180 Q210 120 400 180" stroke="#8a8a8a" stroke-width="44" fill="none"/>`;

  /* ===== 17/04 ===== */
  q(A, "gine", TG, setor(UT + `<path d="M85 142 Q200 112 315 142 Q200 172 85 142Z" fill="#c4c4c4"/><line x1="210" y1="124" x2="210" y2="131" stroke="#4a4a4a" stroke-width="5"/>` + circ(210, 146, 17, "#4a4a4a") + seta(300, 230, 224, 158) + txt(24, 22, "histerossonografia")),
    "Histerossonografia: nódulo sólido totalmente dentro da cavidade, preso à parede por um pedículo fino (seta). Classificação FIGO:",
    ["0", "1", "2", "3", "4"],
    0,
    ["Correta (pediculado intracavitário).", "Séssil com < 50% intramural.", "≥ 50% intramural.", "Intramural tocando o endométrio.", "Intramural."],
    "Diferencial com pólipo: o mioma tem sombras de borda e é hipoecoico; o pólipo é hiperecogênico com vaso único.", "FIGO — Munro 2011/2018");

  q(A, "gine", TG, setor(`<path d="M60 40 L300 40 Q320 100 250 130 L80 130 Q40 90 60 40Z" fill="#050505"/><path d="M120 172 Q150 160 200 164 Q260 160 300 150 Q330 165 300 188 Q250 196 200 186 Q150 186 120 182Z" fill="#6f6f6f"/>` + cal(120, 200, 312, 200, "3,2 cm") + txt(24, 22, "menina de 5 anos · via abdominal") + txt(24, 262, "colo ≥ corpo · endométrio não visível")),
    "Menina de 5 anos, ultrassom pélvico abdominal. Útero tubular de 3,2 cm, colo igual ou maior que o corpo e endométrio não visível. Interpretação:",
    ["Puberdade precoce central", "Útero hipoplásico patológico", "Agenesia mülleriana", "Útero pré-puberal normal", "Estímulo estrogênico exógeno"],
    3,
    ["Teria útero piriforme, corpo > colo, endométrio visível.", "Não.", "Útero presente.", "Correta.", "Teria sinais de estímulo."],
    "Imagens de pelve infantil caíram em 2018, 2019 e 2022.", "Literatura de pelve pediátrica (semana 7)", P18);

  q(A, "gine", TG, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#b4b4b4"/>` + elip(340, 80, 40, 28, "#7a7a7a") + circ(330, 78, 9, "#060606") + circ(330, 182, 22, "#2a2a2a", `stroke="#d6d6d6" stroke-width="7"`) + `<circle cx="330" cy="182" r="31" fill="none" stroke="#e0362c" stroke-width="4" stroke-dasharray="10 6"/>` + pontos(150, 225, 150, 30, 14, 2, "#9a9a9a") + seta(250, 240, 304, 194) + txt(24, 22, "β-hCG 2.400 · útero sem saco gestacional")),
    "Atraso menstrual, β-hCG de 2.400, dor. Útero sem saco gestacional; massa anexial em anel (seta), separada do ovário, com fluxo periférico; líquido com ecos no fundo de saco. Diagnóstico:",
    ["Corpo lúteo hemorrágico", "Gestação de localização desconhecida", "Gestação ectópica tubária", "Abortamento completo", "Endometrioma roto"],
    2,
    ["O corpo lúteo fica dentro do ovário.", "Já há massa anexial típica.", "Correta.", "Não explica a massa.", "Não."],
    "Anel separado do ovário (desliza à pressão) = ectópica; líquido com ecos sugere hemoperitônio.", "Rumack — ectópica; ESHRE");

  q(A, "gine", TG, setor(elip(210, 142, 170, 108, "#050505", `stroke="#a0a0a0" stroke-width="3"`) + `<g stroke="#a0a0a0" stroke-width="3" fill="none"><path d="M80 120 Q210 110 330 128"/><path d="M90 170 Q200 160 340 176"/><path d="M160 40 Q170 140 150 246"/><path d="M260 38 Q250 140 270 248"/></g>` + `<path d="M162 42 Q170 80 168 118 L82 120 Q100 60 162 42Z" fill="#3a3a3a"/><path d="M168 168 Q166 210 152 244 Q100 230 90 172Z" fill="#555"/><path d="M258 124 L332 128 Q356 150 340 175 L264 168Z" fill="#2a2a2a"/>` + txt(24, 22, "15 cm · paredes e septos lisos · color score 2") + txt(24, 270, "sem componente sólido")),
    "Mulher de 48 anos. Massa multilocular de 15 cm, com lóculos de ecogenicidade variada (aspecto em “vitral”), septos e paredes lisos, sem componente sólido, color score 2. O-RADS:",
    ["2", "5", "3", "4", "1"],
    3,
    ["Não é lesão clássica.", "Sem sólido nem ascite.", "Multilocular liso seria 3 se < 10 cm (com CS 1–3).", "Correta (multilocular liso ≥ 10 cm).", "Não."],
    "Aspecto típico de cistoadenoma mucinoso.", "O-RADS US 2022");

  q(A, "obst", TO, setor(elip(210, 140, 150, 100, "#6a6a6a") + circ(210, 140, 62, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + cal(150, 140, 270, 140, "DMSG 27 mm") + txt(24, 22, "transvaginal · sem embrião · sem vesícula vitelina")),
    "Transvaginal: saco gestacional com diâmetro médio de 27 mm, sem embrião (examinador experiente). Interpretação:",
    ["Falha gestacional (gestação anembrionada) — critério diagnóstico", "Suspeita: repetir em 7–10 dias", "Normal para 6 semanas", "Gestação ectópica", "Mola parcial"],
    0,
    ["Correta (DMSG ≥ 25 mm sem embrião).", "Suspeita seria 16–24 mm.", "Não.", "Saco intrauterino.", "Não."],
    "Gabarito de 2022.", "SRU — Doubilet 2013", P22);

  q(A, "obst", TO, setor(circ(210, 92, 64, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + `<path d="M180 100 q24 -22 52 -4 q-10 18 -52 4z" fill="#9a9a9a"/>` + cal(180, 104, 232, 96, "CCN 9 mm") + modoM(false)),
    "Embrião com CCN de 9 mm; o modo M sobre o embrião mostra linhas retas, sem atividade cardíaca (confirmado ao color). Conclusão:",
    ["Normal: BCF aparece só com 12 semanas", "Suspeito: repetir em 2 semanas", "Falha gestacional (CCN ≥ 7 mm sem BCF)", "Gestação de localização desconhecida", "Mola"],
    2,
    ["BCF aparece por volta de 6 semanas.", "Para CCN < 7 mm.", "Correta.", "Saco intrauterino com embrião.", "Não."],
    "", "SRU — Doubilet 2013", P22);

  q(A, "obst", TO, setor(`<circle cx="130" cy="120" r="40" fill="#555" stroke="#d6d6d6" stroke-width="4"/><path d="M160 140 Q240 150 300 170 Q310 200 280 210 Q220 205 150 170Z" fill="#555"/><path d="M120 80 Q190 40 280 70 Q340 110 320 165 Q300 150 250 140 Q200 120 160 90Z" fill="#050505" stroke="#bdbdbd" stroke-width="2"/><g stroke="#bdbdbd" stroke-width="2"><line x1="200" y1="58" x2="210" y2="118"/><line x1="250" y1="66" x2="248" y2="132"/><line x1="290" y1="88" x2="282" y2="146"/></g>` + seta(360, 40, 300, 92) + txt(24, 262, "12 semanas · CCN 58 mm")),
    "Feto de 12 semanas com coleção líquida septada na região posterior do pescoço e do dorso (seta). Conduta:",
    ["Repetir a TN em 4 semanas", "Calcular risco e só agir se > 1:100", "Rotina", "DNA fetal livre isolado e alta", "Oferecer diagnóstico invasivo (cariótipo/microarray) e ecocardiograma fetal"],
    4,
    ["Não.", "Independe do risco.", "Não.", "Insuficiente diante do achado.", "Correta (higroma cístico: Turner, T21, T18, cardiopatias, hidropsia)."],
    "", "ISUOG — 11–14 (2023)");

  q(A, "obst", TO, setor(TORAX + `<path d="M250 70 L310 100 L300 180 L230 180 L220 100Z" fill="#8a8a8a"/>` + elip(250, 120, 18, 16, "#0a0a0a") + elip(285, 120, 18, 16, "#0a0a0a") + elip(250, 160, 16, 14, "#0a0a0a") + elip(285, 160, 16, 14, "#0a0a0a") + circ(150, 165, 30, "#050505") + seta(80, 260, 136, 188) + txt(24, 22, "4 câmaras · 22 semanas · poli-hidrâmnio")),
    "Corte de 4 câmaras com 22 semanas: estrutura anecoica no hemitórax esquerdo, ao lado do coração (seta), e coração desviado para a direita. Diagnóstico e fator prognóstico:",
    ["MAC macrocística — CVR", "Hérnia diafragmática esquerda (estômago no tórax) — LHR observada/esperada e fígado no tórax", "Derrame pleural — volume", "Situs inversus — sem importância", "Cisto broncogênico — tamanho"],
    1,
    ["Estrutura com paredes de víscera e estômago fora do abdome.", "Correta.", "Seria líquido em volta do pulmão.", "Não.", "Não."],
    "Tema cobrado em 2018 (associações e prognóstico).", "Callen — tórax fetal", P18);

  q(A, "mama", TM, linear(MAMA + [[196, 120], [212, 116], [224, 128], [206, 134], [190, 132], [218, 142], [232, 118]].map(([x, y]) => circ(x, y, 7, "#000", `stroke="#cfcfcf" stroke-width="1.5"`)).join("") + seta(320, 60, 236, 112) + txt(24, 270, "agrupamento de 1,2 cm · septos finos · sem sólido")),
    "Agrupamento de pequenos cistos anecoicos com septos finos, sem componente sólido (seta), em mulher de 44 anos. Categoria BI-RADS:",
    ["5", "4B", "3 (ou 2 se típico de metaplasia apócrina)", "6", "0"],
    2,
    ["Não.", "Sem sólido nem parede espessa.", "Correta (microcistos agrupados).", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.; Berg 2003");

  q(A, "fis", TD, setor(elip(210, 150, 110, 70, "#050505") + `<path d="M330 90 Q370 150 330 210" stroke="#f2f2f2" stroke-width="10" fill="none"/><path d="M130 120 Q210 104 300 126" stroke="#777" stroke-width="5" fill="none" opacity=".7"/>` + seta(120, 60, 170, 116) + txt(24, 22, "bexiga · estrutura muito refletora ao lado")),
    "Dentro da bexiga, próximo a uma estrutura muito refletora lateral, surge uma faixa curva de ecos de baixa amplitude (seta) que muda com o ângulo do transdutor. O artefato é:",
    ["Reverberação", "Espelho", "Sombra acústica", "Lobo lateral", "Debris real"],
    3,
    ["Linhas repetidas paralelas.", "Duplicação além de interface curva.", "Faixa escura.", "Correta (energia fora do feixe principal mal posicionada).", "Debris real não muda com o ângulo e se move com o decúbito."],
    "Harmônica reduz esse artefato.", "Kremkau — artefatos");

  /* ===== 30/04 ===== */
  q(B, "gine", TG, preto(elip(130, 140, 80, 60, "#6f6f6f") + elip(290, 140, 80, 60, "#6f6f6f") + elip(130, 140, 46, 12, "#c4c4c4") + elip(290, 140, 46, 12, "#c4c4c4") + txt(18, 22, "corte transverso") + txt(18, 262, "dois colos · septo vaginal longitudinal")),
    "Corte transverso: dois corpos uterinos separados, cada um com seu endométrio; ao exame, dois colos e septo vaginal longitudinal. Diagnóstico:",
    ["Útero bicorno", "Útero didelfo", "Útero septado", "Útero arqueado", "Útero unicorno com corno rudimentar"],
    1,
    ["Um colo (bicorno unicolo) ou fusão parcial.", "Correta (falha de fusão completa dos ductos de Müller).", "Fundo externo normal.", "Variante leve.", "Um corno lateralizado."],
    "Associação com anomalias renais e OHVIRA (semana 7). Cobrado em 2018.", "ESHRE/ESGE; ASRM 2021", P18);

  q(B, "gine", TG, setor(`<path d="M40 40 L200 40 Q220 80 170 100 L60 100 Q30 70 40 40Z" fill="#050505"/>` + elip(250, 100, 70, 34, "#6f6f6f") + elip(250, 100, 30, 8, "#5a5a5a") + elip(230, 190, 120, 60, "#5a5a5a", `stroke="#9a9a9a" stroke-width="3"`) + pontos(130, 150, 200, 80, 40, 2, "#a8a8a8") + seta(380, 240, 320, 210) + txt(24, 22, "14 anos · amenorreia primária · dor pélvica cíclica")),
    "Adolescente de 14 anos com amenorreia primária, caracteres sexuais normais e dor pélvica cíclica. Vagina muito distendida por conteúdo com ecos (seta) abaixo do útero. Diagnóstico mais provável:",
    ["Hematocolpos por hímen imperfurado ou septo vaginal transverso", "MRKH", "Abscesso pélvico", "Tumor de ovário", "Gestação"],
    0,
    ["Correta.", "Não há útero/vagina funcionais.", "Sem quadro infeccioso.", "Não.", "Não."],
    "", "Literatura de anomalias obstrutivas (semana 7)");

  q(B, "gine", TG, setor(`<path d="M120 100 Q160 70 220 84 Q300 70 320 130 Q330 190 260 200 Q200 220 150 196 Q100 170 120 100Z" fill="#3a3a3a" stroke="#a5a5a5" stroke-width="7"/><path d="M200 90 Q206 150 190 205M150 140 Q230 150 315 140" stroke="#a5a5a5" stroke-width="5" fill="none"/>` + pontos(140, 100, 160, 90, 30, 2.4, "#bdbdbd") + vasos([[118, 120], [324, 140], [220, 78], [250, 206], [160, 200]]) + txt(24, 22, "febre · dor pélvica · leucocitose")),
    "Mulher de 26 anos com febre, dor pélvica e leucocitose. Massa anexial complexa, multiloculada, de paredes espessas, com debris e hiperemia periférica. Diagnóstico mais provável:",
    ["Endometrioma", "Cistoadenoma seroso", "Teratoma", "Abscesso tubo-ovariano", "Cisto hemorrágico"],
    3,
    ["Vidro fosco, sem febre.", "Paredes finas.", "Sombra/gordura.", "Correta (DIP complicada).", "Sem paredes espessas e hiperemia."],
    "DIP aguda: dor à mobilização do útero (gabarito de 2022).", "Literatura de DIP (semana 6)", P22);

  q(B, "obst", TO, setor(UT + `<path d="M80 142 Q200 96 320 142 Q200 188 80 142Z" fill="#8f8f8f"/>` + pontos(110, 116, 190, 50, 45, 4, "#151515") + elip(360, 60, 24, 18, "#050505") + elip(372, 92, 18, 14, "#050505") + txt(24, 22, "β-hCG 280.000 · sem embrião") + txt(24, 270, "anexos com cistos múltiplos bilaterais")),
    "Sangramento com 10 semanas, útero aumentado, β-hCG de 280.000. Cavidade preenchida por material ecogênico com múltiplos pequenos cistos, sem embrião; anexos com cistos múltiplos. Diagnóstico:",
    ["Mola parcial", "Abortamento retido", "Mola hidatiforme completa", "Gestação gemelar", "Mioma degenerado"],
    2,
    ["Teria feto/partes fetais e placenta focal.", "β-hCG não seria tão alto.", "Correta (cistos tecaluteínicos).", "Não.", "Não."],
    "Imagem de mola caiu em 2022.", "FIGO — doença trofoblástica", P22);

  q(B, "obst", TO, setor(CRANIO + `<path d="M80 110 Q210 50 340 110 Q300 132 210 130 Q120 132 80 110Z" fill="#050505"/>` + elip(210, 160, 46, 26, "#6a6a6a") + seta(340, 250, 236, 172) + txt(24, 22, "13 semanas")),
    "Feto de 13 semanas: ventrículo único em crescente anterior, sem foice inter-hemisférica, e tálamos fundidos (seta). Diagnóstico e associação:",
    ["Holoprosencefalia alobar — T13 e anomalias faciais medianas", "Hidranencefalia — infecção/vascular", "Ventriculomegalia simples", "Dandy-Walker", "Agenesia do corpo caloso isolada"],
    0,
    ["Correta.", "Teria foice e tálamos separados.", "Teria foice.", "Fossa posterior.", "Ventrículos separados."],
    "Gabarito de 2018 (ventrículo único + fusão dos tálamos).", "ISUOG — CNS (2020)", P18);

  q(B, "obst", TO, setor(CRANIO + FOICE + `<path d="M110 118 L240 116 Q300 100 320 120 Q300 130 240 128 L110 128Z" fill="#050505"/><path d="M110 152 L240 154 Q300 170 320 160 Q300 150 240 152 L110 152Z" fill="#050505"/>` + seta(360, 60, 312, 116) + txt(24, 22, "22 semanas · cavum do septo pelúcido não visualizado")),
    "Morfológico de 22 semanas: cavum do septo pelúcido não visualizado, ventrículos laterais paralelos com átrios dilatados em “gota” (colpocefalia, seta). Hipótese:",
    ["Holoprosencefalia alobar", "Normal", "Hidrocefalia por estenose de aqueduto", "Espinha bífida", "Agenesia do corpo caloso"],
    4,
    ["Teria ventrículo único.", "Não.", "Ventrículos simetricamente dilatados com CSP presente.", "Limão/banana.", "Correta — associa-se a cromossomopatias e síndromes."],
    "Gabarito de 2019: 'sem associação cromossômica' é falso.", "ISUOG — CNS (2020)", P19);

  q(B, "obst", TO, setor(`<circle cx="220" cy="140" r="90" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/>` + [[190, 110, 22], [232, 100, 14], [250, 140, 26], [205, 160, 12], [182, 150, 9], [228, 182, 16], [262, 112, 8]].map(([x, y, r]) => circ(x, y, r, "#050505")).join("") + circ(220, 228, 11, "#e6e6e6") + seta(360, 50, 270, 104) + txt(24, 22, "loja renal esquerda · rim direito normal")),
    "Loja renal esquerda ocupada por múltiplos cistos de tamanhos variados que não se comunicam, sem parênquima normal nem pelve central (seta); rim direito normal, LA normal. Diagnóstico:",
    ["Hidronefrose por JUP", "Displasia renal multicística unilateral", "Policística autossômica recessiva", "Rim normal", "Agenesia renal"],
    1,
    ["Os 'cistos' (cálices) comunicam-se com a pelve.", "Correta — acompanhar o rim contralateral.", "Bilateral, rins ecogênicos sem cistos.", "Não.", "Rim ausente."],
    "Classificação de Potter cobrada em 2019.", "Callen — rins fetais", P19);

  q(B, "obst", TO, setor(elip(210, 150, 60, 50, "#050505") + `<path d="M150 150 Q120 90 175 50" stroke="#e0362c" stroke-width="7" fill="none"/>` + txt(24, 22, "pelve fetal · corte transverso · color") + seta(330, 230, 246, 180)),
    "Corte transverso da pelve fetal com Doppler colorido: apenas um vaso contorna a bexiga (seta), em feto sem outras anomalias. Diagnóstico e conduta:",
    ["Agenesia renal — letal", "Normal — nada", "Válvula de uretra posterior", "Artéria umbilical única — procurar outras anomalias e acompanhar o crescimento", "Persistência do úraco"],
    3,
    ["Bexiga presente.", "O normal são duas artérias, uma de cada lado.", "Bexiga normal.", "Correta (isolada: a maioria normal).", "Não."],
    "Gabarito de 2018 sobre AUU isolada.", "ISUOG — mid-trimester (2022)", P18);

  q(B, "mama", TM, linear(MAMA + elip(210, 130, 110, 54, "#5a5a5a") + `<g fill="#050505"><path d="M140 118 Q170 112 200 122 Q170 126 140 118Z"/><path d="M210 140 Q250 132 290 146 Q250 150 210 140Z"/><path d="M160 150 Q190 146 220 156 Q190 160 160 150Z"/><path d="M230 104 Q260 100 280 110 Q260 114 230 104Z"/></g>` + txt(24, 270, "46 anos · 5,5 cm · cresceu em 3 meses")),
    "Mulher de 46 anos com massa de 5,5 cm de crescimento rápido: lobulada, com fendas císticas internas. Conduta:",
    ["Controle em 6 meses (fibroadenoma)", "Aspiração", "Exérese com margem (provável tumor filoides)", "Alta", "Antibiótico"],
    2,
    ["Crescimento rápido e fendas excluem BI-RADS 3.", "Não é cisto.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(B, "fis", TD, setor(`<path d="M40 140 Q210 120 380 140" stroke="#060606" stroke-width="44" fill="none"/><path d="M40 140 Q210 120 380 140" stroke="#e0362c" stroke-width="36" fill="none"/><path d="M60 138 Q210 118 360 138" stroke="#f5d000" stroke-width="12" fill="none"/><g stroke="#2fb6ff" stroke-width="7"><line x1="120" y1="132" x2="150" y2="130"/><line x1="220" y1="126" x2="250" y2="126"/><line x1="300" y1="130" x2="330" y2="134"/></g>` + txt(24, 22, "Doppler colorido · escala ±15 cm/s")),
    "Ao Doppler colorido, o centro do vaso mostra um mosaico de amarelo e azul, com vermelho nas bordas, numa escala de ±15 cm/s. O que é e como corrigir?",
    ["Aliasing de cor — aumentar a escala (PRF) ou baixar a linha de base", "Fluxo reverso verdadeiro", "Trombose", "Ganho baixo", "Artefato de espelho"],
    0,
    ["Correta (velocidade central maior que o limite de Nyquist).", "Não seria em mosaico no centro.", "Não haveria fluxo.", "Não.", "Não."],
    "", "Kremkau — Doppler");

  /* ===== 01/05 ===== */
  q(C_, "gine", TG, setor(`<ellipse cx="220" cy="140" rx="160" ry="66" fill="#6f6f6f"/><path d="M80 142 Q170 128 250 142 Q170 154 80 142Z" fill="#c4c4c4"/><path d="M300 126 L312 126 L312 156 L330 156 L330 126 L342 126" stroke="#f2f2f2" stroke-width="5" fill="none"/>` + seta(380, 60, 326, 122) + txt(24, 22, "sagital · DIU de cobre") + txt(24, 262, "haste no canal cervical")),
    "Usuária de DIU de cobre com sangramento e cólica. O dispositivo (seta) está no canal cervical, abaixo do orifício interno. Conclusão:",
    ["Posição normal", "Perfuração uterina certa", "Expulsão completa", "DIU no fundo, bem posicionado", "DIU mal posicionado (deslocado para o colo) — eficácia reduzida, considerar retirada/troca"],
    4,
    ["O normal é a haste no corpo, com braços no fundo.", "Não há sinal de saída do útero.", "Ele ainda está visível.", "Não.", "Correta."],
    "3D coronal ajuda a ver braços e encravamento.", "Literatura de DIU (semana 6)");

  q(C_, "gine", TG, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#dadada"/><path d="M95 142 Q200 126 305 142 Q200 158 95 142Z" fill="#555"/><path d="M100 142 Q200 140 300 142" stroke="#e6e6e6" stroke-width="2" fill="none"/>` + txt(24, 22, "30 anos · 10º dia do ciclo · endométrio 8 mm")),
    "Mulher de 30 anos no 10º dia do ciclo: endométrio de 8 mm com três linhas ecogênicas (externas e central) e camadas hipoecoicas entre elas. Interpretação:",
    ["Endométrio secretor", "Endométrio proliferativo (trilaminar) — normal", "Hiperplasia", "Pólipo", "Atrofia"],
    1,
    ["Secretor é homogêneo hiperecogênico.", "Correta.", "Seria espesso e com cistos.", "Lesão focal.", "Fino na pós-menopausa."],
    "", "IETA — Leone 2010");

  q(C_, "gine", TG, setor(elip(210, 130, 92, 82, "#4a4a4a") + `<g fill="#151515" opacity=".85"><rect x="150" y="190" width="14" height="76"/><rect x="186" y="200" width="12" height="66"/><rect x="222" y="200" width="12" height="66"/><rect x="258" y="190" width="14" height="76"/></g>` + txt(24, 22, "55 anos · massa sólida de contorno liso · color score 1")),
    "Mulher de 55 anos: massa anexial sólida, de contorno liso, hipoecoica, com sombras posteriores em faixas e color score 1. O-RADS:",
    ["5", "4", "3", "2", "1"],
    2,
    ["Sólido irregular ou CS 4.", "Sólido liso com CS 2–3.", "Correta (sólido liso CS 1).", "Não é lesão clássica cística.", "Não."],
    "Aspecto de fibroma/tecoma (sombras em faixas); com ascite e derrame pleural = síndrome de Meigs.", "O-RADS US 2022");

  q(C_, "obst", TO, setor(`<path d="M150 230 L260 230 L290 150 L180 150Z" fill="#7a7a7a"/><path d="M190 150 L200 60 L224 60 L214 150Z" fill="#050505" stroke="#bdbdbd" stroke-width="2"/><path d="M240 150 L250 60 L274 60 L264 150Z" fill="#050505" stroke="#bdbdbd" stroke-width="2"/><path d="M262 64 L250 40M262 64 L282 42" stroke="#bdbdbd" stroke-width="6"/>` + num(212, 196, 1) + num(258, 196, 2) + txt(24, 22, "vias de saída · 22 semanas") + txt(24, 262, "o vaso que bifurca sai do ventrículo esquerdo")),
    "Vias de saída: os dois grandes vasos saem paralelos, sem se cruzar; o que bifurca precocemente (pulmonar) sai do ventrículo esquerdo. As 4 câmaras eram normais. Diagnóstico:",
    ["Tetralogia de Fallot", "Coarctação", "Truncus arteriosus", "Transposição das grandes artérias", "Normal"],
    3,
    ["Aorta cavalga o septo.", "Istmo estreito.", "Vaso único.", "Correta.", "Normal = cruzam."],
    "Gabarito de 2022: 4C normal com 3 vasos anormal.", "ISUOG — heart (2023)", P22);

  q(C_, "obst", TO, setor(`<path d="M120 230 L300 230 L300 150 L120 150Z" fill="#7a7a7a"/><rect x="150" y="160" width="60" height="62" fill="#0a0a0a"/><rect x="230" y="160" width="60" height="62" fill="#0a0a0a"/><rect x="206" y="196" width="28" height="34" fill="#7a7a7a"/><path d="M180 160 L190 60 L260 60 L250 160Z" fill="#050505" stroke="#bdbdbd" stroke-width="2"/>` + seta(360, 250, 236, 182) + txt(24, 22, "via de saída esquerda · 24 semanas")),
    "Via de saída esquerda: grande vaso arterial “cavalgando” um defeito no septo interventricular (seta), com artéria pulmonar pequena. Diagnóstico:",
    ["Tetralogia de Fallot", "Transposição", "Ebstein", "DSAV", "CIV muscular isolada"],
    0,
    ["Correta.", "Vasos paralelos.", "Tricúspide baixa.", "Defeito central AV.", "Sem cavalgamento."],
    "Associa-se a 22q11 e aneuploidias.", "ISUOG — heart (2023)");

  q(C_, "obst", TO, setor(ABD + elip(210, 120, 64, 58, "#050505") + `<path d="M190 172 L230 172 L222 204 L198 204Z" fill="#050505"/>` + seta(340, 240, 226, 196) + txt(24, 22, "feto masculino · 20 semanas · oligo-hidrâmnio")),
    "Feto masculino de 20 semanas com oligo-hidrâmnio: bexiga muito distendida com uretra posterior dilatada (sinal do “buraco de fechadura”, seta). Diagnóstico:",
    ["Agenesia renal", "Displasia multicística", "Extrofia vesical", "Persistência do úraco", "Válvula de uretra posterior"],
    4,
    ["Bexiga ausente.", "Cistos renais.", "Bexiga não vista.", "Não.", "Correta."],
    "", "Callen — trato urinário fetal");

  q(C_, "obst", TO, setor(cerv + `<path d="M90 180 L330 180" stroke="#d0d0d0" stroke-width="3"/><path d="M60 110 Q130 90 160 120" stroke="#b8b8b8" stroke-width="28" fill="none"/><path d="M150 140 Q210 160 270 150" stroke="#e0362c" stroke-width="5" fill="none"/><path d="M150 148 Q210 168 270 158" stroke="#2f6fdb" stroke-width="4" fill="none"/>` + circ(210, 180, 5, "#ffd400") + txt(204, 206, "OI", "middle") + seta(330, 80, 252, 148) + txt(24, 22, "transvaginal · 30 semanas · placenta bilobada")),
    "Gestante de 30 semanas com placenta bilobada: vasos nas membranas cruzando sobre o orifício interno (seta), com Doppler pulsado mostrando onda arterial de frequência fetal. Diagnóstico:",
    ["Placenta prévia", "Vasa prévia", "Cordão prolapsado", "Varicosidade de veia uterina", "Normal"],
    1,
    ["A placenta não cobre o OI.", "Correta — cesárea programada ≈ 34–37 sem.", "Cordão livre na apresentação.", "Vaso materno teria outra frequência.", "Não."],
    "", "SMFM — vasa prévia");

  q(C_, "obst", TO, setor(`<path d="M50 150 Q210 90 380 150 L380 200 Q210 150 50 200Z" fill="#7a7a7a"/><path d="M110 160 L170 140 L170 186Z" fill="#050505"/><path d="M170 163 Q260 158 330 172" stroke="#e0362c" stroke-width="0" fill="none"/><path d="M170 163 Q250 160 330 172" stroke="#e0e0e0" stroke-width="3" fill="none"/>` + cal(170, 163, 280, 165, "15 mm") + seta(80, 90, 132, 150) + txt(24, 22, "22 semanas · transvaginal")),
    "Gestante de 22 semanas: afunilamento do orifício interno (seta) e porção fechada do colo de 15 mm. Interpretação:",
    ["Colo normal", "Colo curto com afunilamento — risco de parto pré-termo", "Placenta prévia", "Sludge", "Cistos de Naboth"],
    1,
    ["< 25 mm é curto.", "Correta — mede-se a porção fechada.", "Não.", "Material ecogênico flutuante.", "Estroma."],
    "Imagens de colo caíram em 2019.", "ISUOG — preterm birth (2022)", P19);

  q(C_, "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="45" fill="#3a3a3a"/><rect x="18" y="62" width="384" height="40" fill="#8a8a8a"/><path d="M18 108 Q210 96 402 108 V274 H18Z" fill="#050505"/><path d="M18 108 Q210 96 402 108" stroke="#d6d6d6" stroke-width="3" fill="none"/><path d="M18 120 Q210 110 402 120 V274 H18Z" fill="#141414"/><path d="M18 120 Q210 110 402 120" stroke="#e6e6e6" stroke-width="3" fill="none"/>` + seta(330, 40, 290, 108) + txt(24, 270, "implante texturizado há 9 anos · aumento súbito")),
    "Paciente com implante texturizado há 9 anos e aumento súbito unilateral. Coleção líquida entre o implante e a cápsula (seta), implante íntegro. Conduta:",
    ["Observar", "Antibiótico", "Troca do implante sem exames", "Punção guiada do líquido para citologia, CD30 e citometria (excluir BIA-ALCL)", "Mamografia apenas"],
    3,
    ["Não.", "Não.", "Sem diagnóstico.", "Correta.", "Insuficiente."],
    "", "FDA — BIA-ALCL");

  q(C_, "fis", TD, setor(`<path d="M40 150 L380 150" stroke="#060606" stroke-width="34"/><path d="M40 150 L180 150" stroke="#e0362c" stroke-width="26"/><path d="M240 150 L380 150" stroke="#2f6fdb" stroke-width="26"/><line x1="210" y1="10" x2="210" y2="270" stroke="#7fd3ff" stroke-width="1" stroke-dasharray="4 4"/>` + seta(300, 60, 216, 140) + txt(24, 22, "vaso horizontal · feixe vertical no centro")),
    "Vaso reto, horizontal: vermelho de um lado, azul do outro e um segmento sem cor no centro (seta), onde o feixe é perpendicular ao vaso. Interpretação:",
    ["Ângulo de insonação ≈ 90° (sem desvio Doppler) — não é oclusão", "Trombose segmentar", "Aliasing", "Fluxo reverso patológico", "Ganho alto"],
    0,
    ["Correta — inclinar o feixe (steer) ou o transdutor.", "O fluxo continua dos dois lados.", "Não.", "A troca de cor é pela mudança de ângulo.", "Não."],
    "", "Kremkau — Doppler");

  /* ---------- roteiros (CONTEUDO) dos dias mistos ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  C(A, "10 min", `
<h3>Mista com imagens — 17/04</h3>
<p>Dia de misturar: ginecologia, 1º trimestre, morfológico, mama e física. Antes de cada questão, diga em voz alta o <b>plano</b> e o <b>que a seta mostra</b>.</p>
<table><tr><th>Pistas de hoje</th><th></th></tr>
<tr><td>Mioma × pólipo na cavidade</td><td>mioma: hipoecoico, sombras de borda · pólipo: hiperecogênico, vaso único</td></tr>
<tr><td>Útero pré-puberal</td><td>tubular, colo ≥ corpo, endométrio não visível</td></tr>
<tr><td>Ectópica</td><td>anel separado do ovário + útero vazio + líquido com ecos</td></tr>
<tr><td>Falha precoce</td><td>DMSG ≥ 25 mm sem embrião · CCN ≥ 7 mm sem BCF</td></tr>
<tr><td>Higroma</td><td>coleção septada posterior → invasivo + eco</td></tr>
<tr><td>Artefatos</td><td>lobo lateral: ecos dentro de estrutura anecoica perto de refletor forte</td></tr></table>`);
  C(B, "10 min", `
<h3>Mista com imagens — 30/04</h3>
<table><tr><th>Se ver…</th><th>Pense em…</th></tr>
<tr><td>Dois corpos uterinos e dois colos</td><td>didelfo</td></tr>
<tr><td>Vagina distendida com ecos em adolescente</td><td>hematocolpos (hímen imperfurado / septo transverso)</td></tr>
<tr><td>Massa complexa com febre</td><td>abscesso tubo-ovariano</td></tr>
<tr><td>“Cachos de uva” sem embrião</td><td>mola completa</td></tr>
<tr><td>Ventrículo único, tálamos fundidos</td><td>holoprosencefalia alobar</td></tr>
<tr><td>Sem CSP, ventrículos em gota</td><td>agenesia do corpo caloso</td></tr>
<tr><td>Cistos renais que não se comunicam</td><td>displasia multicística</td></tr>
<tr><td>Uma artéria ao lado da bexiga</td><td>artéria umbilical única</td></tr>
<tr><td>Mosaico de cor no centro do vaso</td><td>aliasing de cor</td></tr></table>`);
  C(C_, "10 min", `
<h3>Mista com imagens — 01/05</h3>
<table><tr><th>Se ver…</th><th>Pense em…</th></tr>
<tr><td>DIU no canal cervical</td><td>mal posicionado</td></tr>
<tr><td>Endométrio em três linhas</td><td>proliferativo normal</td></tr>
<tr><td>Sólido liso com sombras em faixas, CS 1</td><td>O-RADS 3 (fibroma/tecoma)</td></tr>
<tr><td>Vasos paralelos</td><td>transposição</td></tr>
<tr><td>Aorta cavalgando CIV</td><td>Fallot</td></tr>
<tr><td>Bexiga em buraco de fechadura</td><td>válvula de uretra posterior</td></tr>
<tr><td>Vasos sobre o OI</td><td>vasa prévia</td></tr>
<tr><td>Afunilamento</td><td>medir a porção fechada</td></tr>
<tr><td>Líquido entre implante e cápsula</td><td>pensar em BIA-ALCL</td></tr>
<tr><td>Falha de cor no meio do vaso</td><td>ângulo de 90°</td></tr></table>`);
})();
