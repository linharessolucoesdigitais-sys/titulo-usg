/* Título USG — questões com imagem, lote 6 (20): dias "Revisão leve" 12 e 13/05/2027. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, CRANIO, FOICE, TORAX, ABD, espectro, umb, g, P18, P19, P22 } = U;
  const q = U.lote("im6-");
  const A = "2027-05-12", B = "2027-05-13";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";

  /* ===== 12/05 ===== */
  q(A, "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + anel(210, 140, 70, 52, 9, 5) + circ(220, 136, 34, "#050505") + cal(186, 136, 254, 136, "20 mm") + txt(24, 22, "28 anos · 13º dia do ciclo")),
    "Mulher de 28 anos no 13º dia do ciclo: folículo anecoico de 20 mm, de paredes finas, no ovário. Interpretação e O-RADS:",
    ["Cisto neoplásico — O-RADS 4", "Folículo dominante pré-ovulatório — fisiológico (O-RADS 1)", "Endometrioma — O-RADS 2", "Cisto hemorrágico — O-RADS 3", "Hidrossalpinge"],
    1,
    ["Não.", "Correta (folículo ≤ 3 cm na menacme).", "Vidro fosco.", "Rendado/coágulo.", "Tubular."],
    "", "O-RADS US 2022");

  q(A, "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + circ(210, 140, 30, "#5a5a5a", `stroke="#a8a8a8" stroke-width="7"`) + `<circle cx="210" cy="140" r="38" fill="none" stroke="#e0362c" stroke-width="6" stroke-dasharray="14 6"/>` + txt(24, 22, "26 anos · 22º dia do ciclo · 2,6 cm")),
    "Mulher de 26 anos no 22º dia do ciclo: estrutura de 2,6 cm no ovário, parede espessa e crenada, conteúdo hipoecoico e fluxo periférico intenso. Interpretação:",
    ["Tumor ovariano sólido", "Corpo lúteo — fisiológico (O-RADS 1)", "Gestação ectópica", "Abscesso", "Endometrioma"],
    1,
    ["Não.", "Correta.", "Ficaria fora do ovário.", "Sem febre.", "Pouco fluxo."],
    "", "O-RADS US 2022");

  q(A, "gine", TG, setor(`<path d="M80 140 Q140 90 210 120 Q280 150 340 110" stroke="#4a4a4a" stroke-width="38" fill="none"/><path d="M80 140 Q140 90 210 120 Q280 150 340 110" stroke="#2a2a2a" stroke-width="20" fill="none"/>` + [[110, 118], [150, 106], [190, 112], [230, 128], [270, 136], [310, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#bdbdbd" stroke-width="3" stroke-dasharray="4 4"/>`).join("") + vasos([[120, 96], [200, 100], [280, 150], [320, 100]]) + seta(340, 230, 272, 150) + txt(24, 22, "febre · dor pélvica · corte transverso da tuba")),
    "Febre e dor pélvica: tuba com parede espessada (> 5 mm), hiperêmica, e aspecto em “roda dentada” no corte transverso (seta). Diagnóstico:",
    ["Hidrossalpinge crônica", "Salpingite aguda (DIP)", "Endometriose tubária", "Ectópica tubária", "Normal"],
    1,
    ["Parede fina, septos incompletos, 'contas de rosário'.", "Correta.", "Não.", "Teria anel e β-hCG.", "Não."],
    "Roda dentada = inflamação aguda; contas de rosário = hidrossalpinge crônica.", "Literatura de DIP (semana 6)");

  q(A, "obst", TO, setor(ABD + `<path d="M170 110 Q210 90 250 116 Q246 150 210 156 Q176 150 170 110Z" fill="#e6e6e6"/>` + seta(340, 60, 252, 116) + txt(24, 22, "abdome fetal · 20 semanas · ecogenicidade igual à do osso")),
    "Morfológico de 20 semanas: área intestinal com ecogenicidade semelhante à do osso (seta), sem dilatação. Investigação indicada:",
    ["Nada", "CMV, fibrose cística, aneuploidia (conforme risco) e seguimento do crescimento", "Cirurgia neonatal programada", "Interrupção", "Só repetir no termo"],
    1,
    ["É marcador e pode indicar doenças.", "Correta (intestino hiperecogênico).", "Não.", "Não.", "Investigar já."],
    "", "Agathokleous 2013; ISUOG — infecção (2020)");

  q(A, "obst", TO, setor(elip(210, 140, 74, 54, "#6a6a6a", `stroke="#cfcfcf" stroke-width="2"`) + elip(214, 140, 20, 7, "#050505") + cal(214, 133, 214, 147, "DAP 5 mm") + txt(24, 22, "rim fetal · transverso · 22 semanas · sem outros achados")),
    "Feto de 22 semanas com DAP da pelve renal de 5 mm, sem dilatação calicial, ureter normal, LA normal. Pelo UTD:",
    ["Normal — sem seguimento", "UTD A1 (baixo risco) — reavaliar no 3º trimestre", "UTD A2–3 — investigação urgente", "Válvula de uretra", "Agenesia"],
    1,
    ["≥ 4 mm antes de 28 sem não é normal.", "Correta (4 a < 7 mm).", "Seria ≥ 7 mm ou com outros achados.", "Não.", "Não."],
    "", "UTD — Nguyen 2014");

  q(A, "obst", TO, setor(CRANIO + FOICE + `<rect x="105" y="128" width="26" height="24" fill="#080808"/><path d="M250 94 Q300 82 326 112 Q300 126 255 118Z" fill="#080808"/><path d="M262 100 Q290 94 310 108 Q290 112 266 110Z" fill="#d6d6d6"/>` + cal(276, 90, 284, 122, "11 mm") + txt(24, 22, "21 semanas · plano transventricular")),
    "Átrio do ventrículo lateral de 11 mm com 21 semanas, sem outros achados. Interpretação e conduta:",
    ["Normal", "Ventriculomegalia leve — neurossonografia, investigar infecções e aneuploidia, seguimento", "Hidrocefalia grave — interrupção", "Megacisterna", "Holoprosencefalia"],
    1,
    ["Normal < 10 mm.", "Correta.", "Grave seria > 15 mm.", "Fossa posterior.", "Não."],
    "", "ISUOG — CNS (2020)", P19);

  q(A, "obst", TO, setor(`<circle cx="160" cy="130" r="22" fill="#2f6fdb"/><circle cx="215" cy="122" r="17" fill="#e0362c"/><circle cx="262" cy="116" r="11" fill="#2f6fdb"/><circle cx="215" cy="180" r="12" fill="none" stroke="#e6e6e6" stroke-width="4"/><path d="M165 140 Q190 175 205 168" stroke="#2f6fdb" stroke-width="9" fill="none"/><path d="M222 132 Q232 160 210 172" stroke="#e0362c" stroke-width="8" fill="none"/><path d="M222 136 Q260 190 214 204 Q180 206 170 196" stroke="#e0362c" stroke-width="5" fill="none"/>` + seta(100, 240, 172, 200) + txt(24, 22, "3VT · color · 21 semanas") + txt(206, 186, "T", "middle")),
    "No corte de 3 vasos e traqueia, um vaso fino sai do arco aórtico e passa por trás da traqueia em direção ao braço direito (seta). Achado e significado:",
    ["Arco à direita com anel vascular", "Artéria subclávia direita aberrante — marcador menor de T21 (RV ≈ 3,9)", "Coarctação", "Veia cava superior esquerda persistente", "Normal"],
    1,
    ["O arco continua à esquerda.", "Correta.", "Não.", "Seria um 4º vaso à esquerda.", "Não."],
    "", "Agathokleous 2013; ISUOG — heart (2023)");

  q(A, "mama", TM, linear(MAMA + `<path d="M170 96 Q200 86 236 100 Q250 130 230 150 Q200 160 176 146 Q160 120 170 96Z" fill="#222"/>` + pontos(180, 104, 50, 40, 12, 1.8, "#ffffff") + seta(330, 60, 244, 110) + txt(24, 270, "mamografia: calcificações finas pleomórficas")),
    "Massa hipoecoica irregular com múltiplos focos ecogênicos puntiformes no interior (seta), correspondentes a calcificações finas pleomórficas na mamografia. Conduta:",
    ["BI-RADS 3 — controle", "Biópsia (BI-RADS 4C/5) — carcinoma com componente intraductal provável", "BI-RADS 2", "Aspiração", "Nada"],
    1,
    ["Não.", "Correta.", "Não.", "Sólido.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(A, "fis", TD, setor(`<rect x="40" y="40" width="340" height="210" fill="#4c4c4c"/><ellipse cx="200" cy="80" rx="46" ry="22" fill="#2a2a2a" opacity=".55"/><path d="M392 210 l-12 -6 l0 12z" fill="#ffd400"/>` + txt(24, 22, "lesão superficial borrada · marcador do foco em 18 cm") + seta(330, 140, 252, 86)),
    "Lesão superficial (seta) aparece borrada; o marcador de foco está na parte profunda da imagem. O ajuste correto é:",
    ["Aumentar o ganho", "Posicionar a zona focal na profundidade da lesão", "Reduzir a frequência", "Usar Doppler", "Aumentar a profundidade"],
    1,
    ["Não melhora a nitidez lateral.", "Correta (melhora a resolução lateral).", "Piora.", "Não.", "Não."],
    "", "Kremkau — resolução lateral", P22);

  q(A, "obst", TD, espectro(umb(-18), { rotulo: "umbilical do doador · STFF · 21 semanas" }),
    "STFF com 21 semanas: doador com MBV de 1,5 cm e bexiga não vista; a artéria umbilical do doador mostra o traçado da imagem. Estágio de Quintero:",
    ["I", "II", "III", "IV", "V"],
    2,
    ["Bexiga ainda visível.", "Sem Doppler crítico.", "Correta (Doppler crítico: diástole reversa).", "Hidropsia.", "Óbito."],
    "", "Quintero 1999");

  /* ===== 13/05 ===== */
  q(B, "gine", TG, setor(`<ellipse cx="200" cy="140" rx="150" ry="90" fill="#6f6f6f"/>` + ENDO + circ(180, 130, 20, "#4a4a4a") + circ(260, 180, 26, "#4a4a4a") + circ(330, 70, 24, "#4a4a4a") + `<line x1="316" y1="90" x2="300" y2="102" stroke="#4a4a4a" stroke-width="6"/>` + num(150, 104, 1) + num(290, 220, 2) + num(370, 50, 3) + txt(24, 22, "infertilidade · 33 anos")),
    "Mulher de 33 anos com infertilidade e três miomas: 1 (deformando a cavidade, < 50% intramural), 2 (intramural sem contato com o endométrio) e 3 (subseroso pediculado). Qual mais impacta a fertilidade?",
    ["1 — submucoso (FIGO 1)", "2 — intramural (FIGO 4)", "3 — subseroso (FIGO 7)", "Todos igualmente", "Nenhum"],
    0,
    ["Correta.", "Impacto menor/discutível.", "Sem impacto relevante.", "Não.", "Não."],
    "", "FIGO; literatura de infertilidade");

  q(B, "gine", TG, setor(UT.replace('cy="140"', 'cy="100"').replace('ry="72"', 'ry="52"') + elip(170, 200, 50, 36, "#7a7a7a") + circ(170, 200, 22, "#5a5a5a") + elip(250, 200, 50, 36, "#7a7a7a") + circ(250, 200, 22, "#5a5a5a") + seta(350, 250, 290, 210) + txt(24, 22, "ovários unidos atrás do útero · imóveis")),
    "Ovários com endometriomas, unidos entre si atrás do útero e imóveis à pressão (“kissing ovaries”, seta). O achado indica:",
    ["Normalidade", "Endometriose com aderências pélvicas importantes (alta chance de doença profunda)", "SOP", "Torção bilateral", "Gestação"],
    1,
    ["Não.", "Correta — avaliar sliding sign e nódulos (IDEA).", "Não.", "Não.", "Não."],
    "", "IDEA — Guerriero 2016");

  q(B, "gine", TG, setor(elip(210, 140, 160, 110, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + cal(50, 140, 370, 140, "12 cm") + txt(24, 22, "30 anos · unilocular, anecoico, liso · color score 1")),
    "Mulher de 30 anos: cisto unilocular anecoico de paredes lisas medindo 12 cm, sem componente sólido. O-RADS:",
    ["1", "2", "3", "4", "5"],
    2,
    ["Folículo ≤ 3 cm.", "Cisto simples ≤ 10 cm.", "Correta (cisto ≥ 10 cm).", "Não.", "Não."],
    "", "O-RADS US 2022");

  q(B, "obst", TO, preto(`<rect x="20" y="40" width="185" height="200" fill="#1e1e1e"/><rect x="215" y="40" width="185" height="200" fill="#1e1e1e"/>` + txt(30, 64, "Feto A") + txt(30, 96, "PFE 1.820 g (P45)") + txt(225, 64, "Feto B") + txt(225, 96, "PFE 1.300 g (P4)") + txt(30, 270, "dicoriônica · 32 semanas")),
    "Gemelar dicoriônica de 32 semanas: PFE 1.820 g (feto A) e 1.300 g (feto B). Discordância e conduta:",
    ["≈ 10% — normal", "≈ 29% — discordância significativa; vigilância em centro de medicina fetal", "≈ 50% — parto imediato", "Não se calcula em DC", "≈ 5%"],
    1,
    ["Não.", "Correta: (1.820 − 1.300)/1.820 ≈ 29% (≥ 25%).", "Não.", "Calcula-se.", "Não."],
    "", "ISUOG — twin");

  q(B, "obst", TO, setor(CRANIO + FOICE + `<path d="M90 100 Q210 70 330 100 Q300 128 210 128 Q120 128 90 100Z" fill="#050505"/><path d="M90 180 Q210 210 330 180 Q300 152 210 152 Q120 152 90 180Z" fill="#050505"/><rect x="198" y="128" width="24" height="24" fill="#050505"/>` + txt(24, 22, "26 semanas · 4º ventrículo e cisterna normais")),
    "Feto de 26 semanas com ventrículos laterais e 3º ventrículo muito dilatados, 4º ventrículo e fossa posterior normais. Hipótese:",
    ["Dandy-Walker", "Hidrocefalia por estenose do aqueduto de Sylvius", "Holoprosencefalia", "Espinha bífida", "Megacisterna"],
    1,
    ["Fossa posterior alterada.", "Correta (obstrução entre 3º e 4º ventrículos).", "Ventrículo único.", "Cisterna obliterada.", "Não."],
    "", "ISUOG — CNS (2020)");

  q(B, "obst", TO, setor(CRANIO + `<line x1="52" y1="140" x2="160" y2="140" stroke="#bdbdbd" stroke-width="2"/><rect x="104" y="128" width="24" height="24" fill="#080808"/>` + circ(252, 108, 24, "#9a9a9a") + circ(252, 172, 24, "#9a9a9a") + `<path d="M286 96 Q320 140 286 184 Q300 140 286 96Z" fill="#050505"/><path d="M368 120 Q392 140 368 160" stroke="#6a6a6a" stroke-width="16" fill="none"/>` + cal(366, 140, 390, 140, "7 mm") + txt(24, 22, "19 semanas · transcerebelar · prega nucal")),
    "Morfológico de 19 semanas: prega nucal de 7 mm no plano transcerebelar. Interpretação:",
    ["Normal", "Prega nucal aumentada (≥ 6 mm) — marcador de T21 (RV ≈ 3,8)", "Higroma", "Encefalocele", "Erro de plano obrigatório"],
    1,
    ["< 6 mm é normal.", "Correta.", "Não é septado/grande.", "Sem defeito ósseo.", "Plano correto."],
    "Imagem com medida no limite caiu em 2018.", "Agathokleous 2013", P18);

  q(B, "obst", TO, setor(`<circle cx="210" cy="120" r="80" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/>` + circ(210, 192, 10, "#e6e6e6") + elip(150, 140, 22, 30, "#5a5a5a") + `<path d="M240 120 L290 120" stroke="#3a3a3a" stroke-width="2"/>` + elip(210, 240, 34, 18, "#7a7a7a", `stroke="#bdbdbd" stroke-width="2"`) + seta(330, 70, 276, 128) + seta(330, 250, 248, 240) + txt(24, 22, "loja renal direita vazia · rim na pelve")),
    "Loja renal direita vazia (seta superior), mas há um rim de aspecto normal na pelve fetal, junto à bexiga (seta inferior). Diagnóstico:",
    ["Agenesia renal direita", "Ectopia renal (rim pélvico)", "Displasia multicística", "Teratoma", "Duplicação"],
    1,
    ["O rim existe, só fora do lugar.", "Correta — procurar sempre o rim na pelve antes de dizer agenesia.", "Cistos.", "Não.", "Não."],
    "", "Callen — rins fetais");

  q(B, "mama", TM, linear(MAMA + `<path d="M170 100 Q210 86 250 100 Q262 122 246 140 Q210 150 174 140 Q160 120 170 100Z" fill="#262626"/><path d="M246 104 Q262 112 258 130" stroke="#8a8a8a" stroke-width="6" fill="none" opacity=".7"/>` + seta(330, 60, 256, 112) + txt(24, 270, "oval, paralela; margem indistinta num trecho")),
    "Massa oval e paralela, mas com um trecho de margem indistinta (seta), em mulher de 52 anos. Categoria:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 (biópsia)", "BI-RADS 6", "BI-RADS 0"],
    2,
    ["Não.", "Um descritor suspeito exclui o 3.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(B, "fis", TD, setor(`<path d="M40 150 Q210 130 380 150" stroke="#060606" stroke-width="30" fill="none"/><path d="M40 150 Q210 130 380 150" stroke="#e0362c" stroke-width="64" fill="none" opacity=".75"/>` + seta(300, 60, 250, 112) + txt(24, 22, "cor transbordando além das paredes do vaso")),
    "A cor ultrapassa as paredes do vaso e “vaza” para os tecidos vizinhos (seta). O ajuste a fazer é:",
    ["Aumentar o ganho de cor", "Reduzir o ganho de cor (blooming)", "Reduzir a escala", "Aumentar o filtro de parede ao máximo", "Usar modo M"],
    1,
    ["Piora.", "Correta.", "Pioraria o vazamento.", "Perderia fluxos lentos.", "Não."],
    "", "Kremkau — Doppler");

  q(B, "obst", TO, setor(`<rect x="60" y="40" width="300" height="30" fill="#9a9a9a"/><ellipse cx="135" cy="160" rx="78" ry="84" fill="#060606"/><ellipse cx="285" cy="160" rx="78" ry="84" fill="#060606"/><path d="M190 70 L230 70 L214 116 L214 240 L206 240 L206 116Z" fill="#9a9a9a"/>` + elip(135, 170, 40, 30, "#5a5a5a") + `<path d="M260 160 Q285 130 310 160 Q300 180 270 180Z" fill="#6a6a6a"/><path d="M262 150 Q285 136 306 150" stroke="#e6e6e6" stroke-width="4" fill="none"/>` + num(135, 230, "A") + num(285, 230, "B") + txt(24, 270, "dicoriônica · 26 semanas · feto B sem BCF")),
    "Gemelar dicoriônica de 26 semanas: óbito do feto B; feto A vivo e bem. Conduta mais adequada:",
    ["Parto imediato", "Conduta expectante com vigilância do feto A (risco ao sobrevivente bem menor que na monocoriônica)", "Interromper a gestação", "Cordocentese no feto A", "Laser"],
    1,
    ["Prematuridade sem benefício.", "Correta.", "Não.", "Não indicada.", "Só em MC."],
    "", "ISUOG — twin; Hillman 2011");

  /* ---------- roteiros (CONTEUDO) ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const tab = (titulo, linhas) => `<h3>${titulo}</h3><p>Reta final: revisões pendentes e 10 imagens. Sem estudar conteúdo novo.</p><table><tr><th>Imagem</th><th>Chave</th></tr>${linhas.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;
  C(A, "10 min", tab("Revisão leve com imagens — 12/05", [["Folículo de 20 mm", "O-RADS 1"], ["Parede crenada com anel de fogo", "corpo lúteo"], ["Tuba espessa em roda dentada", "salpingite aguda"], ["Intestino como osso", "CMV, FC, aneuploidia"], ["DAP 5 mm antes de 28 sem", "UTD A1"], ["Átrio 11 mm", "ventriculomegalia leve"], ["Vaso atrás da traqueia", "ASDA"], ["Focos ecogênicos em massa", "biópsia"], ["Lesão borrada", "foco na lesão"], ["Doador com diástole reversa", "Quintero III"]]));
  C(B, "10 min", tab("Revisão leve com imagens — 13/05", [["Mioma que deforma a cavidade", "o que mais pesa na fertilidade"], ["Ovários unidos atrás do útero", "endometriose com aderências"], ["Cisto simples de 12 cm", "O-RADS 3"], ["Discordância ≥ 25%", "centro de medicina fetal"], ["Laterais e 3º dilatados, 4º normal", "estenose de aqueduto"], ["Prega nucal ≥ 6 mm", "marcador"], ["Loja renal vazia", "procurar rim pélvico"], ["Trecho indistinto da margem", "BI-RADS 4"], ["Cor vazando", "↓ ganho de cor"], ["Óbito de um gêmeo DC", "conduta expectante"]]));
})();
