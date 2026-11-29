/* Título USG — semana 18 (29/03 a 04/04/2027): revisão de mama.
   Questões novas, escritas pela Sofia (autoria própria), voltadas a casos, no estilo da prova do CBR (A–E).
   Referências: ACR BI-RADS 5ª ed.; Stavros (1995); Berg; CBR/SBM/FEBRASGO (2023); FDA (BIA-ALCL); ACR Practice Parameter. */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const D1 = "2027-03-29", D2 = "2027-03-30", D3 = "2027-03-31", D4 = "2027-04-01", D5 = "2027-04-02", D6 = "2027-04-03", D7 = "2027-04-04";
  const LEX = "Revisão: léxico BI-RADS", CAT = "Revisão: categorias e conduta", BEN = "Revisão: lesões benignas", MAL = "Revisão: lesões malignas e mama densa", IMP = "Revisão: implantes", PRO = "Revisão: procedimentos", MIX = "Revisão mista — mama";
  const R_BR = "ACR BI-RADS Atlas, 5ª ed. (2013)";
  const R_ST = "Stavros et al., Radiology 1995";
  const R_RAS = "Berg (ACRIN 6666); CBR/SBM/FEBRASGO (2023)";
  const R_IMP = "FDA — BIA-ALCL; ACR BI-RADS — implantes";
  const R_PRO = "ACR Practice Parameter — US-guided breast interventions";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s18-" + String(++n).padStart(3, "0"), dia, area: "mama", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — léxico ===== */
  q(D1, LEX, "Massa de 1,2 cm, oval, não paralela, com margem microlobulada. O descritor que mais pesa na categoria é:",
    ["Forma oval", "Tamanho", "Orientação não paralela e margem microlobulada", "Localização", "Idade"],
    2,
    ["Benigno.", "Não define.", "Correta.", "Não.", "Não sozinho."],
    "", R_BR);

  q(D1, LEX, "No léxico BI-RADS, 'circunscrita' é descritor de:",
    ["Forma", "Margem", "Orientação", "Padrão de eco", "Achado posterior"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, LEX, "Característica que sugere benignidade segundo Stavros:",
    ["Halo ecogênico espesso", "Cápsula fina ecogênica com forma elíptica", "Microlobulação", "Sombra", "Extensão ductal"],
    1,
    ["Maligna.", "Correta.", "Maligna.", "Maligna.", "Maligna."],
    "", R_ST, P19);

  q(D1, LEX, "Reforço acústico posterior numa massa sólida:",
    ["Exclui malignidade", "Pode ocorrer em carcinomas de alto grau e mucinosos", "Indica cisto sempre", "É descritor de margem", "É artefato sem valor"],
    1,
    ["Não.", "Correta.", "Não.", "Achado posterior.", "Tem valor."],
    "", R_BR);

  q(D1, LEX, "No ultrassom de mama, a gordura em relação ao parênquima é:",
    ["Hiperecogênica", "Hipoecoica", "Anecoica", "Igual", "Calcificada"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR, P18);

  q(D1, LEX, "Espessamento cutâneo é definido a partir de:",
    ["0,5 mm", "> 2 mm", "> 10 mm", "> 1 cm", "Não existe"],
    1,
    ["Normal.", "Correta.", "Não.", "Não.", "Existe."],
    "", R_BR);

  q(D1, LEX, "Massa hiperecogênica homogênea, oval, compressível, no subcutâneo:",
    ["Carcinoma", "Lipoma", "Abscesso", "Metástase", "Cisto complicado"],
    1,
    ["Raro.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, LEX, "A varredura radial/antirradial favorece a identificação de:",
    ["Calcificações", "Extensão intraductal e ductos dilatados", "Implantes", "Linfonodos supraclaviculares", "Pele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, LEX, "Descritor de mamografia que NÃO faz parte do léxico de ultrassom:",
    ["Forma", "Margem", "Densidade da massa", "Orientação", "Achados posteriores"],
    2,
    ["Faz.", "Faz.", "Correta.", "Faz.", "Faz."],
    "", R_BR);

  q(D1, LEX, "Uma massa redonda, circunscrita, hipoecoica, com reforço, em mulher de 70 anos, nova:",
    ["BI-RADS 2", "Considerar biópsia (pode ser carcinoma circunscrito)", "BI-RADS 1", "Ignorar", "BI-RADS 6"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 2 — categorias ===== */
  q(D2, CAT, "Massa oval, paralela, circunscrita, hipoecoica em mulher de 26 anos, primeira avaliação:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4A", "BI-RADS 5", "BI-RADS 0"],
    1,
    ["Sem estabilidade documentada.", "Correta.", "Sem descritor suspeito.", "Não.", "Não."],
    "", R_BR, P18);

  q(D2, CAT, "BI-RADS 3 tem seguimento recomendado de:",
    ["1 mês", "6 meses, depois 6 e 12 (2–3 anos no total)", "5 anos", "Nenhum", "Só RM"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Lesão BI-RADS 3 que cresceu 30% do diâmetro em 6 meses:",
    ["Manter 3", "Reclassificar para 4 e biopsiar", "Rebaixar para 2", "Alta", "Repetir em 2 anos"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Paciente com carcinoma confirmado por core, antes da cirurgia:",
    ["BI-RADS 5", "BI-RADS 6", "BI-RADS 4C", "BI-RADS 0", "BI-RADS 3"],
    1,
    ["Antes da biópsia.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR, P18);

  q(D2, CAT, "BI-RADS 4A corresponde a risco de:",
    ["≤ 2%", "> 2–10%", "> 10–50%", "> 50–95%", "≥ 95%"],
    1,
    ["3.", "Correta.", "4B.", "4C.", "5."],
    "", R_BR);

  q(D2, CAT, "Implante íntegro e linfonodo intramamário típico no mesmo exame:",
    ["BI-RADS 1", "BI-RADS 2", "BI-RADS 3", "BI-RADS 4", "BI-RADS 0"],
    1,
    ["Há achados.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Exame incompleto por falta de mamografia para correlacionar distorção vista no ultrassom:",
    ["BI-RADS 0", "BI-RADS 1", "BI-RADS 3", "BI-RADS 6", "BI-RADS 2"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Linfonodo axilar com córtex excêntrico de 5 mm e hilo deslocado:",
    ["Normal", "Suspeito — PAAF/core", "Intramamário típico", "BI-RADS 1", "Artefato"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Massa irregular, espiculada, com sombra e linfonodo axilar redondo sem hilo:",
    ["BI-RADS 3", "BI-RADS 4A", "BI-RADS 5", "BI-RADS 2", "BI-RADS 0"],
    2,
    ["Não.", "Subestima.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D2, CAT, "Nódulo palpável, circunscrito, hipoecoico, sem atenuação, com reforço, sem calcificações:",
    ["0", "2", "3", "4", "5"],
    2,
    ["Não.", "Não comprovadamente benigno.", "Correta.", "Sem descritor suspeito.", "Não."],
    "Caso semelhante a 2018 — confira o gabarito oficial.", R_BR, P18);

  /* ===== Dia 3 — benignas ===== */
  q(D3, BEN, "Cisto com septo fino (< 0,5 mm) único, sem componente sólido nem fluxo:",
    ["BI-RADS 2–3", "BI-RADS 5", "BI-RADS 4C", "BI-RADS 6", "BI-RADS 0"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "Septo espesso (≥ 0,5 mm) → 4.", R_BR);

  q(D3, BEN, "Mulher de 46 anos com fluxo papilar sanguinolento espontâneo, unilateral, de ducto único. A causa mais frequente é:",
    ["Carcinoma", "Papiloma intraductal", "Galactorreia", "Fibroadenoma", "Ectasia ductal"],
    1,
    ["Menos frequente.", "Correta.", "Bilateral.", "Não.", "Menos típico."],
    "", R_BR, P18);

  q(D3, BEN, "Lactante com febre, dor e coleção com debris e hiperemia periférica:",
    ["Galactocele", "Abscesso — punção/drenagem guiada + antibiótico", "Carcinoma", "Adenoma da lactação", "Fibroadenoma"],
    1,
    ["Sem inflamação.", "Correta.", "Menos provável.", "Sólido.", "Não."],
    "", R_BR);

  q(D3, BEN, "Massa de 6 cm, lobulada, com fendas císticas, crescimento rápido, mulher de 48 anos:",
    ["Fibroadenoma típico — BI-RADS 3", "Tumor filoides — exérese", "Cisto simples", "Lipoma", "Ginecomastia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, BEN, "Homem de 18 anos com tecido hipoecoico retroareolar central bilateral:",
    ["Carcinoma", "Ginecomastia (puberal)", "Pseudoginecomastia", "Abscesso", "Linfonodo"],
    1,
    ["Excêntrico.", "Correta.", "Gordura.", "Não.", "Não."],
    "", R_BR);

  q(D3, BEN, "Massa encapsulada com gordura e tecido glandular:",
    ["Hamartoma", "Carcinoma", "Filoides", "Papiloma", "Cisto"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, BEN, "Após cirurgia, cisto oleoso com calcificação em casca de ovo na mamografia:",
    ["Recidiva", "Necrose gordurosa — BI-RADS 2", "Carcinoma", "Papiloma", "Filoides"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR, P18);

  q(D3, BEN, "Jovem não lactante com trajetos hipoecoicos e fístulas, simulando câncer:",
    ["Mastite granulomatosa — confirmar com biópsia", "Galactocele", "Lipoma", "Fibroadenoma", "Cisto simples"],
    0,
    ["Correta.", "Lactação.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, BEN, "Menina de 9 anos com 'caroço' retroareolar unilateral (disco hipoecoico). Conduta:",
    ["Core biopsy", "Reconhecer botão mamário e não biopsiar", "Exérese", "Mamografia", "RM"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, BEN, "Cordão subcutâneo tubular, sem fluxo, não compressível, doloroso:",
    ["Ducto dilatado", "Doença de Mondor", "Carcinoma", "Linfonodo", "Abscesso"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 4 — malignas e mama densa ===== */
  q(D4, MAL, "O tipo de câncer de mama mais frequente é:",
    ["Lobular", "Ductal invasivo (tipo não especial)", "Mucinoso", "Tubular", "Papilífero"],
    1,
    ["≈ 10%.", "Correta.", "Raro.", "Raro.", "Raro."],
    "", R_BR);

  q(D4, MAL, "Área de sombra mal definida, sem massa, multicêntrica, em mulher com câncer contralateral:",
    ["Fibroadenoma", "Carcinoma lobular invasivo — RM para estadiamento", "Lipoma", "Cisto", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, MAL, "Massa redonda, quase circunscrita, com reforço, em mulher de 38 anos, crescimento rápido entre mamografias:",
    ["Fibroadenoma certo", "Suspeitar carcinoma de alto grau/triplo-negativo — biópsia", "Cisto simples", "Lipoma", "Galactocele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, MAL, "Pele espessada, edema e eritema difusos sem resposta a antibiótico em 2 semanas:",
    ["Mastite — trocar antibiótico", "Carcinoma inflamatório — biópsia (inclusive de pele)", "Lipoma", "Ginecomastia", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, MAL, "Na mama densa, a mamografia:",
    ["Tem sensibilidade maior", "Tem sensibilidade reduzida (efeito máscara)", "É contraindicada", "Não muda", "Detecta todas as lesões"],
    1,
    ["Não.", "Correta.", "Não.", "Muda.", "Não."],
    "", R_RAS);

  q(D4, MAL, "Paciente BRCA1 de 32 anos. O rastreamento recomendado inclui:",
    ["Só ultrassom anual", "RM anual (com mamografia conforme idade/protocolo)", "Nada até 50 anos", "Termografia", "Mamografia bienal aos 50"],
    1,
    ["Insuficiente.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D4, MAL, "Hiperplasia ductal atípica na core biopsy:",
    ["Alta", "Exérese (risco de subestimação)", "Quimioterapia", "Controle em 5 anos", "BI-RADS 2"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, MAL, "Homem de 72 anos com massa irregular excêntrica ao mamilo:",
    ["Ginecomastia", "Suspeita de carcinoma — biópsia", "Lipoma", "Normal", "Pseudoginecomastia"],
    1,
    ["Central.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, MAL, "O ultrassom complementar em mama densa acrescenta cerca de:",
    ["0,1/1.000", "2–4 cânceres/1.000", "20/1.000", "100/1.000", "Nenhum"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_RAS);

  q(D4, MAL, "Distorção arquitetural sem cirurgia prévia:",
    ["BI-RADS 2", "Biópsia (cicatriz radial × carcinoma)", "Controle em 2 anos", "Nada", "BI-RADS 1"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 5 — implantes ===== */
  q(D5, IMP, "Múltiplas linhas ecogênicas paralelas dentro do implante:",
    ["Implante íntegro", "Rotura intracapsular (degrau de escada)", "Rotura extracapsular", "Seroma", "Contratura"],
    1,
    ["Não.", "Correta.", "Tempestade de neve.", "Líquido.", "Clínica."],
    "", R_IMP);

  q(D5, IMP, "Linfonodo axilar com padrão em tempestade de neve em paciente com implante:",
    ["Metástase", "Silicone (rotura extracapsular/migração)", "Linfoma", "Normal", "Tuberculose"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Seroma periprotético unilateral 10 anos após implante texturizado:",
    ["Observar", "Punção guiada para citologia, CD30 e citometria", "Antibiótico", "Retirar sem exames", "Mamografia apenas"],
    1,
    ["Não.", "Correta (BIA-ALCL).", "Não.", "Não.", "Não."],
    "", R_IMP);

  q(D5, IMP, "O exame mais sensível para rotura de silicone é:",
    ["Ultrassom", "RM sem contraste", "Mamografia", "TC", "Exame clínico"],
    1,
    ["Bom, menos.", "Correta.", "Limitada.", "Não.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Dobras radiais do implante:",
    ["São rotura", "São normais", "São BIA-ALCL", "São contratura", "São siliconoma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Rotura de implante de soro manifesta-se por:",
    ["Linguine", "Esvaziamento evidente", "Tempestade de neve", "Seroma tardio", "Nada"],
    1,
    ["Silicone.", "Correta.", "Silicone.", "ALCL.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Sinal do linguine é visto em:",
    ["US de mama normal", "RM de rotura intracapsular", "Mamografia de cisto", "Doppler", "Elastografia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Injeções de silicone livre na mama limitam o ultrassom por:",
    ["Reforço", "Sombra suja difusa", "Hiperemia", "Calcificações finas", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Limita."],
    "", R_IMP);

  q(D5, IMP, "O BIA-ALCL associa-se a implantes:",
    ["Lisos", "Texturizados", "De soro apenas", "Sem relação", "Retroglandulares apenas"],
    1,
    ["Raros.", "Correta.", "Não.", "Há.", "Não."],
    "", R_IMP);

  q(D5, IMP, "Contratura capsular é avaliada por:",
    ["Elastografia", "Classificação clínica de Baker", "Doppler", "Biópsia", "PAAF"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_IMP);

  /* ===== Dia 6 — procedimentos ===== */
  q(D6, PRO, "Massa BI-RADS 4B de 1,5 cm visível ao ultrassom. O procedimento de escolha é:",
    ["PAAF", "Core biopsy guiada por ultrassom", "Biópsia cirúrgica direta", "Aspiração", "Controle"],
    1,
    ["Só citologia.", "Correta.", "Não primeira.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "A agulha da core biopsy deve ser:",
    ["Perpendicular ao tórax", "Paralela ao tórax", "Direcionada à axila", "Inserida pelo mamilo", "Qualquer"],
    1,
    ["Pneumotórax.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Complicação mais comum da biópsia percutânea:",
    ["Pneumotórax", "Hematoma", "Disseminação", "Infecção grave", "Óbito"],
    1,
    ["Raro.", "Correta.", "Rara.", "Rara.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Antes da quimioterapia neoadjuvante, deve-se:",
    ["Colocar clipe na lesão (e no linfonodo comprovado)", "Fazer PAAF de rotina", "Esvaziar a axila", "Repetir mamografia", "Nada"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Core de lesão BI-RADS 5 com resultado 'tecido mamário normal':",
    ["Alta", "Discordante — nova biópsia ou exérese", "Controle anual", "BI-RADS 2", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Cisto aspirado com líquido sanguinolento:",
    ["Descartar", "Enviar para citologia", "Alta", "Mastectomia", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Para avaliar linfonodo axilar suspeito, o procedimento mais simples é:",
    ["PAAF ou core guiada", "Biópsia cirúrgica obrigatória", "Mamografia", "RM", "Nada"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Biópsia a vácuo é preferível para:",
    ["Cistos simples", "Lesões pequenas, calcificações e exérese de benignos", "Abscesso", "Implante", "Linfonodo grande"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Documentar a agulha atravessando a lesão após o disparo comprova:",
    ["Fluxo", "Amostragem adequada", "Tamanho", "Dureza", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_PRO);

  q(D6, PRO, "Localização pré-operatória de lesão não palpável pode usar:",
    ["Fio-guia, semente radioativa/magnética ou ROLL", "Só palpação", "Doppler", "Elastografia", "PAAF"],
    0,
    ["Correta.", "Não palpável.", "Não.", "Não.", "Não."],
    "", R_PRO);

  /* ===== Dia 7 — mista ===== */
  q(D7, MIX, "Gestante de 30 anos com massa palpável persistente há 4 semanas. Conduta:",
    ["Aguardar o fim da amamentação", "Ultrassom e biópsia se necessário", "Nada", "RM com gadolínio", "Mastectomia"],
    1,
    ["Atrasa diagnóstico.", "Correta.", "Não.", "Gadolínio evitado.", "Não."],
    "", R_BR);

  q(D7, MIX, "Cistos complicados múltiplos e bilaterais semelhantes:",
    ["BI-RADS 2", "BI-RADS 4", "BI-RADS 5", "BI-RADS 0", "BI-RADS 6"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Massa com septo espesso e nódulo mural vascularizado em mulher de 62 anos:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 — core do componente sólido", "BI-RADS 1", "BI-RADS 6"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Mulher de 55 anos com diabetes tipo 1 desde a infância e área muito hipoecoica com sombra intensa:",
    ["Mastopatia diabética provável — mas biópsia costuma ser necessária", "Lipoma", "Cisto simples", "Normal", "Galactocele"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Cicatriz cirúrgica estável há 3 anos, espiculada, ligada à pele:",
    ["BI-RADS 5", "BI-RADS 2", "BI-RADS 4C", "BI-RADS 6", "BI-RADS 0"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "O ultrassom é o primeiro exame em mulher de 24 anos com nódulo palpável porque:",
    ["A mama jovem é densa e o ultrassom caracteriza bem massas", "Mamografia é proibida", "Detecta microcalcificações melhor", "Dispensa biópsia", "É obrigatório por lei"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Lesão na derme com trajeto até a pele, aspecto em camadas:",
    ["Cisto de inclusão epidérmica — BI-RADS 2", "Carcinoma", "Linfonodo", "Abscesso profundo", "Papiloma"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Galactorreia bilateral em mulher não lactante, sem massa:",
    ["Biópsia", "Prolactina e revisão de medicamentos", "Mastectomia", "Ductografia", "RM de mama"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não primeiro."],
    "", R_BR);

  q(D7, MIX, "Lesão 4A com core benigna e concordante:",
    ["Cirurgia obrigatória", "Seguimento de imagem (6–12 meses)", "Quimioterapia", "Nada nunca mais", "Rebiópsia sempre"],
    1,
    ["Não.", "Correta.", "Não.", "Seguimento.", "Não."],
    "", R_PRO);

  q(D7, MIX, "Assinale a CORRETA:",
    ["Halo ecogênico espesso é sinal benigno", "Cisto oleoso é atípico na mamografia", "BI-RADS 6 significa câncer já comprovado por biópsia", "Reforço posterior exclui câncer", "Botão mamário deve ser biopsiado"],
    2,
    ["Margem indistinta.", "É típico.", "Correta.", "Não.", "Nunca."],
    "Fecha a revisão de mama.", R_BR, P18);
})();
