/* Título USG — semana 10 (01 a 07/02/2027): crescimento, Doppler e pré-eclâmpsia.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ISUOG biometria (2019), Delphi RCF (2016), ISUOG RCF (2020), ISUOG Doppler (2021), ISUOG PE (2019), ASPRE (2017), Mari (2000), ACOG CO 700. */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-02-01", D2 = "2027-02-02", D3 = "2027-02-03", D4 = "2027-02-04", D5 = "2027-02-05", D6 = "2027-02-06", D7 = "2027-02-07";
  const BIO = "Biometria e datação", RCF = "PIG × RCF", DOP = "Técnica do Doppler", CON = "Doppler na RCF e conduta", PE = "Pré-eclâmpsia", ANE = "Anemia fetal e macrossomia", MIX = "Revisão mista — crescimento e Doppler";
  const R_BIO = "ISUOG — biometria e crescimento (UOG 2019;53:715-23)";
  const R_ACOG = "ACOG Committee Opinion 700 (2017) — datação";
  const R_DEL = "Gordijn et al., UOG 2016 (Delphi); ISUOG — SGA/FGR (UOG 2020)";
  const R_DOP = "ISUOG — Doppler em obstetrícia (UOG 2021;58:331-9)";
  const R_PE = "ISUOG — pré-eclâmpsia (UOG 2019;53:7-22); ASPRE (NEJM 2017)";
  const R_MARI = "Mari et al., NEJM 2000;342:9-14";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s10-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — biometria e datação ===== */
  q(D1, BIO, "As medidas para o cálculo da circunferência abdominal devem ser feitas:",
    ["Na inserção do cordão", "No seio portal da veia umbilical e estômago", "Na altura dos rins", "Na altura do diafragma", "Em qualquer nível"],
    1,
    ["Plano baixo.", "Correta.", "Baixo demais.", "Alto demais.", "Não."],
    "Contorno redondo; elipse na pele.", R_BIO, P19);

  q(D1, BIO, "Na medida do fêmur, é CORRETO:",
    ["Incluir a epífise distal", "Medir a diáfise ossificada, com ângulo < 45°, sem epífises", "Medir com o osso vertical", "Medir o fêmur mais distante do transdutor", "Incluir esporões"],
    1,
    ["Superestima.", "Correta.", "Subestima/erra.", "Mede-se o mais próximo, em geral.", "Superestima."],
    "Próximo da horizontal é o ideal.", R_BIO);

  q(D1, BIO, "A fórmula de peso fetal estimado mais validada usa:",
    ["Só a CA", "CC, CA e CF (Hadlock)", "DBP e úmero", "CCN", "Fêmur e cerebelo"],
    1,
    ["Menos preciso.", "Correta.", "Não.", "1º trimestre.", "Não."],
    "Erro de ≈ 10–15%.", R_BIO);

  q(D1, BIO, "Pelo ACOG, entre 16+0 e 21+6 semanas, a DPP calculada pela DUM deve ser alterada quando a diferença para o ultrassom for maior que:",
    ["3 dias", "5 dias", "7 dias", "10 dias", "21 dias"],
    3,
    ["Não.", "Até 8+6 semanas.", "9+0–15+6.", "Correta.", "≥ 28 semanas."],
    "22+0–27+6: 14 dias; ≥ 28: 21 dias.", R_ACOG);

  q(D1, BIO, "Sobre a idade gestacional, assinale a INCORRETA:",
    ["A melhor época para definir a IG é o 1º trimestre", "Se no 2º/3º trimestre houver alteração do ritmo de crescimento, a IG deve ser ajustada", "Gemelar: usar o maior CCN", "Datação do 3º trimestre é a menos precisa", "Depois de datada no 1º trimestre, a IG não muda"],
    1,
    ["Correta.", "INCORRETA (é a resposta): mascararia a RCF.", "Correta.", "Correta.", "Correta."],
    "Crescimento alterado é diagnóstico, não motivo para redatar.", R_ACOG, P19);

  q(D1, BIO, "O diâmetro transverso do cerebelo é útil porque:",
    ["Diagnostica RCF", "É relativamente preservado na RCF, ajudando a estimar a IG sem datação precoce", "Mede a maturidade pulmonar", "Substitui o CCN", "Serve para diagnosticar macrossomia"],
    1,
    ["Erro (2018).", "Correta.", "Não.", "Não.", "Não."],
    "Em mm ≈ IG em semanas entre 14 e 22 semanas (regra prática).", R_BIO, P18);

  q(D1, BIO, "O intervalo mínimo recomendado entre duas biometrias para avaliar a velocidade de crescimento é:",
    ["2–3 dias", "1 semana", "2–3 semanas", "6 semanas", "Não há"],
    2,
    ["Erro supera o crescimento.", "Ainda curto (risco de falso-positivo).", "Correta.", "Longo demais na RCF.", "Há."],
    "Exceto quando há indicação clínica de reavaliação antes.", R_BIO);

  q(D1, BIO, "No plano transtalâmico, o DBP:",
    ["Deve incluir o cerebelo", "É medido externo-interno ou externo-externo conforme a curva adotada", "É medido interno-interno sempre", "É medido no plano das órbitas", "Não tem padrão"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Tem."],
    "Coerência entre técnica e curva.", R_BIO);

  q(D1, BIO, "Sobre curvas de crescimento, é CORRETO:",
    ["Trocar de curva a cada exame", "Preferir padrões prescritivos (INTERGROWTH-21st, OMS) ou curvas locais validadas e manter a mesma no seguimento", "Usar curva de RN", "Não importa a curva", "Usar só o percentil do fêmur"],
    1,
    ["Gera variação artificial.", "Correta.", "Não.", "Importa.", "Não."],
    "ISUOG 2019.", R_BIO);

  q(D1, BIO, "A epífise proximal do úmero:",
    ["Aparece com 20 semanas", "Aparece no fim da gestação (≈ 36–40 sem), mas não é critério confiável de maturidade pulmonar", "Indica RCF", "Não é visível ao ultrassom", "Garante maturidade quando vista"],
    1,
    ["Não.", "Correta.", "Não.", "É visível.", "Não garante (2018)."],
    "Epífise distal do fêmur ≈ 32–33 sem; proximal da tíbia ≈ 35 sem.", R_BIO, P18);

  /* ===== Dia 2 — PIG × RCF ===== */
  q(D2, RCF, "É critério isolado de restrição de crescimento fetal (Delphi):",
    ["CA ou PFE < P10", "CA ou PFE < P3", "CA ou PFE entre P3 e P10", "CA < P10 e umbilical < P10", "CA < P10 e uterina < P10"],
    1,
    ["Isso é PIG.", "Correta.", "Precisa de critério adicional.", "Não.", "Não."],
    "Também diástole zero na umbilical (precoce).", R_DEL, P22);

  q(D2, RCF, "A RCF precoce, pelo consenso Delphi, é definida antes de:",
    ["26 semanas", "28 semanas", "32 semanas", "34 semanas", "37 semanas"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Sem malformações; PFE/CA < P3 ou diástole zero; ou < P10 + uterina/umbilical > P95.", R_DEL, P22);

  q(D2, RCF, "Feto de 30 semanas com PFE no P7 e IP da artéria umbilical > P95. Pelo Delphi:",
    ["É PIG constitucional", "É RCF precoce", "É RCF tardia", "É normal", "Precisa de PFE < P3"],
    1,
    ["Doppler alterado.", "Correta.", "< 32 semanas.", "Não.", "Não: < P10 + Doppler basta."],
    "Combinação tamanho + função.", R_DEL);

  q(D2, RCF, "Feto de 36 semanas, PFE no P8, RCP < P5, umbilical normal. Pelo Delphi:",
    ["PIG", "RCF tardia (2 de 3 critérios)", "RCF precoce", "Normal", "Macrossomia"],
    1,
    ["Há 2 critérios.", "Correta.", "≥ 32 semanas.", "Não.", "Não."],
    "P10 + RCP baixa = 2 de 3.", R_DEL);

  q(D2, RCF, "Característica da RCF TARDIA:",
    ["Umbilical quase sempre alterada", "Forte associação com pré-eclâmpsia grave", "Umbilical em geral normal; a pista é a ACM/RCP", "É a forma menos frequente", "Sequência previsível até o DV"],
    2,
    ["É a precoce.", "É a precoce.", "Correta.", "É a mais frequente.", "É a precoce."],
    "O desafio é detectar.", R_DEL);

  q(D2, RCF, "Antes de rotular RCF muito precoce e simétrica com Doppler normal, deve-se:",
    ["Interromper", "Conferir datação e procurar malformações, aneuploidia e infecção (CMV)", "Repetir em 6 semanas", "Prescrever AAS", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não trata.", "Não."],
    "Causas fetais intrínsecas.", R_DEL);

  q(D2, RCF, "Sobre PIG, é CORRETO:",
    ["Todo PIG é doente", "PIG é PFE/CA < P10 e pode ser constitucionalmente pequeno e saudável", "PIG exige Doppler alterado", "PIG é < P3", "PIG não precisa de seguimento"],
    1,
    ["Não.", "Correta.", "Não.", "< P3 já é RCF.", "Precisa reavaliar."],
    "Diferenciar pelo Doppler e evolução.", R_DEL);

  q(D2, RCF, "Na RCF tardia, um critério do Delphi é a queda na curva de crescimento de mais de:",
    ["5 percentis", "1 quartil", "2 quartis (≈ 50 percentis)", "3 desvios", "10 gramas"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Um dos 3 critérios contributivos.", R_DEL);

  q(D2, RCF, "A RCF precoce associa-se mais frequentemente a:",
    ["Diabetes", "Pré-eclâmpsia e insuficiência placentária grave", "Macrossomia", "Pós-datismo", "Poli-hidrâmnio"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Oligo, se algo."],
    "Mesma fisiopatologia: placentação anormal.", R_DEL);

  q(D2, RCF, "Na RCF precoce, o Doppler que entra no critério além da umbilical é:",
    ["Ducto venoso", "IP das artérias uterinas > P95", "Veia umbilical", "Aorta", "Pico da ACM"],
    1,
    ["Não entra no critério.", "Correta.", "Não.", "Não.", "Anemia."],
    "Uterina reflete a placentação.", R_DEL);

  /* ===== Dia 3 — técnica do Doppler ===== */
  q(D3, DOP, "Para o Doppler fetal, a recomendação técnica correta é:",
    ["Medir durante movimentos respiratórios", "Feto em repouso, ângulo próximo de 0°, 3–10 ondas semelhantes", "Ângulo de 60° sempre", "Filtro alto", "Uma única onda basta"],
    1,
    ["Altera a onda.", "Correta.", "Não.", "Corta a diástole.", "Não."],
    "ISUOG 2021.", R_DOP);

  q(D3, DOP, "A ACM deve ser insonada:",
    ["No terço distal, perto da calota", "No terço proximal, perto da origem na carótida interna, sem pressionar a cabeça", "Na artéria cerebral anterior", "Na carótida comum", "Em qualquer ponto"],
    1,
    ["Velocidades menores.", "Correta.", "Outro vaso.", "Não.", "Não."],
    "Pressão na cabeça altera o IP.", R_DOP);

  q(D3, DOP, "Os índices de resistência e pulsatilidade:",
    ["Dependem do ângulo", "Independem do ângulo; já a velocidade absoluta depende", "Só valem com ângulo 60°", "Medem velocidade", "Não são usados em obstetrícia"],
    1,
    ["Não: são razões.", "Correta.", "Não.", "Não.", "São."],
    "Por isso PSV da ACM exige ângulo ≈ 0°.", R_DOP);

  q(D3, DOP, "A relação cerebroplacentária (RCP) é calculada por:",
    ["IP da umbilical ÷ IP da ACM", "IP da ACM ÷ IP da umbilical", "PSV da ACM ÷ IP umbilical", "IR uterina ÷ IR umbilical", "IP do DV ÷ IP da ACM"],
    1,
    ["Isso é a relação umbílico-cerebral (inverso).", "Correta.", "Não.", "Não.", "Não."],
    "RCP < P5 (ou < 1) = redistribuição.", R_DOP, P18);

  q(D3, DOP, "Na artéria umbilical, o IP medido junto à inserção fetal, comparado à alça livre e à inserção placentária, é:",
    ["Menor", "Igual", "Maior", "Zero", "Não pode ser medido"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Pode."],
    "Usar a curva adequada ao local ou padronizar a alça livre.", R_DOP);

  q(D3, DOP, "No ducto venoso, a pista no color para posicionar a amostra é:",
    ["Ausência de fluxo", "Aliasing na entrada (istmo), por alta velocidade", "Fluxo reverso contínuo", "Fluxo vermelho na veia porta", "Nenhuma"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Há."],
    "Sagital mediano ou transverso oblíquo.", R_DOP);

  q(D3, DOP, "Sobre o ducto venoso no 1º trimestre, assinale a INCORRETA:",
    ["Ângulo de insonação deve ser maior que 30°", "Amostra pequena", "Varredura rápida, com poucas ondas", "Sem contaminação de vasos vizinhos", "Feto em repouso"],
    0,
    ["INCORRETA (é a resposta): deve ser < 30°.", "Correta.", "Correta.", "Correta.", "Correta."],
    "Mesma lógica de 2019.", "ISUOG — 11–14 semanas (2023)", P19);

  q(D3, DOP, "As artérias uterinas para rastreamento de PE podem ser avaliadas:",
    ["Só pela via abdominal", "Pela via abdominal ou transvaginal, cada uma com sua referência", "Só transvaginal, com valores iguais à abdominal", "Só no 3º trimestre", "Só se houver incisura"],
    1,
    ["Não.", "Correta.", "Valores diferem.", "Não.", "Não."],
    "2022 cobrou exatamente isso.", R_PE, P22);

  q(D3, DOP, "Na técnica abdominal das artérias uterinas, o ponto de amostra clássico é:",
    ["No fundo uterino", "Onde a uterina cruza a artéria ilíaca externa", "Na placenta", "No colo, linha média", "Na artéria arqueada"],
    1,
    ["Não.", "Correta.", "Não.", "Via TV.", "Não."],
    "TV: lateral ao colo, no nível do orifício interno.", R_PE);

  q(D3, DOP, "A escala (PRF) do Doppler espectral deve ser ajustada para que a onda:",
    ["Ocupe ≈ 75% da tela, sem aliasing", "Fique minúscula", "Faça aliasing", "Fique invertida", "Não importa"],
    0,
    ["Correta.", "Erra a medida.", "Erra a medida.", "Não.", "Importa."],
    "Filtro baixo para não cortar a diástole.", R_DOP);

  /* ===== Dia 4 — Doppler na RCF e conduta ===== */
  q(D4, CON, "Na RCF precoce, a sequência habitual de deterioração é:",
    ["DV alterado → umbilical → ACM", "Umbilical IP ↑ → ACM IP ↓ → diástole zero/reversa → DV com onda a ausente/reversa", "ACM → DV → umbilical", "Uterina → DV", "CTG → umbilical"],
    1,
    ["Invertido.", "Correta.", "Não.", "Não.", "Não."],
    "DV alterado = fase de descompensação.", R_DEL);

  q(D4, CON, "Achado de maior gravidade, associado a risco de óbito iminente na RCF precoce:",
    ["IP da umbilical > P95", "RCP < P5", "Ducto venoso com onda a ausente ou reversa", "Uterina com incisura", "PFE no P5"],
    2,
    ["Fase inicial.", "Redistribuição.", "Correta.", "Não.", "Não."],
    "Parto após corticoide, desde a viabilidade.", R_DEL);

  q(D4, CON, "RCF precoce com diástole zero na umbilical e DV normal. O parto é sugerido em torno de:",
    ["26 semanas", "28 semanas", "32–34 semanas", "37 semanas", "40 semanas"],
    2,
    ["Cedo demais.", "Cedo.", "Correta.", "Tarde.", "Tarde."],
    "Reversa: ≈ 30–32 semanas (ISUOG/TRUFFLE).", R_DEL);

  q(D4, CON, "Nos casos de restrição de crescimento, entre as alternativas abaixo, o parâmetro que indica gravidade é:",
    ["Aumento do IP da artéria umbilical", "Aumento do IP da ACM", "Onda a positiva no DV", "RCP > 1", "Diminuição do IP da uterina"],
    0,
    ["Correta (entre as opções).", "Normal/sem redistribuição.", "Normal.", "Normal.", "Normal."],
    "Gabarito oficial de 2022.", R_DEL, P22);

  q(D4, CON, "Gestação de 37 semanas, feto no P15, LA normal, IP da ACM 1,11 e IP da umbilical 1,24 (RCP ≈ 0,9). A interpretação é:",
    ["Totalmente normal", "Redistribuição de fluxo (RCP < 1), compatível com insuficiência placentária tardia", "Anemia fetal", "Sofrimento agudo com cesárea de emergência", "Erro de técnica obrigatório"],
    1,
    ["RCP < 1 não é normal.", "Correta.", "Seria PSV ↑.", "Não há critério de emergência.", "Não."],
    "Caso semelhante ao de 2018 — confira o gabarito oficial para a conduta pedida.", R_DOP, P18);

  q(D4, CON, "Por que a umbilical costuma ser normal na RCF tardia?",
    ["Porque não há hipóxia", "Porque ela só se altera quando ≈ 30–50% das vilosidades estão comprometidas", "Porque o feto é grande", "Porque o Doppler não funciona no 3º tri", "Porque a ACM compensa"],
    1,
    ["Há hipóxia.", "Correta.", "Não.", "Funciona.", "Não é o motivo."],
    "Por isso usa-se ACM/RCP.", R_DEL);

  q(D4, CON, "O uso do Doppler da artéria umbilical:",
    ["Reduz mortalidade perinatal em gestações de alto risco", "Reduz mortalidade em baixo risco", "Não tem evidência", "Substitui a CTG em todos os casos", "Só serve no 1º tri"],
    0,
    ["Correta (Cochrane).", "Sem benefício.", "Tem.", "Não.", "Não."],
    "2018 cobrou como correta.", R_DOP, P18);

  q(D4, CON, "RCF tardia com RCP < P5 e LA normal: o parto costuma ser programado a partir de:",
    ["32 semanas", "34 semanas", "37–38 semanas", "41 semanas", "Apenas com trabalho de parto espontâneo"],
    2,
    ["Cedo.", "Cedo.", "Correta.", "Tarde.", "Não."],
    "ISUOG 2020.", R_DEL);

  q(D4, CON, "Diástole reversa na umbilical com 31 semanas, DV normal. A conduta mais adequada:",
    ["Repetir em 2 semanas", "Corticoide e programar o parto (≈ 30–32 semanas)", "Alta", "Esperar 37 semanas", "AAS"],
    1,
    ["Arriscado.", "Correta.", "Não.", "Não.", "Não trata."],
    "Com neuroproteção (sulfato de magnésio) conforme protocolo.", R_DEL);

  q(D4, CON, "Na RCF tardia, a vasodilatação cerebral associa-se a:",
    ["Melhor prognóstico", "Maior risco de sofrimento intraparto e desfechos adversos", "Anemia", "Macrossomia", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Mesmo com umbilical normal.", R_DEL);

  /* ===== Dia 5 — pré-eclâmpsia ===== */
  q(D5, PE, "O rastreamento combinado de pré-eclâmpsia da FMF no 1º trimestre usa:",
    ["Só a incisura das uterinas", "Fatores maternos, PAM, IP das uterinas e PlGF", "Só ácido úrico", "Ducto venoso e TN", "Proteinúria"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "PAPP-A substitui o PlGF se este não estiver disponível.", R_PE);

  q(D5, PE, "Gestante de 12+2 semanas com IP médio das uterinas de 3,18. É CORRETO:",
    ["O IP está normal", "O IP está aumentado para a IG", "Nada se pode afirmar pelo valor", "Precisa ver incisura", "Precisa saber a via"],
    1,
    ["P95 ≈ 2,3–2,5.", "Correta.", "Pode.", "Não.", "Mesmo assim, está acima de qualquer referência."],
    "Gabarito oficial de 2022.", R_PE, P22);

  q(D5, PE, "Gestante com risco de PE pré-termo ≥ 1:100 no 1º trimestre deve receber:",
    ["AAS 100 mg após 20 semanas", "AAS 150 mg à noite, iniciado antes de 16 semanas até 36 semanas", "Heparina", "Cálcio isolado", "Nada"],
    1,
    ["Dose e início inadequados.", "Correta (ASPRE).", "Não.", "Pode complementar se dieta pobre.", "Não."],
    "Redução de ≈ 60% da PE pré-termo.", R_PE);

  q(D5, PE, "O rastreamento combinado no 1º trimestre detecta melhor:",
    ["PE a termo", "PE precoce (< 32 sem) e pré-termo", "Hipertensão gestacional", "Eclâmpsia isolada", "HELLP"],
    1,
    ["Só ≈ 40–50%.", "Correta (≈ 90% / 75%).", "Não.", "Não.", "Não."],
    "A PE a termo é pouco detectada e pouco prevenida pelo AAS.", R_PE);

  q(D5, PE, "Sobre a incisura protodiastólica das artérias uterinas:",
    ["É o principal parâmetro de predição", "É subjetiva e pouco reprodutível; não é usada isoladamente", "Bilateral é altamente específica de PE", "Deve ser procurada no 3º tri", "É obrigatória no laudo"],
    1,
    ["Erro (2018).", "Correta.", "Não.", "Não.", "Não."],
    "Usa-se o IP médio.", R_PE, P18);

  q(D5, PE, "Sobre o Doppler das uterinas, assinale a CORRETA:",
    ["Tem alta sensibilidade para RCF no 1º tri", "Associar o ducto venoso aumenta a sensibilidade para PE", "Rastreia bem a PE tardia", "No 2º tri, IP alterado associa-se a PE e RCF precoces", "Incisura é o principal parâmetro"],
    3,
    ["Não.", "Não.", "Não.", "Correta.", "Não."],
    "Mesmos pontos de 2018.", R_PE, P18);

  q(D5, PE, "Na avaliação das uterinas, usa-se:",
    ["Somente a do lado placentário", "O IP médio das duas", "O maior IR", "Somente a esquerda", "A soma das velocidades"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Placenta lateral faz assimetria fisiológica.", R_PE);

  q(D5, PE, "A relação sFlt-1/PlGF ≤ 38 em gestante com suspeita clínica de PE:",
    ["Confirma PE", "Tem alto valor preditivo negativo para PE na semana seguinte", "Indica parto", "Não tem utilidade", "Substitui a PA"],
    1,
    ["Não.", "Correta.", "Não.", "Tem.", "Não."],
    "Exame laboratorial complementar.", R_PE);

  q(D5, PE, "A janela do rastreamento de PE no 1º trimestre é:",
    ["8–10 semanas", "11+0–13+6 semanas", "16–18 semanas", "20–24 semanas", "28 semanas"],
    1,
    ["Cedo.", "Correta.", "Tarde para o AAS ideal.", "Outro momento.", "Não."],
    "Junto com a TN.", R_PE);

  q(D5, PE, "Fator materno que eleva o risco a priori de pré-eclâmpsia:",
    ["Multiparidade com PE prévia ausente", "Hipertensão crônica", "Tabagismo", "IMC baixo", "Idade de 25 anos"],
    1,
    ["Reduz/neutro.", "Correta.", "Paradoxalmente associado a menor risco de PE.", "Não.", "Não."],
    "Também PE prévia, diabetes, LES/SAF, FIV, nuliparidade, IMC alto.", R_PE);

  /* ===== Dia 6 — anemia e macrossomia ===== */
  q(D6, ANE, "A ferramenta ultrassonográfica mais adequada para avaliar anemia fetal é:",
    ["Perfil biofísico", "Doppler da umbilical", "Pico de velocidade sistólica da ACM", "Peso fetal", "Doppler do DV"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "Mari, NEJM 2000.", R_MARI, P19);

  q(D6, ANE, "O ponto de corte do PSV da ACM para anemia moderada/grave é:",
    ["> 1,0 MoM", "> 1,29 MoM", "> 1,5 MoM", "> 2,0 MoM", "< 0,8 MoM"],
    2,
    ["Normal.", "Anemia leve.", "Correta.", "Não.", "Não."],
    "Indicar cordocentese com sangue para transfusão.", R_MARI);

  q(D6, ANE, "Na medida do PSV da ACM, é CORRETO:",
    ["Ângulo de 60°", "Ângulo próximo de 0°, segmento proximal, feto em repouso", "Segmento distal", "Pressionar a cabeça para estabilizar", "Medir na cerebral anterior"],
    1,
    ["Subestima/erra.", "Correta.", "Velocidade menor.", "Altera a onda.", "Outro vaso."],
    "Falso-positivos aumentam após ≈ 35 semanas.", R_MARI);

  q(D6, ANE, "Causa de anemia fetal com supressão medular, além de hemólise:",
    ["Anti-D", "Anti-Kell", "ABO", "Anti-Lewis", "Anti-I"],
    1,
    ["Hemólise.", "Correta.", "Raramente grave.", "Não causa doença.", "Não."],
    "Títulos de anti-Kell não predizem bem a gravidade.", R_MARI);

  q(D6, ANE, "Gestante com exantema e artralgia; feto com 22 semanas com PSV da ACM de 1,7 MoM e ascite. A hipótese infecciosa principal é:",
    ["Toxoplasmose", "Parvovírus B19", "CMV", "Rubéola", "Sífilis"],
    1,
    ["Não típico.", "Correta.", "Não é a causa clássica de anemia.", "Não.", "Pode dar hidropsia, mas menos típico."],
    "Infecta precursores eritroides; transfusão pode salvar.", R_MARI);

  q(D6, ANE, "Sinais ultrassonográficos de anemia fetal grave/descompensada:",
    ["Hipotelorismo", "Cardiomegalia, derrame pericárdico e ascite (hidropsia)", "Oligo-hidrâmnio isolado", "Calcificações cerebrais", "Fêmur curto"],
    1,
    ["Não.", "Correta.", "Não.", "Infecção (CMV/toxo).", "Não."],
    "Sinais tardios — o PSV antecede.", R_MARI);

  q(D6, ANE, "Macrossomia fetal é definida, em geral, como:",
    ["PFE > P75", "Peso ≥ 4.000 g (ou ≥ 4.500 g conforme a fonte)", "CA > P50", "Peso ≥ 3.500 g", "DBP > P90"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "GIG = > P90.", "ACOG Practice Bulletin 216");

  q(D6, ANE, "No feto de mãe diabética mal controlada, o crescimento tende a ser:",
    ["Simétrico com cabeça grande", "Assimétrico, com CA desproporcional (abdome e ombros)", "Restrito sempre", "Normal", "Com fêmur longo isolado"],
    1,
    ["Não.", "Correta.", "Pode haver RCF na vasculopatia, mas não é o típico.", "Não.", "Não."],
    "Risco de distocia de ombro.", "ACOG Practice Bulletin 216");

  q(D6, ANE, "A precisão do peso fetal estimado ao termo é de aproximadamente:",
    ["± 1%", "± 3%", "± 10–15%", "± 30%", "Exata"],
    2,
    ["Não.", "Não.", "Correta.", "Exagero.", "Não."],
    "Não usar sozinho para decidir via de parto.", R_BIO);

  q(D6, ANE, "Pelo ACOG, considera-se cesárea eletiva por macrossomia quando o PFE é:",
    ["≥ 4.000 g em qualquer gestante", "≥ 5.000 g sem diabetes ou ≥ 4.500 g com diabetes", "≥ 3.800 g", "> P90", "Nunca"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Discussão individualizada.", "ACOG Practice Bulletin 216");

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Feto de 28 semanas com PFE no P2, umbilical e ACM normais. Pelo Delphi:",
    ["PIG", "RCF precoce (critério isolado < P3)", "Normal", "RCF tardia", "Macrossomia"],
    1,
    ["< P3 já é RCF.", "Correta.", "Não.", "< 32 sem.", "Não."],
    "Investigar causa fetal também.", R_DEL);

  q(D7, MIX, "Doppler com diástole reversa corresponde a:",
    ["Umbilical normal", "Grau extremo de resistência placentária", "Anemia", "Erro de filtro sempre", "Normal no 1º trimestre tardio"],
    1,
    ["Não.", "Correta.", "Não.", "Confirmar técnica, mas é achado real.", "Diástole zero pode ser normal < 15 sem; reversa não."],
    "Parto ≈ 30–32 semanas.", R_DOP);

  q(D7, MIX, "PSV da ACM aumentado em gemelar monocoriônico com o outro feto policitêmico sugere:",
    ["STFF", "TAPS (sequência anemia-policitemia)", "TRAP", "RCF seletiva", "Normal"],
    1,
    ["Critério é LA.", "Correta.", "Não.", "Não.", "Não."],
    "Doador anêmico (PSV ↑), receptor policitêmico (PSV ↓). Detalhe na semana 12.", R_MARI);

  q(D7, MIX, "Um IP da ACM baixo para a IG significa:",
    ["Vasoconstrição cerebral", "Vasodilatação cerebral (centralização/redistribuição)", "Anemia obrigatória", "Normalidade", "Erro de ângulo sempre"],
    1,
    ["Inverso.", "Correta.", "Anemia é PSV.", "Não.", "IP independe do ângulo."],
    "Brain sparing.", R_DOP);

  q(D7, MIX, "Na avaliação do crescimento, a CA é:",
    ["O parâmetro menos sensível à RCF", "O parâmetro mais sensível à RCF e à macrossomia", "Usada só para datar", "Irrelevante", "Medida nos rins"],
    1,
    ["Inverso.", "Correta.", "Não.", "Não.", "Não."],
    "Fígado (reserva de glicogênio) reflete a nutrição.", R_BIO);

  q(D7, MIX, "Gestante com 30 semanas, PFE no P12, umbilical normal, ACM normal. A melhor descrição é:",
    ["RCF precoce", "RCF tardia", "Feto adequado para a IG", "PIG", "Macrossomia"],
    2,
    ["Não.", "Não.", "Correta (P10–P90).", "PIG é < P10.", "Não."],
    "Seguimento habitual.", R_DEL);

  q(D7, MIX, "Sobre o rastreamento de PE, assinale a INCORRETA:",
    ["Faz-se com 11–13+6 semanas", "Usa o IP médio das uterinas", "AAS deve começar antes de 16 semanas", "O AAS previne bem a PE a termo", "Detecta ≈ 75% da PE pré-termo"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): efeito pequeno a termo.", "Correta."],
    "ASPRE: benefício na pré-termo.", R_PE);

  q(D7, MIX, "Relação umbílico-cerebral de 1,15 com 36 semanas significa:",
    ["RCP > 1, normal", "RCP ≈ 0,87 (< 1), sugerindo redistribuição", "Anemia", "DV alterado", "Nada"],
    1,
    ["Inverso: U/C > 1 = RCP < 1.", "Correta.", "Não.", "Não.", "Não."],
    "Atenção ao índice que a questão usa (2018).", R_DOP, P18);

  q(D7, MIX, "Para datar uma gestante que chega com 30 semanas sem ultrassom prévio, é CORRETO:",
    ["Datação é muito precisa", "Usar a DUM e só mudar se a diferença for > 21 dias; a precisão é baixa", "Usar o fêmur isolado e mudar sempre", "Redatar a cada exame", "Usar o PFE"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Considerar DTC e seguimento do crescimento.", R_ACOG);

  q(D7, MIX, "Feto de 26 semanas, PFE no P1, diástole reversa na umbilical, DV com onda a reversa. A conduta é:",
    ["Repetir em 1 semana", "Corticoide e parto (fase de descompensação), discutindo viabilidade com a família", "Alta", "AAS", "Esperar 32 semanas"],
    1,
    ["Risco de óbito.", "Correta.", "Não.", "Não.", "Não."],
    "Decisão com neonatologia.", R_DEL);
})();
