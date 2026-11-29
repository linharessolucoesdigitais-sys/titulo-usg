/* Título USG — questões com imagem, lote 3 (40): dias "Revisão dos resumos" 03 a 06/05/2027 (gine, obstetrícia, mama, Doppler/física). */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, espectro, umb, dv, acm, g, P18, P19, P22 } = U;
  const q = U.lote("im3-");
  const D1 = "2027-05-03", D2 = "2027-05-04", D3 = "2027-05-05", D4 = "2027-05-06";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const COLO = `<path d="M40 150 Q210 110 380 150 L380 200 Q210 160 40 200Z" fill="#7a7a7a"/><path d="M70 170 Q210 138 350 170" stroke="#e0e0e0" stroke-width="3" fill="none"/>`;

  /* ===== 03/05 — ginecologia ===== */
  q(D1, "gine", TG, setor(COLO + circ(140, 186, 9, "#050505") + circ(250, 188, 12, "#050505") + circ(300, 180, 7, "#050505") + seta(250, 250, 250, 204) + txt(24, 22, "colo uterino · transvaginal")),
    "Pequenos cistos anecoicos, de paredes finas, no estroma do colo uterino (seta), em mulher assintomática. Conduta:",
    ["Biópsia", "Achado benigno (cistos de Naboth) — nenhuma conduta", "RM de pelve", "Conização", "Investigar adenoma maligno"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Só se houver componente sólido/vascular e sintomas."],
    "Caíram como distrator em imagem de colo de gestante (2019).", "Literatura de colo (semana 2)", P19);

  q(D1, "gine", TG, setor(COLO + elip(230, 157, 26, 9, "#dcdcdc") + `<path d="M230 166 Q236 180 246 196" stroke="#e0362c" stroke-width="3" fill="none"/>` + seta(330, 80, 248, 152) + txt(24, 22, "canal endocervical · Doppler colorido")),
    "Mulher de 44 anos com sinusorragia. Lesão alongada hiperecogênica no canal endocervical com vaso nutridor único (seta). Hipótese:",
    ["Cisto de Naboth", "Carcinoma escamoso infiltrativo", "Pólipo endocervical", "Mioma FIGO 8", "Muco"],
    2,
    ["Anecoico, sem fluxo.", "Massa hipoecoica infiltrativa.", "Correta.", "Hipoecoico com sombras.", "Sem fluxo."],
    "", "Literatura de colo (semana 2)");

  q(D1, "gine", TG, setor(UT + `<path d="M85 142 Q200 104 315 142 Q200 180 85 142Z" fill="#dcdcdc"/><path d="M92 142 Q200 110 308 142 Q200 174 92 142Z" fill="#2a2a2a"/>` + pontos(130, 128, 150, 28, 18, 2, "#8a8a8a") + num(150, 96, 1) + seta(158, 104, 168, 122) + num(150, 196, 2) + seta(158, 188, 168, 162) + txt(24, 22, "70 anos · estenose cervical")),
    "Mulher de 70 anos: cavidade uterina distendida por líquido com ecos, paredes endometriais finas e regulares (1 e 2). Como medir o endométrio?",
    ["Incluir o líquido na medida", "Medir as paredes anterior (1) e posterior (2) separadamente e somar", "Calcular o volume do conteúdo", "Não descrever o conteúdo", "Não há como avaliar: só RM"],
    1,
    ["Errado.", "Correta.", "Não.", "O conteúdo deve ser descrito.", "Não."],
    "Gabarito alinhado à 2019.", "IETA — Leone 2010", P19);

  q(D1, "gine", TG, setor(UT + ENDO + `<path d="M220 160 Q270 150 290 175 Q280 205 240 206 Q210 196 220 160Z" fill="#5c5c5c"/>` + circ(248, 182, 4, "#050505") + circ(262, 194, 3, "#050505") + `<g stroke="#e0362c" stroke-width="3"><line x1="236" y1="166" x2="244" y2="204"/><line x1="258" y1="162" x2="266" y2="202"/></g>` + seta(340, 250, 276, 196)),
    "Lesão miometrial focal posterior, de limites mal definidos, com pequenos cistos e vasos atravessando a lesão (seta), sem sombras de borda. Diagnóstico:",
    ["Mioma intramural", "Adenomioma (adenomiose focal)", "Sarcoma", "Pólipo", "Normal"],
    1,
    ["Teria limites nítidos e fluxo circunferencial.", "Correta (MUSA).", "Não.", "Intracavitário.", "Não."],
    "", "MUSA 2015/2022");

  q(D1, "gine", TG, setor(elip(150, 140, 70, 52, "#7a7a7a") + anel(150, 140, 50, 34, 8, 6) + circ(300, 130, 48, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + num(150, 70, 1) + num(300, 64, 2) + txt(24, 262, "a lesão 2 move-se separada do ovário 1")),
    "Mulher de 38 anos. Cisto anecoico unilocular de paredes finas (2), separado do ovário ipsilateral normal (1), movendo-se de forma independente. Diagnóstico e O-RADS:",
    ["Cisto ovariano funcional — O-RADS 1", "Cisto paraovariano — O-RADS 2", "Hidrossalpinge — O-RADS 3", "Cistoadenoma — O-RADS 4", "Endometrioma — O-RADS 2"],
    1,
    ["Está fora do ovário.", "Correta.", "Não é tubular.", "Não.", "Não é vidro fosco."],
    "Cisto de 15 cm no ligamento largo = paraovariano (2018).", "O-RADS US 2022", P18);

  q(D1, "gine", TG, setor(`<path d="M60 200 Q60 90 180 70 Q320 60 360 150 Q370 230 250 240 Q120 250 60 200Z" fill="#050505"/><g stroke="#a8a8a8" stroke-width="2.5" fill="none"><path d="M100 100 Q160 150 120 220"/><path d="M220 70 Q240 150 200 238"/><path d="M300 90 Q280 160 330 210"/></g>` + elip(230, 150, 46, 32, "#7a7a7a") + anel(230, 150, 30, 20, 6, 5) + seta(370, 40, 266, 134) + txt(24, 262, "37 anos · miomectomia há 2 anos")),
    "Mulher de 37 anos com cirurgia pélvica prévia. Coleção multisseptada que envolve o ovário normal (seta) e se molda às paredes pélvicas. Diagnóstico:",
    ["Cistoadenoma multilocular", "Pseudocisto de inclusão peritoneal", "Neoplasia ovariana", "Hidrossalpinge", "Abscesso"],
    1,
    ["O ovário está dentro, não é a origem.", "Correta (O-RADS 2).", "Não.", "Não é tubular.", "Sem febre."],
    "Caso semelhante a 2019 — confira o gabarito oficial.", "O-RADS US 2022", P19);

  q(D1, "gine", TG, setor(`<path d="M80 60 L340 60 Q360 120 300 170 L120 170 Q60 120 80 60Z" fill="#050505"/><path d="M160 170 Q200 140 240 150 Q270 160 262 176 L160 176Z" fill="#3a3a3a"/>` + UT.replace('cy="140"', 'cy="220"').replace('ry="72"', 'ry="46"') + seta(330, 40, 248, 150) + txt(24, 22, "bexiga · parede posterior")),
    "Mulher de 24 anos com dispareunia e dor cíclica, sem queixas urinárias. Nódulo hipoecoico na parede posterior da bexiga (seta), junto ao útero. Diagnóstico mais provável:",
    ["Neoplasia urotelial", "Mioma comprimindo a bexiga", "Cistite intersticial", "Endometriose vesical", "Coágulo"],
    3,
    ["Mais em idosos, com hematúria.", "Teria plano de clivagem.", "Sem nódulo.", "Correta (compartimento anterior — IDEA).", "Móvel, sem vascularização."],
    "Caso semelhante a 2018 — confira o gabarito oficial.", "IDEA — Guerriero 2016", P18);

  q(D1, "gine", TG, setor(elip(210, 140, 96, 76, "#7a7a7a") + circ(210, 140, 52, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + cal(158, 140, 262, 140, "4,1 cm") + txt(24, 22, "62 anos · menopausa há 12 anos · color score 1")),
    "Mulher de 62 anos, assintomática. Cisto anecoico unilocular de 4,1 cm, paredes finas, sem componente sólido nem fluxo. Classificação e conduta:",
    ["O-RADS 5 — oncologia", "O-RADS 4 — cirurgia", "O-RADS 2 — risco < 1%; controle conforme a diretriz (ou nada)", "O-RADS 3 — cirurgia obrigatória", "O-RADS 0"],
    2,
    ["Não.", "Não.", "Correta (cisto simples ≤ 10 cm).", "Não.", "Exame completo."],
    "Casos de cisto simples pós-menopausa caíram em 2018 e 2019.", "O-RADS US 2022", P19);

  q(D1, "gine", TG, setor(`<ellipse cx="200" cy="140" rx="150" ry="100" fill="#6f6f6f"/><path d="M110 90 Q200 60 300 110 Q330 170 270 210 Q190 230 130 190 Q90 140 110 90Z" fill="#5a5a5a"/>` + [[160, 120, 16], [230, 150, 22], [190, 190, 12], [270, 120, 10]].map(([x, y, r]) => `<path d="M${x - r} ${y} q${r / 2} -${r} ${r} -${r / 3} q${r} ${r / 2} ${r / 3} ${r} q-${r} ${r / 2} -${r * 1.33} -${r * 0.66}z" fill="#101010"/>`).join("") + vasos([[180, 140], [210, 120], [250, 180], [200, 170], [240, 140, 3], [160, 160, 3]]) + txt(24, 22, "pós-menopausa · crescimento rápido em 6 meses")),
    "Mulher de 58 anos com massa uterina solitária que cresceu rapidamente: heterogênea, com áreas císticas irregulares, sem sombras e com vascularização central abundante e irregular. Hipótese a considerar:",
    ["Mioma típico", "Adenomiose", "Leiomiossarcoma", "Pólipo", "Útero normal"],
    2,
    ["Sombras e fluxo periférico.", "Difusa, mal definida, sem massa.", "Correta — encaminhar (RM/oncologia).", "Intracavitário.", "Não."],
    "", "MUSA — sinais de suspeição de sarcoma");

  q(D1, "gine", TG, setor(UT + `<path d="M85 142 Q200 100 315 142 Q200 184 85 142Z" fill="#9a9a9a"/><path d="M180 116 Q210 90 236 118" stroke="#9a9a9a" stroke-width="14" fill="none"/>` + pontos(120, 126, 170, 30, 22, 3, "#5a5a5a") + vasos([[160, 136], [200, 150], [240, 132], [270, 150, 3], [220, 104, 3]]) + cal(200, 102, 200, 182, "18 mm") + txt(24, 22, "68 anos · sangramento pós-menopausa")),
    "Mulher de 68 anos com sangramento pós-menopausa. Endométrio de 18 mm, heterogêneo, junção endométrio-miométrio interrompida e vasos múltiplos multifocais. Próximo passo:",
    ["Repetir em 1 ano", "Histeroscopia/biópsia; estadiamento por RM se carcinoma", "TRH", "Nada: espessura normal", "Mamografia"],
    1,
    ["Não.", "Correta.", "Não.", "> 4 mm com sangramento exige investigação.", "Não."],
    "", "IETA; ACOG CO 734");

  /* ===== 04/05 — obstetrícia ===== */
  q(D2, "obst", TO, setor(CRANIO + `<line x1="52" y1="140" x2="160" y2="140" stroke="#bdbdbd" stroke-width="2"/><rect x="104" y="128" width="24" height="24" fill="#080808"/>` + elip(172, 128, 18, 11, "#5c5c5c") + elip(172, 152, 18, 11, "#5c5c5c") + circ(238, 88, 22, "#9a9a9a") + circ(238, 192, 22, "#9a9a9a") + `<path d="M226 104 Q300 140 226 176 Q240 140 226 104Z" fill="#050505"/><path d="M250 90 Q370 140 250 192 Q300 140 250 90Z" fill="#050505"/>` + seta(370, 250, 300, 170) + txt(24, 22, "22 semanas · fossa posterior aumentada")),
    "Fossa posterior aumentada, com hemisférios cerebelares afastados por grande cisto que se comunica com o 4º ventrículo e vérmis muito pequeno (seta). Diagnóstico:",
    ["Megacisterna magna", "Cisto da bolsa de Blake", "Malformação de Dandy-Walker", "Espinha bífida aberta", "Normal"],
    2,
    ["Vérmis normal.", "Vérmis de tamanho normal, só rodado.", "Correta.", "Cisterna obliterada, banana.", "Não."],
    "Imagens de fossa posterior caíram em 2018.", "ISUOG — CNS (2020)", P18);

  q(D2, "obst", TO, setor(`<path d="M120 80 Q210 40 300 80 Q330 160 280 220 Q210 250 140 220 Q90 160 120 80Z" fill="#6a6a6a"/>` + elip(210, 120, 22, 14, "#3a3a3a") + `<path d="M150 180 Q210 168 270 180 Q240 196 210 192 Q180 196 150 180Z" fill="#9a9a9a"/><path d="M176 172 L188 196" stroke="#050505" stroke-width="7"/>` + seta(100, 250, 180, 190) + txt(24, 22, "coronal de nariz e lábios · 21 semanas")),
    "Corte coronal de nariz e lábios: interrupção do lábio superior à esquerda da linha média (seta). Diagnóstico e próximo passo:",
    ["Normal", "Fenda labial lateral — avaliar o palato e procurar outras anomalias", "Fenda mediana — holoprosencefalia certa", "Macroglossia", "Micrognatia"],
    1,
    ["Há defeito.", "Correta (a forma mais comum: unilateral, à esquerda).", "Mediana fica na linha média.", "Não.", "Perfil sagital."],
    "", "ISUOG — mid-trimester (2022)");

  q(D2, "obst", TO, setor(TORAX + `<path d="M120 80 Q180 60 210 110 Q215 170 170 200 Q110 200 100 140Z" fill="#a8a8a8"/>` + circ(140, 120, 14, "#050505") + circ(170, 160, 18, "#050505") + circ(130, 168, 10, "#050505") + `<path d="M250 100 L320 120 L310 190 L240 180Z" fill="#7a7a7a"/>` + seta(60, 40, 120, 92) + txt(24, 262, "mediastino desviado para a direita")),
    "Tórax fetal de 22 semanas: massa pulmonar esquerda ecogênica com cistos de vários tamanhos (seta), desviando o coração; irrigada pela artéria pulmonar. Diagnóstico e parâmetro de risco:",
    ["Hérnia diafragmática — LHR", "Sequestro — vaso da aorta", "Malformação congênita das vias aéreas (MAC/CPAM) — CVR > 1,6 indica risco de hidropsia", "Derrame pleural — volume", "Teratoma — calcificações"],
    2,
    ["Teria estômago/alças no tórax.", "Vaso vem da aorta.", "Correta.", "Líquido ao redor do pulmão.", "Raro."],
    "", "Callen — tórax fetal");

  q(D2, "obst", TO, setor(`<circle cx="210" cy="140" r="104" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><circle cx="210" cy="140" r="116" fill="none" stroke="#6a6a6a" stroke-width="14"/><path d="M130 110 Q210 90 290 110 Q300 170 210 190 Q120 170 130 110Z" fill="#050505"/>` + elip(210, 140, 30, 22, "#7a7a7a") + circ(210, 236, 11, "#e6e6e6") + cal(326, 130, 326, 152, "pele 7 mm") + txt(24, 22, "abdome fetal · 24 semanas") + txt(24, 262, "também derrame pleural bilateral")),
    "Feto de 24 semanas com ascite, edema de pele de 7 mm e derrame pleural bilateral. Definição e primeiro exame a fazer:",
    ["Ascite isolada — repetir em 4 semanas", "Hidropsia fetal — medir o pico sistólico da ACM (anemia), além de eco, cariótipo e infecções", "Normal", "Gastrosquise", "Obstrução intestinal"],
    1,
    ["Há ≥ 2 compartimentos.", "Correta.", "Não.", "Não.", "Não."],
    "", "SMFM #7 — hidropsia");

  q(D2, "obst", TO, setor(`<path d="M90 180 Q210 90 330 180" stroke="#f0f0f0" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#050505"><rect x="80" y="190" width="40" height="30"/><rect x="310" y="190" width="40" height="30"/></g>` + cal(90, 200, 330, 200, "fêmur 23 mm (< P1)") + txt(24, 22, "22 semanas · macrocrania · tórax estreito")),
    "Feto de 22 semanas: fêmur muito curto e encurvado (“fone de telefone”), macrocrania e tórax estreito, mineralização normal. Diagnóstico:",
    ["Acondroplasia heterozigótica", "Displasia tanatofórica tipo I", "Displasia tanatofórica tipo II", "Osteogênese imperfeita tipo II", "Normal"],
    1,
    ["Encurtamento tardio e leve.", "Correta (letal).", "Fêmur reto + crânio em trevo.", "Fraturas, hipomineralização.", "Não."],
    "Gabarito de 2022.", "Callen — displasias esqueléticas", P22);

  q(D2, "obst", TO, setor(`<rect x="110" y="80" width="200" height="14" rx="7" fill="#f0f0f0"/><rect x="110" y="110" width="200" height="10" rx="5" fill="#d0d0d0"/><path d="M310 74 Q350 70 360 110 Q350 150 320 150 Q300 120 310 74Z" fill="#8a8a8a"/>` + [0, 1, 2, 3, 4].map(k => `<rect x="${328 + k * 3}" y="${82 + k * 12}" width="18" height="6" rx="3" fill="#e6e6e6"/>`).join("") + seta(380, 220, 344, 152) + txt(24, 22, "perna e pé no mesmo plano · 22 semanas")),
    "Corte em que a tíbia, a fíbula e a planta do pé aparecem no mesmo plano (seta), persistentemente. Diagnóstico:",
    ["Normal", "Pé torto congênito", "Pé em mata-borrão", "Polidactilia", "Sindactilia"],
    1,
    ["O normal é o pé perpendicular à perna.", "Correta — procurar outras anomalias (SNC, aneuploidia) se não for isolado.", "Calcanhar proeminente (T18).", "Não.", "Não."],
    "", "ISUOG — mid-trimester (2022)");

  q(D2, "obst", TO, setor(`<rect x="60" y="40" width="300" height="30" fill="#9a9a9a"/><path d="M60 70 L360 70 L360 250 L60 250Z" fill="#060606"/><path d="M60 70 Q120 90 150 70" fill="#7a7a7a"/>` + elip(110, 92, 44, 22, "#6a6a6a") + `<path d="M60 112 Q110 120 160 76" stroke="#c8c8c8" stroke-width="2" fill="none"/>` + elip(250, 170, 50, 40, "#6a6a6a") + num(110, 140, 1) + num(260, 230, 2) + txt(24, 22, "monocoriônica · 20 semanas · placenta única") + txt(24, 270, "saco 2: MBV 11 cm · bexiga do feto 1 não vista")),
    "Gemelar monocoriônica de 20 semanas: feto 1 imóvel, “preso” à parede pela membrana, sem bexiga visível; saco do feto 2 com MBV de 11 cm. Diagnóstico:",
    ["TAPS", "RCF seletiva tipo I", "STFF estágio II de Quintero", "TRAP", "Normal"],
    2,
    ["LA normal na TAPS.", "Não há sequência oligo-poli na RCF seletiva.", "Correta (oligo-poli + bexiga do doador ausente).", "Feto acárdico.", "Não."],
    "Tratamento: laser fetoscópico.", "Quintero 1999; ISUOG — twin");

  q(D2, "obst", TO, setor(elip(210, 140, 150, 96, "#060606") + `<g fill="none" stroke-width="7"><path d="M120 120 Q170 80 200 140 T280 150" stroke="#e0362c"/><path d="M130 160 Q180 200 210 130 T300 120" stroke="#2f6fdb"/><path d="M150 100 Q210 190 260 110" stroke="#e0362c"/></g>` + txt(24, 22, "gemelar · placenta única · nenhuma membrana entre os fetos") + seta(350, 250, 280, 160)),
    "Gemelar com placenta única, sem membrana interfetal; ao color, emaranhado de vasos do cordão (seta), com duas frequências cardíacas na mesma amostra Doppler. Diagnóstico:",
    ["Dicoriônica diamniótica", "Monocoriônica diamniótica com STFF", "Monocoriônica monoamniótica com entrelaçamento de cordões", "Vasa prévia", "Nó verdadeiro em gestação única"],
    2,
    ["Teria lambda.", "Teria membrana.", "Correta — cesárea ≈ 32–34 sem.", "Não.", "Há dois fetos."],
    "", "ISUOG — twin");

  q(D2, "obst", TO, setor(`<path d="M40 70 Q210 40 380 70 L380 120 Q210 92 40 120Z" fill="#9a9a9a"/><path d="M140 118 Q210 104 280 118 Q260 150 210 152 Q160 150 140 118Z" fill="#5a5a5a"/>` + pontos(160, 120, 100, 24, 10, 3, "#8a8a8a") + `<path d="M40 120 Q210 92 380 120 L380 160 Q210 140 40 160Z" fill="#6f6f6f" opacity=".0"/><rect x="40" y="160" width="340" height="100" fill="#060606"/>` + seta(330, 200, 240, 138) + txt(24, 22, "placenta anterior · miométrio abaixo do hematoma") + txt(24, 270, "33 semanas · dor e hipertonia")),
    "Gestante de 33 semanas com dor e hipertonia. Coleção heterogênea entre a placenta e o miométrio (seta). Interpretação:",
    ["Placenta normal", "Hematoma retroplacentário — descolamento prematuro da placenta", "Corioangioma", "Lago venoso sem significado", "Mioma"],
    1,
    ["Não.", "Correta — mas lembrar que o ultrassom normal não exclui DPP.", "Massa vascular bem definida.", "Lagos são intraplacentários.", "Teria sombras."],
    "Gabarito de 2018: o diagnóstico não depende de ver o hematoma.", "Rumack — placenta", P18);

  q(D2, "obst", TO, setor(`<path d="M60 60 L260 60 Q280 140 230 200 L120 200Z" fill="#6a6a6a"/><path d="M80 80 L120 200" stroke="#f0f0f0" stroke-width="8"/><path d="M120 200 Q220 170 310 220" stroke="#e6e6e6" stroke-width="6" fill="none"/><circle cx="330" cy="215" r="40" fill="#2a2a2a" stroke="#f0f0f0" stroke-width="5"/><line x1="120" y1="200" x2="294" y2="232" stroke="#7fd3ff" stroke-width="2" stroke-dasharray="4 3"/><path d="M98 148 A54 54 0 0 1 172 210" stroke="#ffd400" stroke-width="2" fill="none"/>` + txt(160, 160, "128°") + txt(24, 22, "transperineal · sínfise púbica e cabeça fetal")),
    "Ultrassom transperineal no expulsivo: ângulo de progressão de 128° entre o eixo da sínfise e a tangente ao crânio fetal. Interpretação:",
    ["Cabeça alta — cesárea", "Cabeça baixa — alta probabilidade de parto vaginal espontâneo", "Apresentação pélvica", "Occipitoposterior certa", "Sem valor"],
    1,
    ["Inverso.", "Correta (≥ 120°).", "Não.", "Posição se vê por via abdominal.", "Tem valor."],
    "", "ISUOG — intrapartum (2018)");

  /* ===== 05/05 — mama ===== */
  q(D3, "mama", TM, linear(MAMA + elip(200, 44, 60, 18, "#5a5a5a", `stroke="#9a9a9a" stroke-width="1.5"`) + `<g stroke="#8a8a8a" stroke-width="1.2"><line x1="160" y1="40" x2="240" y2="46"/><line x1="170" y1="50" x2="230" y2="52"/></g>` + seta(330, 120, 258, 52) + txt(24, 270, "compressível · sem fluxo")),
    "Massa no subcutâneo (seta): oval, paralela, isoecoica a levemente hiperecoica em relação à gordura, com finas linhas ecogênicas internas e compressível. Categoria:",
    ["BI-RADS 2 (lipoma)", "BI-RADS 3", "BI-RADS 4A", "BI-RADS 5", "BI-RADS 0"],
    0,
    ["Correta.", "Lipoma típico é 2.", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(D3, "mama", TM, linear(MAMA + elip(210, 130, 80, 44, "#6a6a6a", `stroke="#d6d6d6" stroke-width="3"`) + `<path d="M150 120 Q190 104 230 126 Q260 140 280 128" stroke="#3a3a3a" stroke-width="14" fill="none"/><path d="M160 150 Q200 160 260 146" stroke="#a8a8a8" stroke-width="10" fill="none"/>` + seta(340, 60, 282, 104)),
    "Massa encapsulada, circunscrita, com mistura de gordura (hipoecoica) e tecido fibroglandular (ecogênico) no interior (seta). Diagnóstico e categoria:",
    ["Carcinoma — 5", "Hamartoma (“mama dentro da mama”) — 2", "Filoides — 4", "Fibroadenoma — 3", "Cisto complicado — 3"],
    1,
    ["Não.", "Correta.", "Sem fendas, crescimento.", "Homogêneo hipoecoico.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(D3, "mama", TM, linear(MAMA + `<path d="M120 20 Q160 60 200 90" stroke="#505050" stroke-width="6" fill="none"/>` + circ(210, 108, 22, "#2a2a2a", `stroke="#e6e6e6" stroke-width="4"`) + seta(330, 60, 236, 100) + txt(24, 270, "setorectomia há 2 anos · estável")),
    "Mulher com setorectomia há 2 anos. No leito cirúrgico, lesão redonda com conteúdo hipoecoico e borda muito ecogênica (seta), estável; na mamografia, cisto oleoso com calcificação em casca de ovo. Categoria:",
    ["BI-RADS 2 (necrose gordurosa)", "BI-RADS 4B", "BI-RADS 5", "BI-RADS 6", "BI-RADS 0"],
    0,
    ["Correta.", "Não.", "Não.", "Não.", "Já há correlação."],
    "Cisto oleoso é típico na mamografia (2018).", "ACR BI-RADS 5ª ed.", P18);

  q(D3, "mama", TM, linear(MAMA + elip(210, 110, 30, 16, "#262626") + elip(212, 110, 18, 8, "#cfcfcf") + seta(320, 60, 240, 104) + txt(24, 270, "quadrante superolateral · 9 mm")),
    "Nódulo de 9 mm no quadrante superolateral (seta): oval, córtex hipoecoico fino e hilo ecogênico central. Categoria:",
    ["BI-RADS 4A", "BI-RADS 2 (linfonodo intramamário)", "BI-RADS 3", "BI-RADS 5", "BI-RADS 0"],
    1,
    ["Sem descritor suspeito.", "Correta.", "Não precisa de controle.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(D3, "mama", TM, linear(`<rect x="18" y="12" width="384" height="14" fill="#d8d8d8"/><rect x="18" y="26" width="384" height="70" fill="#5a5a5a"/>` + [36, 50, 64, 78].map(y => `<path d="M18 ${y} Q120 ${y - 8} 210 ${y} T402 ${y}" stroke="#151515" stroke-width="3" fill="none"/>`).join("") + [60, 130, 200, 270, 340].map(x => `<line x1="${x}" y1="26" x2="${x + 10}" y2="96" stroke="#151515" stroke-width="3"/>`).join("") + `<rect x="18" y="96" width="384" height="110" fill="#7a7a7a"/><rect x="18" y="206" width="384" height="68" fill="#565656"/>` + cal(370, 12, 370, 26, "pele 6 mm") + txt(24, 270, "55 anos · mama aumentada e eritematosa há 3 semanas")),
    "Mulher de 55 anos, não lactante, com mama aumentada, eritematosa, sem melhora após antibiótico. Pele de 6 mm e linfáticos dilatados no subcutâneo (padrão reticulado). Conduta:",
    ["Novo antibiótico", "Biópsia (incluindo pele) — suspeita de carcinoma inflamatório", "Compressas e alta", "Controle em 6 meses", "Mamografia anual"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", "ACR Appropriateness Criteria");

  q(D3, "mama", TM, linear(MAMA + elip(210, 120, 56, 32, "#000") + `<path d="M154 116 L266 116 L266 124 Q210 150 154 124Z" fill="#d6d6d6"/><path d="M154 120 L266 120" stroke="#ffffff" stroke-width="1.5"/>` + seta(330, 60, 262, 108) + txt(24, 270, "lactante · 2 meses pós-parto · indolor")),
    "Lactante, nódulo indolor: lesão com nível horizontal — camada superior ecogênica (gordura) e inferior anecoica (seta). Diagnóstico:",
    ["Abscesso", "Galactocele", "Carcinoma", "Hematoma", "Fibroadenoma"],
    1,
    ["Teria dor, febre, hiperemia.", "Correta (nível gordura-líquido).", "Não.", "Sem trauma.", "Sólido."],
    "Punção: material leitoso.", "ACR Appropriateness Criteria");

  q(D3, "mama", TM, linear(MAMA + `<path d="M150 90 Q210 76 270 92 Q280 120 250 140 Q210 150 170 140 Q140 120 150 90Z" fill="#141414"/><rect x="150" y="136" width="120" height="86" fill="#080808" opacity=".85"/>` + seta(330, 60, 262, 100) + txt(24, 270, "diabetes tipo 1 há 30 anos")),
    "Mulher de 48 anos com diabetes tipo 1 há 30 anos: área endurecida, muito hipoecoica, com sombra posterior intensa (seta). Hipótese e conduta:",
    ["Carcinoma certo — mastectomia", "Mastopatia diabética provável — mas a biópsia costuma ser necessária", "Lipoma — nada", "Cisto — aspirar", "Normal"],
    1,
    ["Não se conclui sem histologia.", "Correta.", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS — casos especiais");

  q(D3, "mama", TM, linear(MAMA + `<path d="M200 17 L210 70 Q190 100 210 120" stroke="#262626" stroke-width="10" fill="none"/><path d="M180 110 Q210 96 240 112 Q236 134 210 138 Q186 134 180 110Z" fill="#262626"/><rect x="186" y="134" width="50" height="60" fill="#0c0c0c" opacity=".8"/>` + seta(330, 60, 244, 116) + txt(24, 270, "no local da cicatriz da biópsia cirúrgica · estável 3 anos")),
    "Área hipoecoica espiculada com sombra, em continuidade com a pele por um trajeto (seta), no exato local de cirurgia prévia, estável há 3 anos. Categoria:",
    ["BI-RADS 5", "BI-RADS 4C", "BI-RADS 2 (cicatriz)", "BI-RADS 6", "BI-RADS 0"],
    2,
    ["Correlacionar com a história.", "Não.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(D3, "mama", TM, linear(MAMA.replace(/<rect x="18" y="200"[\s\S]*$/, "") + `<path d="M18 130 Q210 110 402 130 V274 H18Z" fill="#050505"/><path d="M18 130 Q210 110 402 130" stroke="#e6e6e6" stroke-width="3" fill="none"/><path d="M150 124 Q160 170 140 210" stroke="#e6e6e6" stroke-width="3" fill="none"/><path d="M270 118 Q262 160 285 205" stroke="#e6e6e6" stroke-width="3" fill="none"/>` + seta(360, 230, 288, 196) + txt(24, 270, "implante de silicone")),
    "Implante de silicone com linhas ecogênicas que partem da cápsula e se estendem para o interior até a periferia (seta), sem linhas paralelas empilhadas nem silicone fora. Interpretação:",
    ["Rotura intracapsular", "Rotura extracapsular", "Dobras radiais — implante íntegro", "BIA-ALCL", "Contratura"],
    2,
    ["Degrau de escada (linhas paralelas).", "Tempestade de neve.", "Correta.", "Seroma periprotético.", "Clínica."],
    "", "ACR BI-RADS — implantes");

  q(D3, "mama", TM, linear(MAMA + `<g stroke="#262626" stroke-width="4"><line x1="210" y1="120" x2="160" y2="80"/><line x1="210" y1="120" x2="270" y2="86"/><line x1="210" y1="120" x2="150" y2="150"/><line x1="210" y1="120" x2="268" y2="160"/><line x1="210" y1="120" x2="210" y2="74"/></g><rect x="170" y="128" width="80" height="90" fill="#0c0c0c" opacity=".6"/>` + seta(340, 60, 258, 104) + txt(24, 270, "sem cirurgia prévia · mamografia: distorção")),
    "Mulher de 61 anos sem cirurgia prévia: distorção arquitetural com sombra, sem massa definida (seta), correspondente a distorção na mamografia. Conduta:",
    ["BI-RADS 2 — rotina", "BI-RADS 3 — controle", "Biópsia (carcinoma lobular × cicatriz radial)", "Nada", "RM e alta"],
    2,
    ["Não.", "Não.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  /* ===== 06/05 — Doppler e física ===== */
  q(D4, "obst", TD, espectro(acm(1), { lim: 80, rotulo: "ACM · 37 semanas · IP 1,05 · umbilical IP 1,40" }),
    "Feto de 37 semanas no P12: IP da ACM 1,05 e IP da umbilical 1,40. Calcule a RCP e interprete:",
    ["1,33 — normal", "0,75 — redistribuição (RCP < 1)", "2,45 — anemia", "0,75 — normal no termo", "Não se calcula a termo"],
    1,
    ["Inverteu a fórmula (U/C).", "Correta (1,05 ÷ 1,40).", "Não.", "RCP < 1 não é normal.", "Calcula-se."],
    "RCP = IP ACM ÷ IP umbilical.", "ISUOG — Doppler (2021)", P18);

  q(D4, "obst", TD, espectro(t => 22 - 10 * U.g(t, .2, .05) - 8 * U.g(t, .6, .05), { lim: 40, ciclos: 4, rotulo: "veia umbilical · alça livre · 27 semanas" }),
    "Feto de 27 semanas com RCF grave: o Doppler da veia umbilical mostra pulsações regulares sincrônicas com o coração, em vez de fluxo contínuo. Significado:",
    ["Normal", "Pulsação venosa umbilical — sinal de comprometimento cardíaco/descompensação (fase grave)", "Aliasing", "Anemia", "Erro de filtro"],
    1,
    ["Após o 1º trimestre, o fluxo é contínuo.", "Correta (também estágio III de Quintero na STFF).", "Não.", "Não.", "Não."],
    "", "ISUOG — Doppler (2021)");

  q(D4, "obst", TD, espectro(t => 40 + 52 * U.g(t, .1, .06) - 10 * t, { lim: 120, rotulo: "artéria uterina · 28 semanas · IP médio 0,7" }),
    "Doppler da artéria uterina com 28 semanas: diástole alta, sem incisura, IP médio de 0,7. Interpretação:",
    ["Alta resistência — risco de PE", "Normal (baixa resistência após a invasão trofoblástica)", "Diástole zero", "Anemia", "Aliasing"],
    1,
    ["IP alto teria diástole baixa e incisura.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — PE (2019)");

  q(D4, "fis", TD, preto(`<rect x="36" y="38" width="350" height="228" fill="#080808" stroke="#333"/>` + [0, 1, 2].map(k => { const x = 50 + k * 112; return `<path d="M${x} 150 L${x + 10} 40 L${x + 28} 118 L${x + 36} 150Z" fill="#e6e6e6"/>`; }).join("") + `<rect x="36" y="138" width="350" height="12" fill="#080808"/><line x1="40" y1="150" x2="386" y2="150" stroke="#7fd3ff"/>` + txt(392, 44, "+100") + txt(392, 154, "0") + txt(44, 24, "artéria umbilical · filtro de parede 300 Hz · 30 semanas")),
    "Artéria umbilical com 30 semanas: o traçado parece não ter diástole, mas o filtro de parede está em 300 Hz. Antes de diagnosticar diástole zero, deve-se:",
    ["Indicar o parto", "Reduzir o filtro (≈ 50–70 Hz) e repetir", "Aumentar o ganho apenas", "Aumentar a escala", "Usar power Doppler"],
    1,
    ["Prematuro.", "Correta — filtro alto corta velocidades baixas e simula diástole zero.", "Não resolve.", "Piora.", "Não mede."],
    "", "ISUOG — Doppler (2021)");

  q(D4, "fis", TD, setor(UT + ENDO + `<rect x="22" y="150" width="380" height="34" fill="#000" opacity=".75"/>` + seta(20, 230, 70, 172) + txt(24, 22, "faixa escura horizontal em toda a largura")),
    "Uma faixa escura horizontal atravessa toda a imagem na mesma profundidade, cortando várias estruturas (seta). A causa mais provável é:",
    ["Sombra acústica", "Ajuste inadequado do TGC (compensação de ganho por profundidade)", "Reverberação", "Lobo lateral", "Espelho"],
    1,
    ["A sombra fica atrás de uma estrutura, não em toda a largura.", "Correta.", "Linhas claras repetidas.", "Ecos em estrutura anecoica.", "Duplicação."],
    "", "Kremkau — formação da imagem");

  q(D4, "fis", TD, setor(`<ellipse cx="210" cy="140" rx="120" ry="80" fill="#3a3a3a"/>` + pontos(100, 70, 220, 140, 140, 2, "#8a8a8a") + seta(360, 40, 280, 100) + txt(24, 22, "bexiga cheia")),
    "A bexiga, que deveria ser anecoica, aparece toda preenchida por ecos finos difusos, e o tecido em volta está muito claro. O ajuste a corrigir é:",
    ["Aumentar o ganho", "Reduzir o ganho geral", "Aumentar a frequência", "Usar Doppler", "Aumentar a profundidade"],
    1,
    ["Piora.", "Correta (ganho excessivo cria ecos falsos em estruturas líquidas).", "Não.", "Não.", "Não."],
    "", "Kremkau — formação da imagem");

  q(D4, "fis", TD, setor(UT.replace('fill="#6f6f6f"', 'fill="#5a5a5a"') + circ(210, 120, 10, "#f2f2f2") + `<g>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="202" y="${132 + k * 14}" width="16" height="12" fill="${["#e0362c", "#2f6fdb", "#f5d000", "#e0362c", "#2fb6ff", "#f08a24"][k]}"/>`).join("")}</g>` + seta(330, 60, 224, 118) + txt(24, 22, "Doppler colorido sobre foco ecogênico renal")),
    "Ao Doppler colorido, atrás de um foco muito ecogênico aparece uma faixa de cores mistas que oscila (seta), sem vaso real. O artefato e o significado são:",
    ["Aliasing — vaso estenótico", "Twinkling — sugere calcificação/cálculo", "Espelho — vaso duplicado", "Fluxo verdadeiro — tumor", "Reverberação"],
    1,
    ["Não há vaso.", "Correta.", "Não.", "Não.", "Modo B."],
    "", "Kremkau — artefatos Doppler");

  q(D4, "fis", TD, setor(elip(210, 140, 96, 74, "#7a7a7a") + circ(210, 140, 36, "#5a5a5a") + `<g fill="#f08a24">${[[180, 110], [240, 112], [250, 160], [176, 170], [210, 96], [214, 186], [160, 140], [262, 136]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>` + txt(24, 22, "ovário · uma só cor (laranja), sem direção")),
    "Estudo do ovário com mapeamento vascular de cor única (laranja), sem indicação de direção, mostrando fluxos lentos no estroma. O modo usado é:",
    ["Doppler colorido convencional", "Power Doppler (amplitude)", "Doppler espectral", "Modo M", "Elastografia"],
    1,
    ["Mostra direção (vermelho/azul).", "Correta — mais sensível a fluxo lento, sem direção nem aliasing.", "Mostra curva.", "Não.", "Não."],
    "", "Kremkau — Doppler");

  q(D4, "obst", TD, setor(CRANIO + `<path d="M150 150 Q200 120 260 90" stroke="#e0362c" stroke-width="8" fill="none"/><rect x="196" y="112" width="18" height="12" fill="none" stroke="#f2f2f2" stroke-width="2"/><line x1="170" y1="160" x2="240" y2="76" stroke="#7fd3ff" stroke-width="2"/><line x1="205" y1="40" x2="205" y2="200" stroke="#9aa4ae" stroke-width="1" stroke-dasharray="4 4"/>` + txt(220, 70, "ângulo 60°") + txt(24, 22, "ACM · medida do pico sistólico")),
    "Medida do pico sistólico da ACM com o vaso a 60° do feixe e correção angular. O correto seria:",
    ["Manter: a correção resolve qualquer ângulo", "Reposicionar para ângulo próximo de 0°, no segmento proximal, feto quieto", "Usar 90°", "Medir na artéria cerebral anterior", "Pressionar a cabeça para alinhar"],
    1,
    ["Ângulos grandes ampliam o erro da velocidade.", "Correta.", "Sem sinal Doppler.", "Outro vaso.", "Altera a medida."],
    "", "Mari 2000; ISUOG — Doppler (2021)", P19);

  q(D4, "obst", TD, setor(ABD + `<path d="M150 200 Q180 120 260 80" stroke="#e0362c" stroke-width="8" fill="none"/><path d="M196 140 Q220 110 250 96" stroke="#f5d000" stroke-width="5" fill="none"/><rect x="170" y="96" width="80" height="60" fill="none" stroke="#f2f2f2" stroke-width="2"/>` + txt(24, 22, "ducto venoso · 12 semanas · amostra de 6 mm") + seta(330, 230, 252, 154)),
    "Avaliação do ducto venoso com 12 semanas: a amostra Doppler (caixa) mede 6 mm e engloba o ducto e a veia umbilical (seta). O problema e a correção são:",
    ["Nenhum", "Contaminação por vasos vizinhos — reduzir a amostra (≈ 0,5–1 mm) no istmo do ducto", "Ângulo de 0° — aumentar para 60°", "Filtro baixo — aumentar", "Escala alta — reduzir"],
    1,
    ["Há erro técnico.", "Correta.", "O ângulo deve ser < 30°.", "Filtro baixo (50–70 Hz) é o certo.", "Não é o problema mostrado."],
    "Imagem de técnica do DV caiu em 2019.", "ISUOG — 11–14 (2023)", P19);

  /* ---------- roteiros (CONTEUDO) ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const roteiro = (titulo, linhas) => `<h3>${titulo}</h3><p>Semana dos resumos: releia os mapas das semanas e, depois, faça as 10 questões de imagem do dia.</p><table><tr><th>Imagem</th><th>Chave</th></tr>${linhas.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;
  C(D1, "15 min", roteiro("Revisão dos resumos — ginecologia em imagens", [["Cistos no estroma do colo", "Naboth"], ["Lesão ecogênica no canal com vaso único", "pólipo endocervical"], ["Líquido na cavidade", "medir paredes separadas e somar"], ["Focal mal definida com cistos e vasos atravessando", "adenomioma"], ["Cisto simples fora do ovário", "paraovariano (O-RADS 2)"], ["Coleção septada envolvendo o ovário após cirurgia", "pseudocisto de inclusão"], ["Nódulo na parede posterior da bexiga", "endometriose vesical"], ["Massa uterina grande, rápida, irregular, vascular, sem sombras", "suspeitar sarcoma"], ["Endométrio espesso heterogêneo com junção interrompida", "carcinoma → histeroscopia/RM"]]));
  C(D2, "15 min", roteiro("Revisão dos resumos — obstetrícia em imagens", [["Fossa posterior grande, vérmis pequeno", "Dandy-Walker"], ["Lábio superior interrompido", "fenda labial (lateral, esquerda mais comum)"], ["Massa pulmonar com cistos, irrigada pela pulmonar", "MAC/CPAM (CVR)"], ["≥ 2 compartimentos com líquido", "hidropsia → ACM, eco, cariótipo"], ["Fêmur curto e curvo + macrocrania", "tanatofórica I"], ["Perna e pé no mesmo plano", "pé torto"], ["Feto preso + MBV ≥ 8 no outro", "STFF"], ["Sem membrana, cordões emaranhados", "MCMA"], ["Coleção retroplacentária", "descolamento (mas ultrassom normal não exclui)"], ["AoP ≥ 120°", "parto vaginal provável"]]));
  C(D3, "15 min", roteiro("Revisão dos resumos — mama em imagens", [["Oval compressível no subcutâneo", "lipoma (2)"], ["Encapsulada com gordura e glândula", "hamartoma (2)"], ["Cisto oleoso no leito cirúrgico", "necrose gordurosa (2)"], ["Oval com hilo no QSL", "linfonodo intramamário (2)"], ["Pele espessa e linfáticos dilatados sem resposta a antibiótico", "biópsia: carcinoma inflamatório"], ["Nível gordura-líquido em lactante", "galactocele"], ["Hipoecoica com sombra em DM1", "mastopatia diabética (biópsia)"], ["Espiculada no local da cirurgia, estável", "cicatriz (2)"], ["Linhas que vão até a periferia do implante", "dobras radiais (normal)"], ["Distorção sem cirurgia", "biópsia"]]));
  C(D4, "15 min", roteiro("Revisão dos resumos — Doppler e física em imagens", [["RCP", "IP ACM ÷ IP umbilical; < 1 = redistribuição"], ["Veia umbilical pulsátil", "fase grave"], ["Uterina com diástole alta", "normal no 2º/3º tri"], ["'Diástole zero' com filtro alto", "reduzir filtro e repetir"], ["Faixa escura em toda a largura", "TGC"], ["Ecos em líquido + tudo claro", "ganho excessivo"], ["Cores atrás de foco ecogênico", "twinkling (calcificação)"], ["Cor única sem direção", "power Doppler"], ["PSV da ACM com 60°", "ângulo ≈ 0°"], ["Amostra grande no DV", "reduzir para 0,5–1 mm"]]));
})();
