/* Título USG — semana 17 (22 a 28/03/2027): revisão de obstetrícia.
   Questões novas, escritas pela Sofia (autoria própria), voltadas a casos, no estilo da prova do CBR (A–E).
   Referências: as mesmas das semanas 8 a 12 (SRU, ACOG, ISUOG, Delphi, FMF, ASPRE). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-03-22", D2 = "2027-03-23", D3 = "2027-03-24", D4 = "2027-03-25", D5 = "2027-03-26", D6 = "2027-03-27", D7 = "2027-03-28";
  const T1 = "Revisão: 1º trimestre e 11–14", MOR = "Revisão: morfológico", CRE = "Revisão: crescimento e Doppler", PLA = "Revisão: placenta e colo", GEM = "Revisão: gemelar", INF = "Revisão: infecções e procedimentos", MIX = "Revisão mista — obstetrícia";
  const R_SRU = "SRU — Doubilet et al., NEJM 2013";
  const R_T1 = "ISUOG — 11–14-week scan (UOG 2023); FMF";
  const R_MOR = "ISUOG — mid-trimester (2022), CNS (2020), heart (2023)";
  const R_CRE = "ISUOG — biometria (2019), RCF (2020), Doppler (2021); Delphi (2016)";
  const R_PE = "ISUOG — pré-eclâmpsia (2019); ASPRE (2017)";
  const R_PLA = "RCOG 27a (2018); FIGO PAS; ISUOG — colo (2022); SMFM — LA";
  const R_GEM = "ISUOG — twin pregnancy (2016/2025); Quintero; Gratacós";
  const R_INF = "ISUOG — congenital infection (2020); invasive procedures (2016)";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s17-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — 1º trimestre ===== */
  q(D1, T1, "Gestante com saco gestacional de DMSG 19 mm sem embrião, assintomática. A conduta é:",
    ["Diagnosticar falha e indicar esvaziamento", "Achado suspeito: repetir o ultrassom em 7–14 dias", "Diagnosticar ectópica", "Alta", "Dosar progesterona e encerrar"],
    1,
    ["Critério diagnóstico é ≥ 25 mm.", "Correta.", "Saco intrauterino.", "Não.", "Não define."],
    "", R_SRU);

  q(D1, T1, "Embrião com CCN de 8 mm sem atividade cardíaca, confirmado por examinador experiente:",
    ["Repetir em 7 dias obrigatoriamente", "Falha gestacional (critério diagnóstico)", "Normal", "Suspeito apenas", "Mola"],
    1,
    ["Não é necessário.", "Correta (≥ 7 mm sem BCF).", "Não.", "< 7 mm seria suspeito.", "Não."],
    "", R_SRU, P22);

  q(D1, T1, "Atraso de 6 semanas, β-hCG 900, útero vazio, anexos normais, sem líquido livre, estável:",
    ["Ectópica — metotrexato", "Abortamento completo certo", "Gestação de localização desconhecida — seriar β-hCG e ultrassom", "Mola", "Laparoscopia imediata"],
    2,
    ["Sem diagnóstico.", "Não se pode afirmar.", "Correta.", "Não.", "Estável."],
    "Caso semelhante ao de 2018.", R_SRU, P18);

  q(D1, T1, "Saco gestacional no istmo anterior, sobre a cicatriz, com miométrio fino entre o saco e a bexiga e canal cervical vazio:",
    ["Abortamento em curso", "Gestação em cicatriz de cesárea", "Gestação cervical", "Normal baixa", "Pólipo"],
    1,
    ["Teria saco descendo, sem fluxo trofoblástico.", "Correta.", "Saco dentro do canal.", "Não.", "Não."],
    "", R_SRU);

  q(D1, T1, "Gestante de 13 semanas, CCN 70 mm, TN 3,8 mm. A conduta é:",
    ["Repetir a TN em 2 semanas", "Oferecer diagnóstico invasivo/genético e ecocardiograma fetal", "Calcular risco e só agir se > 1:100", "Nada", "Interromper"],
    1,
    ["Não.", "Correta (≥ 3,5 mm).", "Independe do risco.", "Não.", "Não."],
    "", R_T1);

  q(D1, T1, "Na medida da TN, é INCORRETO:",
    ["CCN entre 45 e 84 mm", "Posição neutra", "Todo o corpo fetal deve aparecer na tela", "Plano sagital mediano", "Discrepância de TN em MCDA pode antecipar STFF"],
    2,
    ["Correto.", "Correto.", "INCORRETO (é a resposta): só cabeça e tórax superior.", "Correto.", "Correto."],
    "Mesma lógica de 2019.", R_T1, P19);

  q(D1, T1, "Gemelar dicoriônica espontânea com CCN de 62 e 55 mm. A IG é calculada:",
    ["Pelo menor", "Pela média", "Pelo maior (62 mm)", "Cada feto com sua IG", "Pela DUM sempre"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_T1, P22);

  q(D1, T1, "Risco combinado de T21 de 1:400 no rastreamento de 1º trimestre. Pela estratégia contingencial, a conduta é:",
    ["Invasivo", "Oferecer DNA fetal livre", "Rotina", "Repetir TN", "Cariótipo dos pais"],
    1,
    ["≥ 1:100.", "Correta (1:101–1:2.500).", "< 1:2.500.", "Não.", "Não."],
    "", R_T1);

  q(D1, T1, "β-hCG livre muito baixo e PAPP-A muito baixo, com RCF precoce e onfalocele, sugerem:",
    ["T21", "T18", "Turner", "Normal", "Triploidia diândrica"],
    1,
    ["β-hCG alto.", "Correta.", "Higroma.", "Não.", "β-hCG alto."],
    "", R_T1);

  q(D1, T1, "Útero com material vesicular difuso, sem embrião, β-hCG 250.000 e cistos tecaluteínicos:",
    ["Mola parcial", "Mola completa", "Abortamento retido", "Gemelar", "Mioma degenerado"],
    1,
    ["Teria feto.", "Correta.", "Não.", "Não.", "Não."],
    "", R_T1, P22);

  /* ===== Dia 2 — morfológico ===== */
  q(D2, MOR, "Morfológico de 21 semanas: átrio de 13 mm, cisterna magna de 1 mm, frontal achatado. Próximo passo:",
    ["Repetir em 4 semanas", "Examinar a coluna em 3 planos à procura de espinha bífida aberta", "Diagnosticar Dandy-Walker", "Megacisterna", "Normal"],
    1,
    ["Não.", "Correta.", "Cisterna estaria aumentada.", "Cisterna está obliterada.", "Não."],
    "", R_MOR, P22);

  q(D2, MOR, "Feto com 4 câmaras normais e vasos da base paralelos, sem cruzamento:",
    ["Tetralogia de Fallot", "Transposição das grandes artérias", "DSAV", "Coarctação", "Normal"],
    1,
    ["Aorta cavalgando.", "Correta.", "4C anormal.", "Arco estreito.", "Não."],
    "", R_MOR, P22);

  q(D2, MOR, "Defeito paraumbilical à direita, alças livres sem membrana, mãe de 19 anos. Próximo passo:",
    ["Cariótipo obrigatório por alto risco", "Seguimento de alças e crescimento; parto em centro com cirurgia pediátrica", "Interrupção", "Nada", "RM obrigatória"],
    1,
    ["Gastrosquise não se associa a aneuploidia.", "Correta.", "Não.", "Não.", "Não."],
    "", R_MOR, P22);

  q(D2, MOR, "Onfalocele pequena contendo apenas alças, com mãos fechadas e dedos sobrepostos:",
    ["Baixo risco genético", "Alto risco de T18 — oferecer diagnóstico invasivo", "Gastrosquise", "Body stalk", "Normal"],
    1,
    ["Inverso.", "Correta.", "Tem membrana.", "Não.", "Não."],
    "", R_MOR);

  q(D2, MOR, "Feto de 22 semanas com anidrâmnio, rins não vistos, suprarrenais 'deitadas' e bexiga ausente:",
    ["ARPKD", "Agenesia renal bilateral", "VUP", "Rotura de membranas apenas", "Multicística unilateral"],
    1,
    ["Rins grandes.", "Correta.", "Megabexiga.", "Rins e bexiga vistos.", "Unilateral não dá anidrâmnio."],
    "", R_MOR, P22);

  q(D2, MOR, "Rins aumentados, hiperecogênicos, sem cistos visíveis, com oligo-hidrâmnio, em feto de 20 semanas:",
    ["Policística autossômica recessiva", "Policística dominante", "Multicística", "JUP", "Normal"],
    0,
    ["Correta.", "LA normal.", "Cistos visíveis.", "Pelve dilatada.", "Não."],
    "", R_MOR, P22);

  q(D2, MOR, "Fêmur curvo em 'fone de telefone', macrocrania e tórax estreito com 20 semanas:",
    ["Acondroplasia", "Tanatofórica tipo I", "Tanatofórica tipo II", "OI tipo I", "Normal"],
    1,
    ["Aparece tarde.", "Correta.", "Fêmur reto + trevo.", "Leve.", "Não."],
    "", R_MOR, P22);

  q(D2, MOR, "Feto com ventrículo único, tálamos fundidos e probóscide:",
    ["Agenesia do corpo caloso", "Holoprosencefalia alobar", "Hidranencefalia", "Esquizencefalia", "Dandy-Walker"],
    1,
    ["CSP ausente, ventrículos separados.", "Correta.", "Foice presente.", "Fenda.", "Fossa posterior."],
    "", R_MOR, P18);

  q(D2, MOR, "Morfológico com prega nucal de 7 mm isolada, em gestante sem rastreamento prévio:",
    ["Normal", "Marcador de RV ≈ 3,8 para T21 — aconselhar e oferecer testes", "Diagnóstico de T21", "Infecção", "Medir de novo no 3º tri"],
    1,
    ["≥ 6 mm é alterado.", "Correta.", "Não diagnostica.", "Não.", "Não."],
    "", R_MOR);

  q(D2, MOR, "Estômago à direita com coração à esquerda no morfológico sugere:",
    ["Normal", "Heterotaxia — investigar cardiopatia complexa", "Hérnia diafragmática esquerda", "Situs solitus", "Atresia de esôfago"],
    1,
    ["Não.", "Correta.", "Desviaria o coração para a direita.", "Não.", "Não."],
    "", R_MOR);

  /* ===== Dia 3 — crescimento, Doppler, PE ===== */
  q(D3, CRE, "Feto de 29 semanas, PFE no P5, IP da umbilical > P95 com diástole positiva, DV normal. Classificação e conduta:",
    ["PIG — rotina", "RCF precoce — vigilância seriada com Doppler", "RCF tardia", "Parto imediato", "Normal"],
    1,
    ["Doppler alterado.", "Correta.", "< 32 sem.", "Sem critério.", "Não."],
    "", R_CRE);

  q(D3, CRE, "Feto de 37 semanas, PFE no P20, umbilical normal, IP da ACM baixo com RCP de 0,85:",
    ["Normal", "Redistribuição (RCP < 1) — insuficiência placentária tardia; considerar parto", "Anemia", "Erro: RCP não existe a termo", "Diástole zero"],
    1,
    ["Não.", "Correta.", "Seria PSV.", "Não.", "Não."],
    "Mesmo raciocínio dos casos de 2018.", R_CRE, P18);

  q(D3, CRE, "Na RCF precoce, o achado que indica parto após corticoide desde a viabilidade é:",
    ["IP da umbilical > P95", "RCP < P5", "Onda a reversa no ducto venoso", "PFE < P10", "Uterinas alteradas"],
    2,
    ["Fase inicial.", "Redistribuição.", "Correta.", "Não.", "Não."],
    "", R_CRE);

  q(D3, CRE, "Sem critérios de Doppler, PFE no P2 com 34 semanas:",
    ["PIG", "RCF tardia (critério isolado < P3)", "Normal", "RCF precoce", "Macrossomia"],
    1,
    ["< P3 é RCF.", "Correta.", "Não.", "≥ 32 sem.", "Não."],
    "", R_CRE, P22);

  q(D3, CRE, "Uma 'relação umbílico-cerebral' de 1,2 corresponde a:",
    ["RCP de 1,2 (normal)", "RCP ≈ 0,83 (redistribuição)", "Anemia", "Diástole reversa", "Nada"],
    1,
    ["É o inverso.", "Correta.", "Não.", "Não.", "Não."],
    "Atenção ao índice usado no enunciado.", R_CRE, P18);

  q(D3, CRE, "Gestante com risco de PE pré-termo de 1:60 no 1º trimestre, com 12 semanas:",
    ["AAS 100 mg após 20 semanas", "AAS 150 mg à noite, iniciado já, até 36 semanas", "Não fazer nada", "Heparina", "Repetir o rastreamento com 20 semanas"],
    1,
    ["Dose e início inadequados.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PE);

  q(D3, CRE, "Gestante Rh negativa sensibilizada, feto de 26 semanas com PSV da ACM de 1,6 MoM:",
    ["Repetir em 4 semanas", "Cordocentese com sangue para transfusão intrauterina", "Parto imediato", "Imunoglobulina anti-D", "Nada"],
    1,
    ["Arriscado.", "Correta.", "Prematuro extremo.", "Já sensibilizada.", "Não."],
    "", R_CRE, P19);

  q(D3, CRE, "Para medir o PSV da ACM corretamente, é INCORRETO:",
    ["Ângulo próximo de 0°", "Segmento proximal da ACM", "Feto em repouso", "Comprimir a cabeça para estabilizar", "Usar o maior valor confiável de várias medidas"],
    3,
    ["Correto.", "Correto.", "Correto.", "INCORRETO (é a resposta).", "Correto."],
    "", R_CRE);

  q(D3, CRE, "Diabética mal controlada com feto de CA > P97 e cabeça no P50 com 34 semanas:",
    ["RCF", "Crescimento assimétrico por macrossomia diabética", "Erro de técnica certo", "Normal", "Hidrocefalia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_CRE);

  q(D3, CRE, "Gestante sem ultrassom prévio chega com 24 semanas; a diferença entre DUM e ultrassom é de 12 dias. Pelo ACOG:",
    ["Mudar para o ultrassom", "Manter a DUM (corte de 14 dias entre 22+0 e 27+6)", "Usar a média", "Repetir em 1 semana para decidir", "Usar o fêmur"],
    1,
    ["Não ultrapassou 14 dias.", "Correta.", "Não.", "Não.", "Não."],
    "", R_CRE);

  /* ===== Dia 4 — placenta e colo ===== */
  q(D4, PLA, "Gestante de 32 semanas, placenta posterior cuja borda está a 15 mm do OI por via transvaginal:",
    ["Placenta prévia", "Placenta de inserção baixa", "Normal", "Vasa prévia", "Acretismo"],
    1,
    ["Não cobre o OI.", "Correta (< 20 mm).", "Não.", "Não.", "Não."],
    "", R_PLA);

  q(D4, PLA, "Duas cesáreas anteriores, placenta prévia anterior com lacunas e interrupção da parede vesical:",
    ["Prévia simples", "Espectro do acretismo (suspeita de percreta)", "Descolamento", "Circunvalada", "Normal"],
    1,
    ["Há sinais.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PLA, P19);

  q(D4, PLA, "Placenta bilobada com vasos cruzando as membranas sobre o OI e Doppler com frequência de 140 bpm:",
    ["Vasa prévia", "Prévia", "Cordão prolapsado", "Varicosidade", "Normal"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_PLA);

  q(D4, PLA, "Gestante de 20 semanas sem fatores de risco, colo de 18 mm por via transvaginal. Conduta habitual:",
    ["Nada", "Progesterona vaginal", "Cerclagem obrigatória", "Repouso absoluto", "Indução"],
    1,
    ["Não.", "Correta.", "Considerar se parto pré-termo prévio.", "Sem evidência.", "Não."],
    "", R_PLA);

  q(D4, PLA, "Na cervicometria, é a técnica correta:",
    ["Via abdominal com bexiga cheia", "Via transvaginal, bexiga vazia, 3 medidas, registrar a menor", "Uma medida só", "Pressão firme do transdutor", "Medir do OE ao fundo"],
    1,
    ["Alonga o colo.", "Correta.", "Não.", "Alonga.", "Não."],
    "", R_PLA, P22);

  q(D4, PLA, "MBV de 1,8 cm com 39 semanas, membranas íntegras, Doppler normal:",
    ["Poli", "Oligo-hidrâmnio", "Normal", "Anidrâmnio", "Rotura certa"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PLA);

  q(D4, PLA, "PBF de 8/10 com zero no líquido amniótico:",
    ["Totalmente tranquilizador", "Atenção: oligo indica comprometimento crônico — avaliar e considerar parto conforme IG", "Anemia", "Óbito iminente", "Erro"],
    1,
    ["Não totalmente.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PLA);

  q(D4, PLA, "Gestante de 33 semanas com dor, hipertonia e sangramento escuro; ultrassom com placenta normal e sem hematoma:",
    ["Exclui descolamento", "Não exclui descolamento — decisão clínica", "Indica tocólise", "Alta", "RM"],
    1,
    ["Não exclui.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PLA, P18);

  q(D4, PLA, "Material ecogênico flutuante junto ao orifício interno com 22 semanas:",
    ["Cistos de Naboth", "Sludge — risco de infecção e parto pré-termo", "Eco glandular", "Colo longo", "Artefato sempre"],
    1,
    ["Estroma.", "Correta.", "Mucosa.", "Não.", "Não."],
    "", R_PLA, P19);

  q(D4, PLA, "No ultrassom intraparto, ângulo de progressão de 135° significa:",
    ["Cabeça alta", "Cabeça baixa, favorável ao parto vaginal", "Occipitoposterior", "Pélvica", "Nada"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — intrapartum (2018)");

  /* ===== Dia 5 — gemelar ===== */
  q(D5, GEM, "MCDA com 19 semanas: feto A com MBV de 9 cm e bexiga grande; feto B com MBV de 1,5 cm e bexiga visível; Doppler normal:",
    ["Quintero I", "Quintero II", "Quintero III", "TAPS", "RCF seletiva"],
    0,
    ["Correta.", "Bexiga do doador ausente.", "Doppler crítico.", "LA normal.", "Peso."],
    "", R_GEM);

  q(D5, GEM, "MCDA com LA normal, PSV ACM de 1,6 MoM no feto A e 0,9 MoM no B:",
    ["STFF", "TAPS", "TRAP", "Normal", "Óbito"],
    1,
    ["LA normal.", "Correta.", "Não.", "Não.", "Não."],
    "", R_GEM);

  q(D5, GEM, "RCF seletiva em MC com diástole zero intermitente na umbilical do menor:",
    ["Gratacós I", "Gratacós II", "Gratacós III", "STFF", "TAPS"],
    2,
    ["Positiva.", "Persistente.", "Correta.", "Não.", "Não."],
    "", R_GEM);

  q(D5, GEM, "Massa fetal amorfa sem coração, com fluxo reverso na artéria umbilical, e gêmeo normal com poli:",
    ["Teratoma", "TRAP (acárdico)", "Óbito de um gêmeo", "Mola parcial", "STFF"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_GEM);

  q(D5, GEM, "Gemelar de 12 semanas com fetos de sexos diferentes e uma massa placentária aparente:",
    ["Monocoriônica", "Dicoriônica (placentas fundidas)", "Monoamniótica", "Unidos", "Indefinido"],
    1,
    ["Sexos diferentes = dizigóticos.", "Correta.", "Não.", "Não.", "Definido."],
    "", R_GEM, P18);

  q(D5, GEM, "Óbito de um gêmeo monocoriônico com 28 semanas. A melhor avaliação do sobrevivente é:",
    ["Parto imediato obrigatório", "PSV da ACM (anemia) e neuroimagem em 2–4 semanas", "Nada", "Amniocentese", "Corticoide e alta"],
    1,
    ["Não previne a lesão.", "Correta.", "Não.", "Não.", "Não."],
    "", R_GEM);

  q(D5, GEM, "Divisão do embrião no 10º dia após a fecundação:",
    ["DCDA", "MCDA", "MCMA", "Unidos", "Dizigótico"],
    2,
    ["0–3.", "4–8.", "Correta (8–12).", "> 13.", "Não."],
    "", R_GEM, P19);

  q(D5, GEM, "Tratamento de escolha da STFF estágio II com 20 semanas:",
    ["Amniodrenagem", "Laser fetoscópico", "Parto", "Septostomia", "Nada"],
    1,
    ["Paliativa.", "Correta.", "Não.", "Não.", "Não."],
    "", R_GEM);

  q(D5, GEM, "Colo de 22 mm com 20 semanas numa gemelar dicoriônica:",
    ["Normal", "Risco aumentado de parto pré-termo (< 25 mm)", "Cerclagem obrigatória", "Irrelevante em gemelar", "Indução"],
    1,
    ["Não.", "Correta.", "Não comprovada.", "Não.", "Não."],
    "", R_GEM, P22);

  q(D5, GEM, "São complicações exclusivas da monocoriônica, EXCETO:",
    ["TRAP", "TAPS", "STFF", "Gêmeos unidos", "Pré-eclâmpsia"],
    4,
    ["Exclusiva.", "Exclusiva.", "Exclusiva.", "Exclusiva.", "Correta (é a exceção)."],
    "", R_GEM, P19);

  /* ===== Dia 6 — infecções, procedimentos, hidropsia ===== */
  q(D6, INF, "Feto com microcefalia, calcificações periventriculares, pseudocistos e intestino ecogênico:",
    ["Toxoplasmose", "CMV", "Zika", "Rubéola", "Parvovírus"],
    1,
    ["Difusas.", "Correta.", "Córtico-subcortical.", "Catarata.", "Anemia."],
    "", R_INF, P18);

  q(D6, INF, "Soroconversão de toxoplasmose com 30 semanas. É CORRETO:",
    ["Transmissão baixa e gravidade alta", "Transmissão alta e gravidade menor", "Sem risco fetal", "Gravidade igual ao 1º tri", "Interromper"],
    1,
    ["Inverso.", "Correta.", "Há risco.", "Não.", "Não."],
    "", R_INF, P18);

  q(D6, INF, "Parvovírus materno com 18 semanas; feto com ascite e PSV ACM 1,8 MoM:",
    ["Repetir em 4 semanas", "Cordocentese e transfusão intrauterina", "Parto", "Antiviral", "Amniocentese só"],
    1,
    ["Arriscado.", "Correta.", "Não.", "Não há.", "Não resolve."],
    "", R_INF);

  q(D6, INF, "Gestante com 12 semanas quer cariótipo fetal. O procedimento indicado é:",
    ["Amniocentese", "Biópsia de vilo corial", "Cordocentese", "Fetoscopia", "Nenhum"],
    1,
    ["Só ≥ 15 sem.", "Correta (≥ 11 sem).", "Não.", "Não.", "Há."],
    "", R_INF, P19);

  q(D6, INF, "Biópsia de vilo mostra mosaicismo para T13. Próximo passo:",
    ["Interromper", "Amniocentese para excluir mosaicismo confinado à placenta", "Nada", "Repetir vilo", "cfDNA e encerrar"],
    1,
    ["Prematuro.", "Correta.", "Não.", "Mesma limitação.", "Não."],
    "", R_INF);

  q(D6, INF, "Feto com ascite, derrame pleural e edema de pele de 6 mm; PSV ACM normal; taquicardia de 240 bpm:",
    ["Hidropsia imune", "Hidropsia não imune por taquiarritmia", "Normal", "Anemia", "Infecção certa"],
    1,
    ["Sem aloimunização.", "Correta.", "Não.", "ACM normal.", "Não."],
    "Tratável com antiarrítmicos.", R_INF);

  q(D6, INF, "Gestante com feto hidrópico desenvolve edema e hipertensão:",
    ["Coincidência", "Síndrome do espelho", "HELLP certo", "Nefrite", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_INF);

  q(D6, INF, "Óbito fetal há 1 semana; achado de cavalgamento dos ossos do crânio:",
    ["Robert", "Spalding", "Deuel", "Banana", "Limão"],
    1,
    ["Gás nos vasos.", "Correta.", "Couro cabeludo.", "Cerebelo.", "Frontal."],
    "", R_INF);

  q(D6, INF, "PCR para CMV no líquido amniótico coletado com 17 semanas, 2 semanas após a soroconversão, negativo:",
    ["Exclui infecção", "Pode ser falso-negativo (coletar após 20–21 sem e ≥ 6–8 sem da infecção)", "Confirma infecção", "Indica interrupção", "Dispensa ultrassom"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_INF);

  q(D6, INF, "Sobre procedimentos invasivos, assinale a INCORRETA:",
    ["Anti-D em Rh negativa não sensibilizada", "Amniocentese a partir de 15 semanas", "Vilo em qualquer IG do 1º trimestre", "Consentimento informado", "Cordocentese tem maior risco de perda"],
    2,
    ["Correta.", "Correta.", "INCORRETA (é a resposta).", "Correta.", "Correta."],
    "", R_INF, P19);

  /* ===== Dia 7 — mista ===== */
  q(D7, MIX, "Poli-hidrâmnio com 30 semanas e dupla bolha:",
    ["Atresia de esôfago", "Atresia duodenal — avaliar T21", "Agenesia renal", "VUP", "Normal"],
    1,
    ["Estômago ausente.", "Correta.", "Oligo.", "Oligo.", "Não."],
    "", R_MOR, P19);

  q(D7, MIX, "Gestante de 17 semanas com ILA 3,5 cm e MBV 1,8 cm, membranas íntegras:",
    ["Normal", "Oligo — investigar trato urinário fetal", "Investigar trato digestório", "Doppler das uterinas para PE", "Insuficiência placentária grave certa"],
    1,
    ["Não.", "Correta.", "Daria poli.", "Não é o foco.", "Menos provável."],
    "", R_PLA, P18);

  q(D7, MIX, "Primeiro trimestre com embrião de 9 semanas e cisto posterior no crânio:",
    ["Dandy-Walker", "Rombencéfalo (normal)", "Hidrocefalia", "Cisto aracnoide", "Plexo coroide"],
    1,
    ["Não nessa IG.", "Correta.", "Não.", "Não.", "Não."],
    "", R_MOR, P18);

  q(D7, MIX, "A melhor forma de diferenciar STFF de TAPS é:",
    ["Peso fetal", "Volume de líquido (oligo-poli na STFF; normal na TAPS)", "TN", "Placenta", "Sexo"],
    1,
    ["RCF seletiva.", "Correta.", "Não.", "Ajuda, mas não define.", "Não."],
    "", R_GEM);

  q(D7, MIX, "Na avaliação da placenta, a decídua de implantação é:",
    ["Capsular", "Basal", "Parietal", "Vera", "Amniótica"],
    1,
    ["Cobre o saco.", "Correta.", "Reveste o resto.", "Sinônimo de parietal.", "Não existe."],
    "", R_PLA, P19);

  q(D7, MIX, "Feto de 32 semanas, PFE no P8, umbilical com diástole zero:",
    ["PIG", "RCF; parto programado em torno de 32–34 semanas com corticoide", "Normal", "Repetir em 4 semanas", "Macrossomia"],
    1,
    ["Doppler grave.", "Correta.", "Não.", "Arriscado.", "Não."],
    "", R_CRE);

  q(D7, MIX, "Na gestação de 11 semanas, a herniação intestinal na base do cordão é:",
    ["Onfalocele", "Fisiológica (até CCN ≈ 45 mm)", "Gastrosquise", "Body stalk", "Hérnia diafragmática"],
    1,
    ["Só se persistir.", "Correta.", "Não.", "Não.", "Não."],
    "", R_MOR, P19);

  q(D7, MIX, "O parâmetro que NÃO faz parte do rastreamento combinado de PE da FMF:",
    ["PAM", "IP das uterinas", "PlGF", "Ducto venoso", "Fatores maternos"],
    3,
    ["Faz.", "Faz.", "Faz.", "Correta (não entra).", "Faz."],
    "", R_PE, P18);

  q(D7, MIX, "Artéria umbilical única isolada no morfológico:",
    ["Cariótipo obrigatório", "Procurar outras anomalias e acompanhar o crescimento; a maioria é normal", "Interromper", "Ignorar completamente", "Diagnóstico de T18"],
    1,
    ["Não, se isolada.", "Correta.", "Não.", "Seguir.", "Não."],
    "", R_MOR, P18);

  q(D7, MIX, "Sinal do lambda no 1º trimestre e duas placentas separadas indicam:",
    ["Monocoriônica", "Dicoriônica (zigosidade indefinida)", "Dizigótica certa", "Monozigótica certa", "Monoamniótica"],
    1,
    ["Não.", "Correta.", "Pode ser monozigótica (divisão precoce).", "Não.", "Não."],
    "Fecha a semana.", R_GEM, P18);
})();
