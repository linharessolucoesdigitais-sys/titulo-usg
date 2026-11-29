/* Título USG — questões com imagem, lote 8 (30 EXTRAS ligadas aos temas). */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, CRANIO, FOICE, TORAX, ABD, espectro, acm, g, P18, P19, P22 } = U;
  const q0 = U.lote("im8-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";

  /* ===== física ===== */
  q("2026-11-30", "fis", TD, setor(elip(210, 150, 130, 80, "#6a6a6a") + circ(170, 150, 30, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + circ(250, 150, 30, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + `<rect x="196" y="6" width="28" height="70" fill="#3a3a3a" opacity=".6"/>` + txt(24, 22, "via abdominal · corte transverso na linha média") + txt(24, 270, "por via transvaginal: um único saco")),
    "Via abdominal, transverso na linha média: dois sacos gestacionais lado a lado; por via transvaginal e em corte parassagital, só existe um saco. O fenômeno é:",
    ["Gemelar verdadeira", "Duplicação por refração (o feixe se desvia ao atravessar os músculos retos)", "Reverberação", "Espelho", "Lobo lateral"],
    1,
    ["Não confirmada em outros planos.", "Correta.", "Linhas repetidas.", "Exige interface curva refletora.", "Ecos em estrutura anecoica."],
    "", "Kremkau — artefatos");

  q("2026-12-03", "fis", TD, setor(`<path d="M120 90 Q210 70 300 90" stroke="#f2f2f2" stroke-width="6" fill="none"/><path d="M196 96 L224 96 L216 260 L204 260Z" fill="#d0d0d0" opacity=".85"/>` + seta(330, 200, 222, 180) + txt(24, 22, "alça intestinal na pelve")),
    "Atrás de uma pequena coleção de gás numa alça, surge uma faixa clara contínua que se estende para a profundidade (seta). O artefato é:",
    ["Sombra acústica limpa", "Ring-down (ressonância de bolhas de gás)", "Reforço posterior", "Lobo lateral", "Espelho"],
    1,
    ["Seria escura.", "Correta — semelhante à cauda de cometa, típico de gás.", "Atrás de líquido.", "Não.", "Não."],
    "", "Kremkau — artefatos");

  q("2026-12-04", "fis", TD, setor(`<rect x="370" y="60" width="16" height="140" fill="url(#bar)"/><defs><linearGradient id="bar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6fdb"/><stop offset="1" stop-color="#e0362c"/></linearGradient></defs><path d="M60 200 L340 110" stroke="#2f6fdb" stroke-width="16"/>` + txt(330, 52, "barra de cor") + txt(24, 22, "fluxo em direção ao transdutor (seta)") + seta(140, 120, 220, 150)),
    "Um vaso cujo fluxo vai em direção ao transdutor aparece em azul; a barra de cor do aparelho mostra azul em cima e vermelho embaixo. Interpretação:",
    ["Fluxo reverso patológico", "A barra está invertida: o azul (em cima) indica fluxo aproximando-se — leia sempre a barra de cor", "Aliasing", "Trombose", "Erro do aparelho"],
    1,
    ["Não.", "Correta — a cor não tem relação fixa com artéria/veia.", "Sem mosaico.", "Há fluxo.", "Não."],
    "", "Kremkau — Doppler colorido");

  /* ===== ginecologia ===== */
  q("2026-12-08", "gine", TG, setor(UT + ENDO + circ(210, 182, 30, "#4a4a4a") + `<circle cx="210" cy="182" r="35" fill="none" stroke="#e0362c" stroke-width="4" stroke-dasharray="10 6"/>` + seta(330, 250, 244, 200) + txt(24, 22, "parede posterior · Doppler colorido")),
    "Nódulo bem definido na parede posterior, totalmente intramural, sem contato com o endométrio ou com a serosa, com fluxo circunferencial (seta). Diagnóstico e FIGO:",
    ["Adenomioma — sem FIGO", "Mioma FIGO 4", "Mioma FIGO 2", "Mioma FIGO 6", "Sarcoma"],
    1,
    ["Teria fluxo translesional.", "Correta.", "Deformaria a cavidade.", "Subseroso.", "Não."],
    "", "MUSA; FIGO");

  q("2026-12-10", "gine", TG, preto(`<path d="M110 40 Q210 20 310 40 Q370 120 310 232 Q210 250 110 232 Q50 120 110 40Z" fill="#6f6f6f"/><path d="M150 70 Q210 60 270 70 L232 180 Q210 196 188 180 Z" fill="#c4c4c4"/><path d="M150 70 Q180 64 210 68 Q240 64 270 70 L262 90 L248 120 L232 180 Q210 196 188 180 L174 130 L158 96Z" fill="none" stroke="#3a3a3a" stroke-width="10" stroke-linejoin="round" stroke-dasharray="12 8"/>` + txt(18, 22, "3D coronal · zona juncional")),
    "Reconstrução 3D coronal: zona juncional (halo hipoecoico em volta do endométrio) irregular e interrompida em vários pontos. O achado sugere:",
    ["Útero normal", "Adenomiose (sinal indireto MUSA)", "Septo", "Pólipo", "Mioma submucoso"],
    1,
    ["Zona juncional regular e contínua.", "Correta.", "Não.", "Não.", "Não."],
    "", "MUSA 2015/2022");

  q("2026-12-15", "gine", TG, setor(UT + `<path d="M85 142 Q200 112 315 142 Q200 172 85 142Z" fill="#bcbcbc"/>` + [[150, 140], [190, 132], [230, 146], [262, 138], [176, 152]].map(([x, y]) => circ(x, y, 5, "#050505")).join("") + txt(24, 22, "52 anos · sangramento irregular · junção regular")),
    "Endométrio espessado com múltiplos pequenos cistos de tamanho uniforme e junção endométrio-miométrio regular. Pela terminologia IETA, a ecogenicidade é:",
    ["Uniforme trilaminar", "Não uniforme com cistos regulares", "Uniforme hipoecoica", "Não uniforme sem cistos", "Não avaliável"],
    1,
    ["Não.", "Correta (padrão comum em hiperplasia/pólipos; a histologia decide).", "Não.", "Há cistos.", "Avaliável."],
    "", "IETA — Leone 2010");

  q("2026-12-17", "gine", TG, setor(`<ellipse cx="200" cy="140" rx="150" ry="96" fill="#6a6a6a"/>` + circ(140, 110, 34, "#4a4a4a") + circ(250, 160, 40, "#4a4a4a") + circ(200, 90, 26, "#4a4a4a") + `<path d="M120 150 Q200 150 220 120" stroke="#9a9a9a" stroke-width="3" fill="none" stroke-dasharray="4 6"/>` + txt(24, 22, "64 anos · sangramento pós-menopausa · endométrio não individualizado")),
    "Mulher de 64 anos com sangramento pós-menopausa e útero miomatoso: o endométrio não pode ser individualizado nem medido. Conduta:",
    ["Considerar normal (≤ 4 mm presumido)", "Investigar: histerossonografia ou histeroscopia/biópsia", "Repetir em 2 anos", "TRH", "Nada"],
    1,
    ["Não se presume.", "Correta — endométrio mal visto = não tranquiliza.", "Não.", "Não.", "Não."],
    "", "ACOG CO 734 (2018)");

  q("2026-12-19", "gine", TG, setor(UT + `<path d="M85 142 Q200 100 315 142 Q200 184 85 142Z" fill="#050505"/><path d="M95 142 Q200 108 305 142" stroke="#bcbcbc" stroke-width="4" fill="none"/><path d="M95 142 Q200 176 305 142" stroke="#bcbcbc" stroke-width="4" fill="none"/>` + elip(210, 138, 22, 14, "#d6d6d6") + `<line x1="210" y1="124" x2="210" y2="114" stroke="#d6d6d6" stroke-width="4"/>` + seta(320, 60, 226, 130) + txt(24, 22, "histerossonografia")),
    "Histerossonografia: lesão hiperecogênica, presa à parede por pedículo fino, recoberta pela linha endometrial e sem sombra (seta). Diagnóstico:",
    ["Mioma submucoso FIGO 0", "Pólipo endometrial", "Coágulo", "Sinéquia", "Carcinoma"],
    1,
    ["Hipoecoico, com sombras.", "Correta.", "Móvel, sem pedículo/fluxo.", "Faixa entre paredes.", "Base larga e irregular."],
    "", "Literatura de histerossonografia (semana 3)");

  q("2026-12-24", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + circ(210, 140, 52, "#050505", `stroke="#bdbdbd" stroke-width="1.5"`) + cal(158, 140, 262, 140, "6 cm") + txt(24, 22, "34 anos · unilocular, anecoico, paredes lisas")),
    "Mulher de 34 anos: cisto unilocular anecoico de paredes lisas, 6 cm. Pelos descritores fáceis da IOTA:",
    ["Provavelmente maligno", "Provavelmente benigno (cisto simples/cistoadenoma seroso)", "Endometrioma", "Dermoide", "Inconclusivo"],
    1,
    ["Não.", "Correta.", "Vidro fosco.", "Ecogenicidade mista com sombra.", "Não."],
    "", "IOTA — descritores fáceis");

  q("2026-12-25", "gine", TG, setor(elip(210, 140, 96, 72, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M140 100 q6 -4 10 2 q4 -6 10 0 q6 -4 10 2" stroke="#bdbdbd" stroke-width="3" fill="none"/>` + seta(330, 50, 168, 98) + txt(24, 22, "4,8 cm · parede interna com irregularidade < 3 mm · CS 1")),
    "Cisto unilocular de 4,8 cm com irregularidade da parede interna menor que 3 mm de altura (seta), sem papilas e sem fluxo. O-RADS:",
    ["2", "3", "4", "5", "1"],
    1,
    ["Não é simples nem clássico.", "Correta (unilocular com parede interna irregular < 3 mm).", "Exigiria componente sólido/papila.", "Não.", "Não."],
    "Papila = projeção ≥ 3 mm.", "O-RADS US 2022");

  q("2027-01-05", "gine", TG, setor(UT.replace('cy="140"', 'cy="110"') + `<path d="M150 190 Q200 176 240 196 Q230 214 200 216 Q160 212 150 190Z" fill="#2a2a2a"/>` + seta(330, 240, 236, 204) + txt(24, 22, "compartimento posterior · dor à pressão")),
    "Mulher com dismenorreia e dispareunia profunda: nódulo hipoecoico, espiculado, no ligamento uterossacro / torus (seta), doloroso à pressão do transdutor. Diagnóstico:",
    ["Mioma subseroso", "Endometriose profunda do compartimento posterior", "Linfonodo", "Alça intestinal normal", "Abscesso"],
    1,
    ["Ligado ao útero, com sombras.", "Correta (IDEA passo 4).", "Não.", "Teria peristaltismo e camadas.", "Não."],
    "", "IDEA — Guerriero 2016", P19);

  q("2027-01-12", "gine", TG, setor(elip(210, 140, 96, 80, "#5a5a5a") + `<path d="M150 100 Q210 80 270 120 M140 160 Q210 150 280 170" stroke="#3a3a3a" stroke-width="5" fill="none"/>` + vasos([[180, 120], [230, 110], [250, 160], [190, 170], [210, 140]]) + txt(24, 22, "13 anos · massa sólida lobulada de 10 cm · CS 4")),
    "Adolescente de 13 anos com massa anexial sólida, lobulada, de contorno regular, muito vascularizada (CS 4). Conduta:",
    ["Controle em 6 meses", "Encaminhar à oncologia (O-RADS 5; tumores de células germinativas são os mais comuns nessa idade)", "Antibiótico", "Punção", "Nada"],
    1,
    ["Não.", "Correta (sólido liso CS 4 = 5).", "Não.", "Contraindicada.", "Não."],
    "", "O-RADS US 2022; literatura pediátrica (semana 7)");

  q("2027-01-14", "gine", TG, preto(elip(130, 100, 70, 46, "#6f6f6f") + elip(290, 100, 70, 46, "#6f6f6f") + elip(130, 100, 36, 10, "#c4c4c4") + elip(290, 100, 36, 10, "#c4c4c4") + elip(290, 200, 70, 46, "#4a4a4a") + pontos(240, 170, 100, 60, 26, 2, "#9a9a9a") + txt(18, 22, "13 anos · dor cíclica · menstrua normalmente") + txt(18, 270, "rim direito ausente")),
    "Adolescente que menstrua normalmente, com dor cíclica progressiva: útero didelfo, hematocolpos em uma hemivagina e rim ipsilateral ausente. Diagnóstico:",
    ["Hímen imperfurado", "Síndrome OHVIRA (Herlyn-Werner-Wunderlich)", "MRKH", "Septo vaginal transverso", "SOP"],
    1,
    ["Não menstruaria.", "Correta.", "Útero ausente.", "Não menstruaria.", "Não."],
    "", "Literatura de anomalias obstrutivas (semana 7)");

  /* ===== obstetrícia ===== */
  q("2027-01-18", "obst", TO, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#c4c4c4"/>` + circ(240, 136, 18, "#050505", `stroke="#e6e6e6" stroke-width="3"`) + `<circle cx="240" cy="136" r="26" fill="none" stroke="#e6e6e6" stroke-width="2"/>` + seta(330, 60, 256, 124) + txt(24, 22, "5 semanas · β-hCG 2.100 · ainda sem vesícula vitelina")),
    "5 semanas: pequeno saco excêntrico na decídua, com dois anéis ecogênicos concêntricos (seta), ainda sem vesícula vitelina. Interpretação:",
    ["Pseudossaco de ectópica", "Provável gestação intrauterina inicial (sinal do duplo anel decidual) — confirmar com vesícula", "Gestação anembrionada", "Mola", "Cisto de Naboth"],
    1,
    ["Pseudossaco é central, sem duplo anel.", "Correta.", "Ainda é cedo para essa conclusão.", "Não.", "Não."],
    "", "Rumack — 1º trimestre");

  q("2027-01-20", "obst", TO, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#c4c4c4"/>` + elip(200, 142, 30, 10, "#101010") + circ(350, 200, 18, "#2a2a2a", `stroke="#d6d6d6" stroke-width="6"`) + seta(150, 60, 190, 136) + txt(24, 22, "β-hCG 3.000 · dor pélvica")),
    "β-hCG 3.000 e dor: coleção líquida central na cavidade, alongada, sem duplo anel e sem vesícula (seta), e massa anexial em anel. Interpretação:",
    ["Gestação intrauterina inicial", "Pseudossaco decidual — gestação ectópica", "Gestação heterotópica certa", "Abortamento completo", "Normal"],
    1,
    ["Teria saco excêntrico com duplo anel.", "Correta.", "Não há saco intrauterino verdadeiro.", "Não.", "Não."],
    "", "Rumack — ectópica");

  q("2027-01-21", "obst", TO, setor(`<rect x="40" y="40" width="150" height="26" fill="#9a9a9a"/><rect x="230" y="40" width="150" height="26" fill="#9a9a9a"/>` + elip(115, 150, 70, 76, "#060606") + elip(305, 150, 70, 76, "#060606") + `<line x1="210" y1="66" x2="210" y2="240" stroke="#9a9a9a" stroke-width="6"/>` + txt(24, 270, "11 semanas · duas massas placentárias separadas")),
    "Gemelar de 11 semanas com duas massas placentárias claramente separadas e membrana espessa entre os sacos. Classificação e zigosidade:",
    ["Monocoriônica — monozigótica", "Dicoriônica diamniótica — zigosidade indeterminada pelo ultrassom (salvo sexos diferentes)", "Dicoriônica — certamente dizigótica", "Monoamniótica", "Unidos"],
    1,
    ["Não.", "Correta.", "Monozigóticos com divisão precoce também são dicoriônicos.", "Não.", "Não."],
    "Cobrado em 2018.", "ISUOG — twin", P18);

  q("2027-01-23", "obst", TO, setor(`<path d="M80 210 Q90 110 170 90 Q200 84 222 96 L232 120 Q252 130 248 150 L230 158 Q220 180 200 190" stroke="#d6d6d6" stroke-width="4" fill="#3a3a3a"/><path d="M168 96 Q196 90 218 100" stroke="#f2f2f2" stroke-width="6" fill="none"/><path d="M120 104 Q104 114 100 140" stroke="#e6e6e6" stroke-width="3" fill="none"/><path d="M118 106 Q100 118 95 144" stroke="#e6e6e6" stroke-width="3" fill="none"/>` + txt(24, 22, "12+5 semanas · CCN 64 mm · TN 1,8 mm · osso nasal presente")),
    "12+5 semanas, CCN 64 mm, TN 1,8 mm, osso nasal presente (imagem). Sobre o risco de T21:",
    ["Já está excluída", "Marcadores tranquilizadores, mas o risco é calculado combinando idade, TN, bioquímica (e marcadores) — não exclui", "Indica amniocentese", "Indica cfDNA obrigatório", "Não tem valor"],
    1,
    ["Rastreamento não exclui.", "Correta.", "Não.", "Depende do risco combinado.", "Tem."],
    "", "FMF; ISUOG — 11–14 (2023)", P19);

  q("2027-01-25", "obst", TO, setor(ABD + elip(170, 120, 26, 20, "#050505") + `<path d="M220 150 Q240 130 230 110" stroke="#9a9a9a" stroke-width="10" fill="none"/>` + num(120, 90, 1) + num(270, 110, 2) + txt(24, 22, "corte para circunferência abdominal · 30 semanas")),
    "Corte transverso redondo do abdome fetal com estômago (1) e veia umbilical no seio portal em forma de “J” (2), sem rins. Sobre esse plano:",
    ["Plano baixo demais", "Plano correto para medir a CA (elipse na pele)", "Plano alto demais (coração)", "Deve-se incluir os rins", "Mede-se no cordão"],
    1,
    ["Teria rins.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito de 2019.", "ISUOG — biometria (2019)", P19);

  q("2027-01-28", "obst", TO, setor(TORAX.replace('cy="140" r="110"', 'cy="150" r="100"') + `<path d="M190 50 Q210 20 250 40 Q270 70 240 90 Q210 96 196 80Z" fill="#8a8a8a"/>` + elip(222, 64, 10, 8, "#0a0a0a") + `<path d="M150 200 Q210 260 270 200" fill="#6a6a6a" stroke="#e6e6e6" stroke-width="3"/>` + seta(340, 40, 254, 56) + txt(24, 270, "onfalocele alta + coração fora do tórax")),
    "Feto com coração parcialmente fora do tórax (ectopia cordis, seta), onfalocele supraumbilical e defeito do esterno. Diagnóstico:",
    ["Gastrosquise", "Pentalogia de Cantrell", "Body stalk", "Hérnia diafragmática", "Banda amniótica"],
    1,
    ["Não.", "Correta.", "Defeito extenso com cordão curto e escoliose.", "Não.", "Amputações assimétricas."],
    "", "Callen — parede abdominal");

  q("2027-01-30", "obst", TO, setor(`<path d="M120 90 L170 200" stroke="#d0d0d0" stroke-width="10"/><path d="M160 196 Q230 230 300 196 Q250 176 200 180 Q170 186 160 196Z" fill="#7a7a7a"/><path d="M160 196 Q150 215 170 222" stroke="#7a7a7a" stroke-width="18" fill="none"/>` + seta(100, 250, 158, 214) + txt(24, 22, "pé fetal · perfil · 20 semanas")),
    "Pé fetal com planta convexa e calcanhar proeminente (pé em “mata-borrão”, seta), em feto com outros achados. A associação clássica é:",
    ["T21", "T18", "Turner", "Normal", "Acondroplasia"],
    1,
    ["Sandal gap.", "Correta.", "Não.", "Não.", "Não."],
    "", "Agathokleous 2013; FMF");

  q("2027-02-03", "obst", TD, espectro(acm(1.1), { lim: 80, rotulo: "ACM · 30 semanas · IP 2,0" }),
    "Doppler da ACM com 30 semanas, IP 2,0, diástole baixa. Interpretação:",
    ["Vasodilatação cerebral (centralização)", "Padrão normal de alta resistência da ACM", "Anemia", "Diástole reversa", "Aliasing"],
    1,
    ["Teria IP baixo/diástole alta.", "Correta.", "Seria PSV ↑.", "Não.", "Não."],
    "", "ISUOG — Doppler (2021)");

  q("2027-02-05", "obst", TD, espectro(t => 18 + 70 * g(t, .1, .04) + 14 * g(t, .3, .08), { lim: 120, rotulo: "uterinas · 12+3 semanas · TV · IP médio 1,2" }),
    "Doppler das artérias uterinas com 12+3 semanas por via transvaginal: IP médio de 1,2. Interpretação:",
    ["Aumentado — AAS", "Dentro do esperado (abaixo do P95, ≈ 2,3–2,5); o risco de PE depende do algoritmo combinado", "Diástole zero", "Anemia", "Não se avalia no 1º tri"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Avalia-se (11–13+6)."],
    "Gabarito de 2022: 3,18 com 12 sem seria aumentado.", "ISUOG — PE (2019)", P22);

  q("2027-02-08", "obst", TO, setor(`<path d="M40 150 Q210 120 380 150" stroke="#2a2a2a" stroke-width="80" fill="none"/>` + circ(110, 150, 36, "#3a3a3a", `stroke="#e6e6e6" stroke-width="5"`) + `<path d="M150 150 L330 140" stroke="#e6e6e6" stroke-width="5"/>` + txt(24, 22, "36 semanas · transverso na altura do umbigo materno") + txt(24, 270, "polo cefálico no flanco materno · dorso inferior")),
    "Gestação de 36 semanas: o maior eixo fetal está perpendicular ao eixo materno, com o polo cefálico no flanco. Diagnóstico:",
    ["Apresentação cefálica", "Situação transversa (córmica)", "Apresentação pélvica", "Gemelar", "Óbito"],
    1,
    ["Não.", "Correta — avaliar placenta prévia, malformações uterinas e versão.", "Eixo longitudinal.", "Não.", "Não."],
    "", "ISUOG — 3º trimestre (2024)");

  q("2027-02-10", "obst", TO, setor(`<path d="M40 60 L200 60 Q220 90 180 110 L60 110 Q30 90 40 60Z" fill="#050505"/><path d="M40 112 L380 112" stroke="#7a7a7a" stroke-width="14"/><path d="M220 126 Q300 130 380 170 L380 230 Q300 190 220 180Z" fill="#9a9a9a"/><path d="M40 210 Q210 170 380 210" stroke="#8a8a8a" stroke-width="30" fill="none"/>` + circ(150, 206, 5, "#ffd400") + txt(140, 236, "OI") + txt(24, 22, "22 semanas · cesárea anterior · placenta posterior baixa")),
    "Gestante de 22 semanas com cesárea anterior: placenta posterior com borda a 10 mm do orifício interno; miométrio anterior e interface vesical normais. Interpretação:",
    ["Placenta prévia com sinais de acretismo", "Placenta de inserção baixa posterior, sem sinais de acretismo — reavaliar por TV com ≈ 32 semanas", "Acretismo anterior certo", "Placenta normal", "Vasa prévia"],
    1,
    ["Não cobre o OI e não há sinais.", "Correta.", "Não há sinais.", "Borda < 20 mm.", "Não."],
    "Caso semelhante a 2018 (imagem de 22 semanas com cesárea) — confira o gabarito oficial.", "RCOG 27a (2018)", P18);

  q("2027-02-13", "obst", TO, setor(`<path d="M120 160 Q120 80 210 70 Q300 80 300 160" stroke="#e6e6e6" stroke-width="6" fill="#2a2a2a"/>` + circ(170, 90, 14, "#050505", `stroke="#cfcfcf" stroke-width="2"`) + circ(250, 90, 14, "#050505", `stroke="#cfcfcf" stroke-width="2"`) + `<line x1="210" y1="80" x2="210" y2="200" stroke="#bdbdbd" stroke-width="2"/>` + txt(24, 22, "suprapúbico transverso · trabalho de parto") + txt(24, 270, "órbitas voltadas para o transdutor (anterior)")),
    "Ultrassom suprapúbico no trabalho de parto: as órbitas fetais estão voltadas para o transdutor (anteriores). A posição do occipital é:",
    ["Occipitoanterior", "Occipitoposterior — associada a parto prolongado e instrumental", "Occipitotransversa", "Pélvica", "Indeterminável"],
    1,
    ["As órbitas estariam posteriores.", "Correta.", "Linha média horizontal.", "Não.", "Determinável."],
    "", "ISUOG — intrapartum (2018)");

  q("2027-02-17", "obst", TO, setor(`<path d="M100 120 Q150 60 210 90 Q270 60 320 120 Q330 200 270 220 Q210 240 150 220 Q90 200 100 120Z" fill="#5a5a5a" stroke="#cfcfcf" stroke-width="3"/>` + elip(180, 150, 26, 22, "#0a0a0a") + elip(240, 150, 26, 22, "#0a0a0a") + circ(150, 220, 10, "#e6e6e6") + circ(270, 220, 10, "#e6e6e6") + seta(370, 60, 300, 120) + txt(24, 22, "gemelar monoamniótica · 14 semanas · tórax unido")),
    "Gemelar monoamniótica de 14 semanas: os fetos estão unidos pelo tórax, com um coração compartilhado e duas colunas (seta), sem se separar em exames repetidos. Diagnóstico:",
    ["MCMA com entrelaçamento", "Gêmeos unidos (toracópagos)", "STFF", "TRAP", "Gemelar dicoriônica"],
    1,
    ["Os fetos se separam.", "Correta — divisão após o 13º dia.", "Não.", "Não.", "Não."],
    "", "ISUOG — twin");

  q("2027-02-18", "obst", TO, setor(CRANIO + FOICE + `<path d="M110 118 L240 116 Q300 100 320 122 Q300 132 240 128 L110 128Z" fill="#050505"/><path d="M110 152 L240 154 Q300 170 320 158 Q300 148 240 152 L110 152Z" fill="#050505"/>` + [[150, 80], [200, 200], [260, 70], [300, 190], [180, 110], [240, 176]].map(([x, y]) => circ(x, y, 4, "#ffffff")).join("") + txt(24, 22, "soroconversão materna de toxoplasmose · 24 semanas")),
    "Gestante com soroconversão de toxoplasmose: feto com ventriculomegalia e calcificações difusas no parênquima. Diagnóstico e conduta:",
    ["CMV — valaciclovir", "Toxoplasmose congênita — confirmar por PCR no líquido e tratar (pirimetamina-sulfadiazina)", "Zika", "Normal", "Parvovírus"],
    1,
    ["Calcificações periventriculares.", "Correta.", "Microcefalia grave e córtico-subcortical.", "Não.", "Anemia/hidropsia."],
    "", "ISUOG — infecção (2020)", P18);

  q("2027-02-19", "obst", TO, setor(`<path d="M40 50 Q210 30 380 50 L380 100 Q210 84 40 100Z" fill="#9a9a9a"/>` + `<line x1="300" y1="10" x2="200" y2="80" stroke="#f2f2f2" stroke-width="3"/>` + elip(210, 180, 60, 40, "#5a5a5a") + txt(24, 270, "12 semanas · agulha transabdominal no córion frondoso")),
    "Com 12 semanas, a agulha entra por via transabdominal até o córion frondoso (placenta), sob visão contínua. O procedimento e uma limitação são:",
    ["Amniocentese — infecção", "Biópsia de vilo corial — mosaicismo confinado à placenta (≈ 1%)", "Cordocentese — bradicardia", "Fetoscopia", "Amnioinfusão"],
    1,
    ["Amniocentese só ≥ 15 semanas e no líquido.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito de 2019: vilo não se faz em qualquer IG do 1º trimestre (≥ 11 sem).", "ISUOG — invasive procedures (2016)", P19);

  /* ===== mama ===== */
  q("2027-02-24", "mama", TM, linear(MAMA + elip(210, 120, 52, 32, "#9a9a9a", `opacity=".7"`) + `<path d="M180 108 Q210 96 240 110 Q246 128 230 138 Q210 144 190 138 Q176 126 180 108Z" fill="#1e1e1e"/>` + seta(330, 60, 256, 106) + txt(24, 270, "halo ecogênico espesso em volta")),
    "Massa hipoecoica circundada por um halo ecogênico espesso e mal definido (seta). O halo significa:",
    ["Cápsula benigna — BI-RADS 3", "Margem indistinta (infiltração) — descritor suspeito, biópsia", "Edema normal", "Reforço posterior", "Artefato de espelho"],
    1,
    ["Cápsula benigna é fina e nítida.", "Correta.", "Não.", "Não.", "Não."],
    "Gabarito de 2019 (Stavros).", "Stavros 1995", P19);

  q("2027-03-05", "mama", TM, linear(MAMA.replace('fill="#8a8a8a"', 'fill="#6a6a6a"') + elip(210, 120, 44, 24, "#3a3a3a", `stroke="#bdbdbd" stroke-width="1.5"`) + vasos([[200, 118, 3], [222, 124, 3]]) + seta(330, 60, 252, 110) + txt(24, 270, "lactante de 4 meses · cresceu em 6 semanas")),
    "Lactante de 4 meses com nódulo oval, circunscrito, paralelo, levemente vascularizado, que cresceu em 6 semanas (seta). Hipótese e conduta:",
    ["Carcinoma certo", "Adenoma da lactação — seguimento curto ou biópsia se houver crescimento/dúvida", "Abscesso — drenagem", "Galactocele — punção", "Lipoma — nada"],
    1,
    ["Não se afirma.", "Correta.", "Sem inflamação.", "Seria cística.", "Não."],
    "", "ACR Appropriateness Criteria — lactação");
})();
