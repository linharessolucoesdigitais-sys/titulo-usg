/* Título USG — semana 15 (08 a 14/03/2027): Mama 3 — implantes, procedimentos; revisão de física e Doppler.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ACR BI-RADS 5ª ed.; FDA (BIA-ALCL); ACR Practice Parameter (procedimentos); Kremkau (física). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-03-08", D2 = "2027-03-09", D3 = "2027-03-10", D4 = "2027-03-11", D5 = "2027-03-12", D6 = "2027-03-13", D7 = "2027-03-14";
  const IMP = "Implantes mamários", EME = "Emergências e trauma mamário", PRO = "Procedimentos na mama", DES = "Casos desafiadores de mama", REM = "Revisão de mama", FIS = "Revisão de física e Doppler", MIX = "Revisão mista — mama 3 e física";
  const R_BR = "ACR BI-RADS Atlas, 5ª ed. (2013)";
  const R_ALCL = "FDA — breast implants / BIA-ALCL (2019–2023)";
  const R_PRO = "ACR Practice Parameter — US-guided breast interventions";
  const R_FIS = "Kremkau — Sonography principles and instruments";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s15-" + String(++n).padStart(3, "0"), dia, area: dia === D6 ? "fis" : "mama", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — implantes ===== */
  q(D1, IMP, "O sinal do 'degrau de escada' (stepladder) ao ultrassom indica:",
    ["Implante íntegro", "Rotura intracapsular", "Rotura extracapsular", "Contratura capsular", "Seroma"],
    1,
    ["Não.", "Correta.", "Tempestade de neve.", "Clínico.", "Líquido."],
    "Equivale ao linguine da RM.", R_BR);

  q(D1, IMP, "Padrão em 'tempestade de neve' no parênquima ou em linfonodo axilar de paciente com implante sugere:",
    ["Rotura intracapsular", "Silicone livre (rotura extracapsular/siliconoma)", "Linfoma", "Necrose gordurosa", "Implante íntegro"],
    1,
    ["Contido.", "Correta.", "Não.", "Não típico.", "Não."],
    "", R_BR);

  q(D1, IMP, "O método mais sensível para rotura de implante de silicone é:",
    ["Mamografia", "Ultrassom", "RM sem contraste", "Tomografia", "Exame clínico"],
    2,
    ["Limitada para intracapsular.", "Bom, menos sensível.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D1, IMP, "Dobras radiais no implante são:",
    ["Sinal de rotura", "Achado normal (pregas do envelope que chegam à periferia)", "Sinal de ALCL", "Calcificação", "Seroma"],
    1,
    ["Não confundir com stepladder.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, IMP, "Mulher com implante texturizado há 9 anos desenvolve aumento unilateral súbito com seroma periprotético. A conduta é:",
    ["Tranquilizar", "Punção guiada do líquido para citologia, CD30 e citometria (excluir BIA-ALCL)", "Troca imediata sem exame", "Antibiótico", "Mamografia apenas"],
    1,
    ["Não.", "Correta.", "Sem diagnóstico.", "Não.", "Insuficiente."],
    "", R_ALCL);

  q(D1, IMP, "O BIA-ALCL associa-se principalmente a implantes:",
    ["Lisos de soro", "Texturizados", "De polipropileno", "Sem relação", "Apenas retromusculares"],
    1,
    ["Raros.", "Correta.", "Não.", "Há relação.", "Não."],
    "", R_ALCL);

  q(D1, IMP, "A rotura de implante de soro:",
    ["É silenciosa e só a RM detecta", "Manifesta-se por esvaziamento clinicamente evidente", "Gera tempestade de neve", "Gera linguine", "É impossível"],
    1,
    ["Não.", "Correta.", "Silicone.", "Silicone.", "Não."],
    "", R_BR);

  q(D1, IMP, "A contratura capsular é diagnosticada principalmente:",
    ["Pelo Doppler", "Clinicamente (classificação de Baker)", "Pela elastografia", "Pela biópsia", "Pela mamografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, IMP, "Implante em posição retromuscular situa-se:",
    ["Entre pele e gordura", "Atrás do músculo peitoral maior", "No parênquima", "Na axila", "Na parede costal"],
    1,
    ["Não.", "Correta.", "Retroglandular fica atrás da glândula, à frente do músculo.", "Não.", "Não."],
    "", R_BR);

  q(D1, IMP, "Paciente com injeção de silicone livre na mama: o exame fica limitado ao ultrassom por:",
    ["Reforço posterior", "Sombra suja difusa dos siliconomas", "Ausência de tecido", "Calcificações", "Falta de gel"],
    1,
    ["Não.", "Correta — RM é preferida.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 2 — emergências e trauma ===== */
  q(D2, EME, "Massa com cisto oleoso e calcificação em casca de ovo após trauma mamário:",
    ["Carcinoma", "Necrose gordurosa", "Fibroadenoma", "Papiloma", "Filoides"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "Sobre a necrose gordurosa, é CORRETO:",
    ["Tem aspecto sempre típico ao ultrassom", "Tem aspecto variável e pode imitar carcinoma", "Nunca ocorre após radioterapia", "É maligna", "Não aparece na mamografia"],
    1,
    ["Variável.", "Correta.", "Ocorre.", "Não.", "Aparece (típica)."],
    "", R_BR);

  q(D2, EME, "Faixa de hematoma/necrose gordurosa na mama em diagonal após acidente de carro sugere:",
    ["Carcinoma", "Lesão do cinto de segurança", "Mastite", "Mondor", "Implante"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "Cordão palpável subcutâneo, tubular, não compressível, sem fluxo, no quadrante superior externo:",
    ["Ducto dilatado", "Doença de Mondor (tromboflebite superficial)", "Linfonodo", "Carcinoma", "Cisto"],
    1,
    ["Teria conteúdo e conexão com mamilo.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "Hematoma mamário pós-biópsia em expansão: o Doppler é útil para:",
    ["Medir dureza", "Procurar sangramento ativo", "Avaliar receptores", "Ver calcificações", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D2, EME, "Coleção anecoica no leito cirúrgico 2 semanas após setorectomia, assintomática:",
    ["Recidiva", "Seroma pós-operatório — observar", "Abscesso obrigatório", "Carcinoma", "Implante roto"],
    1,
    ["Não.", "Correta.", "Sem sinais.", "Não.", "Não."],
    "Aspirar se sintomático.", R_BR);

  q(D2, EME, "Na mama operada, uma lesão no leito cirúrgico que diminui em exames seriados favorece:",
    ["Recidiva", "Alteração pós-cirúrgica/necrose gordurosa", "Metástase", "Linfoma", "Filoides"],
    1,
    ["Recidiva cresce.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "O hematoma agudo mamário costuma ser:",
    ["Anecoico puro", "Ecogênico/heterogêneo, tornando-se líquido com o tempo", "Calcificado", "Com sombra", "Com fluxo central"],
    1,
    ["Mais tarde.", "Correta.", "Tardiamente.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "Em puérpera com mama dolorosa, febre e área flutuante, a emergência a excluir ao ultrassom é:",
    ["Fibroadenoma", "Abscesso", "Lipoma", "Hamartoma", "Cisto oleoso"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, EME, "Na suspeita de necrose gordurosa versus recidiva com dúvida persistente, o próximo passo é:",
    ["Alta", "Biópsia ou RM", "Repetir em 5 anos", "Nada", "Mastectomia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 3 — procedimentos ===== */
  q(D3, PRO, "O procedimento padrão para diagnóstico histológico de massa BI-RADS 4/5 visível ao ultrassom é:",
    ["PAAF", "Core biopsy guiada por ultrassom", "Biópsia cirúrgica aberta sempre", "Punção esvaziadora", "Mamografia"],
    1,
    ["Só citologia.", "Correta.", "Não é primeira escolha.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Na core biopsy, a agulha deve ser posicionada:",
    ["Perpendicular à parede torácica", "Paralela à parede torácica", "Em direção à pleura", "Em qualquer direção", "Pelo mamilo"],
    1,
    ["Risco de pneumotórax.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "A complicação mais comum da biópsia mamária percutânea é:",
    ["Pneumotórax", "Hematoma", "Disseminação tumoral", "Infecção grave", "Óbito"],
    1,
    ["Raro.", "Correta.", "Rara.", "Rara.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Antes da quimioterapia neoadjuvante, deve-se:",
    ["Nada", "Colocar clipe na lesão (e no linfonodo positivo)", "Retirar o implante", "Fazer PAAF de rotina", "Repetir mamografia"],
    1,
    ["Não.", "Correta — a lesão pode desaparecer.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "A PAAF é especialmente útil para:",
    ["Microcalcificações", "Esvaziar cisto sintomático e avaliar linfonodo axilar", "Receptores hormonais", "Grau histológico", "Diferenciar in situ de invasivo"],
    1,
    ["Não.", "Correta.", "Core.", "Core.", "Core."],
    "", R_PRO);

  q(D3, PRO, "Após aspiração de cisto, permanece massa residual. A conduta é:",
    ["Alta", "Biópsia da massa residual", "Repetir em 2 anos", "Nada", "Antibiótico"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Biópsia assistida a vácuo é indicada principalmente para:",
    ["Cistos simples", "Lesões pequenas, calcificações e exérese de lesões benignas", "Abscessos", "Linfonodos", "Implantes"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Documentar a agulha atravessando a lesão após o disparo serve para:",
    ["Estética", "Comprovar a amostragem adequada da lesão", "Medir a lesão", "Avaliar fluxo", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Localização pré-operatória de lesão não palpável pode ser feita com:",
    ["Fio-guia, semente radioativa/magnética ou ROLL", "Só palpação", "PAAF", "Elastografia", "Doppler"],
    0,
    ["Correta.", "Não palpável.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D3, PRO, "Resultado benigno concordante em core de lesão BI-RADS 4A. A conduta habitual é:",
    ["Cirurgia", "Seguimento por imagem (ex.: 6–12 meses)", "Quimioterapia", "Repetir biópsia sempre", "Alta definitiva sem controle"],
    1,
    ["Não.", "Correta.", "Não.", "Não se concordante.", "Ainda se acompanha."],
    "", R_PRO);

  /* ===== Dia 4 — casos desafiadores ===== */
  q(D4, DES, "Massa encapsulada contendo gordura e tecido fibroglandular ('mama dentro da mama'):",
    ["Lipoma", "Hamartoma", "Fibroadenoma", "Carcinoma", "Galactocele"],
    1,
    ["Só gordura.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Diabética tipo 1 de longa data com área muito hipoecoica, dura e com sombra intensa, simulando carcinoma:",
    ["Lipoma", "Mastopatia diabética", "Cisto", "Hamartoma", "Galactocele"],
    1,
    ["Não.", "Correta — mas costuma exigir biópsia.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Lesão na derme com trajeto até a pele, de aspecto em camadas:",
    ["Carcinoma", "Cisto de inclusão epidérmica/sebáceo (massa na pele) — BI-RADS 2", "Linfonodo", "Abscesso profundo", "Papiloma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Área hipoecoica espiculada com sombra no local de cirurgia prévia, ligada à pele e estável há 2 anos:",
    ["BI-RADS 5", "Cicatriz cirúrgica — BI-RADS 2", "BI-RADS 4C", "BI-RADS 6", "BI-RADS 0"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Focos de carcinoma em quadrantes diferentes da mesma mama:",
    ["Multifocal", "Multicêntrico", "Bilateral", "Metastático", "Inflamatório"],
    1,
    ["Mesmo quadrante.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Massa oval circunscrita hipoecoica que na core mostra hiperplasia estromal pseudoangiomatosa:",
    ["Maligna", "PASH — benigna", "Angiossarcoma", "Filoides maligno", "Linfoma"],
    1,
    ["Não.", "Correta.", "Não confundir.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Tecido mamário acessório axilar:",
    ["Nunca adoece", "Tem o mesmo aspecto do parênquima e pode ter as mesmas doenças", "É sempre maligno", "É linfonodo", "Não aparece ao ultrassom"],
    1,
    ["Pode adoecer.", "Correta.", "Não.", "Não.", "Aparece."],
    "", R_BR);

  q(D4, DES, "Distorção arquitetural sem cirurgia prévia, sem massa definida:",
    ["Alta", "Biópsia (cicatriz radial × carcinoma lobular)", "Controle em 2 anos", "BI-RADS 2", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Na mama irradiada, espessamento cutâneo e edema que aumentam anos após o tratamento sugerem:",
    ["Evolução habitual", "Recidiva (avaliar)", "Lipoma", "Implante", "Normal"],
    1,
    ["Habitual é melhorar em 1–2 anos.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, DES, "Massa oval, compressível, levemente hiperecoica à gordura, no subcutâneo:",
    ["Carcinoma", "Lipoma", "Cisto complicado", "Linfonodo suspeito", "Abscesso"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 5 — revisão de mama ===== */
  q(D5, REM, "BI-RADS 4C corresponde a probabilidade de malignidade de:",
    ["≤ 2%", "> 2–10%", "> 10–50%", "> 50–< 95%", "≥ 95%"],
    3,
    ["3.", "4A.", "4B.", "Correta.", "5."],
    "", R_BR);

  q(D5, REM, "Linfonodo com córtex excêntrico de 4 mm:",
    ["Normal", "Suspeito", "Intramamário típico", "Artefato", "Cisto"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Cisto com septo de 1 mm e nódulo mural vascularizado:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4", "BI-RADS 1", "BI-RADS 0"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Paciente com câncer comprovado por core, antes da cirurgia, faz ultrassom de controle. Categoria:",
    ["4C", "5", "6", "0", "3"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Massa oval, paralela, circunscrita, hipoecoica em mulher de 32 anos, sem exames anteriores:",
    ["BI-RADS 3 — controle em 6 meses", "BI-RADS 5", "BI-RADS 2", "BI-RADS 6", "BI-RADS 0"],
    0,
    ["Correta.", "Não.", "Sem estabilidade documentada.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Derrame papilar unilateral, ducto único, sanguinolento, com massa intraductal retroareolar:",
    ["Galactorreia", "Papiloma intraductal provável — biópsia", "Ectasia normal", "Ginecomastia", "Mastite"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Na mama densa (c/d), o exame complementar mais usado em risco habitual, quando disponível, é:",
    ["Termografia", "Ultrassom (ou RM, conforme risco)", "Cintilografia", "TC", "PET"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D5, REM, "Massa irregular espiculada com sombra: categoria e conduta:",
    ["3 — controle", "5 — biópsia", "2 — rotina", "0 — mamografia", "6 — cirurgia direta"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Ainda sem biópsia."],
    "", R_BR);

  q(D5, REM, "Sinal de rotura intracapsular ao ultrassom:",
    ["Tempestade de neve", "Degrau de escada", "Dobras radiais", "Halo ecogênico", "Sombra suja na axila"],
    1,
    ["Extracapsular.", "Correta.", "Normal.", "Não.", "Extracapsular."],
    "", R_BR);

  q(D5, REM, "Botão mamário em menina de 8 anos deve ser:",
    ["Biopsiado", "Reconhecido e não biopsiado", "Excisado", "Puncionado", "Irradiado"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 6 — revisão de física e Doppler (área fis) ===== */
  q(D6, FIS, "A capacidade de diferenciar dois pontos no mesmo eixo de insonação, que depende do comprimento de onda, é a:",
    ["Resolução lateral", "Resolução axial", "Resolução linear", "Resolução especular", "Região focal"],
    1,
    ["Perpendicular ao feixe.", "Correta.", "Termo inexistente.", "Não.", "Não."],
    "Gabarito de 2022.", R_FIS, P22);

  q(D6, FIS, "A melhor alternativa para aumentar a altura de uma onda espectral pequena é:",
    ["Aumentar o ganho", "Aumentar o filtro", "Aumentar o gate", "Reduzir o dynamic range", "Reduzir a escala"],
    4,
    ["Clareia, não aumenta a altura.", "Corta baixas velocidades.", "Não.", "Não.", "Correta."],
    "Gabarito de 2022.", R_FIS, P22);

  q(D6, FIS, "A impedância acústica é:",
    ["Velocidade ÷ densidade", "Produto da velocidade do som pela densidade do tecido", "Frequência × comprimento de onda", "Atenuação × distância", "Potência ÷ área"],
    1,
    ["Não.", "Correta.", "Isso é a velocidade.", "Não.", "Intensidade."],
    "Gabarito de 2018.", R_FIS, P18);

  q(D6, FIS, "A velocidade do som é:",
    ["Maior nos gases", "Maior nos sólidos e menor nos gases", "Igual em todos os meios", "Maior na gordura que no osso", "Dependente da frequência"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não depende."],
    "Mesma ideia de 2018.", R_FIS, P18);

  q(D6, FIS, "O limite de Nyquist é:",
    ["PRF × 2", "PRF / 2", "Frequência do transdutor", "Ângulo de 60°", "Ganho máximo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Acima dele ocorre aliasing.", R_FIS);

  q(D6, FIS, "Medida que NÃO corrige aliasing:",
    ["Aumentar a escala (PRF)", "Baixar a linha de base", "Usar transdutor de menor frequência", "Aumentar a profundidade da amostra", "Usar Doppler contínuo"],
    3,
    ["Corrige.", "Corrige.", "Corrige.", "Correta (é a exceção): reduz a PRF máxima e piora.", "Corrige."],
    "", R_FIS);

  q(D6, FIS, "O artefato crosstalk (espelho) no Doppler espectral ocorre por:",
    ["PRF baixa", "Ganho excessivo ou ângulo próximo de 90°", "Filtro alto", "Frequência baixa", "Movimento fetal"],
    1,
    ["Aliasing.", "Correta.", "Não.", "Não.", "Não."],
    "Tema cobrado em 2019.", R_FIS, P19);

  q(D6, FIS, "A maior vantagem da imagem harmônica é:",
    ["Diminuir aliasing", "Aumentar o brilho", "Reduzir o contraste", "Reduzir artefatos em cistos", "Anular o TGC"],
    3,
    ["Não.", "Não.", "Aumenta contraste.", "Correta.", "Não."],
    "Gabarito de 2019.", R_FIS, P19);

  q(D6, FIS, "No exame obstétrico de 1º trimestre com Doppler pulsado, recomenda-se manter:",
    ["IT o mais alto possível", "IT ≤ 1 e tempo de exposição curto (ALARA)", "IM > 1,9", "Doppler contínuo prolongado", "Sem limite"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — segurança (bioefeitos)");

  q(D6, FIS, "Filtro de parede alto demais no Doppler da umbilical pode:",
    ["Criar aliasing", "Simular diástole zero", "Aumentar a velocidade sistólica", "Melhorar o traçado", "Inverter o fluxo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_FIS);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Mulher com implante texturizado e seroma tardio: o marcador pesquisado no líquido é:",
    ["CA-125", "CD30", "CEA", "HER2", "Ki-67"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ALCL);

  q(D7, MIX, "A resolução lateral depende principalmente:",
    ["Do comprimento do pulso", "Da largura do feixe (melhor no foco)", "Da velocidade do som", "Do ganho", "Da PRF"],
    1,
    ["Axial.", "Correta.", "Não.", "Não.", "Não."],
    "", R_FIS);

  q(D7, MIX, "Antes de quimioterapia neoadjuvante numa paciente com BI-RADS 6 e linfonodo axilar positivo:",
    ["Nada", "Clipe na lesão e no linfonodo comprovado", "Retirar o linfonodo antes", "Repetir core", "PAAF da lesão"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D7, MIX, "Aumentar a frequência do transdutor:",
    ["Aumenta a penetração", "Melhora a resolução e reduz a penetração", "Não muda nada", "Reduz a resolução", "Aumenta o aliasing sempre"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "", R_FIS);

  q(D7, MIX, "Necrose gordurosa típica na mamografia é:",
    ["Massa espiculada com microcalcificações finas lineares", "Cisto oleoso radiotransparente com calcificação em casca de ovo", "Distorção sem gordura", "Calcificações pleomórficas", "Linfonodo"],
    1,
    ["Suspeito.", "Correta.", "Não.", "Suspeitas.", "Não."],
    "", R_BR);

  q(D7, MIX, "O sinal do linguine é visto em:",
    ["Ultrassom de rotura extracapsular", "RM de rotura intracapsular", "Mamografia de cisto", "Doppler de papiloma", "Elastografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "No Doppler, a velocidade medida exige ângulo de insonação:",
    ["De 90°", "≤ 60°, com correção", "De 75°", "Qualquer", "Sempre 0° obrigatório para índices"],
    1,
    ["Não há desvio.", "Correta.", "Erro grande.", "Não.", "Índices independem do ângulo."],
    "", R_FIS);

  q(D7, MIX, "PAAF de cisto com líquido sanguinolento:",
    ["Descartar", "Enviar para citologia", "Alta imediata", "Drenagem cirúrgica", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D7, MIX, "Power Doppler, comparado ao color, é:",
    ["Menos sensível", "Mais sensível a fluxo lento, sem informação de direção nem aliasing", "Igual", "Mostra direção melhor", "Mede velocidade"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_FIS);

  q(D7, MIX, "Hamartoma, lipoma e cisto oleoso têm em comum:",
    ["Serem malignos", "Conterem gordura e serem benignos (BI-RADS 2 quando típicos)", "Terem sombra", "Exigirem biópsia", "Serem vascularizados"],
    1,
    ["Não.", "Correta.", "Não.", "Não se típicos.", "Não."],
    "Fecha a semana.", R_BR);
})();
