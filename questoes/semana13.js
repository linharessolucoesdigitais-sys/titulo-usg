/* Título USG — semana 13 (22 a 28/02/2027): Mama 1 — técnica e BI-RADS.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ACR BI-RADS Atlas 5ª ed. (2013), ACR Practice Parameter, Stavros (1995), WFUMB elastografia (2015). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const D1 = "2027-02-22", D2 = "2027-02-23", D3 = "2027-02-24", D4 = "2027-02-25", D5 = "2027-02-26", D6 = "2027-02-27", D7 = "2027-02-28";
  const TEC = "Anatomia e técnica da mama", LEX = "BI-RADS: forma, orientação, margem", ECO = "BI-RADS: eco, posterior, associados", CAT = "Categorias BI-RADS", LIN = "Linfonodos axilares", ELA = "Doppler e elastografia", MIX = "Revisão mista — mama 1";
  const R_BR = "ACR BI-RADS Atlas, 5ª ed. (2013) — Ultrasound";
  const R_ST = "Stavros et al., Radiology 1995;196:123-34";
  const R_EL = "WFUMB — breast elastography (UMB 2015)";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s13-" + String(++n).padStart(3, "0"), dia, area: "mama", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — anatomia e técnica ===== */
  q(D1, TEC, "Na mama, em relação ao parênquima fibroglandular, o tecido adiposo é:",
    ["Mais ecogênico", "Menos ecogênico (hipoecoico)", "Anecoico", "Igual", "Calcificado"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "A gordura é a referência de ecogenicidade do léxico.", R_BR, P18);

  q(D1, TEC, "O transdutor recomendado para o ultrassom de mama é:",
    ["Convexo de 3,5 MHz", "Linear de alta frequência (central ≥ 10 MHz)", "Setorial", "Endocavitário", "Qualquer"],
    1,
    ["Baixa resolução.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, TEC, "A varredura radial e antirradial é útil porque:",
    ["Reduz o tempo", "Acompanha a orientação dos ductos, mostrando extensão intraductal", "Evita o mamilo", "Substitui a mamografia", "É obrigatória para medir"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, TEC, "A localização correta de uma lesão no laudo inclui:",
    ["Só o quadrante", "Lado, posição em horas, distância do mamilo e profundidade/plano", "Só a profundidade", "Só o tamanho", "A cor do Doppler"],
    1,
    ["Insuficiente.", "Correta.", "Insuficiente.", "Insuficiente.", "Não."],
    "", R_BR);

  q(D1, TEC, "A maioria dos carcinomas de mama origina-se:",
    ["Na gordura subcutânea", "Na unidade ductolobular terminal", "No músculo peitoral", "Nos ligamentos de Cooper", "Na pele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D1, TEC, "A espessura normal da pele da mama ao ultrassom é de até cerca de:",
    ["0,5 mm", "2 mm", "6 mm", "10 mm", "15 mm"],
    1,
    ["Fina demais.", "Correta (pode ser um pouco maior na região areolar e inframamária).", "Espessada.", "Espessada.", "Não."],
    "", R_BR);

  q(D1, TEC, "Para examinar os quadrantes laterais, a paciente deve ficar preferencialmente:",
    ["Sentada", "Em decúbito oblíquo contralateral, com o braço elevado", "Em pé", "Em decúbito ventral", "Com os braços para baixo"],
    1,
    ["Não espalha a mama.", "Correta.", "Não.", "Não.", "Não."],
    "Objetivo: afinar a mama sobre o tórax.", R_BR);

  q(D1, TEC, "A medida de uma massa mamária deve ser feita:",
    ["Em um plano só", "Em 3 dimensões, em dois planos ortogonais", "Só o maior diâmetro", "Só a profundidade", "Sem compressão"],
    1,
    ["Insuficiente.", "Correta.", "Insuficiente.", "Não.", "Não define."],
    "", R_BR);

  q(D1, TEC, "É indicação de ultrassom como primeiro exame de imagem:",
    ["Mulher de 60 anos assintomática", "Mulher de 25 anos com nódulo palpável", "Rastreamento de microcalcificações", "Estadiamento ósseo", "Todas as mulheres acima de 70"],
    1,
    ["Mamografia.", "Correta.", "Mamografia.", "Não.", "Não."],
    "Também gestantes e lactantes.", R_BR);

  q(D1, TEC, "A drenagem linfática da mama faz-se principalmente para:",
    ["Cadeia mamária interna", "Axila (≈ 75%)", "Supraclavicular", "Inguinal", "Cervical"],
    1,
    ["Menos.", "Correta.", "Menos.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 2 — forma, orientação, margem ===== */
  q(D2, LEX, "Pelo léxico BI-RADS, as opções de forma de uma massa são:",
    ["Oval, redonda e irregular", "Lobulada, oval e redonda", "Estrelada e oval", "Circunscrita e espiculada", "Paralela e não paralela"],
    0,
    ["Correta.", "'Lobulada' saiu na 5ª edição (incluída em oval).", "Não.", "Isso é margem.", "Isso é orientação."],
    "", R_BR);

  q(D2, LEX, "Uma massa 'mais alta que larga' tem orientação:",
    ["Paralela", "Não paralela — sinal suspeito", "Circunscrita", "Oval", "Indiferente"],
    1,
    ["Não.", "Correta.", "Isso é margem.", "Forma.", "Não."],
    "", R_BR);

  q(D2, LEX, "São margens não circunscritas, EXCETO:",
    ["Indistinta", "Angulada", "Microlobulada", "Espiculada", "Cápsula fina ecogênica"],
    4,
    ["É.", "É.", "É.", "É.", "Correta (é a exceção): sinal benigno."],
    "", R_BR);

  q(D2, LEX, "Achado ultrassonográfico mais relacionado a nódulo benigno:",
    ["Acentuada hipoecogenicidade", "Contornos microlobulados", "Halo ecogênico espesso", "Formato elíptico com cápsula fina e ecogênica", "Forma redonda com 3–5 lobulações"],
    3,
    ["Suspeito.", "Suspeito.", "Suspeito (margem indistinta).", "Correta.", "Suspeito."],
    "Gabarito alinhado à 2019 (Stavros).", R_ST, P19);

  q(D2, LEX, "Uma massa oval pode ter até:",
    ["Nenhuma lobulação", "2–3 ondulações suaves", "10 lobulações", "Espículas", "Ângulos agudos"],
    1,
    ["Pode ter.", "Correta.", "Seria irregular/microlobulada.", "Margem suspeita.", "Angulada."],
    "", R_BR);

  q(D2, LEX, "A margem com pior valor preditivo para malignidade é:",
    ["Circunscrita", "Indistinta", "Espiculada", "Microlobulada", "Angulada"],
    2,
    ["Benigna.", "Suspeita.", "Correta.", "Suspeita.", "Suspeita."],
    "", R_BR);

  q(D2, LEX, "Halo ecogênico espesso ao redor de uma massa corresponde a:",
    ["Cápsula benigna", "Margem indistinta (infiltração) — suspeito", "Artefato de reforço", "Edema normal", "Calcificação"],
    1,
    ["Não confundir.", "Correta.", "Não.", "Não.", "Não."],
    "", R_ST);

  q(D2, LEX, "Massa sólida, oval, paralela, circunscrita e hipoecoica, sem outros achados, em mulher de 28 anos:",
    ["BI-RADS 5", "Provável fibroadenoma — BI-RADS 3", "BI-RADS 4C", "BI-RADS 0", "BI-RADS 6"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D2, LEX, "Uma massa com forma oval, paralela, mas com margem microlobulada:",
    ["É BI-RADS 3", "Sai da categoria 3 (descritor suspeito) — BI-RADS 4", "É BI-RADS 2", "É sempre 5", "É BI-RADS 1"],
    1,
    ["Não.", "Correta: vale o descritor mais suspeito.", "Não.", "Não necessariamente.", "Não."],
    "", R_BR);

  q(D2, LEX, "Característica benigna de Stavros:",
    ["Sombra acústica", "Hiperecogenicidade acentuada", "Extensão ductal", "Padrão ramificado", "Calcificações"],
    1,
    ["Maligna.", "Correta.", "Maligna.", "Maligna.", "Maligna."],
    "", R_ST);

  /* ===== Dia 3 — eco, posterior, associados ===== */
  q(D3, ECO, "Sobre o reforço acústico posterior em massa mamária, é CORRETO:",
    ["Garante benignidade", "Pode ocorrer em carcinomas de alto grau, mucinosos e medulares", "Só ocorre em cistos", "É sinal de malignidade", "Não existe na mama"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Existe."],
    "", R_BR);

  q(D3, ECO, "A ecogenicidade das massas mamárias é descrita em relação a:",
    ["Músculo peitoral", "Gordura", "Pele", "Costela", "Fígado"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, ECO, "Uma massa homogeneamente mais ecogênica que o parênquima é, em geral:",
    ["Carcinoma", "Benigna (lipoma, hamartoma, necrose gordurosa)", "Linfoma", "Metástase", "Sarcoma"],
    1,
    ["Raro.", "Correta.", "Raro.", "Raro.", "Raro."],
    "", R_BR);

  q(D3, ECO, "É descritor 'associado' do léxico BI-RADS:",
    ["Forma oval", "Distorção arquitetural", "Margem circunscrita", "Orientação paralela", "Reforço posterior"],
    1,
    ["Massa.", "Correta.", "Massa.", "Massa.", "Achado posterior."],
    "Também pele, edema, ductos, vascularização, elasticidade.", R_BR);

  q(D3, ECO, "Sombra acústica posterior em massa mamária pode ocorrer em:",
    ["Somente carcinoma", "Carcinoma, cicatriz cirúrgica, necrose gordurosa e fibroadenoma calcificado", "Cisto simples", "Linfonodo normal", "Gordura"],
    1,
    ["Não só.", "Correta.", "Reforço.", "Não.", "Não."],
    "", R_BR);

  q(D3, ECO, "Sobre diferenciar cisto de lesão sólida, é CORRETO:",
    ["Só os ecos internos diferenciam", "Doppler (fluxo), mobilidade dos ecos e achados posteriores também ajudam", "Impossível ao ultrassom", "Só a RM diferencia", "A palpação basta"],
    1,
    ["Afirmativa falsa de 2018.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR, P18);

  q(D3, ECO, "O cisto oleoso é:",
    ["Atípico na mamografia", "Típico na mamografia (radiotransparente, pode ter calcificação em casca de ovo)", "Sempre maligno", "Invisível na mamografia", "Sólido"],
    1,
    ["Falso (2018).", "Correta.", "Não.", "Não.", "Não."],
    "Relacionado a necrose gordurosa (trauma, cirurgia).", R_BR, P18);

  q(D3, ECO, "Microcalcificações isoladas, fora de massa, são mais bem avaliadas por:",
    ["Ultrassom", "Mamografia", "Elastografia", "Doppler", "Exame clínico"],
    1,
    ["Limitado.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D3, ECO, "Massa com componente cístico e sólido (complexa) é classificada, em geral, como:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 (biópsia do componente sólido)", "BI-RADS 1", "BI-RADS 6"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Risco de malignidade relevante (papilar, carcinoma necrótico).", R_BR);

  q(D3, ECO, "Trombose de veia superficial da mama (cordão palpável, tubular, sem fluxo) é:",
    ["Carcinoma inflamatório", "Doença de Mondor", "Mastite", "Linfonodo", "Galactocele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Caso especial do léxico; autolimitada.", R_BR);

  /* ===== Dia 4 — categorias ===== */
  q(D4, CAT, "A categoria BI-RADS 6 significa que:",
    ["É necessária biópsia", "Já houve biópsia e foi positiva para malignidade", "É necessária RM", "É necessária mamografia", "O estadiamento é avançado"],
    1,
    ["Isso é 4/5.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito de 2018.", R_BR, P18);

  q(D4, CAT, "A probabilidade de malignidade da categoria BI-RADS 3 é:",
    ["0%", "≤ 2%", "2–10%", "> 50%", "≥ 95%"],
    1,
    ["Categorias 1/2.", "Correta.", "4A.", "4C.", "5."],
    "", R_BR);

  q(D4, CAT, "A conduta para BI-RADS 3 é:",
    ["Biópsia", "Controle em curto prazo (6 meses) e depois seguimento por 2–3 anos", "Rotina anual", "Cirurgia", "RM obrigatória"],
    1,
    ["Não (salvo situações específicas).", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, CAT, "A categoria 4B corresponde a probabilidade de malignidade de:",
    ["> 2–10%", "> 10–50%", "> 50–< 95%", "≥ 95%", "≤ 2%"],
    1,
    ["4A.", "Correta.", "4C.", "5.", "3."],
    "", R_BR);

  q(D4, CAT, "Nódulo palpável, circunscrito, hipoecoico, sem atenuação, com reforço acústico e sem calcificações corresponde à categoria:",
    ["0", "2", "3", "4", "5"],
    2,
    ["Não.", "Sólido não comprovado benigno.", "Correta (descritores benignos).", "Sem descritor suspeito.", "Não."],
    "Caso semelhante a 2018 — confira o gabarito oficial.", R_BR, P18);

  q(D4, CAT, "Cisto simples ao ultrassom é classificado como:",
    ["BI-RADS 1", "BI-RADS 2", "BI-RADS 3", "BI-RADS 4A", "BI-RADS 0"],
    1,
    ["Há achado.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, CAT, "Cisto complicado isolado (ecos internos homogêneos, sem componente sólido nem fluxo) é, em geral:",
    ["BI-RADS 2 ou 3", "BI-RADS 5", "BI-RADS 4C", "BI-RADS 6", "BI-RADS 0"],
    0,
    ["Correta (múltiplos bilaterais → 2; isolado → 3).", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D4, CAT, "Massa irregular, espiculada, não paralela, com sombra acústica:",
    ["BI-RADS 3", "BI-RADS 4A", "BI-RADS 5", "BI-RADS 2", "BI-RADS 0"],
    2,
    ["Não.", "Subestimado.", "Correta.", "Não.", "Não."],
    "", R_BR);

  q(D4, CAT, "A categoria BI-RADS 0 indica:",
    ["Exame negativo", "Avaliação incompleta, necessitando de exames adicionais", "Benigno", "Maligno", "Biópsia"],
    1,
    ["Isso é 1.", "Correta.", "2.", "5/6.", "Não."],
    "", R_BR);

  q(D4, CAT, "A categoria de uma lesão com vários descritores é definida:",
    ["Pela média", "Pelo descritor mais suspeito", "Pelo menos suspeito", "Pelo tamanho", "Pela idade"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 5 — linfonodos ===== */
  q(D5, LIN, "É característica de linfonodo axilar normal:",
    ["Forma redonda", "Hilo gorduroso ecogênico com córtex fino", "Fluxo periférico", "Córtex de 5 mm", "Ausência de hilo"],
    1,
    ["Suspeito.", "Correta.", "Suspeito.", "Espessado.", "Suspeito."],
    "", R_BR);

  q(D5, LIN, "Espessamento cortical considerado suspeito é a partir de aproximadamente:",
    ["0,5 mm", "1 mm", "3 mm", "10 mm", "20 mm"],
    2,
    ["Não.", "Não.", "Correta.", "Muito.", "Não."],
    "Focal/excêntrico é mais suspeito que difuso.", R_BR);

  q(D5, LIN, "O nível II axilar localiza-se:",
    ["Lateral ao peitoral menor", "Posterior ao peitoral menor", "Medial ao peitoral menor", "Na mama", "Supraclavicular"],
    1,
    ["Nível I.", "Correta.", "Nível III.", "Não.", "Não."],
    "", R_BR);

  q(D5, LIN, "Linfonodomegalia axilar unilateral com córtex espessado, duas semanas após vacina no mesmo braço:",
    ["Metástase certa", "Provável reacional; correlacionar e reavaliar", "Linfoma certo", "Indica mastectomia", "BI-RADS 6"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Seguimento conforme contexto clínico.", R_BR);

  q(D5, LIN, "Linfonodo com aspecto de 'tempestade de neve' em paciente com implante sugere:",
    ["Metástase", "Silicone (siliconoma) por rotura extracapsular", "Tuberculose", "Linfoma", "Normal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Detalhe na semana 15.", R_BR);

  q(D5, LIN, "Linfonodo intramamário típico (oval, hilo gorduroso, quadrante superolateral) é:",
    ["BI-RADS 4", "BI-RADS 2", "BI-RADS 5", "BI-RADS 0", "BI-RADS 6"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D5, LIN, "Na suspeita de metástase axilar em paciente com câncer de mama, o próximo passo é:",
    ["Esvaziamento direto", "PAAF ou core guiada por ultrassom (e clipe antes de neoadjuvância)", "Nada", "RM só", "Repetir em 1 ano"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D5, LIN, "Fluxo vascular periférico (não hilar) em linfonodo axilar é:",
    ["Normal", "Suspeito", "Artefato", "Sinal de reação", "Irrelevante"],
    1,
    ["Normal é hilar.", "Correta.", "Não.", "Não típico.", "Não."],
    "", R_BR);

  q(D5, LIN, "Sobre o ultrassom axilar, é CORRETO:",
    ["Exclui micrometástases", "Não exclui micrometástase; o estadiamento definitivo é cirúrgico", "Substitui o sentinela sempre", "Não deve ser feito", "Só serve para cistos"],
    1,
    ["Não.", "Correta.", "Não.", "Deve.", "Não."],
    "", R_BR);

  q(D5, LIN, "Linfonodo redondo, sem hilo, hipoecoico, de 2 cm, na axila de paciente com nódulo BI-RADS 5:",
    ["Normal", "Altamente suspeito de metástase", "Reacional certo", "Lipoma", "Cisto"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  /* ===== Dia 6 — Doppler e elastografia ===== */
  q(D6, ELA, "Na mama, o Doppler colorido é especialmente útil para:",
    ["Classificar sozinho a categoria", "Diferenciar cisto complicado (sem fluxo) de nódulo sólido", "Medir a lesão", "Ver microcalcificações", "Substituir a biópsia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D6, ELA, "Ao fazer Doppler de lesão mamária, deve-se:",
    ["Comprimir bastante", "Usar escala baixa e pouca compressão", "Usar escala alta", "Usar transdutor convexo", "Desligar o color"],
    1,
    ["Apaga vasos lentos.", "Correta.", "Perde vasos lentos.", "Não.", "Não."],
    "", R_BR);

  q(D6, ELA, "Na elastografia por strain, o escore de Tsukuba 5 significa:",
    ["Lesão totalmente mole", "Lesão e tecido ao redor duros (suspeito)", "Cisto", "Artefato", "Gordura"],
    1,
    ["Escore 1.", "Correta.", "Padrão BGR.", "Não.", "Não."],
    "", R_EL);

  q(D6, ELA, "A elastografia por shear wave expressa a rigidez em:",
    ["Hz", "kPa ou m/s", "dB", "mm", "cm/s de Doppler"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_EL);

  q(D6, ELA, "O papel atual da elastografia na mama é:",
    ["Substituir o BI-RADS", "Complementar os descritores, podendo ajudar a rebaixar 4A muito mole ou elevar 3 muito dura", "Diagnosticar câncer sozinha", "Substituir a biópsia", "Nenhum"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Tem."],
    "BE1 study.", R_EL);

  q(D6, ELA, "Lesão maligna que pode parecer mole na elastografia (falso-negativo):",
    ["Carcinoma ductal com desmoplasia", "Carcinoma mucinoso", "Carcinoma lobular", "Carcinoma tubular", "Cicatriz radial"],
    1,
    ["Duro.", "Correta.", "Duro.", "Duro.", "Duro."],
    "Também medular.", R_EL);

  q(D6, ELA, "A maior vantagem da harmônica tecidual é:",
    ["Diminuir aliasing", "Aumentar o brilho", "Reduzir o contraste", "Reduzir artefatos em cistos", "Anular o TGC"],
    3,
    ["Doppler.", "Não.", "Aumenta contraste.", "Correta.", "Não."],
    "Gabarito de 2019.", "Física — imagem harmônica", P19);

  q(D6, ELA, "Vasos penetrantes, ramificados e desordenados numa massa sólida sugerem:",
    ["Benignidade", "Malignidade (descritor associado)", "Cisto", "Lipoma", "Artefato"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Não define sozinho a categoria.", R_BR);

  q(D6, ELA, "Armadilha da elastografia por strain:",
    ["Uso de gel", "Pré-compressão excessiva do transdutor", "Paciente em decúbito", "Lesão superficial", "Transdutor linear"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_EL);

  q(D6, ELA, "Padrão em camadas azul-verde-vermelho (BGR) no strain de alguns equipamentos é típico de:",
    ["Carcinoma", "Cisto", "Fibroadenoma calcificado", "Linfonodo", "Pele"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_EL);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Marque V ou F e escolha a sequência: ( ) Só os ecos internos diferenciam cisto de sólido. ( ) A gordura é menos ecogênica que o parênquima. ( ) O ultrassom ajuda a diferenciar benigno de maligno. ( ) O cisto oleoso não é típico à mamografia. ( ) Fibroadenomas são em geral hipoecoicos e circunscritos.",
    ["F V V F V", "F F F V V", "V V F F V", "F V V V V", "F F V V F"],
    0,
    ["Correta.", "Não.", "Não.", "O cisto oleoso é típico.", "Não."],
    "Formato de questão usado em 2018 (resolução pelo léxico) — confira o gabarito oficial.", R_BR, P18);

  q(D7, MIX, "Massa oval, paralela, circunscrita, com fluxo interno e Tsukuba 2, em mulher de 30 anos:",
    ["BI-RADS 3", "BI-RADS 5", "BI-RADS 6", "BI-RADS 0", "BI-RADS 4C"],
    0,
    ["Correta (fluxo e elastografia não a tornam suspeita).", "Não.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "Massa irregular com margem angulada de 8 mm:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 (biópsia)", "BI-RADS 1", "BI-RADS 6"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Tamanho pequeno não reduz a categoria.", R_BR);

  q(D7, MIX, "O léxico BI-RADS para massas ao ultrassom inclui, EXCETO:",
    ["Forma", "Orientação", "Margem", "Padrão de eco", "Densidade"],
    4,
    ["Inclui.", "Inclui.", "Inclui.", "Inclui.", "Correta (é a exceção): descritor de mamografia."],
    "", R_BR);

  q(D7, MIX, "Estudo de mama em mulher de 50 anos, BI-RADS 4A ao ultrassom. A conduta é:",
    ["Controle em 6 meses", "Biópsia percutânea guiada", "Rotina", "Mastectomia", "RM e nada mais"],
    1,
    ["Isso é 3.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "O ultrassom de mama tem limitação principal para detectar:",
    ["Cistos", "Microcalcificações isoladas", "Nódulos sólidos", "Linfonodos", "Abscessos"],
    1,
    ["Ótimo.", "Correta.", "Bom.", "Bom.", "Bom."],
    "", R_BR);

  q(D7, MIX, "Espessamento da pele (> 2 mm) com edema e linfáticos dilatados em mama aumentada, eritematosa:",
    ["Normal", "Achado associado — diferencial mastite × carcinoma inflamatório", "Lipoma", "Fibroadenoma", "Cisto"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Detalhe na semana 14.", R_BR);

  q(D7, MIX, "Na varredura da mama, o foco deve ficar:",
    ["Na pele sempre", "Na profundidade da lesão de interesse", "No músculo", "Fora da tela", "No mamilo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);

  q(D7, MIX, "A 5ª edição do BI-RADS substituiu o termo de forma 'lobulada' porque:",
    ["Era sinal maligno", "Foi incorporado à forma oval (até 2–3 lobulações)", "Era sinônimo de irregular", "Era descritor de margem", "Não mudou"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Mudou."],
    "", R_BR);

  q(D7, MIX, "Lesão sólida com características benignas que cresce > 20% do diâmetro em 6 meses:",
    ["Mantém BI-RADS 3", "Deve ser reclassificada para BI-RADS 4 (biópsia)", "Vira BI-RADS 2", "Vira BI-RADS 1", "Ignorar"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", R_BR);
})();
