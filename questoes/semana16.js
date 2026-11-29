/* Título USG — semana 16 (15 a 21/03/2027): revisão de ginecologia.
   Questões novas, escritas pela Sofia (autoria própria), mais voltadas a casos, no estilo da prova do CBR (A–E).
   Referências: MUSA 2015/2022, FIGO, IETA 2010, ACOG CO 734, IOTA, ADNEX, O-RADS US v2022, IDEA 2016. */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-03-15", D2 = "2027-03-16", D3 = "2027-03-17", D4 = "2027-03-18", D5 = "2027-03-19", D6 = "2027-03-20", D7 = "2027-03-21";
  const MUS = "Revisão: MUSA e adenomiose", IET = "Revisão: IETA e endométrio", IOT = "Revisão: IOTA", ORA = "Revisão: O-RADS", IDE = "Revisão: IDEA e endometriose", SUA = "Revisão: sangramento e pós-menopausa", MIX = "Revisão mista — ginecologia";
  const R_MUSA = "MUSA — Van den Bosch (UOG 2015); Harmsen (UOG 2022)";
  const R_FIGO = "FIGO — classificação dos miomas (Munro 2011/2018)";
  const R_IETA = "IETA — Leone et al., UOG 2010; ACOG CO 734 (2018)";
  const R_IOTA = "IOTA — Timmerman (simple rules); Van Calster (ADNEX, BMJ 2014)";
  const R_OR = "O-RADS US v2022 — Strachowski et al., Radiology 2023";
  const R_IDEA = "IDEA — Guerriero et al., UOG 2016";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s16-" + String(++n).padStart(3, "0"), dia, area: "gine", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — MUSA e adenomiose ===== */
  q(D1, MUS, "No diagnóstico da adenomiose, as características ecográficas mais fortemente associadas são:",
    ["Útero aumentado e contorno lobulado", "Estrias ecogênicas subendometriais e cistos miometriais", "Fluxo circunferencial", "Calcificações grosseiras", "Sombra de borda"],
    1,
    ["Inespecíficos.", "Correta (sinais diretos).", "Mioma.", "Mioma degenerado.", "Mioma."],
    "Mesma lógica de 2018.", R_MUSA, P18);

  q(D1, MUS, "Pelo MUSA revisado (2022), são sinais DIRETOS de adenomiose:",
    ["Útero globoso e assimetria", "Cistos miometriais, ilhas hiperecogênicas e linhas/brotos subendometriais", "Sombras em leque", "Vascularização translesional", "Zona juncional irregular"],
    1,
    ["Indiretos.", "Correta.", "Indireto.", "Indireto.", "Indireto."],
    "", R_MUSA);

  q(D1, MUS, "Lesão miometrial bem definida, com sombras de borda e fluxo circunferencial ao Doppler:",
    ["Adenomioma", "Mioma", "Adenomiose difusa", "Sarcoma", "Pólipo"],
    1,
    ["Mal definido, translesional.", "Correta.", "Não.", "Irregular, central.", "Intracavitário."],
    "", R_MUSA);

  q(D1, MUS, "Mioma de colo uterino com componente subseroso é FIGO:",
    ["4", "5", "6", "7", "8"],
    4,
    ["Intramural.", "Subseroso ≥ 50% intramural.", "Subseroso < 50%.", "Pediculado subseroso.", "Correta (cervical = 8)."],
    "Gabarito de 2022.", R_FIGO, P22);

  q(D1, MUS, "Mioma submucoso com mais de 50% do volume no miométrio é FIGO:",
    ["0", "1", "2", "3", "4"],
    2,
    ["Pediculado.", "< 50% intramural.", "Correta.", "100% intramural tocando endométrio.", "Intramural."],
    "", R_FIGO);

  q(D1, MUS, "Mioma que toca o endométrio, mas é 100% intramural, é FIGO:",
    ["1", "2", "3", "4", "5"],
    2,
    ["Não.", "Não.", "Correta.", "Não toca.", "Não."],
    "", R_FIGO);

  q(D1, MUS, "Massa uterina solitária, grande, de crescimento rápido na pós-menopausa, irregular, com áreas císticas e vascularização central abundante, sem sombras:",
    ["Mioma típico", "Suspeita de sarcoma", "Adenomiose", "Pólipo", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_MUSA);

  q(D1, MUS, "Vascularização translesional (vasos atravessando a lesão perpendicularmente) favorece:",
    ["Mioma", "Adenomiose", "Pólipo", "Sarcoma", "Cisto"],
    1,
    ["Circunferencial.", "Correta.", "Pedículo.", "Irregular.", "Sem fluxo."],
    "", R_MUSA);

  q(D1, MUS, "Na descrição da adenomiose pelo MUSA, inclui-se:",
    ["Só a presença", "Localização, difusa × focal, camada envolvida, extensão e tamanho", "Apenas o volume uterino", "Cor do Doppler", "IR"],
    1,
    ["Insuficiente.", "Correta.", "Insuficiente.", "Não.", "Não."],
    "", R_MUSA);

  q(D1, MUS, "Sobre adenomiose, é CORRETO:",
    ["Associa-se pouco à endometriose", "Associa-se frequentemente à endometriose", "Não causa sintomas", "Diagnóstico só por biópsia", "A perda do sliding é sinal de adenomiose"],
    1,
    ["Erro (2018).", "Correta.", "Causa dismenorreia/SUA.", "Ultrassom e RM.", "Sinal de aderência/endometriose."],
    "", R_MUSA, P18);

  /* ===== Dia 2 — IETA e endométrio ===== */
  q(D2, IET, "Com líquido na cavidade endometrial, a espessura do endométrio deve ser:",
    ["Medida incluindo o líquido", "Medida pelas paredes anterior e posterior separadamente e somadas", "Calculada pelo volume", "Ignorada", "Avaliada só por RM"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito alinhado à 2019.", R_IETA, P19);

  q(D2, IET, "Pelo IETA, um vaso dominante único (pedículo) sugere:",
    ["Câncer", "Pólipo", "Hiperplasia difusa", "Adenomiose", "Normal"],
    1,
    ["Multifocal.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D2, IET, "Junção endométrio-miométrio interrompida e vasos múltiplos multifocais sugerem:",
    ["Pólipo", "Câncer de endométrio", "Endométrio proliferativo", "Atrofia", "Hematometra"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D2, IET, "Sangramento na pós-menopausa com endométrio de 3 mm, homogêneo e bem visto:",
    ["Biópsia obrigatória imediata", "Baixo risco de câncer; seguir se o sangramento cessar", "Histerectomia", "RM", "Repetir em 1 semana"],
    1,
    ["Não obrigatória.", "Correta (≤ 4 mm, ACOG).", "Não.", "Não.", "Não."],
    "Sangramento persistente → investigar mesmo assim.", R_IETA);

  q(D2, IET, "Usuária de tamoxifeno com endométrio espessado e cistos 'subendometriais', assintomática:",
    ["Câncer certo", "Achado esperado (cistos no miométrio interno); sem rastreamento de rotina em assintomática", "Pólipo certo", "Mola", "Interromper o tamoxifeno"],
    1,
    ["Não.", "Correta.", "Possível, mas não certo.", "Não.", "Não."],
    "", R_IETA);

  q(D2, IET, "A espessura endometrial é medida:",
    ["No plano transverso", "No sagital mediano, na maior espessura, dupla camada, de interface a interface", "Incluindo o miométrio", "Só uma camada", "Pelo 3D obrigatoriamente"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D2, IET, "Assintomática na pós-menopausa com endométrio de 7 mm, homogêneo:",
    ["Biópsia obrigatória", "Não há corte validado para biópsia; individualizar", "Histerectomia", "Câncer", "Normal sem dúvida"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Avaliar fatores de risco."],
    "", R_IETA);

  q(D2, IET, "Lesão focal hiperecogênica intracavitária com linha média deslocada e cistos internos:",
    ["Mioma FIGO 6", "Pólipo endometrial", "Adenomiose", "Endométrio secretor", "Sinéquia"],
    1,
    ["Subseroso.", "Correta.", "Não.", "Difuso.", "Faixa."],
    "", R_IETA);

  q(D2, IET, "O melhor momento do ciclo para avaliar lesão focal endometrial na menacme é:",
    ["Fase secretora tardia", "Logo após a menstruação (fase proliferativa inicial)", "Menstruação", "Ovulação", "Qualquer"],
    1,
    ["Endométrio espesso esconde lesões.", "Correta.", "Coágulos.", "Não ideal.", "Não."],
    "", R_IETA);

  q(D2, IET, "Endométrio espesso mal definido com dúvida entre pólipo e espessamento difuso: exame complementar útil:",
    ["Mamografia", "Histerossonografia", "Doppler da umbilical", "Elastografia", "TC"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  /* ===== Dia 3 — IOTA ===== */
  q(D3, IOT, "Pelas regras simples da IOTA, um tumor sólido irregular é classificado como:",
    ["Benigno", "Maligno", "Inconclusivo sempre", "Funcional", "Sem classificação"],
    1,
    ["Não.", "Correta (M1).", "Só se houver B junto.", "Não.", "Não."],
    "Gabarito alinhado à 2019.", R_IOTA, P19);

  q(D3, IOT, "Cisto unilocular regular de 8 cm com ascite:",
    ["Benigno", "Maligno", "Inconclusivo (B1 + M2)", "Funcional", "Normal"],
    2,
    ["Há M2.", "Há B1.", "Correta.", "Não.", "Não."],
    "", R_IOTA);

  q(D3, IOT, "Cisto multilocular de paredes lisas, 14 cm, sem componente sólido, com fluxo moderado nos septos (color score 2):",
    ["Benigno pelo B4", "Inconclusivo (nenhuma regra B ou M se aplica)", "Maligno pelo M4", "Maligno pelo M3", "Funcional"],
    1,
    ["B4 exige < 100 mm.", "Correta.", "M4 exige componente sólido irregular.", "Não há papilas.", "Não."],
    "Sem B e sem M → inconclusivo; pelo O-RADS, multilocular liso ≥ 10 cm = 4.", R_IOTA);

  q(D3, IOT, "Massa com componente sólido de 5 mm, sombra acústica e sem fluxo, em mulher de 30 anos:",
    ["Maligna", "Benigna (B2, B3, B5)", "Inconclusiva", "Borderline certa", "Funcional"],
    1,
    ["Não.", "Correta.", "Não há M.", "Não.", "Não."],
    "", R_IOTA);

  q(D3, IOT, "É característica M nas regras simples:",
    ["Sombra acústica", "≥ 4 projeções papilares", "Unilocular", "Sem fluxo", "Componente sólido < 7 mm"],
    1,
    ["B3.", "Correta (M3).", "B1.", "B5.", "B2."],
    "", R_IOTA);

  q(D3, IOT, "Quando não se aplica nenhuma regra B ou M:",
    ["É benigno", "É inconclusivo", "É maligno", "É funcional", "É normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IOTA);

  q(D3, IOT, "Variável CLÍNICA do modelo ADNEX:",
    ["Número de papilas", "Tipo de centro (oncológico ou não)", "Ascite", "Sombra", "Maior diâmetro"],
    1,
    ["Ultrassonográfica.", "Correta (com idade e CA-125).", "Ultrassonográfica.", "Ultrassonográfica.", "Ultrassonográfica."],
    "", R_IOTA);

  q(D3, IOT, "Descritor benigno fácil da IOTA: unilocular em vidro fosco na menacme sugere:",
    ["Dermoide", "Endometrioma", "Cistoadenoma mucinoso", "Hemorrágico em pós-menopausa", "Abscesso"],
    1,
    ["Ecogenicidade mista com sombra.", "Correta.", "Multilocular.", "Não.", "Não."],
    "", R_IOTA);

  q(D3, IOT, "Projeção papilar, para a IOTA, é estrutura sólida com altura mínima de:",
    ["1 mm", "3 mm", "7 mm", "10 mm", "15 mm"],
    1,
    ["Não.", "Correta.", "Limite do B2.", "Não.", "Não."],
    "", R_IOTA);

  q(D3, IOT, "Característica ecográfica de provável malignidade em massa ovariana:",
    ["Sombra acústica posterior", "Multilocular com septos finos < 10 cm", "Projeções sólidas ≥ 7 mm com fluxo ao Doppler", "Sólido regular sem fluxo", "Cisto denso com calcificação de parede"],
    2,
    ["Benigna (B3).", "Benigna (B4).", "Correta.", "Sem fluxo favorece benigno.", "Dermoide."],
    "Gabarito de 2022.", R_IOTA, P22);

  /* ===== Dia 4 — O-RADS ===== */
  q(D4, ORA, "Cisto de 56 × 32 mm com linhas hiperecogênicas e esferas hiperecogênicas flutuantes, sem fluxo, em mulher de 28 anos. O-RADS:",
    ["1", "2", "3", "4", "5"],
    1,
    ["Fisiológico apenas.", "Correta (dermoide típico < 10 cm).", "Não.", "Não.", "Não."],
    "Gabarito de 2022.", R_OR, P22);

  q(D4, ORA, "Imagem cística adjacente ao ovário, com septos incompletos e pequenas projeções circulares sem fluxo, em mulher de 65 anos. O-RADS:",
    ["1", "2", "3", "4", "5"],
    1,
    ["Não.", "Correta (hidrossalpinge típica).", "Não.", "Não.", "Não."],
    "Gabarito de 2022.", R_OR, P22);

  q(D4, ORA, "Cisto simples de 12 cm em mulher de 50 anos:",
    ["O-RADS 1", "O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5"],
    2,
    ["Não.", "Até 10 cm.", "Correta (≥ 10 cm).", "Não.", "Não."],
    "", R_OR);

  q(D4, ORA, "Massa sólida de contorno irregular:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 1"],
    3,
    ["Não.", "Não.", "Não.", "Correta.", "Não."],
    "", R_OR);

  q(D4, ORA, "Lesão anexial de qualquer tipo com ascite e nódulos peritoneais:",
    ["O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 2", "O-RADS 0"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_OR);

  q(D4, ORA, "Folículo de 2,5 cm em mulher de 30 anos:",
    ["O-RADS 1", "O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5"],
    0,
    ["Correta (fisiológico ≤ 3 cm).", "Não.", "Não.", "Não.", "Não."],
    "", R_OR);

  q(D4, ORA, "Cisto unilocular com 2 projeções papilares, color score 2:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 1"],
    2,
    ["Não.", "Não.", "Correta (< 4 papilas).", "≥ 4 papilas.", "Não."],
    "", R_OR);

  q(D4, ORA, "Multilocular com componente sólido e color score 4:",
    ["O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 2", "O-RADS 1"],
    2,
    ["Não.", "CS 1–2.", "Correta.", "Não.", "Não."],
    "", R_OR);

  q(D4, ORA, "Conduta para O-RADS 5:",
    ["Nada", "Controle em 1 ano", "Encaminhar à oncologia ginecológica", "Repetir em 6 semanas", "Alta"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_OR);

  q(D4, ORA, "Endometrioma típico de 6 cm em mulher de 35 anos:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 1"],
    0,
    ["Correta.", "≥ 10 cm.", "Não.", "Não.", "Não."],
    "", R_OR);

  /* ===== Dia 5 — IDEA e endometriose ===== */
  q(D5, IDE, "Característica ecográfica relacionada com endometriose profunda:",
    ["Aumento do volume uterino", "Espessamento hipoecoico da parede do sigmoide", "Endométrio heterogêneo com pólipos", "Cistos funcionais", "Aumento dos vasos pélvicos"],
    1,
    ["Inespecífico.", "Correta.", "Não.", "Não.", "Congestão."],
    "Gabarito alinhado à 2019.", R_IDEA, P19);

  q(D5, IDE, "O sliding sign negativo (útero não desliza sobre o reto) indica:",
    ["Normalidade", "Obliteração do fundo de saco de Douglas", "Adenomiose", "Gestação", "Pólipo"],
    1,
    ["Positivo é normal.", "Correta.", "Não.", "Não.", "Não."],
    "Passo 3 do IDEA.", R_IDEA);

  q(D5, IDE, "A ordem dos 4 passos IDEA é:",
    ["Nódulos → sliding → útero → marcadores", "Útero e anexos → marcadores indiretos → fundo de saco (sliding) → nódulos profundos", "Sliding → útero → nódulos → marcadores", "Marcadores → nódulos → útero → sliding", "Só nódulos"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IDEA);

  q(D5, IDE, "Ovários aderidos entre si atrás do útero ('kissing ovaries') indicam:",
    ["Normalidade", "Endometriose com aderências graves", "SOP", "Gestação", "Torção"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IDEA);

  q(D5, IDE, "Mulher de 28 anos com dispareunia e hidronefrose esquerda com dilatação ureteral:",
    ["Tumor de ureter", "Endometriose profunda com acometimento ureteral", "Câncer de colo", "Processo inflamatório", "Tumor retroperitoneal"],
    1,
    ["Improvável.", "Correta.", "Improvável.", "Menos provável.", "Menos provável."],
    "Caso semelhante a 2018 — confira o gabarito oficial.", R_IDEA, P18);

  q(D5, IDE, "O nódulo de endometriose intestinal acomete tipicamente:",
    ["Só a mucosa", "A muscular própria (espessamento hipoecoico em 'cocar')", "Só a serosa sem espessamento", "A gordura mesentérica", "O apêndice sempre"],
    1,
    ["Mucosa preservada.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IDEA);

  q(D5, IDE, "Nódulo doloroso palpável acima da cicatriz de cesárea em mulher de 42 anos, cíclico:",
    ["Lipoma", "Abscesso", "Neoplasia", "Endometriose de parede", "Cisto sebáceo"],
    3,
    ["Não.", "Não.", "Não.", "Correta.", "Não."],
    "Gabarito de 2022.", R_IDEA, P22);

  q(D5, IDE, "Na avaliação de endometriose profunda, deve-se sempre:",
    ["Ignorar os rins", "Avaliar os rins (hidronefrose silenciosa)", "Fazer Doppler da umbilical", "Medir a TN", "Fazer mamografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IDEA);

  q(D5, IDE, "Nódulos de endometriose devem ser medidos:",
    ["Em um eixo", "Em 3 dimensões, com distância da borda anal no retossigmoide", "Só no 3D", "Não se medem", "Só pela RM"],
    1,
    ["Insuficiente.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IDEA);

  q(D5, IDE, "Endometrioma típico ao ultrassom:",
    ["Multilocular com papilas vascularizadas", "Unilocular com conteúdo em vidro fosco, pouco fluxo", "Anecoico com reforço", "Sólido irregular", "Com sombras e linhas"],
    1,
    ["Suspeito.", "Correta.", "Simples.", "Suspeito.", "Dermoide."],
    "", R_IDEA);

  /* ===== Dia 6 — sangramento e pós-menopausa ===== */
  q(D6, SUA, "Mulher de 21 anos com sangramento uterino disfuncional. O aspecto ecográfico mais provável é:",
    ["Endométrio espessado e ecogênico", "Cisto funcional", "Pólipo ou mioma submucoso", "Exame normal", "Líquido na cavidade"],
    3,
    ["Não típico.", "Não explica.", "Estrutural (PALM).", "Correta.", "Não."],
    "Gabarito alinhado à 2019.", R_IETA, P19);

  q(D6, SUA, "No sistema PALM-COEIN, o ultrassom é útil sobretudo para:",
    ["Coagulopatias", "As causas estruturais (pólipo, adenomiose, leiomioma, malignidade)", "Disfunção ovulatória sempre", "Iatrogenia", "Nenhuma"],
    1,
    ["Laboratório.", "Correta.", "Pode sugerir, mas não é o foco.", "História.", "Não."],
    "", R_IETA);

  q(D6, SUA, "Mulher de 45 anos com sangramento aumentado, endométrio de 24 mm e massa ovariana sólida de 5 cm:",
    ["Corpo lúteo hemorrágico", "Tumor de células da granulosa com hiperplasia endometrial", "Fibroma com hiperplasia", "Adenocarcinoma de ovário com metástase endometrial", "Normal"],
    1,
    ["Não.", "Correta (tumor produtor de estrogênio).", "Fibroma não produz estrogênio de forma típica.", "Menos provável.", "Não."],
    "Caso semelhante a 2019 — confira o gabarito oficial.", R_IETA, P19);

  q(D6, SUA, "Na pós-menopausa com sangramento, o corte de endométrio de baixo risco pelo ACOG é:",
    ["≤ 4 mm", "≤ 8 mm", "≤ 11 mm", "≤ 15 mm", "Sem corte"],
    0,
    ["Correta.", "Não.", "Usado por alguns em assintomáticas.", "Não.", "Há."],
    "", R_IETA);

  q(D6, SUA, "Endométrio espesso, heterogêneo, com junção interrompida em mulher de 65 anos com sangramento. Próximo passo:",
    ["Controle em 1 ano", "Amostragem endometrial/histeroscopia", "Nada", "TRH", "Mamografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D6, SUA, "Líquido na cavidade em pós-menopausa com camadas endometriais finas e regulares:",
    ["Câncer certo", "Em geral benigno (estenose cervical); medir as camadas sem o líquido", "Histerectomia", "Mola", "Gestação"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D6, SUA, "O estadiamento locorregional do câncer de endométrio é feito preferencialmente por:",
    ["Ultrassom transabdominal", "RM", "Mamografia", "Raio X", "Cintilografia"],
    1,
    ["Limitado.", "Correta (ultrassom TV especializado é alternativa).", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D6, SUA, "Na avaliação do câncer de colo uterino ao ultrassom, a invasão parametrial é sugerida por:",
    ["Aumento do endométrio", "Perda do halo/interface ecogênica do colo com o paramétrio", "Cistos de Naboth", "Pólipo cervical", "Útero retrovertido"],
    1,
    ["Não.", "Correta.", "Benigno.", "Benigno.", "Não."],
    "Gabarito de 2022.", R_IETA, P22);

  q(D6, SUA, "Na TRH sequencial, o endométrio deve ser medido:",
    ["No meio da fase de progestagênio", "Logo após o sangramento de privação", "Em qualquer dia", "Só no 3D", "Não deve ser medido"],
    1,
    ["Mais espesso.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  q(D6, SUA, "O 3D coronal do útero é especialmente útil para:",
    ["Medir o ovário", "Malformações müllerianas e relação de miomas/pólipos com a cavidade", "Doppler", "Endometriose intestinal", "Ascite"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IETA);

  /* ===== Dia 7 — mista de ginecologia ===== */
  q(D7, MIX, "Mulher de 33 anos com mioma cervical com componente subseroso: FIGO",
    ["4", "5", "6", "7", "8"],
    4,
    ["Não.", "Não.", "Não.", "Não.", "Correta."],
    "Repetição intencional do ponto de 2022.", R_FIGO, P22);

  q(D7, MIX, "Cisto ovariano funcional: é CORRETO:",
    ["Mais comum na menopausa", "> 2 cm na menacme é sempre patológico", "Cisto hemorrágico tem Doppler típico (sem fluxo interno)", "Contracepção hormonal predispõe", "Volume > 12 cc é diagnóstico de SOP"],
    2,
    ["Menacme.", "Folículo vai até 3 cm.", "Correta.", "Protege.", "SOP exige critérios de Rotterdam (≥ 10 cc é um deles)."],
    "Gabarito de 2022.", "ESHRE/ISUOG — ovário; Rotterdam/SOP 2023", P22);

  q(D7, MIX, "Achado ecográfico relacionado com DIP aguda:",
    ["Hidrossalpinge crônica anecoica", "Aumento do útero", "Útero doloroso à mobilização com o transdutor", "Cistos funcionais", "Espessamento de ligamentos"],
    2,
    ["Crônica.", "Inespecífico.", "Correta.", "Não.", "Não típico."],
    "Gabarito de 2022.", "Literatura de DIP (semana 6)", P22);

  q(D7, MIX, "Neonata de 15 dias com cisto simples de 4,1 cm no ovário direito:",
    ["Cisto funcional (estímulo hormonal materno)", "Neoplasia cística", "Teratoma", "Cisto mesotelial", "Cisto de inclusão"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "Gabarito de 2022; seguimento (risco de torção se > 4–5 cm).", "Literatura de pelve pediátrica (semana 7)", P22);

  q(D7, MIX, "Útero com fundo externo convexo e indentação interna de 6,8 mm ao 3D:",
    ["Útero arqueado", "Útero septado", "Útero bicorno", "Necessária RM", "Normal"],
    0,
    ["Correta (ASRM 2021: indentação < 1 cm e ângulo > 90°).", "Pelo ASRM exige indentação ≥ 1 cm e ângulo < 90°.", "Fundo externo é convexo.", "Não necessária.", "Arqueado é variante."],
    "Gabarito de 2022 (0,68 cm).", "ASRM 2021; ESHRE/ESGE 2013", P22);

  q(D7, MIX, "Cisto unilocular anecoico de 7 cm em pós-menopausa:",
    ["O-RADS 2", "O-RADS 4", "O-RADS 5", "O-RADS 3", "O-RADS 0"],
    0,
    ["Correta (simples ≤ 10 cm).", "Não.", "Não.", "≥ 10 cm.", "Não."],
    "Cisto simples pós-menopausa: risco muito baixo; casos de 2019 cobraram a conduta.", R_OR, P19);

  q(D7, MIX, "Adenomiose e mioma podem ser diferenciados ao Doppler porque:",
    ["Mioma tem fluxo translesional", "Mioma tem fluxo circunferencial; adenomiose, translesional", "Ambos são avasculares", "Adenomiose tem fluxo circunferencial", "Não se diferenciam"],
    1,
    ["Inverso.", "Correta.", "Não.", "Inverso.", "Diferenciam."],
    "", R_MUSA);

  q(D7, MIX, "Na torção ovariana, o achado mais comum é:",
    ["Aumento do volume ovariano", "Ausência de fluxo arterial", "Líquido livre", "Pedículo torcido", "Hiperecogenicidade difusa"],
    0,
    ["Correta (o fluxo pode estar presente).", "Nem sempre.", "Inespecífico.", "Específico, mas menos frequente.", "Não."],
    "Tema de 2018 — confira o gabarito oficial.", "Literatura de torção (semana 4)", P18);

  q(D7, MIX, "Mulher de 22 anos com estrutura hiperecogênica com sombra dentro de cisto ovariano (seta):",
    ["Coágulo em corpo lúteo", "Tubérculo de Rokitansky em teratoma cístico", "Fibroma", "Componente sólido indeterminado", "Calcificação de tumor misto"],
    1,
    ["Sem sombra, retrátil.", "Correta.", "Não.", "Não.", "Não."],
    "Caso semelhante a 2019 (imagem) — confira o gabarito oficial.", R_IOTA, P19);

  q(D7, MIX, "Mulher de 37 anos com miomectomia prévia; imagem cística multisseptada que envolve o ovário, moldando-se à pelve:",
    ["Cisto ovariano multisseptado", "Pseudocisto de inclusão peritoneal", "Neoplasia benigna", "Cisto paraovariano", "Tumor ovariano"],
    1,
    ["O ovário está dentro, não é a origem.", "Correta.", "Não.", "Não.", "Não."],
    "Caso semelhante a 2019 — confira o gabarito oficial.", R_OR, P19);
})();
