/* Título USG — semana 12 (15 a 21/02/2027): gemelar, infecções e procedimentos.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ISUOG gemelar (2016/2025), Quintero (1999), Gratacós (2007), Tollenaar (2019), ISUOG infecção (2020), ISUOG procedimentos (2016), SMFM hidropsia (2015). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-02-15", D2 = "2027-02-16", D3 = "2027-02-17", D4 = "2027-02-18", D5 = "2027-02-19", D6 = "2027-02-20", D7 = "2027-02-21";
  const GEM = "Gemelar: corionicidade e datação", TT = "STFF e TAPS", SEL = "RCF seletiva, TRAP e monoamnióticos", INF = "Infecções congênitas", PRO = "Procedimentos invasivos", HID = "Hidropsia e óbito fetal", MIX = "Revisão mista — gemelar e infecções";
  const R_GEM = "ISUOG — twin pregnancy (UOG 2016; atualização 2025)";
  const R_Q = "Quintero et al., J Perinatol 1999; ISUOG — twin pregnancy";
  const R_TAPS = "Tollenaar et al., UOG 2019 (TAPS)";
  const R_SEL = "Gratacós et al., UOG 2007; Khalil et al., Delphi sFGR (UOG 2019)";
  const R_INF = "ISUOG — congenital infection (UOG 2020;56:128-51)";
  const R_PRO = "ISUOG — invasive procedures (UOG 2016;48:256-68)";
  const R_HID = "SMFM Clinical Guideline #7 (2015) — hidropsia não imune";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s12-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — corionicidade e datação ===== */
  q(D1, GEM, "Em relação às gestações gemelares, é CORRETO:",
    ["O sinal do lambda/pico é característico das gestações dicoriônicas", "A STFF ocorre em dicoriônicas", "Duas vesículas vitelinas definem dicoriônica", "Duas placentas distintas definem dizigótica", "Uma vesícula vitelina é condição necessária para monocoriônica"],
    0,
    ["Correta.", "Exige anastomoses (monocoriônica).", "Não definem.", "Definem dicoriônica, não zigosidade.", "Não."],
    "Mesmos pontos de 2018.", R_GEM, P18);

  q(D1, GEM, "A divisão do embrião monozigótico entre o 4º e o 8º dia após a fecundação origina:",
    ["Dicoriônica diamniótica", "Monocoriônica diamniótica", "Monocoriônica monoamniótica", "Gêmeos unidos", "Dizigóticos"],
    1,
    ["0–3 dias.", "Correta.", "8–12 dias.", "> 13 dias.", "Não."],
    "A forma mais comum entre os monozigóticos.", R_GEM, P19);

  q(D1, GEM, "Sobre gestações gemelares, assinale a INCORRETA:",
    ["Classificam-se em monozigóticas e dizigóticas", "Divisão entre 4–8 dias → MCDA", "Corionicidade deve ser definida no 1º trimestre", "O sinal do lambda define gestação monocoriônica", "Têm maior risco de complicações"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): lambda = dicoriônica.", "Correta."],
    "Mesma lógica de 2019.", R_GEM, P19);

  q(D1, GEM, "Na gemelar espontânea, a idade gestacional deve ser calculada pelo:",
    ["Menor CCN", "Maior CCN", "Média dos CCN", "CCN de cada feto separadamente", "Qualquer, desde que descrito"],
    1,
    ["Arrisca não ver a RCF precoce.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito oficial de 2022.", R_GEM, P22);

  q(D1, GEM, "Na gestação gemelar por FIV, a idade gestacional deve ser calculada:",
    ["Pelo maior CCN", "Pela data da transferência embrionária", "Pela DUM", "Pelo menor CCN", "Pelo fêmur"],
    1,
    ["Espontânea.", "Correta.", "Não aplicável.", "Não.", "Não."],
    "Considerar a idade do embrião (D3/D5).", R_GEM);

  q(D1, GEM, "Quando não é possível definir a corionicidade, deve-se:",
    ["Tratar como dicoriônica", "Tratar como monocoriônica (seguimento mais intenso)", "Repetir só no 3º trimestre", "Fazer amniocentese", "Ignorar"],
    1,
    ["Arriscado.", "Correta.", "Não.", "Não.", "Não."],
    "Sexos diferentes indicam dizigótica (logo dicoriônica).", R_GEM);

  q(D1, GEM, "O seguimento ultrassonográfico da monocoriônica diamniótica não complicada é:",
    ["Mensal desde 24 semanas", "A cada 2 semanas a partir de 16 semanas", "Só no 3º trimestre", "Semanal desde 8 semanas", "Igual ao da gestação única"],
    1,
    ["Insuficiente.", "Correta.", "Não.", "Excessivo.", "Não."],
    "Rastrear STFF (MBV, bexiga) e TAPS (ACM a partir de 20 sem).", R_GEM);

  q(D1, GEM, "Na gemelar, a discordância de peso que indica encaminhamento a centro de medicina fetal é de:",
    ["≥ 5%", "≥ 10%", "≥ 25%", "≥ 50%", "Qualquer"],
    2,
    ["Não.", "Não.", "Correta.", "Muito tardio.", "Não."],
    "Discordância = (maior − menor)/maior.", R_GEM);

  q(D1, GEM, "Imagem de gemelar inicial com dois sacos separados por membrana espessa que forma uma projeção triangular de córion entre as camadas: a classificação é:",
    ["Monocoriônica monoamniótica", "Dicoriônica diamniótica", "Monocoriônica diamniótica", "Dicoriônica monoamniótica", "Gemelaridade imperfeita"],
    1,
    ["Sem membrana.", "Correta (lambda).", "Seria T.", "Não existe.", "Unidos."],
    "Caso semelhante a 2019 (imagem) — confira o gabarito oficial.", R_GEM, P19);

  q(D1, GEM, "Gêmeos de sexos diferentes são:",
    ["Monocoriônicos", "Dizigóticos e, portanto, dicoriônicos", "Monozigóticos", "Monoamnióticos", "Unidos"],
    1,
    ["Não.", "Correta (salvo raríssimas exceções).", "Não.", "Não.", "Não."],
    "Útil quando a corionicidade não foi definida cedo.", R_GEM);

  /* ===== Dia 2 — STFF e TAPS ===== */
  q(D2, TT, "Critério diagnóstico da STFF:",
    ["Discordância de peso ≥ 25%", "Receptor com MBV ≥ 8 cm e doador com MBV ≤ 2 cm, em monocoriônica", "PSV da ACM discordante", "Diástole zero em um feto", "Dicoriônica com poli"],
    1,
    ["Isso é RCF seletiva.", "Correta.", "TAPS.", "Não.", "Exige monocoriônica."],
    "Sequência oligo-poli.", R_Q);

  q(D2, TT, "Na STFF, o estágio II de Quintero caracteriza-se por:",
    ["Hidropsia", "Bexiga do doador não visível", "Óbito", "Doppler crítico", "Apenas oligo-poli"],
    1,
    ["IV.", "Correta.", "V.", "III.", "I."],
    "A partir do II, laser é o tratamento de escolha.", R_Q);

  q(D2, TT, "O tratamento de escolha da STFF entre 16 e 26 semanas é:",
    ["Amniodrenagem seriada", "Laser fetoscópico das anastomoses", "Parto imediato", "Indometacina", "Septostomia"],
    1,
    ["Paliativa.", "Correta.", "Prematuridade extrema.", "Não.", "Abandonada."],
    "Técnica de Solomon reduz TAPS residual.", R_Q);

  q(D2, TT, "TAPS diferencia-se da STFF por:",
    ["Oligo-poli", "Líquido amniótico normal com grande discordância de hemoglobina", "Ocorrer em dicoriônicas", "Bexiga ausente", "Ser sempre letal"],
    1,
    ["STFF.", "Correta.", "Monocoriônica.", "STFF.", "Não."],
    "Anastomoses minúsculas.", R_TAPS);

  q(D2, TT, "No diagnóstico de TAPS, o parâmetro usado é:",
    ["IP da umbilical", "PSV da artéria cerebral média dos dois fetos", "MBV", "Ducto venoso", "TN"],
    1,
    ["Não.", "Correta.", "STFF.", "Não.", "Não."],
    "Doador > 1,5 MoM e receptor < 1,0 MoM, ou Δ ≥ 0,5 MoM.", R_TAPS);

  q(D2, TT, "Após laser para STFF, uma complicação que justifica medir o PSV da ACM no seguimento é:",
    ["Mola", "TAPS pós-laser", "Placenta prévia", "Pré-eclâmpsia", "Macrossomia"],
    1,
    ["Não.", "Correta (até ≈ 15%).", "Não.", "Não.", "Não."],
    "Anastomoses residuais.", R_TAPS);

  q(D2, TT, "Na MCDA de 13 semanas, uma discrepância acentuada da TN entre os fetos pode indicar:",
    ["Dizigosidade", "Risco aumentado de STFF", "Erro de datação apenas", "Mola", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Tem significado."],
    "2019 cobrou como correta.", R_Q, P19);

  q(D2, TT, "No feto policitêmico da TAPS, pode-se ver:",
    ["Placenta espessa hiperecogênica", "Fígado em 'céu estrelado'", "Hidropsia por anemia", "PSV da ACM > 1,5 MoM", "Bexiga ausente"],
    1,
    ["Do anêmico.", "Correta.", "Anêmico.", "Anêmico.", "STFF."],
    "Placenta do anêmico é espessa e brilhante.", R_TAPS);

  q(D2, TT, "Na STFF, o feto receptor tende a apresentar:",
    ["Oligo e bexiga vazia", "Poli-hidrâmnio, bexiga grande e sobrecarga cardíaca", "Anemia", "RCF grave sempre", "Nenhuma alteração"],
    1,
    ["Doador.", "Correta.", "Não típico.", "Doador.", "Não."],
    "Pode evoluir para hidropsia.", R_Q);

  q(D2, TT, "Sobre STFF, é CORRETO:",
    ["Ocorre em ≈ 10–15% das MCDA", "Ocorre em 50% das dicoriônicas", "Não tem tratamento", "Só aparece após 30 semanas", "Diagnóstico pelo peso"],
    0,
    ["Correta.", "Não ocorre em DC.", "Laser.", "Típica de 16–26 sem.", "Pelo líquido."],
    "", R_Q);

  /* ===== Dia 3 — RCF seletiva, TRAP, MCMA ===== */
  q(D3, SEL, "Na RCF seletiva monocoriônica, o tipo III de Gratacós caracteriza-se por:",
    ["Diástole positiva", "Diástole zero/reversa persistente", "Diástole zero/reversa intermitente", "Óbito de ambos", "Poli no receptor"],
    2,
    ["Tipo I.", "Tipo II.", "Correta.", "Não.", "STFF."],
    "Risco de óbito súbito; anastomose arterioarterial grande.", R_SEL);

  q(D3, SEL, "O tipo de RCF seletiva com melhor prognóstico é:",
    ["I", "II", "III", "Todos iguais", "Nenhum"],
    0,
    ["Correta.", "Deterioração previsível.", "Imprevisível.", "Não.", "Não."],
    "", R_SEL);

  q(D3, SEL, "No TRAP, o Doppler da artéria umbilical do feto acárdico mostra:",
    ["Fluxo normal", "Fluxo reverso (entrando no acárdico)", "Diástole zero", "Ausência de fluxo sempre", "Aliasing"],
    1,
    ["Não.", "Correta.", "Não.", "Há fluxo (perfusão reversa).", "Não."],
    "Perfusão pelo gêmeo bomba.", R_SEL);

  q(D3, SEL, "No TRAP, o feto em risco de insuficiência cardíaca é:",
    ["O acárdico", "O gêmeo bomba", "Nenhum", "Ambos igualmente", "A mãe"],
    1,
    ["Não tem coração funcional.", "Correta.", "Não.", "Não.", "Não."],
    "Tratamento: radiofrequência/laser no cordão do acárdico.", R_SEL);

  q(D3, SEL, "Na monocoriônica monoamniótica, o achado praticamente universal é:",
    ["STFF", "Entrelaçamento de cordões", "TRAP", "Gêmeos unidos", "Dicorionicidade"],
    1,
    ["Menos comum.", "Correta.", "Raro.", "Não.", "Não."],
    "Doppler com duas frequências na mesma amostra.", R_GEM);

  q(D3, SEL, "Após óbito de um gêmeo monocoriônico, o principal risco para o sobrevivente é:",
    ["Mola", "Óbito e lesão neurológica por exsanguinação aguda para o feto morto", "Nenhum", "Macrossomia", "Infecção materna obrigatória"],
    1,
    ["Não.", "Correta.", "Há.", "Não.", "Não."],
    "≈ 15% óbito; ≈ 25% lesão neurológica.", R_SEL);

  q(D3, SEL, "Após óbito de um gêmeo monocoriônico com 30 semanas, o parto imediato:",
    ["Previne a lesão cerebral do sobrevivente", "Não previne, pois a lesão ocorre no momento do óbito", "É sempre indicado", "É contraindicado sempre", "Previne o óbito"],
    1,
    ["Não.", "Correta.", "Individualizar.", "Não.", "Não."],
    "Avaliar ACM (anemia) e neuroimagem.", R_SEL);

  q(D3, SEL, "São complicações exclusivas de gemelares monocoriônicas, EXCETO:",
    ["Gêmeos unidos", "STFF", "TAPS", "TRAP", "Síndrome da banda amniótica"],
    4,
    ["Exclusiva.", "Exclusiva.", "Exclusiva.", "Exclusiva.", "Correta (é a exceção)."],
    "Gabarito de 2019.", R_GEM, P19);

  q(D3, SEL, "Gêmeos unidos resultam de divisão:",
    ["Até 3 dias", "4–8 dias", "8–12 dias", "Após o 13º dia", "Dizigótica"],
    3,
    ["DCDA.", "MCDA.", "MCMA.", "Correta.", "Não."],
    "Toracópagos são os mais comuns.", R_GEM);

  q(D3, SEL, "Pelo Delphi, é critério isolado de RCF seletiva monocoriônica:",
    ["Discordância de 10%", "PFE de um feto < P3", "IP da umbilical > P50", "Poli no maior", "LA normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Ou ≥ 2: PFE < P10, discordância ≥ 25%, IP umbilical do menor > P95.", R_SEL);

  /* ===== Dia 4 — infecções ===== */
  q(D4, INF, "A infecção congênita mais comum é:",
    ["Toxoplasmose", "Citomegalovírus", "Rubéola", "Zika", "Sífilis"],
    1,
    ["Menos comum.", "Correta.", "Rara com vacinação.", "Surtos.", "Não."],
    "", R_INF);

  q(D4, INF, "Em relação às infecções congênitas, assinale a CORRETA:",
    ["As calcificações relacionadas às infecções são mais frequentemente periventriculares", "Calcificação hepática grosseira e isolada é sinal importante de infecção", "A hidropsia decorre apenas de lesão cardíaca", "A transmissão da toxo é maior no 1º trimestre", "CMV raramente leva a RCF"],
    0,
    ["Correta (padrão do CMV).", "Em geral benigna/vascular.", "Também anemia, hepatite.", "Maior no 3º.", "RCF é comum."],
    "Mesmos pontos de 2018.", R_INF, P18);

  q(D4, INF, "Na toxoplasmose congênita:",
    ["Transmissão diminui com a IG", "Transmissão aumenta com a IG, mas a gravidade é maior na infecção precoce", "Gravidade igual em qualquer IG", "Não há achados ultrassonográficos", "As calcificações são só periventriculares"],
    1,
    ["Inverso.", "Correta.", "Não.", "Há.", "Difusas."],
    "≈ 15% / 30% / 60%.", R_INF);

  q(D4, INF, "Microcefalia grave, calcificações na junção córtico-subcortical e colapso do crânio com sobreposição de suturas sugerem:",
    ["Toxoplasmose", "Zika", "Parvovírus", "Rubéola", "Sífilis"],
    1,
    ["Calcificações difusas.", "Correta.", "Anemia/hidropsia.", "Catarata/cardiopatia.", "Hepatomegalia."],
    "Artrogripose também.", R_INF);

  q(D4, INF, "Gestante com infecção por parvovírus B19 com 16 semanas. O seguimento fetal recomendado é:",
    ["Ultrassom no 3º tri", "PSV da ACM semanal por 8–12 semanas", "Amniocentese imediata", "Nada", "Interrupção"],
    1,
    ["Tarde.", "Correta.", "Não é o seguimento padrão.", "Não.", "Não."],
    "Transfusão intrauterina se anemia.", R_INF);

  q(D4, INF, "A amniocentese para diagnóstico de infecção fetal (PCR) deve ser feita:",
    ["Logo após a soroconversão", "Após 20–21 semanas e ≥ 6–8 semanas após a infecção materna", "Com 12 semanas", "Só após 32 semanas", "Não serve"],
    1,
    ["Falso-negativo.", "Correta.", "Cedo.", "Desnecessário esperar.", "Serve."],
    "Excreção renal fetal leva tempo.", R_INF);

  q(D4, INF, "Achado extracraniano frequente no CMV congênito:",
    ["Polidactilia", "Intestino hiperecogênico, hepatomegalia e RCF", "Fenda labial", "Pé torto isolado", "Onfalocele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Também ascite e placentomegalia.", R_INF);

  q(D4, INF, "Sobre ultrassom e infecção congênita, é CORRETO:",
    ["Ultrassom normal exclui infecção", "Ultrassom normal não exclui; a sensibilidade é limitada", "Calcificações são sempre visíveis no 1º tri", "RM não tem papel", "Basta um exame"],
    1,
    ["Não.", "Correta.", "Não.", "Tem (3º tri).", "Seguimento seriado."],
    "Repetir a cada 2–4 semanas.", R_INF);

  q(D4, INF, "Catarata e cardiopatia (canal arterial, estenose pulmonar) sugerem:",
    ["CMV", "Rubéola congênita", "Toxo", "Varicela", "Zika"],
    1,
    ["Não típico.", "Correta.", "Não.", "Membros/cicatrizes.", "Não."],
    "", R_INF);

  q(D4, INF, "Na CMV primária materna no 1º trimestre, a medida com evidência para reduzir a transmissão é:",
    ["Espiramicina", "Valaciclovir em dose alta", "Penicilina", "Corticoide", "Nada"],
    1,
    ["Toxo.", "Correta.", "Sífilis.", "Não.", "Há."],
    "", R_INF);

  /* ===== Dia 5 — procedimentos ===== */
  q(D5, PRO, "Sobre procedimentos invasivos, assinale a INCORRETA:",
    ["A biópsia de vilo pode ser feita em qualquer IG do 1º trimestre", "A amniocentese é feita no 2º trimestre", "Anti-D para Rh negativas", "Risco de perda de ≈ 0,2–1%", "Termo de consentimento"],
    0,
    ["INCORRETA (é a resposta): só a partir de ≈ 11 semanas.", "Correta.", "Correta.", "Correta.", "Correta."],
    "Mesma lógica de 2019.", R_PRO, P19);

  q(D5, PRO, "A biópsia de vilo antes de 10 semanas associa-se a:",
    ["Pé torto", "Defeitos de redução de membros", "Mola", "Polidrâmnio", "Nada"],
    1,
    ["Amnio precoce.", "Correta.", "Não.", "Não.", "Há."],
    "Por isso ≥ 11 semanas.", R_PRO);

  q(D5, PRO, "A amniocentese deve ser feita a partir de:",
    ["10 semanas", "12 semanas", "15 semanas", "28 semanas", "Qualquer IG"],
    2,
    ["Não.", "Precoce: mais perdas e pé torto.", "Correta.", "Pode, mas não é o início.", "Não."],
    "", R_PRO);

  q(D5, PRO, "O mosaicismo confinado à placenta é uma limitação de:",
    ["Amniocentese", "Biópsia de vilo corial", "Cordocentese", "cfDNA apenas", "Ultrassom"],
    1,
    ["Menos.", "Correta (≈ 1%).", "Não.", "Também afeta o cfDNA, mas a questão pede o procedimento.", "Não."],
    "Pode exigir amniocentese confirmatória.", R_PRO);

  q(D5, PRO, "O procedimento usado para medir a hemoglobina fetal e transfundir é:",
    ["Amniocentese", "Biópsia de vilo", "Cordocentese", "Fetoscopia", "Amnioinfusão"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Inserção placentária do cordão ou veia intra-hepática.", R_PRO);

  q(D5, PRO, "O procedimento com maior risco de perda gestacional atribuível é:",
    ["Amniocentese", "Biópsia de vilo", "Cordocentese", "Ultrassom transvaginal", "cfDNA"],
    2,
    ["≈ 0,1–0,3%.", "≈ 0,2%.", "Correta (≈ 1–2%).", "Nenhum.", "Nenhum."],
    "", R_PRO);

  q(D5, PRO, "Gestante Rh negativa, não sensibilizada, submetida a amniocentese deve:",
    ["Não receber nada", "Receber imunoglobulina anti-D", "Fazer cordocentese", "Receber corticoide", "Repetir o procedimento"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D5, PRO, "Em gestante com HIV, antes de amniocentese, deve-se:",
    ["Contraindicar sempre", "Avaliar a carga viral (idealmente indetectável) e evitar atravessar a placenta", "Fazer biópsia de vilo", "Ignorar", "Usar agulha grossa"],
    1,
    ["Não absoluto.", "Correta.", "Mais invasivo.", "Não.", "Não."],
    "", R_PRO);

  q(D5, PRO, "Após uma amniocentese, deve-se:",
    ["Dar alta sem avaliar", "Confirmar BCF e orientar sinais de alarme", "Repouso absoluto de 1 semana", "Antibiótico de rotina", "Repetir no dia seguinte"],
    1,
    ["Não.", "Correta.", "Sem evidência.", "Não.", "Não."],
    "", R_PRO);

  q(D5, PRO, "Na gemelar, antes de procedimento invasivo, é essencial:",
    ["Puncionar ao acaso", "Mapear e rotular cada saco e placenta", "Fazer só em um feto", "Esperar o 3º tri", "Não há diferença"],
    1,
    ["Não.", "Correta.", "Depende.", "Não.", "Há."],
    "Evita amostrar o mesmo saco duas vezes.", R_PRO);

  /* ===== Dia 6 — hidropsia e óbito ===== */
  q(D6, HID, "Hidropsia fetal é definida por:",
    ["Ascite isolada", "Líquido em ≥ 2 compartimentos (ascite, pleura, pericárdio, edema de pele ≥ 5 mm)", "Poli isolado", "Edema de 2 mm", "Derrame pericárdico de 1 mm"],
    1,
    ["Um compartimento só.", "Correta.", "Não.", "Pele ≥ 5 mm.", "Pode ser fisiológico."],
    "", R_HID);

  q(D6, HID, "A maioria dos casos atuais de hidropsia é:",
    ["Imune", "Não imune (≈ 90%)", "Por diabetes", "Por macrossomia", "Por pré-eclâmpsia"],
    1,
    ["Rara hoje.", "Correta.", "Não.", "Não.", "Não."],
    "", R_HID);

  q(D6, HID, "A causa mais frequente de hidropsia não imune é:",
    ["Cardiovascular", "Renal", "Diabetes", "Macrossomia", "Placenta prévia"],
    0,
    ["Correta (≈ 20%).", "Não.", "Não.", "Não.", "Não."],
    "Inclui arritmias.", R_HID);

  q(D6, HID, "Na investigação de hidropsia, o exame que avalia anemia é:",
    ["IP da umbilical", "PSV da ACM", "MBV", "TN", "Ducto venoso"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_HID);

  q(D6, HID, "Gestante com feto hidrópico desenvolve edema, hipertensão e proteinúria. Trata-se de:",
    ["Eclâmpsia isolada", "Síndrome do espelho (Ballantyne)", "Síndrome nefrótica", "HELLP", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_HID);

  q(D6, HID, "Higroma cístico septado com hidropsia no 1º trimestre sugere principalmente:",
    ["T21", "Turner (45,X)", "Normalidade", "Mola", "TRAP"],
    1,
    ["Possível, mas o clássico é Turner.", "Correta.", "Não.", "Não.", "Não."],
    "", R_HID);

  q(D6, HID, "O sinal de Spalding no óbito fetal é:",
    ["Gás nos vasos", "Cavalgamento dos ossos do crânio", "Edema do couro cabeludo", "Hiperflexão da coluna", "Bradicardia"],
    1,
    ["Robert.", "Correta.", "Deuel.", "Outro sinal tardio.", "Feto vivo."],
    "Aparece após alguns dias.", R_HID);

  q(D6, HID, "Sinal de Robert:",
    ["Gás nos grandes vasos fetais", "Cavalgamento das suturas", "Halo no couro cabeludo", "Ausência de movimentos", "Poli"],
    0,
    ["Correta.", "Spalding.", "Deuel.", "Inespecífico.", "Não."],
    "", R_HID);

  q(D6, HID, "Para confirmar óbito fetal, deve-se:",
    ["Usar só Doppler da umbilical", "Documentar ausência de atividade cardíaca (inclusive com color), observando por alguns minutos", "Esperar o sinal de Spalding", "Fazer RM", "Usar só a CTG"],
    1,
    ["Insuficiente.", "Correta.", "Tardio.", "Não.", "Não."],
    "", R_HID);

  q(D6, HID, "Taquicardia supraventricular fetal sustentada pode causar:",
    ["Macrossomia", "Hidropsia por insuficiência cardíaca", "Mola", "Oligo", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Tratável com antiarrítmicos transplacentários.", R_HID);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "MCDA de 20 semanas: um feto com MBV de 10 cm e bexiga grande; o outro com MBV de 1 cm e bexiga não visível. Estágio de Quintero:",
    ["I", "II", "III", "IV", "Não é STFF"],
    1,
    ["Bexiga do doador visível no I.", "Correta.", "Exige Doppler crítico.", "Hidropsia.", "É STFF."],
    "", R_Q);

  q(D7, MIX, "MCDA com LA normal nos dois sacos e PSV da ACM de 1,7 MoM em um e 0,8 MoM no outro:",
    ["STFF", "TAPS", "TRAP", "RCF seletiva", "Normal"],
    1,
    ["LA normal.", "Correta.", "Não.", "Não.", "Não."],
    "", R_TAPS);

  q(D7, MIX, "Feto com ventriculomegalia, calcificações periventriculares e intestino ecogênico, com RCF:",
    ["Toxoplasmose", "CMV", "Zika", "Parvovírus", "T21"],
    1,
    ["Calcificações difusas.", "Correta.", "Microcefalia grave.", "Anemia.", "Não."],
    "", R_INF);

  q(D7, MIX, "A dicoriônica não complicada deve ser seguida:",
    ["A cada 2 semanas desde 16", "A cada 4 semanas desde 20", "Semanal", "Só no 3º tri", "Como MC"],
    1,
    ["MC.", "Correta.", "Excessivo.", "Pouco.", "Não."],
    "", R_GEM);

  q(D7, MIX, "Feto anêmico por aloimunização anti-Kell tem anemia por:",
    ["Só hemólise", "Hemólise e supressão da eritropoese", "Sangramento", "Infecção", "Erro de exame"],
    1,
    ["Não só.", "Correta.", "Não.", "Não.", "Não."],
    "Revisão da semana 10.", R_HID);

  q(D7, MIX, "Gemelar com 12 semanas, placenta única e nenhuma membrana interfetal em vários cortes, com fetos separados:",
    ["DCDA", "MCDA", "MCMA", "Dicoriônica monoamniótica", "Gêmeos unidos"],
    2,
    ["Teria lambda.", "Teria membrana fina (T).", "Correta.", "Não existe.", "Os fetos estão separados."],
    "Confirmar com entrelaçamento de cordões ao Doppler.", R_GEM);

  q(D7, MIX, "Indicação de cordocentese:",
    ["Rastreamento de T21", "Suspeita de anemia fetal grave com necessidade de transfusão", "Datação", "Sexagem", "PE"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D7, MIX, "Na varicela materna antes de 20 semanas, o feto pode apresentar:",
    ["Hipoplasia de membros e cicatrizes cutâneas", "Catarata isolada", "Macrossomia", "Polidactilia", "Nada"],
    0,
    ["Correta.", "Rubéola.", "Não.", "Não.", "Pode."],
    "", R_INF);

  q(D7, MIX, "Feto de 24 semanas com ascite, derrame pericárdico e PSV da ACM de 1,8 MoM. A conduta é:",
    ["Repetir em 4 semanas", "Cordocentese com sangue preparado para transfusão intrauterina", "Parto imediato", "Amniocentese só", "Nada"],
    1,
    ["Risco de óbito.", "Correta.", "Prematuro extremo.", "Não resolve.", "Não."],
    "", R_HID);

  q(D7, MIX, "Sobre gêmeos, assinale a CORRETA:",
    ["Monozigóticos são sempre monocoriônicos", "Dizigóticos são sempre dicoriônicos", "A zigosidade define-se pelo ultrassom", "Duas vesículas = dizigótico", "Lambda = monozigótico"],
    1,
    ["Até 1/3 são DC.", "Correta.", "Só se sexos diferentes ou MC.", "Não.", "Não."],
    "Fecha a semana.", R_GEM);
})();
