/* Título USG — semana 11 (08 a 14/02/2027): 3º trimestre, placenta e colo.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ISUOG 3º trimestre (2024), RCOG 27a (2018), FIGO/EW-AIP (acretismo), SMFM (vasa prévia, LA), ISUOG colo (2022), ISUOG intraparto (2018), Manning (1980). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-02-08", D2 = "2027-02-09", D3 = "2027-02-10", D4 = "2027-02-11", D5 = "2027-02-12", D6 = "2027-02-13", D7 = "2027-02-14";
  const T3 = "3º trimestre e PBF", PLA = "Placenta prévia, vasa prévia e cordão", ACR = "Acretismo placentário", LIQ = "Descolamento e líquido amniótico", COL = "Colo e parto pré-termo", INT = "Ultrassom intraparto", MIX = "Revisão mista — 3º trimestre";
  const R_T3 = "ISUOG — third-trimester scan (UOG 2024)";
  const R_PBF = "Manning et al., AJOG 1980 — perfil biofísico";
  const R_RCOG = "RCOG Green-top 27a (2018) — placenta prévia e acretismo";
  const R_PAS = "FIGO PAS (2018/2019); Collins et al., EW-AIP (UOG 2016)";
  const R_VP = "SMFM — vasa prévia";
  const R_LA = "SMFM/ACOG — líquido amniótico";
  const R_COL = "ISUOG — prediction of spontaneous preterm birth (UOG 2022;60:435-56)";
  const R_INT = "ISUOG — intrapartum ultrasound (UOG 2018;52:128-39)";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s11-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — 3º trimestre e PBF ===== */
  q(D1, T3, "O objetivo principal do ultrassom de rotina do 3º trimestre (ISUOG 2024) é:",
    ["Substituir o morfológico", "Detectar alterações de crescimento, apresentação, líquido e placenta, revendo a anatomia quando possível", "Calcular risco de T21", "Medir a TN", "Avaliar maturidade pulmonar pela placenta"],
    1,
    ["Não substitui.", "Correta.", "1º trimestre.", "1º trimestre.", "Grannum não serve para isso."],
    "Geralmente entre 32 e 36 semanas.", R_T3);

  q(D1, T3, "São parâmetros ultrassonográficos do perfil biofísico fetal (Manning), EXCETO:",
    ["Frequência cardíaca fetal", "Volume de líquido amniótico", "Movimentos respiratórios", "Movimentos corporais", "Tônus"],
    0,
    ["Correta (é a exceção): vem da cardiotocografia.", "É do PBF.", "É do PBF.", "É do PBF.", "É do PBF."],
    "O PBF completo inclui a CTG, mas ela não é ultrassonográfica.", R_PBF, P19);

  q(D1, T3, "No PBF, os movimentos respiratórios são normais quando:",
    ["Há 1 episódio de ≥ 30 s em 30 minutos", "Há respiração contínua por 10 min", "Há soluço", "Há 3 episódios de 5 s", "Não são avaliados"],
    0,
    ["Correta.", "Não exige.", "Não é o critério.", "Não.", "São."],
    "Ausência pode ocorrer no sono fetal — estender o tempo.", R_PBF, P19);

  q(D1, T3, "No PBF, os movimentos corporais são normais com:",
    ["1 movimento", "≥ 3 movimentos de corpo ou membros em 30 min", "≥ 10 movimentos", "Movimento respiratório", "Soluço"],
    1,
    ["Insuficiente.", "Correta.", "Não.", "Outro parâmetro.", "Não."],
    "Atenção: 2–3 movimentos não é o critério.", R_PBF, P19);

  q(D1, T3, "O critério de líquido amniótico normal no PBF clássico é:",
    ["ILA > 8 cm", "Pelo menos 1 bolsão ≥ 2 cm em dois planos perpendiculares", "ILA > 25 cm", "Bolsão ≥ 1 cm", "Subjetivo"],
    1,
    ["Não é o critério.", "Correta.", "Isso é poli.", "Antigo, abandonado.", "Não."],
    "O LA reflete hipóxia crônica.", R_PBF, P19);

  q(D1, T3, "PBF de 6/10 com líquido normal é interpretado como:",
    ["Normal", "Duvidoso — repetir/complementar conforme IG", "Anormal com parto imediato sempre", "Irrelevante", "Óbito iminente"],
    1,
    ["8–10.", "Correta.", "≤ 4 é anormal.", "Não.", "Não."],
    "Perto do termo, considerar parto.", R_PBF);

  q(D1, T3, "No PBF, o marcador de hipóxia CRÔNICA é:",
    ["Tônus", "Movimentos respiratórios", "Volume de líquido amniótico", "Movimentos corporais", "CTG"],
    2,
    ["Agudo.", "Agudo.", "Correta.", "Agudo.", "Agudo."],
    "Redistribuição de fluxo reduz a perfusão renal.", R_PBF);

  q(D1, T3, "É anomalia de aparecimento tardio, que pode não ser vista no morfológico do 2º trimestre:",
    ["Anencefalia", "Acondroplasia heterozigótica", "Body stalk", "Gastrosquise", "Holoprosencefalia alobar"],
    1,
    ["Vista no 1º tri.", "Correta.", "1º tri.", "Vista no 2º tri.", "Vista cedo."],
    "Também microcefalia, ventriculomegalia, obstruções.", R_T3);

  q(D1, T3, "O momento mais comum para o ultrassom de rotina do 3º trimestre é:",
    ["24–26 semanas", "28 semanas exatas", "32–36 semanas", "40 semanas", "Durante o trabalho de parto"],
    2,
    ["Cedo.", "Não exato.", "Correta.", "Tarde.", "Outro contexto."],
    "Mais tarde detecta melhor PIG a termo.", R_T3);

  q(D1, T3, "Sobre a classificação de Grannum, é CORRETO:",
    ["Avalia maturidade pulmonar", "Não avalia maturidade pulmonar; calcificação precoce pode associar-se a insuficiência placentária", "Grau III é sempre patológico", "Deve guiar o parto", "Só existe no 1º trimestre"],
    1,
    ["Erro (2018).", "Correta.", "Normal a termo.", "Não.", "Não."],
    "Grau III antes de 32–34 semanas chama atenção.", R_T3, P18);

  /* ===== Dia 2 — placenta prévia, vasa prévia e cordão ===== */
  q(D2, PLA, "Pela terminologia atual, placenta de inserção baixa é aquela cuja borda está:",
    ["A < 20 mm do orifício interno, sem cobri-lo", "Cobrindo o OI", "A > 50 mm do OI", "No fundo uterino", "Na parede posterior"],
    0,
    ["Correta.", "Isso é prévia.", "Normal.", "Normal.", "Não define."],
    "Medida por via transvaginal, após 16 semanas.", R_RCOG);

  q(D2, PLA, "Placenta baixa no morfológico de 20 semanas. A conduta é:",
    ["Confirmar prévia e programar cesárea", "Reavaliar por via transvaginal com ≈ 32 semanas", "Repouso absoluto", "RM imediata", "Nada"],
    1,
    ["Maioria migra.", "Correta.", "Sem evidência.", "Só se suspeita de acretismo.", "Precisa seguir."],
    "Persistindo, reavaliar com ≈ 36 semanas.", R_RCOG);

  q(D2, PLA, "A via transvaginal na suspeita de placenta prévia:",
    ["É contraindicada", "É segura e mais precisa que a abdominal", "Só com anestesia", "Só após 37 semanas", "Provoca sangramento"],
    1,
    ["Mito.", "Correta.", "Não.", "Não.", "Não."],
    "Transdutor não entra no canal cervical.", R_RCOG);

  q(D2, PLA, "Sobre placenta e anexos, assinale a CORRETA:",
    ["Placenta prévia pode ser diagnosticada a partir de 10 semanas", "Gastrosquise é defeito de inserção do cordão", "Artéria umbilical única isolada é marcador menor e a maioria dos fetos é normal", "Vasa prévia = qualquer vaso abaixo do polo fetal", "Succenturiada só se diagnostica no 3º trimestre"],
    2,
    ["Não: migração.", "Defeito de parede.", "Correta.", "Definição incompleta.", "Vê-se antes."],
    "Mesmos pontos de 2018.", R_RCOG, P18);

  q(D2, PLA, "Vasa prévia é definida como:",
    ["Vasos maternos sob a placenta", "Vasos fetais nas membranas, sem proteção, sobre ou próximos (< 20 mm) do orifício interno", "Cordão prolapsado", "Placenta sobre o OI", "Varicosidade da veia umbilical"],
    1,
    ["Erro clássico (2018).", "Correta.", "Outro quadro.", "Prévia.", "Não."],
    "Ruptura = hemorragia fetal.", R_VP, P18);

  q(D2, PLA, "Fator de risco para vasa prévia:",
    ["Inserção central do cordão", "Inserção velamentosa e placenta bilobada/succenturiada", "Multiparidade apenas", "Placenta fúndica", "Feto feminino"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Também placenta baixa no 2º tri, FIV, gemelar.", R_VP);

  q(D2, PLA, "Para confirmar vasa prévia, é necessário:",
    ["Só a escala de cinza", "Doppler pulsado mostrando onda arterial com frequência fetal no vaso sobre o OI", "RM", "Amnioscopia", "CTG"],
    1,
    ["Insuficiente.", "Correta.", "Não é necessária.", "Não.", "Não."],
    "TV com color.", R_VP);

  q(D2, PLA, "Placenta succenturiada é:",
    ["Lobo acessório menor separado do corpo placentário principal", "Dois lobos iguais", "Membranas dobradas na borda", "Placenta prévia", "Placenta com cordão marginal"],
    0,
    ["Correta.", "Bilobada.", "Circunvalada.", "Não.", "Inserção marginal."],
    "Vasos nas membranas entre os lobos.", R_RCOG, P19);

  q(D2, PLA, "Sobre a placenta, assinale a INCORRETA:",
    ["Implantação anormal: acreta, increta, percreta", "A decídua capsular é o local de implantação placentária", "Vasa prévia: vasos umbilicais nas membranas entre a apresentação e o colo", "Circunvalada: membranas dobradas para o centro na borda", "Succenturiada: lobo acessório menor"],
    1,
    ["Correta.", "INCORRETA (é a resposta): é a decídua basal.", "Correta.", "Correta.", "Correta."],
    "Mesma lógica de 2019.", R_RCOG, P19);

  q(D2, PLA, "Imagem cística anecoica intra-abdominal fetal, junto à inserção do cordão, com fluxo venoso ao Doppler, no 3º trimestre:",
    ["Cisto de cordão", "Varicosidade da veia umbilical intra-abdominal", "Cisto de ovário", "Hérnia de cordão", "Bexiga"],
    1,
    ["Sem fluxo.", "Correta.", "Sem fluxo.", "Conteúdo intestinal.", "Pelve, ladeada pelas umbilicais."],
    "Diferenciar pelo color.", R_T3, P18);

  /* ===== Dia 3 — acretismo ===== */
  q(D3, ACR, "O principal fator de risco para acretismo placentário é:",
    ["Tabagismo", "Cesárea anterior, sobretudo com placenta prévia sobre a cicatriz", "Primiparidade", "Gestação gemelar", "Diabetes"],
    1,
    ["Não.", "Correta.", "Não.", "Não é o principal.", "Não."],
    "2018 cobrou como correta.", R_PAS, P18);

  q(D3, ACR, "Sobre o acretismo, assinale a INCORRETA:",
    ["Placenta prévia é fator predisponente", "Prévia + cesárea anterior são fatores predisponentes", "Os sinais só podem ser identificados no 3º trimestre", "Perda da interface hipoecogênica retroplacentária sugere acretismo", "Lacunas numerosas e alterações da interface miométrio-bexiga são sugestivas"],
    2,
    ["Correta.", "Correta.", "INCORRETA (é a resposta): podem aparecer no 1º e 2º trimestres.", "Correta.", "Correta."],
    "Mesma lógica de 2019.", R_PAS, P19);

  q(D3, ACR, "É sinal de acretismo ao Doppler colorido:",
    ["Fluxo normal retroplacentário", "Hipervascularização uterovesical e vasos em ponte", "Ausência de fluxo na placenta", "Diástole zero na umbilical", "PSV da ACM alto"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Escala baixa para vasos lentos.", R_PAS);

  q(D3, ACR, "Na percreta, a placenta:",
    ["Apenas adere ao miométrio", "Invade o miométrio sem atravessá-lo", "Atravessa a serosa e pode invadir a bexiga", "É normal", "Fica no fundo"],
    2,
    ["Acreta.", "Increta.", "Correta.", "Não.", "Não."],
    "Hematúria pode ocorrer.", R_PAS);

  q(D3, ACR, "Com placenta prévia, o risco de acretismo com 3 cesáreas anteriores é de aproximadamente:",
    ["1%", "3%", "11%", "40%", "90%"],
    3,
    ["Não.", "1 cesárea.", "2 cesáreas.", "Correta (Silver 2006).", "Exagero."],
    "Cresce com cada cesárea.", R_PAS);

  q(D3, ACR, "Para avaliar acretismo por ultrassom, a bexiga deve estar:",
    ["Vazia", "Moderadamente cheia (≈ 200–300 mL)", "Hiperdistendida", "Com contraste", "Não importa"],
    1,
    ["Perde a interface.", "Correta.", "Distorce.", "Não.", "Importa."],
    "TA + TV.", R_PAS);

  q(D3, ACR, "A ressonância magnética no acretismo:",
    ["Substitui o ultrassom", "É complementar (placenta posterior, extensão lateral/parametrial)", "É sempre obrigatória", "É contraindicada", "Só serve após o parto"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Ultrassom por examinador experiente é o principal.", R_PAS);

  q(D3, ACR, "Gestante de 22 semanas, cesárea anterior, placenta anterior cobrindo o OI, com lacunas irregulares e perda da zona hipoecogênica. A hipótese é:",
    ["Prévia sem acretismo", "Prévia com sinais de acretismo", "Inserção baixa normal", "Descolamento", "Corioangioma"],
    1,
    ["Há sinais.", "Correta.", "Cobre o OI.", "Não.", "Não."],
    "Caso semelhante a 2018 (imagem) — confira o gabarito oficial.", R_PAS, P18);

  q(D3, ACR, "Gestação em cicatriz de cesárea no 1º trimestre é considerada:",
    ["Sem relação com acretismo", "Precursora do espectro do acretismo", "Normal", "Mola", "Ectópica tubária"],
    1,
    ["Há relação.", "Correta.", "Não.", "Não.", "Não."],
    "Revisão da semana 8.", R_PAS);

  q(D3, ACR, "O parto planejado no acretismo é, em geral:",
    ["Vaginal a termo", "Cesárea em centro de referência com ≈ 34–35+6 semanas", "Com 28 semanas", "Com 40 semanas", "Indução"],
    1,
    ["Não.", "Correta.", "Cedo demais.", "Tarde.", "Não."],
    "Equipe multidisciplinar e sangue.", R_PAS);

  /* ===== Dia 4 — descolamento e líquido amniótico ===== */
  q(D4, LIQ, "Sobre o descolamento prematuro da placenta, é CORRETO:",
    ["Só pode ser diagnosticado com hematoma visível", "O diagnóstico é clínico; o ultrassom tem baixa sensibilidade e não exclui", "O hematoma agudo é sempre anecoico", "Ultrassom é o padrão-ouro", "Não causa sofrimento fetal"],
    1,
    ["Erro (2018).", "Correta.", "Agudo é iso/hiperecogênico.", "Não.", "Causa."],
    "Hematoma agudo imita placenta espessa.", R_T3, P18);

  q(D4, LIQ, "O principal componente do líquido amniótico a partir do 2º trimestre é:",
    ["Transudato materno", "Urina fetal", "Secreção pulmonar", "Líquido do cordão", "Sangue"],
    1,
    ["Até ≈ 14–16 sem.", "Correta.", "Contribui menos.", "Não.", "Não."],
    "2018 cobrou como correta.", R_LA, P18);

  q(D4, LIQ, "Oligo-hidrâmnio pelo maior bolsão vertical é:",
    ["< 2 cm", "< 5 cm", "< 8 cm", "< 1 cm", "< 3 cm"],
    0,
    ["Correta.", "Isso lembra o ILA.", "Não.", "Antigo.", "Não."],
    "MBV preferido para oligo (SMFM).", R_LA);

  q(D4, LIQ, "Poli-hidrâmnio pelo ILA é:",
    ["≥ 18 cm", "≥ 20 cm", "≥ 25 cm", "≥ 35 cm", "≥ 8 cm"],
    2,
    ["Não.", "Não.", "Correta.", "Poli grave.", "Isso é o MBV."],
    "MBV ≥ 8 cm.", R_LA);

  q(D4, LIQ, "Para diagnosticar oligo-hidrâmnio, o método preferido por SMFM/ACOG é:",
    ["ILA", "Maior bolsão vertical", "Subjetivo", "Percentil do ILA", "PBF"],
    1,
    ["Superdiagnostica oligo.", "Correta.", "Não.", "Não.", "Não."],
    "Menos induções sem pior desfecho.", R_LA);

  q(D4, LIQ, "Gestante de 17 semanas, ILA 3,6 cm, MBV 2,0 cm, sem outras alterações maternas. A investigação prioritária é:",
    ["Trato digestório", "Trato urinário fetal", "Doppler das uterinas para PE", "Nada", "Insuficiência placentária grave"],
    1,
    ["Daria poli.", "Correta.", "Não.", "Não.", "Menos provável nessa IG."],
    "Mesma lógica de 2018; excluir rotura de membranas.", R_LA, P18);

  q(D4, LIQ, "A causa mais frequente de poli-hidrâmnio é:",
    ["Agenesia renal", "Idiopática", "RCF", "Rotura de membranas", "Válvula de uretra"],
    1,
    ["Oligo.", "Correta (≈ 50–60%).", "Oligo.", "Oligo.", "Oligo."],
    "Depois: diabetes e malformações.", R_LA);

  q(D4, LIQ, "Sobre o líquido amniótico, assinale a CORRETA:",
    ["ILA é mais preciso que a avaliação subjetiva para volume real", "Anomalias renais associam-se a poli", "SNC são as principais causas de poli", "Urina fetal é o principal componente a partir do 2º trimestre", "Defeitos abertos do SNC associam-se a oligo"],
    3,
    ["Ambos têm baixa acurácia para o volume real.", "Oligo.", "Idiopático e diabetes vêm antes.", "Correta.", "Poli."],
    "Mesmos pontos de 2018.", R_LA, P18);

  q(D4, LIQ, "Na técnica do ILA:",
    ["Mede-se o bolsão com cordão", "Soma-se o maior bolsão livre de cordão de cada um dos 4 quadrantes, transdutor perpendicular ao chão", "Mede-se o bolsão horizontal", "Usa-se o color para incluir o cordão", "Usa-se só o quadrante superior"],
    1,
    ["Não.", "Correta.", "Vertical.", "Color serve para EXCLUIR cordão.", "Não."],
    "Útero dividido pela linha nigra e pela cicatriz umbilical.", R_LA);

  q(D4, LIQ, "Poli-hidrâmnio grave pelo MBV é:",
    ["≥ 8 cm", "≥ 12 cm", "≥ 16 cm", "≥ 25 cm", "≥ 5 cm"],
    2,
    ["Leve começa aqui.", "Moderado.", "Correta.", "ILA.", "Não."],
    "8–11 leve, 12–15 moderado.", R_LA);

  /* ===== Dia 5 — colo ===== */
  q(D5, COL, "Sobre a cervicometria, é CORRETO:",
    ["Melhor por via abdominal", "Melhor por via transvaginal, com três medidas, considerando a menor, entre 18 e 24 semanas", "IG ideal 12–14 semanas", "Valor normal de 2,2 cm", "Via transperineal é a de escolha"],
    1,
    ["Bexiga cheia alonga o colo.", "Correta.", "Não é o rastreamento universal.", "Não.", "Alternativa quando TV impossível."],
    "Gabarito oficial de 2022 (TV, 3 medidas, a menor, 18–24 sem).", R_COL, P22);

  q(D5, COL, "Na técnica da cervicometria transvaginal, a bexiga deve estar:",
    ["Cheia", "Vazia", "Com 500 mL", "Indiferente", "Com contraste"],
    1,
    ["Alonga o colo artificialmente.", "Correta.", "Não.", "Importa.", "Não."],
    "ISUOG 2022.", R_COL);

  q(D5, COL, "Sinal de pressão excessiva do transdutor na medida do colo:",
    ["Mucosa visível", "Lábio anterior bem mais espesso que o posterior", "Paredes simétricas", "OI visível", "Canal visível"],
    1,
    ["Desejável.", "Correta.", "Desejável.", "Desejável.", "Desejável."],
    "Recuar até borrar e reaplicar o mínimo.", R_COL);

  q(D5, COL, "Colo curto em gestação única, antes de 24 semanas, é definido classicamente como:",
    ["≤ 40 mm", "≤ 35 mm", "≤ 25 mm", "≤ 10 mm", "≤ 5 mm"],
    2,
    ["Normal.", "Normal.", "Correta.", "Muito curto.", "Não."],
    "Muitos protocolos usam ≤ 20 mm para progesterona.", R_COL);

  q(D5, COL, "Material ecogênico flutuante no líquido junto ao orifício interno corresponde a:",
    ["Sludge — associado a infecção intra-amniótica e parto pré-termo", "Canal ectocervical", "Colo curto", "Eco glandular", "Cistos de Naboth"],
    0,
    ["Correta.", "Não.", "Outro achado.", "Faixa da mucosa endocervical.", "Cistos no estroma."],
    "2019 cobrou em imagem.", R_COL, P19);

  q(D5, COL, "Nas gestações gemelares, o rastreamento de parto pré-termo pela ISUOG:",
    ["Mede o colo com 18–24 semanas; valores > 25 mm são tranquilizadores", "Mede com 12–14 semanas, > 30 mm", "Não deve ser feito", "Não tem ponto de corte", "Usa só toque"],
    0,
    ["Correta (gabarito 2022).", "Não.", "Pode e deve ser feito.", "25 mm é o mais usado.", "Não."],
    "Colo < 25 mm associa-se a parto pré-termo.", R_COL, P22);

  q(D5, COL, "Gestante com parto pré-termo espontâneo anterior e colo de 18 mm com 20 semanas. Pode-se considerar:",
    ["Nada", "Cerclagem (e/ou progesterona vaginal conforme protocolo)", "Repouso absoluto como única medida", "Indução", "Tocolítico contínuo"],
    1,
    ["Não.", "Correta.", "Sem evidência.", "Não.", "Não."],
    "Antecedente + colo < 25 mm antes de 24 sem.", R_COL);

  q(D5, COL, "Sobre o afunilamento (funneling), é CORRETO:",
    ["Substitui o comprimento", "Acrescenta pouco ao comprimento residual do colo fechado, que é o que se mede", "Indica sempre cerclagem", "É normal no 2º trimestre", "Mede-se o funil"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Mede-se o colo fechado."],
    "Descrever, mas medir o comprimento funcional.", R_COL);

  q(D5, COL, "A medida do colo é feita:",
    ["Do OE ao fundo de saco", "Do orifício interno ao externo, ao longo do canal endocervical", "Da bexiga ao reto", "Só do OI ao meio do canal", "Do OI ao fundo uterino"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Linha reta na maioria dos casos.", R_COL);

  q(D5, COL, "Na imagem adequada do colo, deve-se ver:",
    ["Só o OE", "O colo inteiro em sagital, com mucosa endocervical visível, ocupando ≈ 50–75% da tela", "O colo em transverso", "O feto inteiro", "A bexiga cheia"],
    1,
    ["Incompleto.", "Correta.", "Não.", "Não.", "Não."],
    "Critérios de qualidade ISUOG/FMF.", R_COL);

  /* ===== Dia 6 — intraparto ===== */
  q(D6, INT, "No ultrassom intraparto, a posição do occipital é determinada:",
    ["Pela via transperineal sagital", "Pela via abdominal transversa suprapúbica, pelas órbitas, linha média e coluna", "Pela placenta", "Pelo cordão", "Pelo líquido"],
    1,
    ["Serve para altura.", "Correta.", "Não.", "Não.", "Não."],
    "Mais confiável que o toque.", R_INT);

  q(D6, INT, "O ângulo de progressão é medido:",
    ["Entre o fêmur e a pelve", "Entre o eixo longo da sínfise púbica e a tangente da sínfise ao crânio fetal, por via transperineal", "Entre a coluna e o occipital", "No colo", "Por via abdominal"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Maior ângulo = cabeça mais baixa.", R_INT);

  q(D6, INT, "Um ângulo de progressão ≥ 120° associa-se a:",
    ["Alta probabilidade de parto vaginal espontâneo", "Cesárea obrigatória", "Apresentação pélvica", "Cabeça alta", "Nada"],
    0,
    ["Correta.", "Não.", "Não.", "Inverso.", "Não."],
    "Barbera 2009.", R_INT);

  q(D6, INT, "Distância cabeça-períneo menor indica:",
    ["Cabeça mais alta", "Cabeça mais baixa", "Occipitoposterior", "Pélvica", "Nada"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "< ≈ 35–36 mm favorece parto vaginal.", R_INT);

  q(D6, INT, "Vantagem do ultrassom sobre o toque no parto:",
    ["Substitui o partograma", "É mais objetivo e reprodutível para posição e altura da cabeça", "Dilata o colo", "Avalia contrações", "Mede a dilatação com precisão melhor que o toque"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "A dilatação ainda é clínica."],
    "A bossa engana o toque.", R_INT);

  q(D6, INT, "Indicação clássica do ultrassom intraparto:",
    ["Todo parto normal", "Parada de progressão e antes de parto instrumental", "Medir TN", "Rastrear PE", "Avaliar colo com 20 semanas"],
    1,
    ["Não é rotina.", "Correta.", "Não.", "Não.", "Não."],
    "ISUOG 2018.", R_INT);

  q(D6, INT, "Feixe de tecido atravessando a cavidade amniótica, coberto por âmnio e córion, que não se adere ao feto, com 20 semanas:",
    ["Banda amniótica", "Sinéquia uterina (septo amniótico) sem consequências habituais", "Rotura alta", "Cavidade dupla por lobo acessório", "Imagem especular"],
    1,
    ["Adere ao feto e amputa.", "Correta.", "Não.", "Não.", "Artefato diferente."],
    "Caso semelhante a 2018 (imagem) — confira o gabarito oficial.", R_T3, P18);

  q(D6, INT, "A bossa serossanguínea interfere no exame clínico porque:",
    ["Faz a cabeça parecer mais alta", "Faz a cabeça parecer mais baixa do que o osso realmente está", "Muda a apresentação", "Impede a ausculta", "Não interfere"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Interfere."],
    "O ultrassom mede o osso.", R_INT);

  q(D6, INT, "Apresentação pélvica com 36–37 semanas, sem contraindicação. Conduta frequentemente oferecida:",
    ["Cesárea imediata", "Versão cefálica externa", "Indução", "Nada até 42 semanas", "Fórcipe"],
    1,
    ["Não imediata.", "Correta.", "Não.", "Não.", "Não."],
    "Com monitorização e ultrassom.", R_T3);

  q(D6, INT, "Na rotura prematura de membranas, o ultrassom:",
    ["Confirma sempre", "Pode mostrar oligo, mas LA normal não exclui; diagnóstico é clínico/laboratorial", "Exclui com ILA normal", "É contraindicado", "Mostra o local da rotura"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Raramente."],
    "Avaliar apresentação, LA e vitalidade.", R_LA);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Placenta cobrindo o orifício interno com 33 semanas, por via transvaginal, sem cesárea anterior:",
    ["Inserção baixa", "Placenta prévia", "Normal", "Vasa prévia", "Acretismo"],
    1,
    ["Não cobre.", "Correta.", "Não.", "Vasos, não placenta.", "Sem sinais nem fator."],
    "Termos antigos (total/marginal) não são mais usados.", R_RCOG);

  q(D7, MIX, "Gestante de 34 semanas com dor, hipertonia e sangramento; ultrassom sem hematoma visível. É CORRETO:",
    ["Exclui descolamento", "Não exclui descolamento; conduta segue a clínica", "Indica alta", "Indica RM", "Indica cerclagem"],
    1,
    ["Não exclui.", "Correta.", "Não.", "Não.", "Não."],
    "Avaliar vitalidade.", R_T3);

  q(D7, MIX, "Feto com MBV de 1,5 cm com 38 semanas, membranas íntegras, Doppler normal:",
    ["Poli", "Oligo-hidrâmnio", "Normal", "Rotura obrigatória", "Anidrâmnio"],
    1,
    ["Não.", "Correta.", "Não.", "Investigar, mas não obrigatória.", "Não."],
    "Considerar parto a termo conforme protocolo.", R_LA);

  q(D7, MIX, "O PBF com líquido diminuído e as demais variáveis normais sugere:",
    ["Hipóxia aguda", "Comprometimento crônico — avaliar crescimento, Doppler e rotura", "Normalidade absoluta", "Anemia", "Malformação de SNC"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "LA reflete perfusão renal.", R_PBF);

  q(D7, MIX, "Lacunas placentárias irregulares, perda da zona hipoecogênica e interrupção da parede vesical sugerem:",
    ["Placenta normal", "Acretismo (provável percreta se a bexiga estiver invadida)", "Descolamento", "Circunvalada", "Corioangioma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Encaminhar a centro de referência.", R_PAS);

  q(D7, MIX, "Para medir o colo, o achado que mais prejudica a medida é:",
    ["Bexiga vazia", "Pressão excessiva do transdutor e bexiga cheia", "Mucosa visível", "Imagem ampliada", "Três medidas"],
    1,
    ["Desejável.", "Correta.", "Desejável.", "Desejável.", "Desejável."],
    "Ambas alongam o colo.", R_COL);

  q(D7, MIX, "Vasa prévia confirmada com 32 semanas. A conduta habitual é:",
    ["Parto vaginal a termo", "Vigilância e cesárea eletiva por volta de 34–37 semanas", "Amniotomia", "Nada", "Cesárea imediata sempre"],
    1,
    ["Risco de óbito.", "Correta.", "Contraindicada.", "Não.", "Só se sangramento/sofrimento."],
    "Corticoide conforme protocolo.", R_VP);

  q(D7, MIX, "Gestante com DUM incerta chega com 34 semanas; sobre o ultrassom do 3º trimestre, é CORRETO:",
    ["Data com precisão de ± 3 dias", "É o pior momento para datar; acompanhar o crescimento", "Redatar pelo fêmur", "Usar PFE para datar", "Não fazer ultrassom"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Revisão da semana 10.", R_T3);

  q(D7, MIX, "Placenta circunvalada associa-se a:",
    ["Nenhuma complicação", "Sangramento, descolamento, RCF e parto pré-termo", "Macrossomia", "Pós-datismo", "Poli obrigatório"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Membranas dobradas em direção ao centro.", R_RCOG);

  q(D7, MIX, "Sobre o ultrassom intraparto, assinale a INCORRETA:",
    ["Determina a posição do occipital", "AoP maior indica cabeça mais baixa", "Distância cabeça-períneo menor indica cabeça mais baixa", "Substitui completamente o exame clínico", "É útil antes de parto instrumental"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): complementa.", "Correta."],
    "Fecha a semana.", R_INT);
})();
