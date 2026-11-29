/* Título USG — semana 8 (18 a 24/01/2027): primeiro trimestre.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: SRU/Doubilet (NEJM 2013), ACOG CO 700 (2017), ISUOG 11–14 (2023), ISUOG gemelar, FMF, literatura de ectópica e DTG. */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-01-18", D2 = "2027-01-19", D3 = "2027-01-20", D4 = "2027-01-21", D5 = "2027-01-22", D6 = "2027-01-23", D7 = "2027-01-24";
  const INI = "Gestação inicial e datação", FAL = "Falha precoce e sangramento", ECT = "Ectópica e PUL", DTG = "Doença trofoblástica e corionicidade", T11 = "Exame de 11–14 semanas", ANE = "Rastreamento de aneuploidias", MIX = "Revisão mista — 1º trimestre";
  const R_SRU = "SRU — Doubilet et al., NEJM 2013;369:1443-51";
  const R_ACOG = "ACOG Committee Opinion 700 (2017) — datação";
  const R_ISUOG = "ISUOG — 11–14-week scan (UOG 2023;61:127-43)";
  const R_FMF = "FMF (fetalmedicine.org) — rastreamento de aneuploidias";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s08-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — gestação inicial e datação ===== */
  q(D1, INI, "A primeira estrutura que confirma gestação intrauterina à ultrassonografia transvaginal é:",
    ["Coleção líquida central na cavidade", "Vesícula vitelina dentro do saco gestacional", "Endométrio espessado", "Corpo lúteo", "Líquido no fundo de saco"],
    1,
    ["Pode ser pseudossaco da ectópica.",
     "Correta.",
     "Inespecífico.",
     "Existe também na ectópica.",
     "Inespecífico."],
    "Antes da vesícula, o saco excêntrico com duplo anel decidual é sugestivo, mas não definitivo.",
    "Rumack — 1º trimestre");

  q(D1, INI, "A vesícula vitelina localiza-se:",
    ["Dentro da cavidade amniótica", "Na cavidade celômica (extraembrionária), fora do âmnio", "No cordão umbilical", "Na decídua basal", "Dentro do embrião"],
    1,
    ["Alternativa errada clássica (prova de 2018).",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "O âmnio cresce e oblitera o celoma até ≈ 12–14 semanas.",
    "Rumack — 1º trimestre", P18);

  q(D1, INI, "Pelo ACOG, a DPP calculada pela DUM deve ser alterada pelo CCN entre 9+0 e 13+6 semanas quando a diferença for:",
    ["> 3 dias", "> 5 dias", "> 7 dias", "> 10 dias", "> 14 dias"],
    2,
    ["Não.",
     "Esse limite vale até 8+6 semanas.",
     "Correta.",
     "Não.",
     "Isso vale para o 2º trimestre mais tardio."],
    "Até 8+6: > 5 dias; 9+0 a 13+6: > 7 dias.",
    R_ACOG, P19);

  q(D1, INI, "Nas gestações gemelares concebidas espontaneamente, a ISUOG recomenda estimar a idade gestacional:",
    ["Pelo menor CCN", "Pelo maior CCN", "Pela média dos CCNs", "Cada feto separadamente", "Somente pela DUM"],
    1,
    ["Não.",
     "Correta: evita atribuir ao maior um crescimento excessivo e subestimar a restrição do menor.",
     "Não.",
     "Não.",
     "Não."],
    "Questão no mesmo formato da prova de 2022 (e conceito da prova de 2019).",
    "ISUOG — gestação gemelar", P22);

  q(D1, INI, "Na medida do comprimento cabeça-nádegas (CCN), é correto:",
    ["Incluir a vesícula vitelina.",
     "Corte sagital mediano, embrião em posição neutra, do vértice ao fim do tronco, sem incluir membros ou vesícula.",
     "Medir com o embrião hiperfletido.",
     "Medir no corte transversal.",
     "Somar o comprimento dos membros."],
    1,
    ["Não.",
     "Correta.",
     "A flexão subestima.",
     "Não.",
     "Não."],
    "Até 84 mm (13+6); depois, datar por biometria (CC).",
    R_ISUOG);

  q(D1, INI, "Para registrar os batimentos cardíacos embrionários no 1º trimestre, o modo preferido (ALARA) é:",
    ["Doppler pulsado", "Modo M", "Doppler contínuo", "Power Doppler prolongado", "Nenhum, basta o modo B"],
    1,
    ["Maior exposição térmica.",
     "Correta.",
     "Não.",
     "Não é o adequado.",
     "O registro é recomendado."],
    "Revisão da semana 1 (segurança).",
    "ISUOG Safety Statement");

  q(D1, INI, "O diâmetro médio do saco gestacional (DMSG) corresponde a:",
    ["Maior diâmetro do saco", "Média dos três diâmetros internos ortogonais do saco", "Diâmetro do saco + CCN", "Distância entre o saco e o fundo uterino", "Diâmetro externo incluindo a reação decidual"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Mede-se a borda interna."],
    "É a base dos critérios de falha (DMSG ≥ 25 mm sem embrião).",
    R_SRU);

  q(D1, INI, "O sinal do duplo anel decidual refere-se a:",
    ["Dois sacos gestacionais", "Dois anéis ecogênicos concêntricos (decídua capsular e parietal) ao redor do saco intrauterino", "Gestação gemelar dicoriônica", "Ectópica", "Hematoma"],
    1,
    ["Não.",
     "Correta: sugere gestação intrauterina antes da vesícula.",
     "Não.",
     "O pseudossaco não tem duplo anel.",
     "Não."],
    "Sinal intradecidual: saco excêntrico dentro da decídua.",
    "Rumack — 1º trimestre");

  q(D1, INI, "Gestação obtida por fertilização in vitro: a idade gestacional deve ser calculada por:",
    ["DUM", "CCN obrigatoriamente", "Data da transferência embrionária (considerando a idade do embrião)", "Biometria do 2º trimestre", "Média entre DUM e CCN"],
    2,
    ["Não é confiável na FIV.",
     "Não é necessário quando há a data precisa.",
     "Correta.",
     "Não.",
     "Não."],
    "Embrião de 5 dias transferido: IG = 2 sem + 5 dias no dia da transferência.",
    R_ACOG);

  q(D1, INI, "Na imagem de gestação inicial, as estruturas visíveis dentro do saco gestacional (fora do embrião) são:",
    ["Vesícula vitelina, membrana amniótica e cavidade celômica", "Placenta e cordão maduro", "Âmnio e líquido amniótico apenas", "Decídua e miométrio", "Vesícula, córion e placenta definitiva"],
    0,
    ["Correta.",
     "Placenta e cordão ainda estão em formação.",
     "Incompleto.",
     "Estão fora do saco.",
     "Não."],
    "Questão no espírito da prova de 2019.",
    "Rumack — 1º trimestre", P19);

  /* ===== Dia 2 — falha precoce e sangramento ===== */
  q(D2, FAL, "Pelos critérios da SRU (2013), é diagnóstico de gestação inviável:",
    ["DMSG ≥ 18 mm sem embrião ou vesícula", "DMSG ≥ 25 mm sem embrião, com ou sem vesícula vitelina", "CCN de 5 mm sem BCF", "Ausência de embrião com BCF 6 dias após exame com saco e vesícula", "Saco sem vesícula vitelina"],
    1,
    ["18 mm não é critério diagnóstico.",
     "Correta.",
     "Diagnóstico exige CCN ≥ 7 mm.",
     "Exige ≥ 11 dias.",
     "Isolado não é diagnóstico."],
    "Questão no mesmo formato da prova de 2022.",
    R_SRU, P22);

  q(D2, FAL, "Embrião com CCN de 8 mm sem batimentos cardíacos, confirmado com técnica adequada:",
    ["É suspeito; repetir em 7 dias", "É diagnóstico de falha gestacional", "É normal antes de 9 semanas", "Exige Doppler pulsado prolongado", "Exige RM"],
    1,
    ["Suspeito seria CCN < 7 mm.",
     "Correta: CCN ≥ 7 mm sem BCF.",
     "Não.",
     "Não.",
     "Não."],
    "Confirmar com segundo examinador quando possível.",
    R_SRU);

  q(D2, FAL, "São achados SUSPEITOS (não diagnósticos) de falha gestacional, EXCETO:",
    ["CCN < 7 mm sem BCF", "DMSG de 16–24 mm sem embrião", "Âmnio vazio", "Vesícula vitelina > 7 mm", "DMSG de 27 mm sem embrião"],
    4,
    ["Suspeito.",
     "Suspeito.",
     "Suspeito.",
     "Suspeito.",
     "É a EXCEÇÃO: DMSG ≥ 25 mm sem embrião é diagnóstico."],
    "Suspeito → repetir em 7–10 dias.",
    R_SRU);

  q(D2, FAL, "Exame mostra saco gestacional com vesícula vitelina, sem embrião. É diagnóstico de falha se, em exame posterior, não houver embrião com BCF após:",
    ["≥ 3 dias", "≥ 7 dias", "≥ 11 dias", "≥ 30 dias", "Não há prazo"],
    2,
    ["Curto demais.",
     "Ainda suspeito (7–10 dias).",
     "Correta.",
     "Não.",
     "Há prazo."],
    "Saco SEM vesícula: ≥ 2 semanas.",
    R_SRU);

  q(D2, FAL, "Gestante de 8 semanas com sangramento leve; embrião vivo e coleção hipoecoica em crescente entre o córion e a parede uterina. O diagnóstico é:",
    ["Abortamento incompleto", "Hematoma subcoriônico (ameaça de abortamento)", "Gestação gemelar", "Mola", "Ectópica"],
    1,
    ["O embrião está vivo.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Prognóstico pior com hematomas grandes.",
    "Rumack — 1º trimestre");

  q(D2, FAL, "Após abortamento, material ecogênico heterogêneo na cavidade com fluxo ao Doppler em contato com o miométrio sugere:",
    ["Coágulo", "Restos ovulares", "Endométrio secretor", "Mioma", "Cavidade normal"],
    1,
    ["Coágulo não tem fluxo.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Revisão da semana 3.",
    "Rumack — 1º trimestre", P22);

  q(D2, FAL, "Atraso menstrual de 7 dias, cólicas e sangramento, β-hCG de 850 mUI/mL; útero e ovários normais, endométrio de 12 mm e pouco líquido livre. O mais adequado é:",
    ["Ameaça de abortamento / controle em 1 semana", "Gravidez ectópica / repetir em 3 dias", "Abortamento em curso / internação", "Não é possível definir o diagnóstico (gestação de localização desconhecida) / controle clínico, β-hCG e ultrassonografia seriados", "Abortamento incompleto / curetagem"],
    3,
    ["Não há saco intrauterino visto.",
     "Não há massa anexial; não se fecha ectópica.",
     "Não há saco no canal.",
     "Correta.",
     "Não há restos visíveis e nunca houve saco documentado."],
    "Caso no mesmo formato da questão 10 da prova de 2018.",
    "ESHRE — terminologia; Rumack", P18);

  q(D2, FAL, "Abortamento completo só deve ser diagnosticado com segurança quando:",
    ["O endométrio estiver fino", "Houver ultrassonografia prévia documentando gestação intrauterina", "O β-hCG for positivo", "Houver líquido livre", "A paciente referir eliminação de material"],
    1,
    ["Insuficiente: pode ser ectópica.",
     "Correta: sem documentação prévia, trata-se como PUL.",
     "Não.",
     "Não.",
     "O relato não exclui ectópica."],
    "Erro clássico: chamar de abortamento completo uma ectópica.",
    "ESHRE — terminologia de gestação inicial");

  q(D2, FAL, "Âmnio visível sem embrião dentro (sinal do “âmnio vazio”) é:",
    ["Normal até 10 semanas", "Achado suspeito de falha gestacional", "Diagnóstico de mola", "Sinal de gemelaridade", "Sinal de ectópica"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "O âmnio cresce com o embrião; âmnio sem embrião é suspeito.",
    R_SRU);

  q(D2, FAL, "Saco gestacional baixo, no canal cervical, deformado, sem batimentos, em paciente com sangramento e cólica. O diagnóstico mais provável é:",
    ["Gestação cervical", "Abortamento em curso", "Gestação em cicatriz de cesárea", "Ameaça de abortamento", "Mola"],
    1,
    ["A cervical tem trofoblasto vascularizado, saco redondo e orifício interno fechado; não desliza.",
     "Correta: o saco “desliza” com a pressão e não tem fluxo trofoblástico.",
     "Na cicatriz, o saco fica no istmo anterior.",
     "Não há embrião vivo nem colo fechado.",
     "Não."],
    "Teste do deslizamento diferencia abortamento em curso de gestação cervical.",
    "Literatura de ectópica cervical");

  /* ===== Dia 3 — ectópica e PUL ===== */
  q(D3, ECT, "A gestação ectópica localiza-se preferencialmente na:",
    ["Colo uterino", "Porção ístmica da tuba", "Porção infundibular da tuba", "Porção ampular da tuba", "Ovário"],
    3,
    ["Rara.",
     "Segunda mais comum na tuba.",
     "Menos comum.",
     "Correta.",
     "Rara."],
    "Questão no mesmo formato da prova de 2018.",
    "Rumack — ectópica", P18);

  q(D3, ECT, "Achado ultrassonográfico mais frequente na gestação ectópica tubária:",
    ["Saco com embrião vivo na tuba", "Massa anexial separada do ovário (anel tubário ou massa heterogênea)", "Útero aumentado com mioma", "Ovário policístico", "Endométrio fino"],
    1,
    ["Ocorre em minoria dos casos.",
     "Correta.",
     "Não.",
     "Não.",
     "Inespecífico."],
    "Pressione: o anel tubário se move separado do ovário (o corpo lúteo, junto).",
    "Rumack — ectópica");

  q(D3, ECT, "Como diferenciar o corpo lúteo do anel tubário de uma ectópica?",
    ["Pelo anel de fogo (só o corpo lúteo tem)", "O corpo lúteo está dentro do ovário e move-se com ele; o anel tubário está separado do ovário", "Pelo tamanho apenas", "Pelo IP do Doppler", "Não é possível"],
    1,
    ["Ambos podem ter anel vascular.",
     "Correta.",
     "Não.",
     "Não confiável.",
     "É possível na maioria."],
    "Corpo lúteo do mesmo lado da ectópica é comum.",
    "Rumack — ectópica");

  q(D3, ECT, "Gestação ectópica intersticial caracteriza-se por:",
    ["Saco no canal cervical", "Saco excêntrico na porção intramural da tuba, com manto miometrial fino (< 5 mm) e sinal da linha intersticial", "Saco no centro da cavidade", "Massa no ovário", "Saco no istmo anterior sobre cicatriz"],
    1,
    ["Cervical.",
     "Correta.",
     "Tópica.",
     "Ovariana.",
     "Cicatriz de cesárea."],
    "Rotura tardia e hemorragia grave.",
    "Literatura de ectópica intersticial");

  q(D3, ECT, "Gestação em cicatriz de cesárea: achado típico ao ultrassom:",
    ["Saco no fundo uterino", "Saco na parede anterior do istmo sobre a cicatriz, com cavidade e canal cervical vazios e miométrio fino até a bexiga", "Saco no ovário", "Saco no canal cervical com orifício interno aberto", "Massa anexial"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Sugere abortamento em curso.",
     "Não."],
    "Risco de rotura, hemorragia e acretismo placentário.",
    "Literatura de gestação em cicatriz de cesárea");

  q(D3, ECT, "Gestação heterotópica (intrauterina + ectópica) é mais frequente em:",
    ["Mulheres na perimenopausa", "Reprodução assistida", "Usuárias de contraceptivo oral", "Primigestas jovens", "Gestação molar"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Ver um saco intrauterino não dispensa olhar os anexos na FIV.",
    "Literatura de heterotópica");

  q(D3, ECT, "Na gestação de localização desconhecida, um β-hCG que aumenta pouco (platô) em 48 horas sugere:",
    ["Gestação intrauterina normal", "Gestação ectópica ou gestação inviável", "Gemelar", "Mola", "Erro laboratorial sempre"],
    1,
    ["Gestação evolutiva costuma ter aumento de pelo menos ≈ 35–50%.",
     "Correta.",
     "Gemelar tende a valores altos.",
     "Mola tem valores muito altos.",
     "Não."],
    "Seguir com ultrassom e β-hCG seriados.",
    "Literatura de PUL");

  q(D3, ECT, "Líquido livre ecogênico na pelve e no espaço hepatorrenal, útero vazio e β-hCG positivo. A hipótese principal é:",
    ["Abortamento completo", "Gestação ectópica rota com hemoperitônio", "Cisto folicular", "Gestação intrauterina inicial", "Hiperestímulo"],
    1,
    ["Não explica o hemoperitônio.",
     "Correta: emergência cirúrgica se instável.",
     "Não.",
     "Não explica.",
     "Contexto não sugere."],
    "Sangue no Morison = volume importante.",
    "Rumack — ectópica");

  q(D3, ECT, "O “pseudossaco” da gestação ectópica diferencia-se do saco intrauterino verdadeiro por:",
    ["Ter vesícula vitelina", "Ser central, sem duplo anel decidual e sem vesícula/embrião", "Ser excêntrico na decídua", "Ter anel trofoblástico vascularizado", "Ter embrião vivo"],
    1,
    ["O pseudossaco não tem vesícula.",
     "Correta.",
     "Isso é saco verdadeiro (sinal intradecidual).",
     "Sugere saco verdadeiro.",
     "Não."],
    "Pseudossaco = líquido/sangue na cavidade.",
    "Rumack — ectópica");

  q(D3, ECT, "Gestação cervical diferencia-se do abortamento em curso por:",
    ["Saco redondo com trofoblasto vascularizado, orifício interno fechado, sem deslizamento à pressão do transdutor", "Saco deformado que desliza com a pressão", "Ausência de fluxo", "Colo aberto", "Embrião sem batimentos sempre"],
    0,
    ["Correta.",
     "Isso é abortamento em curso.",
     "A cervical tem fluxo trofoblástico.",
     "Abortamento.",
     "Pode ter BCF."],
    "Sinal do deslizamento (sliding) do saco.",
    "Literatura de ectópica cervical");

  /* ===== Dia 4 — DTG e corionicidade ===== */
  q(D4, DTG, "Sobre a mola hidatiforme completa, é correto afirmar:",
    ["É triploide e tem feto presente.",
     "Tem cariótipo diploide de origem paterna, sem feto, com β-hCG muito elevado e frequentemente cistos tecaluteínicos.",
     "Tem β-hCG baixo.",
     "Não evolui para neoplasia.",
     "Tem placenta normal."],
    1,
    ["Isso é a parcial.",
     "Correta.",
     "Muito elevado.",
     "Risco ≈ 15–20%.",
     "Não."],
    "No 1º trimestre inicial, o aspecto clássico pode ainda não estar presente.",
    "Literatura de DTG");

  q(D4, DTG, "Mola parcial caracteriza-se por:",
    ["Cariótipo 46,XX paterno, sem feto", "Cariótipo triploide, placenta espessa com cistos focais e feto presente, geralmente anômalo/RCF", "β-hCG sempre muito alto e tecaluteínicos bilaterais", "Ausência de risco de neoplasia", "Ocorre só na pós-menopausa"],
    1,
    ["Isso é a completa.",
     "Correta.",
     "Mais típico da completa.",
     "Risco existe (menor).",
     "Não."],
    "A prova de 2022 pediu mola parcial × completa numa imagem.",
    "Literatura de DTG", P22);

  q(D4, DTG, "Após esvaziamento de mola, β-hCG em platô e lesão miometrial heterogênea muito vascularizada sugerem:",
    ["Restos ovulares simples", "Neoplasia trofoblástica gestacional (mola invasiva/coriocarcinoma)", "Mioma", "Adenomiose", "Gestação normal"],
    1,
    ["Restos não cursam com β-hCG em platô após mola.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Seguimento com β-hCG semanal até negativar.",
    "Literatura de DTG");

  q(D4, DTG, "Cistos ovarianos múltiplos e bilaterais em paciente com mola completa correspondem a:",
    ["Endometriomas", "Cistos tecaluteínicos", "Dermoides", "Cistadenomas", "Metástases"],
    1,
    ["Não.",
     "Correta: estímulo do β-hCG muito elevado.",
     "Não.",
     "Não.",
     "Não."],
    "Regridem após a queda do β-hCG.",
    "Literatura de DTG", P19);

  q(D4, DTG, "Sinal do lambda (twin peak) entre os sacos de uma gestação gemelar indica:",
    ["Monocoriônica diamniótica", "Dicoriônica", "Monoamniótica", "Gemelares unidos", "Gestação única com hematoma"],
    1,
    ["Monocoriônica tem sinal do T.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Dizer que o lambda define monocoriônica é o erro clássico (provas de 2018 e 2019).",
    "ISUOG — gestação gemelar", P19);

  q(D4, DTG, "Gestação monocoriônica diamniótica resulta da divisão do zigoto entre:",
    ["0 e 3 dias", "4 e 8 dias", "8 e 12 dias", "Após 13 dias", "Não depende do tempo"],
    1,
    ["Dicoriônica diamniótica.",
     "Correta.",
     "Monocoriônica monoamniótica.",
     "Gemelares unidos.",
     "Depende."],
    "Conceito da prova de 2019 (questão de gemelares).",
    "ISUOG — gestação gemelar", P19);

  q(D4, DTG, "O momento mais adequado para definir corionicidade e amnionicidade é:",
    ["3º trimestre", "1º trimestre (até 13+6 semanas)", "No parto", "Após 20 semanas", "Não importa"],
    1,
    ["Mais difícil.",
     "Correta.",
     "Tarde demais para o seguimento.",
     "Os sinais ficam menos confiáveis.",
     "Importa: define todo o seguimento."],
    "Registrar imagem do sinal (lambda ou T) no laudo.",
    "ISUOG — gestação gemelar", P19);

  q(D4, DTG, "Antes de 10 semanas, dois sacos gestacionais separados, cada um com um embrião, indicam:",
    ["Monocoriônica", "Dicoriônica", "Monoamniótica", "Unidos", "Não é possível dizer"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "É possível."],
    "Um saco com dois embriões = monocoriônica (contar âmnios).",
    "ISUOG — gestação gemelar");

  q(D4, DTG, "Sangramento 30 dias após abortamento, β-hCG de 230 mUI/mL e material na cavidade com fluxo. Entre os diagnósticos abaixo, o mais frequente nesse cenário é:",
    ["Retenção de restos ovulares", "Mola hidatiforme", "Mola invasiva", "Fístula arteriovenosa", "Mioma degenerado"],
    0,
    ["Correta como o mais comum; o β-hCG deve cair até negativar.",
     "Menos provável com β-hCG baixo.",
     "Exigiria β-hCG em platô/ascensão.",
     "Mais rara; fluxo muito turbulento de alta velocidade no miométrio.",
     "Não."],
    "Caso semelhante ao da questão 48 da prova de 2022 (confira o gabarito oficial).",
    "Rumack; literatura de DTG", P22);

  q(D4, DTG, "Em gestação gemelar com um único saco gestacional, uma placenta e membrana fina formando sinal do T, a classificação é:",
    ["Dicoriônica diamniótica", "Monocoriônica diamniótica", "Monocoriônica monoamniótica", "Dicoriônica monoamniótica", "Unidos"],
    1,
    ["Teria lambda.",
     "Correta.",
     "Não haveria membrana.",
     "Não existe.",
     "Não."],
    "MC/DA: seguimento quinzenal a partir de 16 semanas (semana 12).",
    "ISUOG — gestação gemelar");

  /* ===== Dia 5 — 11–14 semanas ===== */
  q(D5, T11, "Em relação à medida da translucência nucal, assinale a INCORRETA:",
    ["O CCN deve estar entre 45 e 84 mm.",
     "O feto deve estar em posição neutra.",
     "Todo o corpo fetal deve estar visível na tela.",
     "A medida é feita no corte sagital mediano.",
     "Em MC/DA, discrepância acentuada de TN pode ser sinal precoce de transfusão feto-fetal."],
    2,
    ["Correta como afirmação.",
     "Correta como afirmação.",
     "É a INCORRETA: devem aparecer só a cabeça e a parte superior do tórax (imagem ampliada).",
     "Correta como afirmação.",
     "Correta como afirmação."],
    "Questão no mesmo formato da questão 30 da prova de 2019.",
    R_ISUOG, P19);

  q(D5, T11, "Na medida da TN, os cursores devem ser colocados:",
    ["Na borda externa das linhas (out-to-out)", "Na borda interna das linhas que delimitam a translucência (on-to-on), na maior espessura", "No meio das linhas", "Incluindo a pele e o âmnio", "Em qualquer ponto"],
    1,
    ["Superestima.",
     "Correta.",
     "Não.",
     "O âmnio deve ser distinguido da pele.",
     "Não."],
    "Várias medidas; registrar a maior.",
    R_ISUOG);

  q(D5, T11, "TN de 3,8 mm com risco combinado baixo. A conduta recomendada é:",
    ["Tranquilizar pelo risco baixo", "Oferecer investigação genética invasiva e ecocardiograma fetal, independentemente do risco calculado", "Repetir a TN com 20 semanas", "Apenas cfDNA e alta", "Nenhuma"],
    1,
    ["Inadequado.",
     "Correta: TN ≥ 3,5 mm associa-se a aneuploidias, cardiopatias e síndromes.",
     "Não.",
     "cfDNA não avalia síndromes/cardiopatias.",
     "Não."],
    "Seguimento com morfológico detalhado.",
    R_ISUOG);

  q(D5, T11, "No ducto venoso do 1º trimestre, o achado que aumenta o risco de aneuploidia e cardiopatia é:",
    ["Onda a positiva", "Onda a ausente ou reversa", "IP baixo", "Velocidade sistólica alta", "Fluxo contínuo"],
    1,
    ["Normal.",
     "Correta.",
     "Normal.",
     "Não.",
     "Não."],
    "A prova de 2022 trouxe “onda a positiva no ducto venoso” como alternativa (achado normal).",
    R_ISUOG, P22);

  q(D5, T11, "Regurgitação tricúspide considerada significativa no exame de 11–14 semanas:",
    ["Qualquer refluxo de 10 cm/s", "Jato > 60 cm/s durando pelo menos metade da sístole", "Refluxo apenas no fim da diástole", "Fluxo anterógrado normal", "Não se avalia"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Avalia-se como marcador."],
    "Técnica: 4 câmaras apical, gate na valva, ângulo < 30°.",
    R_FMF);

  q(D5, T11, "Na avaliação do osso nasal no 1º trimestre, a técnica correta é:",
    ["Corte axial do crânio", "Sagital mediano com o transdutor paralelo ao nariz, identificando três linhas (pele, ponta do nariz e osso, este mais ecogênico que a pele)", "Corte coronal da face", "Medir com feto em hiperextensão", "Usar Doppler"],
    1,
    ["Não.",
     "Correta.",
     "Não é o padrão FMF.",
     "Não.",
     "Não."],
    "Osso nasal ausente: marcador de T21.",
    R_FMF, P18);

  q(D5, T11, "Ausência da translucência intracraniana (4º ventrículo) no corte sagital do 1º trimestre sugere:",
    ["Normalidade", "Espinha bífida aberta", "Holoprosencefalia", "Hidrocefalia isolada", "Cisto de plexo coroide"],
    1,
    ["Não.",
     "Correta: compressão da fossa posterior (Chiari II precoce).",
     "Holoprosencefalia: fusão dos ventrículos (sinal da “borboleta” ausente).",
     "Não.",
     "Não."],
    "A prova de 2018 trouxe imagem de fossa posterior às 13 semanas.",
    R_ISUOG, P18);

  q(D5, T11, "Megabexiga no 1º trimestre é definida por diâmetro longitudinal da bexiga de pelo menos:",
    ["3 mm", "5 mm", "7 mm", "15 mm", "30 mm"],
    2,
    ["Normal.",
     "Não.",
     "Correta.",
     "Muito acima.",
     "Não."],
    "7–15 mm: risco de aneuploidia; > 15 mm: uropatia obstrutiva progressiva.",
    R_FMF);

  q(D5, T11, "A herniação intestinal fisiológica no cordão umbilical deve estar resolvida em torno de:",
    ["8 semanas", "12 semanas (CCN ≈ 45 mm)", "20 semanas", "28 semanas", "No parto"],
    1,
    ["Ainda presente.",
     "Correta: depois disso, massa no cordão é onfalocele.",
     "Não.",
     "Não.",
     "Não."],
    "Onfalocele precoce associa-se a T18.",
    R_ISUOG);

  q(D5, T11, "O exame de 11–14 semanas pela ISUOG 2023 tem como objetivos, EXCETO:",
    ["Confirmar vitalidade e datar", "Determinar número de fetos e corionicidade", "Avaliar anatomia precoce", "Rastrear aneuploidias e pré-eclâmpsia", "Avaliar a maturidade pulmonar fetal"],
    4,
    ["Objetivo.",
     "Objetivo.",
     "Objetivo.",
     "Objetivo.",
     "É a EXCEÇÃO."],
    "Revisão da diretriz.",
    R_ISUOG);

  /* ===== Dia 6 — aneuploidias ===== */
  q(D6, ANE, "No rastreamento combinado do 1º trimestre, o padrão bioquímico típico da trissomia 21 é:",
    ["β-hCG livre baixo e PAPP-A baixa", "β-hCG livre elevado e PAPP-A baixa", "β-hCG livre e PAPP-A elevados", "β-hCG normal e PAPP-A elevada", "Ambos normais"],
    1,
    ["Padrão de T18/T13.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "T21: β-hCG ≈ 2 MoM; PAPP-A ≈ 0,5 MoM.",
    R_FMF);

  q(D6, ANE, "β-hCG livre e PAPP-A muito baixos, TN aumentada, RCF precoce e onfalocele sugerem:",
    ["Trissomia 21", "Trissomia 18", "Turner", "Triploidia diândrica", "Normalidade"],
    1,
    ["β-hCG seria alto.",
     "Correta.",
     "Turner: β-hCG normal, higroma.",
     "Diândrica tem placenta molar e β-hCG alto.",
     "Não."],
    "T18 também: mão fechada, bradicardia leve, cardiopatia.",
    R_FMF);

  q(D6, ANE, "A cardiopatia mais associada à trissomia 21 é:",
    ["Comunicação interatrial isolada", "Estenose pulmonar", "Tetralogia de Fallot", "Defeito do septo atrioventricular (canal AV)", "Anomalia de Ebstein"],
    3,
    ["Não é a mais associada.",
     "Não.",
     "Associada, mas menos que o canal AV.",
     "Correta.",
     "Não."],
    "Questão no mesmo formato da questão 25 da prova de 2019.",
    R_FMF, P19);

  q(D6, ANE, "Sobre o rastreamento por DNA fetal livre (cfDNA), é correto afirmar:",
    ["É diagnóstico e dispensa confirmação.",
     "Tem detecção ≈ 99% para T21 com falso-positivo ≈ 0,1%, mas é rastreamento: resultado alterado exige confirmação invasiva.",
     "Substitui o ultrassom de 11–14 semanas.",
     "Nunca falha.",
     "Detecta todas as síndromes genéticas."],
    1,
    ["Não.",
     "Correta.",
     "Não avalia anomalias estruturais nem TN.",
     "Pode falhar por fração fetal baixa.",
     "Não."],
    "Confirmação: biópsia de vilo (≥ 11 sem) ou amniocentese (≥ 15 sem).",
    R_FMF);

  q(D6, ANE, "Na estratégia contingencial da FMF, risco combinado de 1:400 para T21 leva a:",
    ["Diagnóstico invasivo direto", "Oferecer cfDNA", "Nenhum teste adicional", "Repetir TN com 16 semanas", "Amniocentese obrigatória"],
    1,
    ["Reservado a ≥ 1:100.",
     "Correta (faixa 1:101 a 1:2.500).",
     "Seria < 1:2.500.",
     "Não.",
     "Não."],
    "Pirâmide invertida: o 1º trimestre organiza a conduta.",
    R_FMF);

  q(D6, ANE, "O desempenho aproximado do teste combinado (idade + TN + β-hCG + PAPP-A) para T21 é:",
    ["Detecção 50% com 5% de falso-positivo", "Detecção ≈ 90% com 5% de falso-positivo", "Detecção 99% com 0,1%", "Detecção 30% com 10%", "Detecção 100%"],
    1,
    ["Desempenho de idade isolada (≈ 30–50%).",
     "Correta.",
     "Desempenho do cfDNA.",
     "Não.",
     "Não."],
    "Com osso nasal, DV e tricúspide: ≈ 93–96% com ≈ 3%.",
    R_FMF);

  q(D6, ANE, "Higroma cístico septado e hidropsia no 1º trimestre, com β-hCG normal e PAPP-A baixa, sugerem:",
    ["Trissomia 21", "Síndrome de Turner (45,X)", "Trissomia 13", "Mola", "Normalidade"],
    1,
    ["Possível, mas o padrão bioquímico e o higroma septado favorecem Turner.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Turner: também cardiopatias do lado esquerdo (coarctação).",
    R_FMF);

  q(D6, ANE, "Holoprosencefalia, megabexiga e taquicardia fetal no 1º trimestre sugerem:",
    ["Trissomia 21", "Trissomia 13", "Turner", "Normalidade", "Mola completa"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Não há feto na completa."],
    "T13: polidactilia, fendas faciais, rins ecogênicos.",
    R_FMF, P22);

  q(D6, ANE, "Encefalocele occipital, rins policísticos e polidactilia em feto de 12 semanas sugerem:",
    ["Síndrome de Meckel-Gruber (autossômica recessiva)", "Trissomia 21", "Turner", "Noonan", "Síndrome de Down obrigatoriamente"],
    0,
    ["Correta: tríade clássica; diferencial com T13.",
     "Não.",
     "Não.",
     "Noonan: TN aumentada, cardiopatia (estenose pulmonar).",
     "Não."],
    "Tema da prova de 2022 (questão sobre Meckel-Gruber × T13).",
    "Literatura de genética fetal", P22);

  q(D6, ANE, "A biópsia de vilo corial pode ser realizada a partir de:",
    ["8 semanas", "11 semanas", "15 semanas", "20 semanas", "Qualquer idade gestacional"],
    1,
    ["Antes de 10–11 semanas há risco de defeitos de membros.",
     "Correta.",
     "Isso é a amniocentese.",
     "Não.",
     "Não."],
    "Procedimentos serão aprofundados na semana 12.",
    "Literatura de procedimentos invasivos");

  /* ===== Dia 7 — revisão ===== */
  q(D7, MIX, "Primigesta, 13 semanas, CCN 67 mm, TN 1,1 mm, osso nasal presente, BCF 155 bpm; Doppler mostra onda a positiva no ducto venoso. A interpretação é:",
    ["Baixo risco pelos marcadores ultrassonográficos avaliados", "Ducto venoso alterado com risco de aneuploidia", "Ducto venoso alterado com risco de cardiopatia", "O vaso é a veia umbilical", "O vaso é a cava inferior"],
    0,
    ["Correta, se o traçado é mesmo do DV com onda a positiva (normal).",
     "Onda a positiva é normal.",
     "Idem.",
     "Avaliar o traçado: a veia umbilical tem fluxo contínuo sem onda a.",
     "A cava tem padrão trifásico com reversão."],
    "Caso semelhante ao da questão da prova de 2019 com imagem de DV (confira o gabarito oficial — a imagem decide).",
    R_ISUOG, P19);

  q(D7, MIX, "Correlacione os marcadores: (1) onda a reversa; (2) osso nasal ausente; (3) RT > 60 cm/s; (4) TN ≥ 3,5 mm.",
    ["Todos são normais", "Todos aumentam o risco de aneuploidia; 1, 3 e 4 também se associam a cardiopatia", "Só o 2 é marcador", "1 e 3 são normais", "4 é normal"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "TN aumentada com cariótipo normal ainda exige eco fetal.",
    R_FMF);

  q(D7, MIX, "DMSG de 20 mm sem embrião em exame transvaginal. A conduta é:",
    ["Diagnosticar falha e esvaziar", "Achado suspeito: repetir em 7–10 dias", "Normal: alta", "Ectópica", "Mola"],
    1,
    ["Diagnóstico exige ≥ 25 mm.",
     "Correta.",
     "Não é normal.",
     "Há saco intrauterino.",
     "Não."],
    "Revisão dos critérios SRU.",
    R_SRU, P22);

  q(D7, MIX, "Gestante de 12 semanas com DUM incerta e CCN de 55 mm. A IG deve ser:",
    ["Calculada pela DUM", "Datada pelo CCN (e mantida durante toda a gestação)", "Datada pela biometria de 20 semanas", "Média entre DUM e CCN", "Indefinida"],
    1,
    ["DUM incerta.",
     "Correta.",
     "Menos precisa.",
     "Não.",
     "Não."],
    "Não se redata depois do 1º trimestre.",
    R_ACOG);

  q(D7, MIX, "Mulher com cesárea prévia, β-hCG positivo, saco gestacional no istmo anterior com cavidade e canal vazios. Diagnóstico:",
    ["Abortamento em curso", "Gestação em cicatriz de cesárea", "Gestação cervical", "Gestação tópica normal baixa", "Mola"],
    1,
    ["Não.",
     "Correta.",
     "O saco não está no canal.",
     "Não com essas características.",
     "Não."],
    "Revisão do dia 20/01.",
    "Literatura de gestação em cicatriz de cesárea");

  q(D7, MIX, "β-hCG livre baixo, PAPP-A baixa e TN aumentada orientam, principalmente, para:",
    ["T21", "T18 ou T13", "Turner", "Gestação normal", "Mola completa"],
    1,
    ["T21 tem β-hCG alto.",
     "Correta.",
     "Turner tem β-hCG normal.",
     "Não.",
     "Mola tem β-hCG muito alto."],
    "Associe sempre os achados de anatomia.",
    R_FMF);

  q(D7, MIX, "Em gestação gemelar dicoriônica, o sinal ultrassonográfico característico no 1º trimestre é:",
    ["Sinal do T", "Sinal do lambda", "Âmnio vazio", "Saco único", "Duplo anel decidual"],
    1,
    ["Monocoriônica.",
     "Correta.",
     "Não.",
     "Não.",
     "Não."],
    "Revisão das provas de 2018 e 2019.",
    "ISUOG — gestação gemelar", P18);

  q(D7, MIX, "Qual achado é DIAGNÓSTICO de falha gestacional (SRU)?",
    ["Vesícula vitelina de 8 mm", "Âmnio vazio", "CCN de 7,5 mm sem BCF", "DMSG de 20 mm sem embrião", "Ausência de embrião com 6 semanas pela DUM"],
    2,
    ["Suspeito.",
     "Suspeito.",
     "Correta.",
     "Suspeito.",
     "Suspeito."],
    "Diagnóstico: CCN ≥ 7 mm sem BCF; DMSG ≥ 25 mm sem embrião; prazos de 2 semanas/11 dias.",
    R_SRU);

  q(D7, MIX, "Mola completa no 1º trimestre: qual combinação é a mais típica?",
    ["Feto vivo, β-hCG normal", "Sem embrião, massa intrauterina com cistos, β-hCG muito elevado, cistos tecaluteínicos", "Placenta normal com embrião", "Massa anexial", "Útero vazio com β-hCG baixo"],
    1,
    ["Não.",
     "Correta.",
     "Não.",
     "Ectópica.",
     "PUL."],
    "Revisão do dia 21/01.",
    "Literatura de DTG", P22);

  q(D7, MIX, "Resultado de cfDNA de alto risco para T21. A conduta correta é:",
    ["Interrupção imediata", "Confirmar com diagnóstico invasivo (biópsia de vilo ou amniocentese) antes de qualquer decisão", "Repetir o cfDNA e encerrar", "Ignorar se a TN for normal", "Ecocardiograma apenas"],
    1,
    ["Não.",
     "Correta.",
     "Não confirma.",
     "Não.",
     "Complementar, não confirma."],
    "cfDNA é rastreamento.",
    R_FMF);
})();
