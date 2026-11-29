/* Título USG — semana 9 (25 a 31/01/2027): morfológico do 2º trimestre.
   Questões escritas pela Sofia (autoria própria), no estilo da prova do CBR (A–E).
   Referências: ISUOG mid-trimester (2022), ISUOG SNC (2020), ISUOG coração (2023), UTD (2014), Agathokleous (2013), SMFM #57 (2021). */
(function () {
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const D1 = "2027-01-25", D2 = "2027-01-26", D3 = "2027-01-27", D4 = "2027-01-28", D5 = "2027-01-29", D6 = "2027-01-30", D7 = "2027-01-31";
  const MOR = "Morfológico — planos", SNC = "Sistema nervoso central", COR = "Coração fetal", FTA = "Face, tórax e parede", REN = "Rins e esqueleto", MAR = "Marcadores e cromossomopatias", MIX = "Revisão mista — morfológico";
  const R_MOR = "ISUOG — mid-trimester scan (UOG 2022;59:840-56)";
  const R_SNC = "ISUOG — fetal CNS Part 1 (UOG 2020;56:476-84)";
  const R_COR = "ISUOG — fetal cardiac screening (UOG 2023;61:788-803)";
  const R_UTD = "UTD classification — Nguyen et al., J Pediatr Urol 2014";
  const R_MAR = "Agathokleous et al., UOG 2013; SMFM Consult #57 (2021)";
  const R_CAL = "Callen — Ultrassonografia em Obstetrícia e Ginecologia";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "s09-" + String(++n).padStart(3, "0"), dia, area: "obst", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== Dia 1 — morfológico: planos ===== */
  q(D1, MOR, "Segundo a ISUOG (2022), o exame morfológico de rotina do 2º trimestre deve ser realizado preferencialmente entre:",
    ["14 e 16 semanas", "16 e 18 semanas", "18+0 e 22+6 semanas", "24 e 26 semanas", "28 e 32 semanas"],
    2,
    ["Cedo demais para boa parte da anatomia.", "Ainda cedo para coração e SNC.", "Correta.", "Tarde para decisões e propedêutica.", "Isso é 3º trimestre."],
    "A janela equilibra visibilidade da anatomia e tempo para investigação.", R_MOR);

  q(D1, MOR, "O plano transtalâmico, usado para medir DBP e CC, deve mostrar:",
    ["Cerebelo e cisterna magna", "Cavum do septo pelúcido e tálamos, sem o cerebelo", "Átrio dos ventrículos com o plexo coroide", "As órbitas", "O 4º ventrículo"],
    1,
    ["Isso é o plano transcerebelar.", "Correta.", "Isso é o transventricular.", "Plano mais baixo e anterior.", "Fossa posterior — transcerebelar."],
    "Cerebelo visível = plano inclinado para baixo (transcerebelar).", R_MOR);

  q(D1, MOR, "A circunferência abdominal deve ser medida no plano transverso que mostra:",
    ["Os dois rins", "A inserção do cordão", "O estômago e a veia umbilical no seio portal", "O diafragma e o coração", "A bexiga"],
    2,
    ["Rins visíveis = plano baixo demais.", "Plano baixo demais.", "Correta.", "Plano alto demais.", "Pelve."],
    "Contorno redondo, uma costela de cada lado, sem rins.", R_MOR, P19);

  q(D1, MOR, "Sem exame de 1º trimestre, o melhor parâmetro isolado para estimar a idade gestacional no 2º trimestre é:",
    ["Comprimento do fêmur", "Circunferência cefálica", "Circunferência abdominal", "Diâmetro do cerebelo exclusivamente", "Comprimento do úmero"],
    1,
    ["Alternativa errada clássica (2018).", "Correta.", "A CA é o parâmetro mais influenciado pelo crescimento.", "Ajuda em RCF, mas não é o padrão.", "Não."],
    "Na prática usam-se fórmulas combinadas, mas a CC é o melhor parâmetro isolado.", R_MOR, P18);

  q(D1, MOR, "No coração, o protocolo mínimo do morfológico pela ISUOG (2022/2023) inclui:",
    ["Somente as 4 câmaras", "4 câmaras e vias de saída esquerda e direita, além do corte dos 3 vasos e traqueia", "Apenas o 3VT", "Ecocardiograma fetal completo com Doppler", "Medida da fração de ejeção"],
    1,
    ["Insuficiente: perde as conotruncais.", "Correta.", "Incompleto.", "Isso é exame especializado.", "Não faz parte."],
    "Incluir vias de saída aumenta muito a detecção de cardiopatias.", R_COR);

  q(D1, MOR, "Sobre os membros no morfológico de rotina, é CORRETO:",
    ["Contar todos os dedos é obrigatório", "Devem ser vistos os 3 segmentos dos 4 membros e a presença de mãos e pés", "Só o fêmur precisa ser avaliado", "Mãos não são avaliadas", "Pés só no 3º trimestre"],
    1,
    ["Não é obrigatório.", "Correta.", "Insuficiente.", "São avaliadas (presença, posição).", "Não."],
    "Contar dedos é desejável quando possível, não obrigatório.", R_MOR);

  q(D1, MOR, "São itens opcionais (conforme política local) no morfológico de rotina:",
    ["Situs cardíaco", "Lábio superior", "Genitália, colo materno por via transvaginal e Doppler das artérias uterinas", "Coluna", "Localização placentária"],
    2,
    ["Obrigatório.", "Obrigatório.", "Correta.", "Obrigatória.", "Obrigatória."],
    "O laudo deve dizer o que não foi possível ver e oferecer reavaliação.", R_MOR);

  q(D1, MOR, "O plano transcerebelar mostra:",
    ["Somente o cerebelo", "Cavum do septo pelúcido, tálamos, cerebelo e cisterna magna", "Átrios e plexos coroides", "Corpo caloso em toda sua extensão", "Órbitas e cristalinos"],
    1,
    ["Mostra mais estruturas.", "Correta.", "Transventricular.", "Plano sagital.", "Face."],
    "Nele também se mede a prega nucal no 2º trimestre.", R_SNC, P19);

  q(D1, MOR, "Uma gestante obesa faz morfológico com 21 semanas e não foi possível ver as vias de saída do coração. A conduta adequada é:",
    ["Laudar como normal", "Omitir a informação", "Registrar a limitação no laudo e oferecer reavaliação", "Solicitar ressonância de rotina", "Indicar cariótipo"],
    2,
    ["Laudar o que não foi visto é erro.", "Erro ético e técnico.", "Correta.", "Não é a primeira conduta.", "Sem indicação."],
    "Reavaliar em 1–2 semanas; transvaginal pode ajudar.", R_MOR);

  q(D1, MOR, "Sobre o laudo do morfológico, assinale a INCORRETA:",
    ["Deve conter biometria", "Deve citar localização placentária", "Deve citar volume de líquido amniótico", "Um morfológico normal exclui malformações e síndromes genéticas", "Deve citar limitações técnicas"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): é rastreamento; sensibilidade varia por sistema.", "Correta."],
    "Explicar à gestante que o exame não detecta tudo.", R_MOR);

  /* ===== Dia 2 — SNC ===== */
  q(D2, SNC, "Ventriculomegalia fetal é definida por:",
    ["3º ventrículo > 3 mm", "Átrio do ventrículo lateral ≥ 10 mm", "Cisterna magna > 10 mm", "Corno anterior > 5 mm", "DBP > P95"],
    1,
    ["Erro clássico (2019).", "Correta.", "Isso é megacisterna.", "Não é o critério.", "Macrocrania, não ventriculomegalia."],
    "Medida estável de 15 semanas ao termo; > 15 mm = grave.", R_SNC, P19);

  q(D2, SNC, "A medida do átrio deve ser feita:",
    ["No plano transtalâmico, de fora a fora", "No plano transventricular, na altura do glomo do plexo coroide, perpendicular ao ventrículo, com calipers internos", "No plano sagital", "No plano coronal posterior", "Em qualquer plano"],
    1,
    ["Plano errado.", "Correta.", "Não é o plano de rastreamento.", "Usado na neurossonografia, não no rastreamento.", "Não."],
    "Mede-se o ventrículo distal ao transdutor (o proximal sofre artefato).", R_SNC);

  q(D2, SNC, "Morfológico de 22 semanas com sinal do limão e cerebelo em banana. O diagnóstico mais provável é:",
    ["Dandy-Walker", "Iniencefalia", "Espinha bífida aberta (mielomeningocele)", "Arnold-Chiari IV", "Síndrome de Edwards"],
    2,
    ["Fossa posterior aumentada, não comprimida.", "Muito rara; outra apresentação.", "Correta.", "Chiari II é o da espinha bífida.", "Não é o achado típico."],
    "A cisterna magna fica obliterada; procurar o defeito na coluna.", R_SNC, P22);

  q(D2, SNC, "Na espinha bífida aberta, a cisterna magna está tipicamente:",
    ["Aumentada (> 10 mm)", "Obliterada (< 2 mm)", "Normal", "Com septações", "Ecogênica"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Herniação do cerebelo (Chiari II).", R_SNC);

  q(D2, SNC, "A holoprosencefalia alobar caracteriza-se por:",
    ["Cisterna magna aumentada", "Ventrículo único e tálamos fundidos, sem foice", "Ausência isolada do septo pelúcido com ventrículos separados", "Hidrocefalia com tálamos separados", "Cisto aracnoide"],
    1,
    ["Dandy-Walker.", "Correta.", "Displasia septo-óptica/lobar.", "Não.", "Não."],
    "Associação com T13 e anomalias faciais medianas.", R_SNC, P18);

  q(D2, SNC, "A malformação de Dandy-Walker caracteriza-se por:",
    ["Cisterna magna aumentada com vérmis normal", "Agenesia/hipoplasia do vérmis com dilatação cística do 4º ventrículo e fossa posterior aumentada", "Cerebelo em banana", "Ausência de calota craniana", "Ventrículo único"],
    1,
    ["Megacisterna magna.", "Correta.", "Chiari II.", "Anencefalia.", "Holoprosencefalia."],
    "Hidrocefalia é frequente, mas pode faltar no 2º trimestre.", R_SNC, P19);

  q(D2, SNC, "Feto de 21 semanas com cisterna magna de 12 mm, vérmis de tamanho e rotação normais e 4º ventrículo normal. O diagnóstico é:",
    ["Dandy-Walker", "Megacisterna magna", "Hipoplasia do vérmis", "Chiari II", "Holoprosencefalia"],
    1,
    ["Exige vérmis anormal.", "Correta.", "Vérmis é normal.", "Cisterna estaria obliterada.", "Não."],
    "Isolada tem bom prognóstico; avaliar outras anomalias e cariótipo conforme contexto.", R_SNC, P18);

  q(D2, SNC, "Imagem cística na parte posterior do crânio de um embrião de 9 semanas corresponde mais provavelmente a:",
    ["Hidrocefalia", "Cisto aracnoide", "Dandy-Walker", "Cisto de plexo coroide", "Rombencéfalo"],
    4,
    ["Não nessa fase.", "Improvável.", "Diagnóstico impossível nessa idade.", "Plexo ainda não tem esse aspecto.", "Correta: estrutura normal."],
    "Não superdiagnosticar o embrião.", R_SNC, P18);

  q(D2, SNC, "São sinais de agenesia do corpo caloso, EXCETO:",
    ["Ausência do cavum do septo pelúcido", "Átrios em gota (colpocefalia)", "Cornos anteriores paralelos", "Artéria pericalosa com trajeto anormal/ausente", "Cisterna magna obliterada"],
    4,
    ["Sinal clássico.", "Sinal clássico.", "Sinal clássico.", "Sinal clássico (2018 cobrou Doppler cerebral).", "Correta (é a exceção): isso é espinha bífida."],
    "A ACC associa-se a cromossomopatias e síndromes — não é “sem associação”.", R_SNC, P18);

  q(D2, SNC, "Sobre o cisto de plexo coroide, é CORRETO:",
    ["Indica cariótipo sempre", "Isolado e com risco prévio baixo, em geral é benigno e transitório", "Associa-se principalmente à T21", "Persiste até o termo", "É sinal de infecção"],
    1,
    ["Não, se isolado.", "Correta.", "Associa-se mais à T18.", "Some em geral até 28 semanas.", "Não."],
    "Com outros achados (mãos fechadas, RCF), pensar em T18.", R_MAR, P19);

  /* ===== Dia 3 — coração ===== */
  q(D3, COR, "No corte de 4 câmaras normal:",
    ["A valva mitral insere-se mais apicalmente que a tricúspide", "A valva tricúspide insere-se discretamente mais apical que a mitral", "As duas valvas inserem-se no mesmo nível", "O forame oval abre para o átrio direito", "O VE tem a banda moderadora"],
    1,
    ["Invertido.", "Correta.", "Mesmo nível sugere DSAV.", "O flap abre para o AE.", "A banda moderadora é do VD."],
    "Perda do offset = sinal de defeito do septo atrioventricular.", R_COR);

  q(D3, COR, "O eixo cardíaco normal no feto é de aproximadamente:",
    ["0°", "45° ± 20° para a esquerda", "90°", "45° para a direita", "120°"],
    1,
    ["Não.", "Correta.", "Não.", "Dextroposição.", "Não."],
    "Desvio associa-se a conotruncais e massas torácicas.", R_COR);

  q(D3, COR, "Cardiopatia que classicamente tem 4 câmaras normal e corte dos 3 vasos anormal:",
    ["Transposição das grandes artérias", "Ebstein", "Atresia tricúspide", "Hipoplasia do coração esquerdo", "DSAV total"],
    0,
    ["Correta.", "4C anormal (AD grande).", "4C anormal.", "4C anormal.", "4C anormal."],
    "Na TGA os vasos saem paralelos, sem cruzamento.", R_COR, P22);

  q(D3, COR, "A cardiopatia mais associada à trissomia do 21 é:",
    ["Comunicação interatrial", "Estenose pulmonar", "Tetralogia de Fallot", "Canal atrioventricular (DSAV)", "Ebstein"],
    3,
    ["Não é a mais típica.", "Não.", "Ocorre, mas menos.", "Correta.", "Associada a lítio, não a T21."],
    "Também CIV; ≈ 40–50% dos fetos com T21 têm cardiopatia.", R_COR, P19);

  q(D3, COR, "No corte dos 3 vasos e traqueia normal, da esquerda para a direita, observam-se:",
    ["VCS, aorta, pulmonar", "Pulmonar, aorta e veia cava superior, com calibre decrescente", "Aorta, pulmonar, VCS", "Pulmonar, VCS, aorta", "Somente aorta e pulmonar"],
    1,
    ["Invertido.", "Correta.", "Ordem errada.", "Ordem errada.", "A VCS faz parte."],
    "Arcos ductal e aórtico formam um V à esquerda da traqueia.", R_COR);

  q(D3, COR, "No 3VT, os arcos formam um “U” em volta da traqueia. O achado sugere:",
    ["Normalidade", "Arco aórtico à direita com ducto à esquerda (anel vascular)", "TGA", "Coarctação", "DSAV"],
    1,
    ["Normal é V à esquerda.", "Correta.", "Não.", "Não típico.", "Não."],
    "Arco à direita: avaliar 22q11 e outras anomalias.", R_COR);

  q(D3, COR, "Átrio direito muito aumentado com valva tricúspide deslocada para o ápice sugere:",
    ["Ebstein", "TGA", "Fallot", "Truncus", "CIV muscular"],
    0,
    ["Correta.", "4C normal.", "Aorta cavalgando.", "Vaso único.", "Pequena alteração."],
    "Cardiomegalia e regurgitação tricúspide importantes.", R_COR);

  q(D3, COR, "Aorta cavalgando um defeito do septo ventricular, com pulmonar pequena, sugere:",
    ["TGA", "Tetralogia de Fallot", "Coarctação", "Ebstein", "Hipoplasia do VE"],
    1,
    ["Vasos paralelos.", "Correta.", "Arco estreito.", "Tricúspide baixa.", "VE pequeno."],
    "Plano de via de saída esquerda.", R_COR);

  q(D3, COR, "Foco ecogênico intracardíaco isolado em gestante com rastreamento de 1º trimestre de baixo risco:",
    ["Indica amniocentese", "Indica ecocardiograma e cariótipo", "Não muda a conduta (marcador de RV ≈ 1)", "Indica cfDNA obrigatório", "É cardiopatia"],
    2,
    ["Não.", "Não, se isolado.", "Correta.", "Não indicado com baixo risco (SMFM).", "É variante."],
    "Marcador praticamente neutro.", R_MAR);

  q(D3, COR, "Assimetria com VD e pulmonar maiores que VE e aorta, no 3º trimestre ou fim do 2º, deve levantar suspeita de:",
    ["Coarctação da aorta", "TGA", "CIA", "Normalidade obrigatória", "Ebstein"],
    0,
    ["Correta.", "Não.", "Não.", "Pode ser fisiológica no 3º tri, mas exige atenção.", "Não."],
    "Coarctação é difícil no pré-natal; 3VT ajuda (istmo estreito).", R_COR);

  /* ===== Dia 4 — face, tórax e parede ===== */
  q(D4, FTA, "Sobre a gastrosquise, é CORRETO:",
    ["Defeito na linha média com membrana", "Defeito paraumbilical, em geral à direita, sem membrana, sem associação relevante com cromossomopatias", "Forte associação com T18", "Cordão insere-se no saco", "Mais comum em mães acima de 40 anos"],
    1,
    ["Isso é onfalocele.", "Correta.", "Isso é onfalocele.", "Onfalocele.", "Mais comum em mães jovens."],
    "Risco é intestinal (dilatação, atresia) e RCF.", R_CAL, P22);

  q(D4, FTA, "Sobre a onfalocele, assinale a INCORRETA:",
    ["É coberta por membrana", "O cordão insere-se no saco", "Associa-se a cromossomopatias", "Onfalocele pequena contendo só alças tem menor risco de aneuploidia que a grande com fígado", "Associa-se a Beckwith-Wiedemann"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): a pequena tem risco MAIOR.", "Correta."],
    "Por isso “grande onfalocele = risco pequeno” foi considerada correta em 2019.", R_CAL, P19);

  q(D4, FTA, "Defeito da parede abdominal pode ser diagnosticado com segurança a partir de:",
    ["8 semanas", "10 semanas", "≈ 12 semanas (após a herniação fisiológica)", "20 semanas apenas", "28 semanas"],
    2,
    ["Herniação fisiológica.", "Ainda fisiológico.", "Correta.", "Pode ser antes.", "Muito tarde."],
    "Herniação fisiológica até CCN ≈ 45 mm.", R_CAL, P19);

  q(D4, FTA, "Defeito extenso de parede com cordão muito curto, escoliose e parte do feto no celoma sugere:",
    ["Gastrosquise", "Onfalocele", "Body stalk (limb-body wall)", "Extrofia vesical", "Hérnia umbilical"],
    2,
    ["Defeito pequeno.", "Membrana, cordão normal.", "Correta.", "Infraumbilical.", "Cordão normal."],
    "Letal; diagnóstico no 1º trimestre.", R_CAL, P19);

  q(D4, FTA, "Hérnia diafragmática congênita:",
    ["É mais comum à direita", "Associa-se mais a oligo-hidrâmnio", "É mais comum à esquerda; prognóstico pela LHR observada/esperada e herniação do fígado", "É sempre isolada", "Prognóstico pela relação CT/CA"],
    2,
    ["≈ 85% à esquerda.", "Poli-hidrâmnio.", "Correta.", "Associações em até ≈ 40%.", "Usa-se a LHR."],
    "Fígado no tórax piora o prognóstico.", R_CAL, P18);

  q(D4, FTA, "Massa pulmonar ecogênica basal esquerda com vaso nutridor saindo da aorta ao Doppler sugere:",
    ["MAC microcística", "Sequestro broncopulmonar", "Hérnia diafragmática", "Derrame pleural", "Teratoma"],
    1,
    ["MAC é irrigada pela artéria pulmonar.", "Correta.", "Teria alças/estômago.", "Anecoico.", "Raro."],
    "Doppler colorido é a chave.", R_CAL);

  q(D4, FTA, "Hipotelorismo (DIO < P5) associa-se principalmente a:",
    ["Holoprosencefalia, fenda mediana e T13", "Macroglossia e T18", "Agenesia do corpo caloso e Noonan", "Encefalocele frontal", "Acondroplasia"],
    0,
    ["Correta.", "Não.", "Não.", "Hipertelorismo.", "Não."],
    "Também Meckel-Gruber.", R_CAL, P22);

  q(D4, FTA, "A fenda labial mais frequente é:",
    ["Mediana", "Lateral, unilateral, mais à esquerda", "Bilateral", "Sempre sem fenda palatina", "Sempre sindrômica"],
    1,
    ["Mediana sugere holoprosencefalia.", "Correta.", "Menos comum.", "Pode haver palato.", "Maioria isolada."],
    "Coronal de nariz e lábios.", R_CAL);

  q(D4, FTA, "Dupla bolha abdominal é o sinal típico de:",
    ["Atresia de cólon", "Atresia duodenal", "Atresia de esôfago", "Estenose hipertrófica de piloro", "Íleo meconial"],
    1,
    ["Erro clássico (2019).", "Correta.", "Estômago pequeno/ausente.", "Pós-natal.", "Alças dilatadas, ecogênicas."],
    "≈ 30% têm T21; associa-se a poli-hidrâmnio.", R_CAL, P19);

  q(D4, FTA, "Poli-hidrâmnio com estômago pequeno ou não visualizado no 2º trimestre sugere:",
    ["Atresia duodenal", "Atresia de esôfago", "Agenesia renal", "Válvula de uretra posterior", "Gastrosquise"],
    1,
    ["Teria dupla bolha.", "Correta.", "Daria anidrâmnio.", "Oligo.", "Não."],
    "A forma com fístula distal pode encher o estômago — sensibilidade limitada.", R_CAL, P19);

  /* ===== Dia 5 — rins e esqueleto ===== */
  q(D5, REN, "O sinal da suprarrenal “deitada” é encontrado em:",
    ["Von Hippel-Lindau", "Agenesia renal bilateral", "Policística autossômica recessiva", "Meckel-Gruber", "Policística autossômica dominante"],
    1,
    ["Não.", "Correta.", "Rins presentes e grandes.", "Rins grandes.", "Rins presentes."],
    "Também: anidrâmnio, bexiga não vista, artérias renais ausentes.", R_CAL, P22);

  q(D5, REN, "Doença renal policística autossômica recessiva, a partir de 16 semanas, mostra tipicamente:",
    ["Rins pequenos", "Rins aumentados e hiperecogênicos, sem cistos visíveis, com oligo-hidrâmnio", "Cistos grandes não comunicantes unilaterais", "Pelve dilatada com LA normal", "Cistos corticais com hidronefrose"],
    1,
    ["Não.", "Correta.", "Multicística.", "Obstrução.", "Não."],
    "Cistos são microscópicos (túbulos coletores).", R_CAL, P22);

  q(D5, REN, "Rim com múltiplos cistos de tamanhos variados que não se comunicam e sem parênquima normal:",
    ["Hidronefrose por JUP", "Displasia renal multicística", "Policística AR", "Rim normal", "Duplicação"],
    1,
    ["Na hidronefrose os “cistos” (cálices) comunicam-se com a pelve.", "Correta.", "Sem cistos visíveis.", "Não.", "Não."],
    "Geralmente unilateral; o contralateral pode ter anomalia.", R_CAL, P19);

  q(D5, REN, "Pielectasia: o limite superior da normalidade do DAP da pelve renal antes de 28 semanas é:",
    ["2 mm", "< 4 mm", "10 mm", "15 mm", "Não há limite"],
    1,
    ["Baixo demais.", "Correta.", "Limite do 3º trimestre para UTD A2-3.", "Não.", "Há."],
    "≥ 28 semanas: < 7 mm.", R_UTD);

  q(D5, REN, "Menino com megabexiga, sinal do buraco de fechadura, hidroureteronefrose bilateral e oligo-hidrâmnio:",
    ["Válvula de uretra posterior", "Agenesia renal", "Displasia multicística", "Extrofia vesical", "JUP"],
    0,
    ["Correta.", "Sem bexiga.", "Não.", "Bexiga não vista.", "Unilateral, sem megabexiga."],
    "Prognóstico depende do LA e da função renal.", R_CAL);

  q(D5, REN, "Encefalocele occipital, rins policísticos aumentados e polidactilia sugerem:",
    ["T21", "Meckel-Gruber", "Turner", "Potter tipo IV", "Beckwith-Wiedemann"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "Autossômica recessiva; oligo.", R_CAL, P18);

  q(D5, REN, "Micromelia rizomélica, tórax estreito, mineralização normal, sem fraturas e crânio em trevo:",
    ["Tanatofórica tipo II", "Acondroplasia", "Camptomélica", "Hipofosfatasia", "Acondrogênese"],
    0,
    ["Correta.", "Não tem trevo nem tórax tão estreito.", "Ossos arqueados.", "Hipomineralização.", "Sem ossificação vertebral."],
    "Tipo II: fêmures retos + trevo.", R_CAL, P22);

  q(D5, REN, "Micromelia rizomélica, fêmur em fone de telefone, macrocrania e tórax estreito:",
    ["Acondroplasia heterozigótica", "Camptomélica", "Tanatofórica tipo I", "Tanatofórica tipo II", "Acondrogênese"],
    2,
    ["Aparece tarde, sem fêmur em telefone.", "Arqueamento de tíbia e fêmur.", "Correta.", "Fêmures retos.", "Não."],
    "Displasia letal mais comum.", R_CAL, P22);

  q(D5, REN, "É sinal ultrassonográfico de letalidade numa displasia esquelética:",
    ["CF/CA < 0,16", "CF/CA > 0,20", "Úmero normal", "Mineralização normal", "LA normal"],
    0,
    ["Correta.", "Normal.", "Não.", "Não.", "Não."],
    "Também tórax estreito com CT/CA < 0,6 (hipoplasia pulmonar).", R_CAL);

  q(D5, REN, "Sobre o trato urinário fetal, assinale a INCORRETA:",
    ["A urina fetal é o principal componente do LA a partir do 2º trimestre", "Megabexiga só pode ser vista no 2º trimestre", "Policística AR dá rins ecogênicos aumentados", "Multicística pode ser uni ou bilateral", "Agenesia bilateral cursa com anidrâmnio"],
    1,
    ["Correta.", "INCORRETA (é a resposta): vê-se no 1º tri (≥ 7 mm).", "Correta.", "Correta.", "Correta."],
    "Megabexiga com 11–13 semanas associa-se a aneuploidia e obstrução.", R_CAL, P19);

  /* ===== Dia 6 — marcadores e cromossomopatias ===== */
  q(D6, MAR, "Entre os marcadores menores isolados, o de maior razão de verossimilhança para T21 é:",
    ["Foco ecogênico intracardíaco", "Pielectasia leve", "Osso nasal ausente/hipoplásico", "Fêmur curto", "Intestino hiperecogênico"],
    2,
    ["≈ 1.", "≈ 1,1.", "Correta (≈ 6,6).", "≈ 1,5.", "≈ 1,7."],
    "Seguidos de úmero curto, ASDA, ventriculomegalia e prega nucal.", R_MAR);

  q(D6, MAR, "A prega nucal no 2º trimestre é considerada aumentada quando:",
    ["≥ 3 mm", "≥ 6 mm", "≥ 10 mm", "≥ 2,5 mm", "Não tem valor"],
    1,
    ["Valor de TN no 1º tri (e nem esse).", "Correta.", "Não.", "TN.", "Tem."],
    "Medida no plano transcerebelar, do occipital à pele.", R_MAR);

  q(D6, MAR, "Gestante com DNA fetal livre de baixo risco tem pielectasia leve isolada no morfológico. A conduta mais adequada é:",
    ["Amniocentese", "Repetir DNA fetal", "Não oferecer novo teste genético e reavaliar o rim no 3º trimestre", "Interrupção", "Ressonância fetal"],
    2,
    ["Não indicada.", "Não indicado.", "Correta.", "Absurdo.", "Desnecessária."],
    "SMFM 2021: marcadores isolados com cfDNA baixo risco não mudam a conduta genética.", R_MAR);

  q(D6, MAR, "Intestino hiperecogênico isolado deve motivar investigação de:",
    ["Somente T21", "CMV, fibrose cística, sangramento intra-amniótico e aneuploidia (conforme risco)", "Nada", "Toxoplasmose apenas", "Hipotireoidismo"],
    1,
    ["Incompleto.", "Correta.", "Não.", "Incompleto.", "Não."],
    "Acompanhar crescimento (RCF).", R_MAR);

  q(D6, MAR, "Mãos fechadas com dedos sobrepostos, RCF precoce, cistos de plexo coroide e onfalocele sugerem:",
    ["T21", "T18", "T13", "Turner", "Triploidia"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "RCF sim, mas outro conjunto."],
    "Pés em mata-borrão e crânio em morango também.", R_MAR);

  q(D6, MAR, "Holoprosencefalia, fenda mediana, polidactilia pós-axial e rins ecogênicos aumentados sugerem:",
    ["T13", "T18", "T21", "Turner", "Noonan"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Não."],
    "Patau.", R_MAR);

  q(D6, MAR, "Higroma cístico septado, hidropsia e coarctação da aorta sugerem:",
    ["T21", "Turner (45,X)", "T13", "Triploidia", "Klinefelter"],
    1,
    ["Pode ter higroma, mas o conjunto é Turner.", "Correta.", "Não.", "Não.", "Sem fenótipo fetal típico."],
    "Rim em ferradura também.", R_MAR);

  q(D6, MAR, "Sobre a artéria umbilical única isolada, é CORRETO:",
    ["É marcador maior de cromossomopatia", "A maioria dos fetos é normal; procurar outras malformações e acompanhar o crescimento", "Indica cariótipo sempre", "Sempre associada a T18", "Não tem nenhuma importância"],
    1,
    ["Não.", "Correta.", "Não, se isolada.", "Não.", "Tem: renal, cardíaca, crescimento."],
    "Usar color no corte da bexiga.", R_MAR, P18);

  q(D6, MAR, "Um morfológico sem nenhum marcador e sem malformações:",
    ["Não altera o risco", "Reduz o risco de T21 (RV negativa)", "Aumenta o risco", "Exclui T21", "Substitui o cariótipo"],
    1,
    ["Altera.", "Correta.", "Não.", "Não exclui.", "Não."],
    "RV ≈ 0,1–0,4 conforme o estudo.", R_MAR);

  q(D6, MAR, "Atresia duodenal e defeito do septo atrioventricular no mesmo feto sugerem fortemente:",
    ["T18", "T13", "T21", "Turner", "Normalidade"],
    2,
    ["Não típico.", "Não.", "Correta.", "Não.", "Não."],
    "Oferecer diagnóstico invasivo.", R_MAR);

  /* ===== Dia 7 — revisão mista ===== */
  q(D7, MIX, "Assinale a alternativa CORRETA sobre a parede abdominal fetal:",
    ["Gastrosquise associa-se frequentemente a cromossomopatias", "Onfalocele não tem membrana", "Body stalk é diferencial dos defeitos de parede", "Extrofia vesical cursa com oligo por insuficiência renal", "Banda amniótica nunca causa defeito de parede"],
    2,
    ["Não.", "Tem.", "Correta.", "Rins normais; LA normal.", "Pode causar."],
    "Revisão do dia 4.", R_CAL, P18);

  q(D7, MIX, "No SNC, assinale a INCORRETA:",
    ["Hidranencefalia: hemisférios substituídos por líquor", "Esquizencefalia: fenda revestida por córtex comunicando com o ventrículo", "Porencefalia: cavidade cística no hemisfério", "Dandy-Walker: agenesia/hipoplasia do vérmis com cisterna magna aumentada", "Agenesia do corpo caloso não tem associação com cromossomopatias"],
    4,
    ["Correta.", "Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta)."],
    "Mesma lógica de 2019.", R_SNC, P19);

  q(D7, MIX, "Feto de 20 semanas com anidrâmnio, bexiga não visualizada e artérias renais ausentes ao Doppler:",
    ["Válvula de uretra", "Agenesia renal bilateral", "Ruptura de membranas apenas", "RCF", "Policística AD"],
    1,
    ["Bexiga grande.", "Correta.", "Bexiga seria vista.", "Bexiga vista.", "LA normal."],
    "Sequência de Potter.", R_CAL);

  q(D7, MIX, "O plano que melhor diferencia megacisterna magna de Dandy-Walker é:",
    ["Transtalâmico", "Transcerebelar (e sagital mediano na neurossonografia), avaliando o vérmis", "Coronal anterior", "Transventricular", "Órbitas"],
    1,
    ["Não mostra a fossa posterior.", "Correta.", "Não.", "Não.", "Não."],
    "Vérmis e ângulo tronco-vérmis no sagital.", R_SNC);

  q(D7, MIX, "Feto com vasos da base saindo paralelos dos ventrículos, sem cruzamento:",
    ["Fallot", "Transposição das grandes artérias", "Normal", "CIV", "Truncus"],
    1,
    ["Aorta cavalga.", "Correta.", "Normal = cruzam.", "Não.", "Vaso único."],
    "4 câmaras normal.", R_COR);

  q(D7, MIX, "Gestante de 22 semanas, feto com ossos longos < P5, fraturas, crânio compressível e hipomineralização:",
    ["Acondroplasia", "Osteogênese imperfeita tipo II", "Tanatofórica II", "Camptomélica", "Normal"],
    1,
    ["Mineralização normal.", "Correta.", "Mineralização normal.", "Arqueamento sem fraturas múltiplas.", "Não."],
    "Crânio deforma com a pressão do transdutor.", R_CAL);

  q(D7, MIX, "Na avaliação do sistema digestório, assinale a INCORRETA:",
    ["Atresia de esôfago com fístula distal é a forma mais comum", "Estômago é visível desde ≈ 9–10 semanas", "Poli + estômago ausente sugere atresia de esôfago", "Dupla bolha é típica da atresia de cólon", "Peritonite meconial: área ecogênica, dilatação e ascite"],
    3,
    ["Correta.", "Correta.", "Correta.", "INCORRETA (é a resposta): duodeno.", "Correta."],
    "Revisão do dia 4.", R_CAL, P19);

  q(D7, MIX, "Poli-hidrâmnio (ILA > P95) entre 20 e 24 semanas: qual diagnóstico fetal é mais provável entre os listados?",
    ["Agenesia renal bilateral", "RCF", "Válvula de uretra", "Síndrome de Potter", "Atresia de esôfago"],
    4,
    ["Anidrâmnio.", "Oligo.", "Oligo.", "Oligo.", "Correta."],
    "Obstrução alta do trato digestório impede a deglutição/absorção.", R_CAL, P19);

  q(D7, MIX, "Sobre a vesícula biliar fetal, é CORRETO:",
    ["Não aparece antes de 24 semanas", "Localiza-se à direita da linha média e abaixo da veia umbilical", "Visualização precoce indica fibrose cística", "Vista no 1º tri indica mau prognóstico", "Litíase fetal exige colecistectomia"],
    1,
    ["Aparece no 2º tri.", "Correta.", "A NÃO visualização é que se associa à fibrose cística/atresia biliar.", "Não.", "Litíase fetal em geral resolve sozinha."],
    "Diferencial com a veia umbilical: a vesícula fica à direita e não tem fluxo.", R_CAL, P22);

  q(D7, MIX, "Assinale a CORRETA sobre marcadores e risco:",
    ["Risco posterior = risco prévio × RV", "Um marcador isolado transforma baixo risco em alto risco sempre", "Foco ecogênico tem RV alta", "Marcadores substituem o rastreamento de 1º tri", "cfDNA de baixo risco + marcador isolado = amniocentese"],
    0,
    ["Correta.", "Depende da RV e do risco prévio.", "≈ 1.", "Não substituem.", "Não (SMFM 2021)."],
    "Fecha a semana.", R_MAR);
})();
