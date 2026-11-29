/* Título USG — semana 14 (01 a 07/03/2027): Mama 2 — lesões.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ACR BI-RADS 5ª ed.; Berg (cistos 2003; ACRIN 6666); CBR/SBM/FEBRASGO (2023); ACR Appropriateness Criteria. */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const D1 = "2027-03-01", D2 = "2027-03-02", D3 = "2027-03-03", D4 = "2027-03-04", D5 = "2027-03-05", D6 = "2027-03-06", D7 = "2027-03-07";
  const CIS = "Cistos e fibroadenoma", CAR = "Carcinomas da mama", DEN = "Mama densa e rastreamento", MAS = "Mastite, abscesso e galactocele", GES = "Gestação, infância e ginecomastia", PAP = "Papiloma, derrame e lesões de risco", MIX = "Revisão mista — mama 2";
  const R_BR = "ACR BI-RADS Atlas, 5ª ed. (2013)";
  const R_BERG = "Berg et al., AJR 2003 (cistos); ACRIN 6666 (JAMA 2008/2012)";
  const R_RAS = "Urban et al., recomendações CBR/SBM/FEBRASGO (Radiol Bras 2023)";
  const R_ACR = "ACR Appropriateness Criteria — mama";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s14-" + String(++n).padStart(3, "0"), dia, area: "mama", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — cistos e fibroadenoma ===== */
  q(D1, CIS, "Critérios do cisto simples ao ultrassom:",
    ["Ecos internos e parede espessa", "Anecoico, circunscrito, parede fina e reforço posterior", "Sombra posterior", "Fluxo interno", "Septos espessos"],
    1,
    ["Complexo.", "Correta.", "Não.", "Sólido.", "Complexo."],
    "BI-RADS 2.", R_BR);

  q(D1, CIS, "Cisto complicado isolado, sem componente sólido nem fluxo, é classificado como:",
    ["BI-RADS 1", "BI-RADS 3", "BI-RADS 5", "BI-RADS 6", "BI-RADS 4C"],
    1,
    ["Não.", "Correta (múltiplos bilaterais podem ser 2).", "Não.", "Não.", "Não."],
    "", R_BERG);

  q(D1, CIS, "Massa cística com septo espesso (≥ 0,5 mm) ou nódulo mural é:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 — biópsia do componente sólido", "BI-RADS 1", "BI-RADS 0"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_BERG);

  q(D1, CIS, "Microcistos agrupados (< 2–3 mm, septos finos, sem sólido) são, em geral:",
    ["BI-RADS 3 (ou 2 se típicos de metaplasia apócrina)", "BI-RADS 5", "BI-RADS 4C", "BI-RADS 6", "BI-RADS 0"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BERG);

  q(D1, CIS, "O tumor sólido benigno mais comum em mulheres jovens é:",
    ["Lipoma", "Fibroadenoma", "Hamartoma", "Papiloma", "Filoides"],
    1,
    ["Não.", "Correta.", "Raro.", "Intraductal.", "Raro."],
    "", R_BR);

  q(D1, CIS, "Mulher de 45 anos com massa de 5 cm, de crescimento rápido, lobulada, com fendas císticas internas. A hipótese principal é:",
    ["Cisto simples", "Tumor filoides", "Lipoma", "Linfonodo", "Galactocele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Exérese com margem.", R_BR);

  q(D1, CIS, "Fibroadenoma com calcificações grosseiras em 'pipoca' em mulher pós-menopausa é:",
    ["BI-RADS 2", "BI-RADS 4C", "BI-RADS 5", "BI-RADS 0", "BI-RADS 6"],
    0,
    ["Correta (involuído).", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, CIS, "Sobre o fibroadenoma, é CORRETO:",
    ["É sempre hiperecogênico", "Em geral é hipoecoico, oval, paralelo e circunscrito", "Tem margens espiculadas", "É maligno", "Não aparece em adolescentes"],
    1,
    ["Não.", "Correta (2018 cobrou).", "Não.", "Não.", "Juvenil."],
    "", R_BR, P18);

  q(D1, CIS, "Um cisto com ecos internos que se movem com a mudança de decúbito e sem fluxo ao Doppler é:",
    ["Massa sólida", "Cisto complicado (debris móvel)", "Carcinoma", "Papiloma", "Linfonodo"],
    1,
    ["Não.", "Correta.", "Não.", "Teria componente fixo com fluxo.", "Não."],
    "", R_BERG);

  q(D1, CIS, "A conduta para massa cística complexa com componente sólido vascularizado é:",
    ["Controle em 1 ano", "Biópsia por agulha grossa do componente sólido", "Aspiração e alta sem análise", "Nada", "RM e nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BERG);

  /* ===== Dia 2 — carcinomas ===== */
  q(D2, CAR, "O tipo histológico mais frequente de câncer de mama é:",
    ["Lobular invasivo", "Ductal invasivo (tipo não especial)", "Mucinoso", "Medular", "Tubular"],
    1,
    ["≈ 10%.", "Correta (≈ 75–80%).", "Raro.", "Raro.", "Raro."],
    "", R_BR);

  q(D2, CAR, "Carcinoma que frequentemente é sutil, com distorção ou sombra sem massa, multicêntrico e bilateral:",
    ["Ductal invasivo", "Lobular invasivo", "Mucinoso", "Papilífero", "Medular"],
    1,
    ["Mais evidente.", "Correta.", "Circunscrito.", "Intracístico.", "Circunscrito."],
    "RM ajuda no estadiamento.", R_BR);

  q(D2, CAR, "Carcinoma que pode simular lesão benigna (circunscrito, com reforço posterior):",
    ["Lobular clássico", "Mucinoso / triplo-negativo de alto grau", "Tubular", "Ductal com desmoplasia", "Cicatriz radial"],
    1,
    ["Sombra.", "Correta.", "Espiculado pequeno.", "Sombra.", "Não é carcinoma."],
    "", R_BR);

  q(D2, CAR, "O principal achado de imagem do carcinoma ductal in situ é:",
    ["Massa com reforço", "Microcalcificações na mamografia", "Cisto simples", "Linfonodo", "Espessamento de pele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAR, "Mama aumentada, eritematosa, com pele espessada e edema, sem resposta a antibiótico em mulher de 55 anos:",
    ["Mastite puerperal", "Carcinoma inflamatório — biópsia", "Lipoma", "Ginecomastia", "Galactocele"],
    1,
    ["Não puérpera.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAR, "Massa irregular, espiculada, não paralela, com sombra e halo ecogênico:",
    ["Fibroadenoma", "Carcinoma ductal invasivo", "Cisto", "Lipoma", "Linfonodo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "BI-RADS 5.", R_BR);

  q(D2, CAR, "No homem, uma massa excêntrica ao mamilo, irregular, unilateral, sugere:",
    ["Ginecomastia", "Carcinoma", "Pseudoginecomastia", "Botão mamário", "Normal"],
    1,
    ["Central.", "Correta.", "Gordura.", "Não.", "Não."],
    "", R_ACR);

  q(D2, CAR, "Massa intracística sólida com fluxo em mulher idosa sugere:",
    ["Cisto simples", "Carcinoma papilífero intracístico (ou papiloma)", "Galactocele", "Lipoma", "Abscesso"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Biópsia.", R_BR);

  q(D2, CAR, "Sobre a avaliação da margem de uma massa sólida, é CORRETO:",
    ["Basta um corte", "Deve-se avaliar toda a margem; um trecho angulado ou microlobulado já tira da categoria 3", "Só importa o centro", "Margem não importa", "Só a elastografia define"],
    1,
    ["Não.", "Correta.", "Não.", "Importa muito.", "Não."],
    "", R_BR);

  q(D2, CAR, "Massas circunscritas, hipoecoicas e múltiplas em paciente com melanoma sugerem:",
    ["Fibroadenomas", "Metástases intramamárias", "Cistos simples", "Lipomas", "Normal"],
    1,
    ["Possível, mas contexto.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 3 — mama densa ===== */
  q(D3, DEN, "São consideradas mamas densas as categorias de composição:",
    ["a e b", "c e d", "só a", "b e c", "só b"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Heterogeneamente e extremamente densas.", R_RAS);

  q(D3, DEN, "A mama densa:",
    ["Aumenta a sensibilidade da mamografia", "Reduz a sensibilidade da mamografia e é fator de risco independente", "Não tem importância", "Exclui câncer", "Só existe após 70 anos"],
    1,
    ["Inverso.", "Correta.", "Tem.", "Não.", "Mais comum em jovens."],
    "", R_RAS);

  q(D3, DEN, "O ultrassom complementar em mamas densas detecta, além da mamografia, aproximadamente:",
    ["0,1 câncer/1.000", "2–4 cânceres/1.000", "50/1.000", "100/1.000", "Nenhum"],
    1,
    ["Subestimado.", "Correta.", "Exagero.", "Exagero.", "Detecta."],
    "Com mais falso-positivos.", R_BERG);

  q(D3, DEN, "O método suplementar mais sensível para mulheres de alto risco é:",
    ["Ultrassom", "Ressonância magnética", "Termografia", "Exame clínico", "Elastografia"],
    1,
    ["Menos sensível.", "Correta.", "Não recomendada.", "Não.", "Não."],
    "", R_RAS);

  q(D3, DEN, "Para as sociedades médicas brasileiras (CBR/SBM/FEBRASGO), o rastreamento de risco habitual é:",
    ["Mamografia bienal dos 50 aos 69 anos", "Mamografia anual a partir dos 40 anos", "Ultrassom anual a partir dos 20", "RM anual para todas", "Não rastrear"],
    1,
    ["Recomendação histórica do Ministério da Saúde.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D3, DEN, "É critério de alto risco para indicar RM de rastreamento:",
    ["Mama densa isolada em todas as diretrizes", "Risco vitalício ≥ 20% (ex.: mutação BRCA) ou radioterapia torácica antes dos 30 anos", "Idade de 45 anos", "Cisto simples", "Fibroadenoma"],
    1,
    ["Considerada em parte das diretrizes, mas não é o critério clássico.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D3, DEN, "Desvantagem do ultrassom complementar no rastreamento:",
    ["Radiação", "Mais falso-positivos e biópsias com baixo VPP", "Contraste", "Não detecta invasivos", "Custo zero"],
    1,
    ["Não tem.", "Correta.", "Não usa.", "Detecta.", "Não."],
    "", R_BERG);

  q(D3, DEN, "A tomossíntese em relação à mamografia 2D:",
    ["Reduz detecção", "Aumenta detecção e reduz reconvocações", "Usa ultrassom", "Dispensa compressão", "Substitui RM em alto risco"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D3, DEN, "Os cânceres detectados apenas pelo ultrassom complementar costumam ser:",
    ["In situ com calcificações", "Invasivos, pequenos e com axila negativa", "Avançados", "Benignos", "Inflamatórios"],
    1,
    ["Mamografia detecta melhor.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BERG);

  q(D3, DEN, "Composição 'b' na mamografia significa:",
    ["Adiposa", "Áreas esparsas de tecido fibroglandular", "Heterogeneamente densa", "Extremamente densa", "Implante"],
    1,
    ["a.", "Correta.", "c.", "d.", "Não."],
    "", R_RAS);

  /* ===== Dia 4 — mastite, abscesso, galactocele ===== */
  q(D4, MAS, "Puérpera com mastite e área flutuante; ultrassom mostra coleção com debris e hiperemia periférica. A conduta é:",
    ["Só antibiótico", "Punção aspirativa ou drenagem guiada por ultrassom + antibiótico", "Suspender amamentação definitivamente", "Mastectomia", "Biópsia por agulha grossa"],
    1,
    ["Insuficiente.", "Correta.", "Não necessário.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "O agente mais comum da mastite puerperal é:",
    ["E. coli", "Staphylococcus aureus", "Mycobacterium", "Candida", "Vírus"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Mulher jovem, com filhos, não lactante, com múltiplas coleções e trajetos hipoecoicos tubulares e fístulas, simulando carcinoma:",
    ["Galactocele", "Mastite granulomatosa idiopática", "Fibroadenoma", "Lipoma", "Ginecomastia"],
    1,
    ["Lactação.", "Correta — confirmar com biópsia.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Lesão em lactante com nível gordura-líquido e aspiração de material leitoso:",
    ["Abscesso", "Galactocele", "Carcinoma", "Hamartoma", "Seroma"],
    1,
    ["Pus.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Abscesso subareolar recorrente com fístula periareolar em fumante:",
    ["Mastite puerperal", "Mastite periductal (Zuska)", "Carcinoma inflamatório", "Fibroadenoma", "Galactocele"],
    1,
    ["Não puérpera.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "No abscesso mamário, o Doppler tipicamente mostra:",
    ["Fluxo central intenso", "Hiperemia periférica sem fluxo central", "Ausência de fluxo em toda a região", "Aliasing", "Fluxo venoso pulsátil"],
    1,
    ["Sólido.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Mastite sem resposta a antibiótico após 1–2 semanas, em não lactante:",
    ["Trocar antibiótico indefinidamente", "Excluir carcinoma inflamatório (biópsia)", "Alta", "Compressas", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Mastite sem coleção ao ultrassom em lactante. A recomendação é:",
    ["Suspender a amamentação", "Antibiótico e manter esvaziamento/amamentação", "Drenagem cirúrgica", "Biópsia", "Mamografia urgente"],
    1,
    ["Não.", "Correta.", "Sem coleção.", "Não.", "Não."],
    "", R_ACR);

  q(D4, MAS, "Achado ultrassonográfico da mastite sem abscesso:",
    ["Cisto simples", "Edema e hiperecogenicidade da gordura com espessamento do tecido e hiperemia", "Massa espiculada", "Calcificações", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Há achados."],
    "", R_ACR);

  q(D4, MAS, "A galactocele é mais frequente:",
    ["Na pós-menopausa", "Na lactação ou logo após", "Na infância", "Em homens", "Em usuárias de tamoxifeno"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  /* ===== Dia 5 — gestação, infância, ginecomastia ===== */
  q(D5, GES, "Gestante de 28 anos com massa palpável. O primeiro exame de imagem é:",
    ["Mamografia", "Ultrassom", "RM com gadolínio", "PET", "Nenhum até o parto"],
    1,
    ["Pode complementar.", "Correta.", "Gadolínio evitado.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Massa palpável persistente na gestação deve:",
    ["Ser observada até após a amamentação", "Ser investigada, com biópsia se necessário (é segura)", "Ser ignorada", "Indicar interrupção", "Só ser vista por RM"],
    1,
    ["Atrasa diagnóstico de câncer associado à gestação.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Lesão própria da lactação, oval e circunscrita, que pode crescer rapidamente:",
    ["Carcinoma lobular", "Adenoma da lactação", "Lipoma", "Cicatriz radial", "Filoides maligno"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Menina de 8 anos com 'nódulo' retroareolar unilateral hipoecoico em disco. A conduta é:",
    ["Biópsia", "Reconhecer botão mamário e não biopsiar", "Exérese", "Mamografia", "Quimioterapia"],
    1,
    ["Pode lesar o desenvolvimento.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Ginecomastia ao ultrassom aparece como:",
    ["Massa excêntrica irregular", "Tecido hipoecoico retroareolar central (em leque, nodular ou dendrítico)", "Gordura apenas", "Cisto simples", "Calcificações"],
    1,
    ["Câncer.", "Correta.", "Pseudoginecomastia.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Aumento mamário em homem obeso sem tecido glandular retroareolar:",
    ["Ginecomastia", "Pseudoginecomastia", "Carcinoma", "Lipoma único", "Abscesso"],
    1,
    ["Teria tecido.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Medicamento que pode causar ginecomastia:",
    ["Paracetamol", "Espironolactona", "Amoxicilina", "Omeprazol apenas em crianças", "Insulina"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Também anabolizantes, antiandrógenos.", R_ACR);

  q(D5, GES, "A mama na gestação/lactação ao ultrassom mostra:",
    ["Gordura predominante", "Parênquima aumentado, ductos dilatados e hipervascularização", "Atrofia", "Calcificações difusas", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Recém-nascido com aumento mamário bilateral nos primeiros dias:",
    ["Tumor", "Efeito transitório de hormônios maternos", "Abscesso obrigatório", "Puberdade precoce", "Ginecomastia patológica"],
    1,
    ["Não.", "Correta.", "Pode ocorrer se inflamado, mas não é o habitual.", "Não.", "Não."],
    "", R_ACR);

  q(D5, GES, "Massa em adolescente de 15 anos, oval, circunscrita, de 3 cm, crescendo:",
    ["Carcinoma ductal", "Fibroadenoma (juvenil)", "Metástase", "Linfoma", "Ginecomastia"],
    1,
    ["Raríssimo.", "Correta.", "Raro.", "Raro.", "Não."],
    "", R_BR);

  /* ===== Dia 6 — papiloma, derrame, B3 ===== */
  q(D6, PAP, "A etiologia mais frequente de fluxo papilar sanguinolento unilateral em paciente de 46 anos é:",
    ["Carcinoma de mama", "Papiloma intraductal", "Alteração funcional", "Fibroadenoma celular", "Adenose"],
    1,
    ["Menos frequente.", "Correta.", "Bilateral.", "Não.", "Não."],
    "Gabarito de 2018.", R_ACR, P18);

  q(D6, PAP, "É característica de derrame papilar patológico:",
    ["Bilateral e múltiplos ductos", "Espontâneo, unilateral, ducto único, sanguinolento ou seroso", "Leitoso à expressão", "Esverdeado bilateral", "Só à expressão"],
    1,
    ["Fisiológico.", "Correta.", "Fisiológico.", "Fisiológico.", "Fisiológico."],
    "", R_ACR);

  q(D6, PAP, "Achado ultrassonográfico típico de papiloma:",
    ["Massa espiculada periférica", "Massa sólida intraductal em ducto dilatado retroareolar, com pedículo vascular", "Cisto simples", "Calcificações difusas", "Linfonodo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D6, PAP, "Derrame sanguinolento com mamografia e ultrassom negativos. O próximo exame é:",
    ["Nada", "RM (ou ductografia)", "PET", "Cintilografia óssea", "Repetir em 5 anos"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D6, PAP, "Galactorreia bilateral espontânea em mulher não lactante deve motivar:",
    ["Biópsia", "Dosar prolactina e revisar medicamentos", "Mastectomia", "RM de mama", "Ductografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não primeiro.", "Não."],
    "", R_ACR);

  q(D6, PAP, "É lesão de risco (B3) que em geral exige exérese após core biópsia:",
    ["Fibroadenoma típico", "Hiperplasia ductal atípica", "Cisto simples", "Linfonodo intramamário", "Lipoma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D6, PAP, "Distorção arquitetural que imita carcinoma, mas é lesão benigna de risco:",
    ["Lipoma", "Cicatriz radial / lesão esclerosante complexa", "Cisto", "Fibroadenoma", "Galactocele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D6, PAP, "Core biópsia de lesão BI-RADS 5 com resultado 'fibrose'. A conduta é:",
    ["Alta", "Considerar discordante: nova biópsia ou exérese", "Controle em 2 anos", "BI-RADS 2", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Concordância radiopatológica.", R_ACR);

  q(D6, PAP, "A neoplasia lobular (HLA/CLIS clássico) é sobretudo:",
    ["Câncer invasivo", "Marcador de risco aumentado bilateral", "Lesão infecciosa", "Variante normal", "Fibroadenoma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D6, PAP, "Papiloma com atipia na core biópsia:",
    ["Alta", "Exérese cirúrgica", "Controle anual", "Quimioterapia", "Radioterapia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Cistos complicados múltiplos e bilaterais, semelhantes entre si:",
    ["BI-RADS 2", "BI-RADS 4", "BI-RADS 5", "BI-RADS 0", "BI-RADS 6"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BERG);

  q(D7, MIX, "Massa oval circunscrita com reforço em mulher de 60 anos, nova em relação a exame de 1 ano atrás:",
    ["BI-RADS 2", "BI-RADS 3 automático", "Considerar biópsia (lesão nova sólida em idade de risco — pode ser carcinoma circunscrito)", "Alta", "BI-RADS 1"],
    2,
    ["Não.", "Lesão nova sólida em pós-menopausa merece cautela.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "O ultrassom é o exame inicial na mulher de 25 anos com massa palpável porque:",
    ["Mamografia é proibida", "A mama densa jovem limita a mamografia e o ultrassom caracteriza bem massas", "É mais barato só", "Detecta melhor microcalcificações", "Dispensa biópsia"],
    1,
    ["Não é proibida.", "Correta.", "Não é o motivo principal.", "Não.", "Não."],
    "", R_ACR);

  q(D7, MIX, "Lesão em lactante com coleção, debris e hiperemia periférica, febre e dor:",
    ["Galactocele", "Abscesso", "Adenoma da lactação", "Carcinoma", "Cisto simples"],
    1,
    ["Sem inflamação.", "Correta.", "Sólido.", "Menos provável.", "Não."],
    "", R_ACR);

  q(D7, MIX, "Na mama densa, o efeito máscara significa:",
    ["Mais calcificações", "Tecido denso esconde lesões na mamografia", "Erro do ultrassom", "Artefato de RM", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D7, MIX, "Homem de 70 anos com massa irregular excêntrica de 2 cm e derrame sanguinolento:",
    ["Ginecomastia", "Suspeita de carcinoma — biópsia", "Pseudoginecomastia", "Lipoma", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D7, MIX, "Tumor filoides difere do fibroadenoma por:",
    ["Ser menor", "Ser maior, crescer rápido, ter fendas císticas e ocorrer mais tarde (40–50 anos)", "Ser sempre maligno", "Ter sombra sempre", "Ser bilateral sempre"],
    1,
    ["Não.", "Correta.", "Benigno, borderline ou maligno.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Mastite granulomatosa idiopática e carcinoma podem ser diferenciados com segurança:",
    ["Pelo Doppler", "Pela biópsia", "Pela idade apenas", "Pela elastografia", "Pelo exame clínico"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ACR);

  q(D7, MIX, "Massa com componente cístico e sólido em mulher de 65 anos com derrame sanguinolento:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 — biópsia (papiloma × carcinoma papilífero)", "BI-RADS 1", "BI-RADS 6"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Sobre o rastreamento complementar com ultrassom na mama densa, é CORRETO:",
    ["Não detecta cânceres adicionais", "Detecta cânceres adicionais, mas aumenta falso-positivos", "Substitui a mamografia", "Tem radiação", "Só serve após 75 anos"],
    1,
    ["Detecta.", "Correta.", "Não.", "Não.", "Não."],
    "Fecha a semana.", R_BERG);
})();
