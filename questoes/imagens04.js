/* Título USG — questões com imagem, lote 4 (20): dias "Revisão" 18/04 e 02/05/2027. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, CRANIO, FOICE, TORAX, ABD, espectro, dv, g, P18, P19, P22 } = U;
  const q = U.lote("im4-");
  const A = "2027-04-18", B = "2027-05-02";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";

  /* ===== 18/04 ===== */
  q(A, "gine", TG, preto(`<path d="M150 40 Q250 40 300 120 Q330 200 260 240 Q200 250 160 230 Q120 140 150 40Z" fill="#6f6f6f"/><path d="M190 80 Q250 100 270 160 Q260 200 220 206 Q200 160 190 80Z" fill="#c4c4c4"/>` + txt(18, 22, "3D coronal") + txt(18, 262, "cavidade única lateralizada, em forma de banana · rim esquerdo ausente")),
    "Reconstrução 3D coronal: cavidade única, alongada e desviada para um lado (“em banana”), com uma só tuba; o rim do lado oposto não foi visto. Diagnóstico:",
    ["Útero arqueado", "Útero unicorno", "Útero septado", "Útero didelfo", "Normal"],
    1,
    ["Variante com fundo normal.", "Correta — associação frequente com anomalias renais do mesmo lado do corno ausente.", "Duas cavidades.", "Duas cavidades e dois colos.", "Não."],
    "Associação mülleriana-renal cobrada em 2018.", "ASRM 2021; ESHRE/ESGE", P18);

  q(A, "gine", TG, setor(elip(130, 140, 60, 44, "#8a8a8a") + anel(130, 140, 44, 30, 12, 5) + circ(130, 140, 6, "#060606") + elip(300, 140, 60, 44, "#8a8a8a") + anel(300, 140, 44, 30, 11, 5) + txt(24, 22, "15 anos · menarca há 2 anos · volumes 9,6 e 9,1 cm³") + txt(24, 262, "> 10 folículos em cada ovário")),
    "Adolescente de 15 anos (menarca há 2 anos), ciclos irregulares: ovários de 9,6 e 9,1 cm³ com mais de 10 folículos cada. Interpretação mais adequada:",
    ["SOP confirmada", "Ovários polifoliculares, que podem ser fisiológicos nessa faixa etária", "Dosagens hormonais confirmam SOP sozinhas", "Rastrear ovulação obrigatoriamente", "Doppler é necessário"],
    1,
    ["Morfologia ovariana não deve ser usada para SOP < 8 anos após a menarca.", "Correta (gabarito de 2022).", "Não.", "Não.", "Não."],
    "", "Diretriz internacional de SOP 2023", P22);

  q(A, "gine", TG, setor(UT + ENDO.replace('fill="#c4c4c4"', 'fill="#9a9a9a"') + `<path d="M300 120 L392 120 L392 164 L300 164Z" fill="#7a7a7a"/>` + circ(350, 142, 18, "#050505", `stroke="#e6e6e6" stroke-width="5"`) + `<circle cx="350" cy="142" r="26" fill="none" stroke="#e0362c" stroke-width="4" stroke-dasharray="8 6"/>` + seta(300, 230, 344, 164) + txt(24, 22, "útero vazio · saco no canal cervical com BCF")),
    "Útero vazio; saco gestacional com embrião e BCF no canal cervical (seta), com fluxo trofoblástico ao redor e orifício interno fechado; o saco não desliza com a pressão do transdutor. Diagnóstico:",
    ["Abortamento em curso", "Gestação cervical (ectópica)", "Gestação em cicatriz de cesárea", "Gestação tópica baixa normal", "Pólipo cervical"],
    1,
    ["No abortamento o saco é avascular, achatado e desliza.", "Correta.", "Estaria no istmo anterior, sobre a cicatriz.", "Não.", "Não."],
    "", "Rumack — ectópica");

  q(A, "obst", TO, setor(elip(140, 140, 70, 56, "#5a5a5a", `stroke="#cfcfcf" stroke-width="3"`) + `<path d="M260 120 Q330 90 360 150 Q350 210 290 210 Q240 190 260 120Z" fill="#7a7a7a"/><path d="M262 170 Q230 220 200 240" stroke="#e0362c" stroke-width="6" fill="none"/><path d="M276 150 L250 150" stroke="#e0362c" stroke-width="4"/>` + num(140, 70, 1) + num(320, 80, 2) + txt(24, 262, "monocoriônica · fluxo arterial entrando na massa 2")),
    "Gemelar monocoriônica: feto 1 normal com poli-hidrâmnio e cardiomegalia; massa 2 amorfa, sem coração, com fluxo arterial reverso (entrando nela) pela artéria umbilical. Diagnóstico:",
    ["Teratoma sacrococcígeo", "Sequência TRAP (gêmeo acárdico)", "Óbito de um gêmeo", "Mola parcial", "STFF"],
    1,
    ["Não.", "Correta — ablação do cordão do acárdico se houver risco ao bomba.", "O feto 2 recebe fluxo.", "Não.", "Não."],
    "", "ISUOG — twin");

  q(A, "obst", TO, setor(ABD.replace('fill="#4f4f4f"', 'fill="#4a4a4a"') + `<path d="M150 170 Q170 150 190 172" stroke="#9a9a9a" stroke-width="10" fill="none"/><path d="M230 172 Q250 150 270 170" stroke="#9a9a9a" stroke-width="10" fill="none"/>` + seta(100, 250, 162, 178) + txt(24, 22, "20 semanas · anidrâmnio · bexiga não vista") + txt(24, 262, "Doppler: artérias renais ausentes")),
    "Feto de 20 semanas com anidrâmnio, bexiga não vista e artérias renais ausentes; nas lojas renais, suprarrenais alongadas e achatadas (seta). Diagnóstico:",
    ["Policística recessiva", "Agenesia renal bilateral (sinal da suprarrenal deitada)", "Válvula de uretra posterior", "Rotura de membranas apenas", "Normal"],
    1,
    ["Rins grandes ecogênicos.", "Correta — letal (hipoplasia pulmonar).", "Megabexiga.", "Bexiga seria vista.", "Não."],
    "Gabarito de 2022.", "Callen — rins fetais", P22);

  q(A, "obst", TO, setor(ABD + elip(160, 150, 42, 56, "#cfcfcf") + elip(260, 150, 42, 56, "#cfcfcf") + seta(370, 60, 296, 128) + txt(24, 22, "corte transverso · 22 semanas · oligo-hidrâmnio")),
    "Feto de 22 semanas com oligo-hidrâmnio: rins bilateralmente muito aumentados e hiperecogênicos, sem cistos visíveis (seta). Diagnóstico:",
    ["Displasia multicística", "Doença renal policística autossômica recessiva", "Policística dominante (LA normal)", "Agenesia renal", "Normal"],
    1,
    ["Cistos visíveis de tamanhos variados.", "Correta (gabarito de 2022).", "LA geralmente normal.", "Rins ausentes.", "Não."],
    "", "Callen — rins fetais", P22);

  q(A, "obst", TO, setor(`<path d="M150 170 Q130 120 160 96 Q190 80 220 96 Q250 80 280 96 Q310 120 290 170Z" fill="#6a6a6a"/>` + circ(185, 150, 10, "#2a2a2a") + circ(255, 150, 10, "#2a2a2a") + `<path d="M140 180 Q210 200 300 180 L300 236 Q210 250 140 236Z" fill="#555"/>` + seta(380, 60, 270, 100) + txt(24, 22, "12 semanas · coronal da cabeça") + txt(24, 270, "calota craniana não visualizada acima das órbitas")),
    "Feto de 12 semanas sem calota óssea acima das órbitas; tecido cerebral exposto e lobulado (aspecto de “Mickey Mouse”, seta). Diagnóstico:",
    ["Encefalocele occipital", "Acrania/exencefalia (sequência da anencefalia)", "Holoprosencefalia", "Hidrocefalia", "Normal para a idade"],
    1,
    ["Defeito focal com calota presente.", "Correta — diagnóstico já no 1º trimestre.", "Calota presente.", "Calota presente.", "A calota já é visível com 11–13 sem."],
    "", "ISUOG — 11–14 (2023)");

  q(A, "mama", TM, linear(MAMA + `<path d="M150 40 Q190 46 230 58 Q280 66 340 62" stroke="#050505" stroke-width="12" fill="none"/><path d="M180 50 Q200 70 220 80" stroke="#050505" stroke-width="8" fill="none"/>` + seta(330, 140, 280, 70) + txt(24, 270, "retroareolar bilateral · sem massa intraductal · sem fluxo")),
    "Ductos retroareolares dilatados, de conteúdo anecoico, bilaterais, sem massa intraductal (seta), em mulher de 58 anos sem derrame espontâneo. Interpretação:",
    ["Papiloma — biópsia", "Ectasia ductal — BI-RADS 2", "Carcinoma intraductal certo", "Abscesso", "Galactocele"],
    1,
    ["Não há nódulo intraductal.", "Correta.", "Não.", "Não.", "Não."],
    "Investigar se houver massa intraductal ou derrame espontâneo de ducto único.", "ACR BI-RADS 5ª ed.");

  q(A, "fis", TD, setor(`<rect x="40" y="60" width="340" height="190" fill="#4c4c4c"/><path d="M100 110 Q130 96 160 110" stroke="#f2f2f2" stroke-width="6" fill="none"/><rect x="100" y="114" width="60" height="136" fill="#7a7a7a" opacity=".6"/>` + [130, 150, 170, 190].map(y => `<line x1="104" y1="${y}" x2="156" y2="${y}" stroke="#d0d0d0" stroke-width="2"/>`).join("") + `<path d="M250 110 Q280 96 310 110" stroke="#f2f2f2" stroke-width="6" fill="none"/><rect x="250" y="114" width="60" height="136" fill="#000"/>` + num(130, 232, 1) + num(280, 232, 2)),
    "Duas sombras acústicas: a 1 é acinzentada, com reverberações (“suja”); a 2 é escura e homogênea (“limpa”). Correspondem, respectivamente, a:",
    ["Calcificação e gás", "Gás (alça intestinal) e calcificação/osso", "Duas calcificações", "Reforço e sombra", "Lobo lateral e refração"],
    1,
    ["Invertido.", "Correta.", "Não.", "Não há reforço.", "Não."],
    "Útil para não confundir alça com lesão anexial calcificada (dermoide).", "Kremkau — artefatos");

  q(A, "obst", TD, espectro(dv(-12), { lim: 80, rotulo: "ducto venoso · 28 semanas · RCF com umbilical em diástole reversa" }),
    "Feto de 28 semanas com RCF, umbilical em diástole reversa e ducto venoso como na imagem. Conduta:",
    ["Repetir em 1 semana", "Corticoide e parto (onda a reversa = descompensação)", "Esperar 32 semanas", "AAS", "Alta"],
    1,
    ["Risco de óbito.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — SGA/FGR (2020); TRUFFLE");

  /* ===== 02/05 ===== */
  q(B, "gine", TG, setor(elip(140, 120, 80, 64, "#7a7a7a") + [[110, 100, 18], [160, 96, 16], [130, 140, 20], [176, 136, 14]].map(([x, y, r]) => circ(x, y, r, "#060606")).join("") + elip(290, 130, 78, 62, "#7a7a7a") + [[260, 110, 17], [310, 104, 15], [280, 150, 19], [326, 146, 13]].map(([x, y, r]) => circ(x, y, r, "#060606")).join("") + `<path d="M40 230 Q210 200 380 230 L380 262 L40 262Z" fill="#050505"/>` + txt(24, 22, "FIV · 5 dias após hCG · dor abdominal e distensão") + txt(24, 270, "ovários de 9 e 10 cm · ascite")),
    "Paciente em FIV, 5 dias após o hCG, com dor e distensão: ovários de 9–10 cm com múltiplos cistos grandes e ascite. Diagnóstico:",
    ["Torção bilateral", "Síndrome de hiperestímulo ovariano", "SOP", "Tumor de ovário bilateral", "Endometriomas"],
    1,
    ["Não.", "Correta (classificação de gravidade inclui tamanho do ovário e ascite).", "Ovários não tão grandes nem com ascite.", "Não.", "Não."],
    "", "RCOG — OHSS (semana 6)");

  q(B, "gine", TG, setor(UT + `<path d="M85 142 Q200 108 315 142 Q200 176 85 142Z" fill="#b4b4b4"/>` + [[150, 134], [190, 150], [230, 132], [260, 150], [170, 160]].map(([x, y]) => circ(x, y, 5, "#050505")).join("") + txt(24, 22, "62 anos · tamoxifeno há 3 anos · assintomática")),
    "Mulher de 62 anos em uso de tamoxifeno, assintomática: endométrio espessado com pequenos cistos “subendometriais”. Conduta mais adequada:",
    ["Histerectomia", "Biópsia de rotina obrigatória", "Achado esperado do tamoxifeno — investigar se houver sangramento", "Suspender o tamoxifeno", "RM obrigatória"],
    2,
    ["Não.", "Não há rastreamento de rotina em assintomática.", "Correta.", "Decisão oncológica, não pelo ultrassom.", "Não."],
    "", "ACOG; semana 3 (pós-menopausa)");

  q(B, "gine", TG, setor(UT + ENDO + circ(280, 82, 34, "#4a4a4a") + seta(370, 40, 306, 64)),
    "Nódulo (seta) que se projeta para fora do útero, com menos da metade do volume dentro do miométrio, sem pedículo. Classificação FIGO:",
    ["4", "5", "6", "7", "8"],
    2,
    ["Intramural.", "≥ 50% intramural.", "Correta (subseroso com < 50% intramural).", "Pediculado.", "Cervical/outros."],
    "", "FIGO — Munro 2011/2018", P22);

  q(B, "obst", TO, setor(`<path d="M40 50 Q210 30 380 50 L380 90 Q210 72 40 90Z" fill="#9a9a9a"/><path d="M330 92 Q320 160 300 220" stroke="#e0362c" stroke-width="4" fill="none"/><path d="M336 92 Q330 160 312 222" stroke="#2f6fdb" stroke-width="4" fill="none"/><path d="M300 220 Q270 240 240 250" stroke="#d0d0d0" stroke-width="10" fill="none"/>` + seta(200, 160, 290, 180) + txt(24, 270, "o cordão insere-se nas membranas, a 6 cm da borda placentária")),
    "O cordão umbilical insere-se nas membranas, longe da borda placentária, e os vasos percorrem as membranas sem proteção até a placenta (seta). Diagnóstico e risco:",
    ["Inserção central — sem risco", "Inserção velamentosa — risco de vasa prévia e RCF", "Placenta prévia", "Nó verdadeiro", "Artéria umbilical única"],
    1,
    ["Não.", "Correta — avaliar o OI por via transvaginal com color.", "Não.", "Não.", "Não."],
    "", "SMFM — vasa prévia");

  q(B, "obst", TO, setor(CRANIO + FOICE + elip(270, 112, 30, 16, "#050505") + `<path d="M246 106 Q275 92 300 110 Q275 120 246 106Z" fill="#cfcfcf"/>` + circ(272, 108, 6, "#050505") + seta(360, 50, 280, 102) + txt(24, 22, "20 semanas · morfológico sem outros achados") + txt(24, 270, "rastreamento de 1º trimestre de baixo risco")),
    "Morfológico de 20 semanas com pequeno cisto de 4 mm no plexo coroide (seta), sem outros achados e rastreamento de 1º trimestre de baixo risco. Conduta:",
    ["Amniocentese", "Achado em geral benigno e transitório — sem investigação genética adicional", "RM fetal", "Repetir semanalmente", "Diagnóstico de T18"],
    1,
    ["Não, se isolado.", "Correta.", "Desnecessária.", "Não.", "Associação com T18 só com outros achados."],
    "Gabarito de 2019: 'maioria benigna'.", "SMFM Consult #57 (2021)", P19);

  q(B, "obst", TO, setor(TORAX + `<path d="M180 60 L320 100 L300 200 L170 190Z" fill="#8a8a8a"/>` + elip(205, 110, 22, 18, "#0a0a0a") + elip(275, 132, 46, 44, "#0a0a0a") + elip(212, 160, 20, 22, "#0a0a0a") + elip(258, 182, 18, 10, "#0a0a0a") + `<line x1="236" y1="150" x2="290" y2="176" stroke="#d6d6d6" stroke-width="3"/>` + seta(380, 60, 300, 120) + txt(24, 22, "4 câmaras · cardiomegalia")),
    "Corte de 4 câmaras com cardiomegalia: átrio direito muito aumentado (seta) e valva tricúspide deslocada em direção ao ápice, com regurgitação importante. Diagnóstico:",
    ["DSAV", "Anomalia de Ebstein", "Hipoplasia do coração esquerdo", "Transposição", "Normal"],
    1,
    ["Defeito central.", "Correta (associação clássica com lítio).", "VE pequeno.", "4C normal.", "Não."],
    "", "ISUOG — heart (2023)");

  q(B, "obst", TO, setor(`<path d="M40 60 L200 60 Q220 90 180 110 L60 110 Q30 90 40 60Z" fill="#050505"/>` + UT.replace('cy="140"', 'cy="170"') + `<path d="M120 172 Q200 156 300 172 Q200 186 120 172Z" fill="#9a9a9a"/>` + circ(110, 128, 22, "#050505", `stroke="#e6e6e6" stroke-width="3"`) + `<path d="M88 150 Q110 156 132 150" stroke="#6f6f6f" stroke-width="2"/>` + seta(60, 230, 104, 152) + txt(24, 270, "cesárea anterior · β-hCG positivo · 7 semanas")),
    "Paciente com cesárea anterior, 7 semanas: saco gestacional no istmo anterior, sobre a cicatriz, com miométrio muito fino entre o saco e a bexiga; cavidade e canal cervical vazios. Diagnóstico:",
    ["Gestação tópica normal baixa", "Gestação em cicatriz de cesárea", "Abortamento em curso", "Gestação cervical", "Mola"],
    1,
    ["A cavidade está vazia.", "Correta — risco de rotura e de acretismo.", "Saco com fluxo e vitalidade, fixo.", "Saco dentro do canal cervical.", "Não."],
    "", "Literatura de ectópica (semana 8)");

  q(B, "mama", TM, linear(MAMA + elip(210, 120, 46, 26, "#3a3a3a") + `<path d="M190 112 Q210 98 230 112" stroke="#f2f2f2" stroke-width="7" fill="none"/><rect x="186" y="118" width="48" height="100" fill="#080808" opacity=".85"/>` + seta(330, 60, 240, 108) + txt(24, 270, "72 anos · calcificação em pipoca, estável há 10 anos")),
    "Mulher de 72 anos: nódulo com calcificação grosseira e sombra (seta), que na mamografia é uma calcificação em “pipoca” estável há 10 anos. Categoria:",
    ["BI-RADS 2 (fibroadenoma involuído)", "BI-RADS 4C", "BI-RADS 5", "BI-RADS 0", "BI-RADS 6"],
    0,
    ["Correta.", "Não.", "Não.", "Já há correlação.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(B, "fis", TD, preto(`<rect x="20" y="40" width="185" height="220" fill="#3a3a3a"/><rect x="215" y="40" width="185" height="220" fill="#3a3a3a"/>` + circ(112, 140, 52, "#2a2a2a") + pontos(70, 100, 84, 80, 30, 1.8, "#8a8a8a") + circ(307, 140, 52, "#000") + num(112, 230, 1) + num(307, 230, 2) + txt(24, 30, "mesmo cisto, dois ajustes")),
    "O mesmo cisto mamário: na imagem 1, ecos falsos no interior; na imagem 2, conteúdo anecoico e margens mais nítidas após ligar um recurso do equipamento. Que recurso é esse?",
    ["Aumento do ganho", "Imagem harmônica tecidual", "Doppler colorido", "Aumento da profundidade", "Redução da frequência"],
    1,
    ["Pioraria.", "Correta — reduz ruído e artefatos em cistos (2019).", "Não.", "Não.", "Pioraria a resolução."],
    "Gabarito de 2019.", "Kremkau — imagem harmônica", P19);

  q(B, "obst", TO, setor(`<path d="M120 160 Q120 80 210 70 Q300 80 300 160" stroke="#e6e6e6" stroke-width="7" fill="none"/><path d="M110 150 Q160 120 214 128" stroke="#e6e6e6" stroke-width="7" fill="none"/><path d="M300 150 Q250 116 196 124" stroke="#e6e6e6" stroke-width="7" fill="none"/><path d="M120 160 Q210 220 300 160" stroke="#cfcfcf" stroke-width="5" fill="none"/><ellipse cx="210" cy="150" rx="110" ry="80" fill="none" stroke="#6a6a6a" stroke-width="10" opacity=".6"/>` + seta(360, 40, 270, 108) + txt(24, 270, "ausência de BCF · 36 semanas")),
    "Gestante de 36 semanas sem movimentos há 5 dias; ausência de BCF confirmada. Os ossos do crânio estão cavalgados (seta) e há halo de edema no couro cabeludo. Esses sinais são:",
    ["Robert e Spalding", "Spalding (cavalgamento ósseo) e Deuel (halo no couro cabeludo)", "Limão e banana", "Lambda e T", "Normais no termo"],
    1,
    ["Robert é gás nos vasos.", "Correta.", "Espinha bífida.", "Gemelar.", "Não."],
    "", "Callen — óbito fetal");

  /* ---------- roteiros (CONTEUDO) ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  C(A, "10 min", `<h3>Revisão com imagens — 18/04</h3><p>Revise as revisões pendentes e faça as 10 imagens do dia.</p><table><tr><th>Imagem</th><th>Chave</th></tr>
<tr><td>Cavidade única em banana</td><td>unicorno (+ rim)</td></tr><tr><td>Ovários com muitos folículos na adolescente</td><td>polifolicular fisiológico</td></tr>
<tr><td>Saco com BCF no canal cervical</td><td>gestação cervical</td></tr><tr><td>Massa sem coração com fluxo reverso</td><td>TRAP</td></tr>
<tr><td>Suprarrenal deitada + anidrâmnio</td><td>agenesia renal</td></tr><tr><td>Rins grandes ecogênicos sem cistos + oligo</td><td>policística recessiva</td></tr>
<tr><td>Sem calota no 1º trimestre</td><td>acrania/exencefalia</td></tr><tr><td>Ductos dilatados sem massa</td><td>ectasia ductal</td></tr>
<tr><td>Sombra suja × limpa</td><td>gás × cálcio</td></tr><tr><td>DV onda a reversa na RCF</td><td>parto após corticoide</td></tr></table>`);
  C(B, "10 min", `<h3>Revisão com imagens — 02/05</h3><table><tr><th>Imagem</th><th>Chave</th></tr>
<tr><td>Ovários enormes com cistos + ascite na FIV</td><td>hiperestímulo</td></tr><tr><td>Endométrio com cistos no tamoxifeno</td><td>esperado; investigar se sangrar</td></tr>
<tr><td>Subseroso com &lt; 50% intramural</td><td>FIGO 6</td></tr><tr><td>Cordão nas membranas</td><td>inserção velamentosa</td></tr>
<tr><td>Cisto de plexo coroide isolado</td><td>benigno</td></tr><tr><td>AD gigante, tricúspide baixa</td><td>Ebstein</td></tr>
<tr><td>Saco no istmo anterior sobre a cicatriz</td><td>gestação em cicatriz</td></tr><tr><td>Calcificação em pipoca estável</td><td>fibroadenoma involuído (2)</td></tr>
<tr><td>Cisto limpo após ajuste</td><td>harmônica</td></tr><tr><td>Ossos do crânio cavalgados</td><td>Spalding</td></tr></table>`);
})();
