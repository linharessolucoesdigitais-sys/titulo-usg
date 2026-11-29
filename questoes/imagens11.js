/* Título USG — questões com imagem, lote 11 (30 EXTRAS ligadas aos temas). Esquemas próprios. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, modoM, espectro, umb, g } = U;
  const q0 = U.lote("im11-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const CORACAO = `<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/>`;

  /* ===================== FÍSICA ===================== */
  q("2026-12-02", "fis", TD, preto(`<rect x="20" y="30" width="180" height="230" fill="#262626"/><rect x="220" y="30" width="180" height="230" fill="#262626"/>` + circ(110, 145, 50, "#4a4a4a", `stroke="#cfcfcf" stroke-width="3"`) + [0, 1, 2, 3].map(k => circ(310 + k * 3, 145, 50, "#4a4a4a", `stroke="#cfcfcf" stroke-width="3" opacity=".35"`)).join("") + `<line x1="110" y1="100" x2="110" y2="190" stroke="#cfcfcf" stroke-width="4"/>` + [0, 1, 2, 3].map(k => `<line x1="${310 + k * 4}" y1="100" x2="${310 + k * 4}" y2="190" stroke="#cfcfcf" stroke-width="4" opacity=".35"/>`).join("") + txt(26, 22, "1 · persistência baixa") + txt(226, 22, "2 · persistência alta") + txt(26, 274, "coração fetal (septo nítido)") + txt(226, 274, "mesmo coração (borrado)")),
    "Coração fetal: em 1, o septo aparece nítido; em 2, borrado e 'arrastado', sem mudança de transdutor, foco ou ganho. O controle alterado foi:",
    ["Faixa dinâmica", "Persistência (média temporal de quadros) — alta borra estruturas que se movem rápido", "Frequência", "TGC", "Harmônica"],
    1,
    ["Muda tons de cinza, não o borrão de movimento.", "Correta — usar persistência baixa no coração.", "Não.", "Não.", "Não."],
    "Persistência alta suaviza ruído em estruturas paradas.", "Kremkau — processamento");

  q("2026-12-05", "fis", TD, espectro(t => umb(30)(t), { lim: 100, espelho: false, rotulo: "volume de amostra grande no cordão" }).replace("</svg>", `<path d="M40 190 ${Array.from({ length: 114 }, (_, i) => `L${40 + i * 3} ${190 + 5 * Math.sin(i / 3)}`).join(" ")} L380 150 L40 150Z" fill="#e6e6e6" opacity=".7"/>` + txt(44, 252, "abaixo da linha: fluxo contínuo") + "</svg>"),
    "Doppler do cordão com volume de amostra grande: acima da linha de base, ondas pulsáteis; abaixo, uma faixa contínua em sentido oposto. Explicação:",
    ["Fluxo reverso patológico na artéria umbilical", "A amostra englobou artéria (pulsátil) e veia umbilical (contínua, sentido oposto) — normal", "Aliasing", "Espelho por ganho alto", "Arritmia"],
    1,
    ["A diástole da artéria está positiva.", "Correta — achado esperado; a veia não deve pulsar após o 1º trimestre.", "Sem dobra.", "O espelho seria simétrico.", "Ritmo regular."],
    "Pulsação venosa umbilical no 2º/3º trimestre é sinal de descompensação.", "ISUOG — Doppler (2021)");

  q("2026-12-04", "fis", TD, preto(`<rect x="20" y="30" width="180" height="230" fill="#111"/><rect x="220" y="30" width="180" height="230" fill="#111"/>` + `<rect x="34" y="60" width="64" height="20" fill="#ffd400"/><rect x="120" y="60" width="64" height="20" fill="#7fd3ff"/>` + txt(36, 54, "transmite") + txt(122, 54, "recebe") + `<path d="M40 200 Q110 120 180 200" stroke="#e6e6e6" stroke-width="40" fill="none" opacity=".9"/>` + `<rect x="250" y="60" width="120" height="20" fill="#ffd400"/>` + `<path d="M234 200 L250 120 L270 190 L290 120 L310 190 L330 120 L350 190 L370 120 L386 200Z" fill="#e6e6e6"/>` + txt(26, 22, "1 · Doppler contínuo") + txt(226, 22, "2 · Doppler pulsado") + txt(26, 274, "velocidade 4,5 m/s registrada") + txt(226, 274, "dobra acima de 2 m/s")),
    "Jato de alta velocidade: no Doppler contínuo (1) o pico é registrado sem dobra; no pulsado (2), há aliasing. Qual é a limitação do Doppler contínuo?",
    ["Não mede velocidades altas", "Não tem resolução de profundidade (ambiguidade de local) — capta tudo ao longo do feixe", "Sempre tem aliasing", "Não tem som", "Só funciona em veias"],
    1,
    ["É o contrário.", "Correta — dois cristais, um emite e outro recebe continuamente.", "Não tem limite de Nyquist.", "Não.", "Não."],
    "", "Kremkau — Doppler contínuo × pulsado");

  /* ===================== GINECOLOGIA ===================== */
  q("2026-12-22", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + circ(210, 140, 56, "#8f8f8f", `stroke="#bdbdbd" stroke-width="1.5"`) + [[170, 104], [252, 120], [186, 186]].map(([x, y]) => circ(x, y, 3.5, "#ffffff")).join("") + seta(330, 60, 256, 116) + txt(24, 22, "31 anos · dismenorreia · cisto de 5 cm")),
    "Cisto unilocular com ecos finos homogêneos (vidro fosco) e pequenos focos ecogênicos puntiformes na parede (seta), sem papilas nem fluxo. Esses focos:",
    ["São papilas — O-RADS 4", "Sugerem endometrioma (depósitos na parede) e não devem ser confundidos com componente sólido", "Indicam dermoide", "Indicam cisto hemorrágico agudo", "Exigem biópsia"],
    1,
    ["Papila tem ≥ 3 mm de altura e costuma ter fluxo.", "Correta.", "Dermoide tem gordura/sombra.", "Hemorrágico: padrão reticular/coágulo.", "Não."],
    "", "Literatura de endometrioma; O-RADS 2022");

  q("2027-01-06", "gine", TG, setor(elip(260, 150, 70, 60, "#7a7a7a") + anel(260, 150, 54, 44, 10, 6, "#1a1a1a") + `<path d="M150 150 m-24 0 a24 24 0 1 0 48 0 a24 24 0 1 0 -48 0" fill="#3a3a3a"/>` + `<path d="M132 150 a18 18 0 0 1 36 0 a12 12 0 0 1 -24 0 a6 6 0 0 1 12 0" stroke="#e0362c" stroke-width="4" fill="none"/><path d="M138 158 a14 14 0 0 0 28 -4" stroke="#2f6fdb" stroke-width="4" fill="none"/>` + seta(80, 70, 138, 132) + txt(24, 22, "15 anos · dor súbita · ovário de 9 cm")),
    "Adolescente com dor súbita: ovário aumentado com folículos periféricos e, junto a ele, uma massa redonda em 'alvo', com vasos em espiral ao color (seta). Esse sinal:",
    ["Afasta torção, pois há fluxo", "É o sinal do redemoinho (whirlpool) — pedículo torcido, muito específico de torção", "Indica apendicite", "Indica cisto hemorrágico", "Indica gravidez ectópica"],
    1,
    ["Presença de fluxo não exclui torção.", "Correta — conduta cirúrgica de urgência (detorção).", "Não.", "Não.", "Não."],
    "", "Rumack; ACR — dor pélvica aguda");

  q("2026-12-09", "gine", TG, setor(`<ellipse cx="150" cy="110" rx="90" ry="56" fill="#6f6f6f"/><path d="M80 110 Q150 98 220 110" stroke="#c4c4c4" stroke-width="5" fill="none"/>` + `<path d="M220 100 L300 120 L300 170 L220 150Z" fill="#6f6f6f"/>` + circ(300, 196, 46, "#4a4a4a") + `<line x1="232" y1="128" x2="292" y2="146" stroke="#c4c4c4" stroke-width="3"/>` + seta(370, 250, 330, 222) + txt(24, 22, "sagital · colo uterino")),
    "Nódulo sólido hipoecoico com sombras em leque, originado no colo uterino (seta), deslocando o canal cervical. Pela classificação FIGO dos miomas:",
    ["FIGO 0", "FIGO 8 (cervical/outros locais)", "FIGO 6", "FIGO 2-5", "Não se classifica"],
    1,
    ["Intracavitário pediculado.", "Correta — também inclui os parasitas.", "Subseroso < 50%.", "Transmural.", "Classifica-se sim."],
    "", "FIGO 2011/2018");

  q("2027-01-06", "gine", TG, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#9a9a9a"/>` + [[150, 140], [190, 136], [230, 142], [262, 140]].map(([x, y]) => `<path d="M${x - 8} ${y} L${x + 8} ${y}" stroke="#ffffff" stroke-width="5"/><path d="M${x - 6} ${y + 4} L${x - 12} ${y + 60} L${x + 12} ${y + 60} L${x + 6} ${y + 4}Z" fill="#bdbdbd" opacity=".35"/>`).join("") + seta(330, 60, 266, 134) + txt(24, 22, "7º dia após parto vaginal · sem febre")),
    "Sete dias após parto vaginal, sem febre e com lóquios normais: focos ecogênicos lineares na cavidade com sombra 'suja' (gás) (seta). Interpretação:",
    ["Endometrite — antibiótico obrigatório", "Pode ser normal no puerpério (até cerca de 3 semanas); endometrite é diagnóstico clínico", "Restos ovulares — curetagem", "Perfuração uterina", "DIU"],
    1,
    ["Gás isolado sem clínica não basta.", "Correta.", "Restos: massa ecogênica com fluxo.", "Não.", "Não."],
    "", "Rumack — puerpério");

  q("2026-12-18", "gine", TG, setor(UT + `<path d="M90 142 Q160 100 230 108 Q280 120 300 142 Q260 180 200 184 Q130 176 90 142Z" fill="#a8a8a8"/>` + `<path d="M210 182 Q230 200 228 214 Q200 210 190 186Z" fill="#a8a8a8"/>` + cal(210, 140, 210, 214, "") + txt(220, 236, "invasão > 50% da espessura") + txt(24, 22, "carcinoma de endométrio confirmado · estadiamento")),
    "Carcinoma de endométrio confirmado em biópsia: a lesão ultrapassa a metade da espessura do miométrio, sem atingir a serosa ou o colo. No estadiamento FIGO, isso corresponde a:",
    ["IA", "IB", "II", "IIIA", "IV"],
    1,
    ["< 50% do miométrio.", "Correta — invasão ≥ 50% (tumores não agressivos).", "Invasão do estroma cervical.", "Serosa/anexos.", "Bexiga/reto/metástases."],
    "O ultrassom especializado e a RM estimam a invasão antes da cirurgia.", "FIGO — endométrio");

  q("2026-12-21", "gine", TG, setor(UT + ENDO + `<path d="M300 200 Q340 210 330 236 Q300 244 280 226Z" fill="#050505"/>` + elip(120, 220, 40, 26, "#7a7a7a") + circ(128, 220, 12, "#7a7a7a", `stroke="#cfcfcf" stroke-width="2" stroke-dasharray="3 3"`) + seta(380, 160, 322, 210) + txt(24, 22, "15º dia do ciclo · assintomática")),
    "Mulher assintomática no 15º dia do ciclo: folículo dominante colapsado no ovário e pequena quantidade de líquido anecoico no fundo de saco (seta). Interpretação:",
    ["Hemoperitônio — cirurgia", "Achado fisiológico (ovulação recente)", "Ascite neoplásica", "DIP", "Gestação ectópica"],
    1,
    ["Volume pequeno, anecoico e sem clínica.", "Correta.", "Não.", "Sem clínica.", "Sem atraso menstrual/β-hCG."],
    "", "Rumack — ciclo ovariano");

  q("2027-01-08", "gine", TG, setor(UT + `<path d="M85 142 Q200 132 315 142 Q200 152 85 142Z" fill="#c4c4c4"/><path d="M90 142 L310 142" stroke="#f2f2f2" stroke-width="1.5"/>` + cal(200, 136, 200, 148, "") + txt(208, 128, "5 mm") + txt(24, 22, "FIV · dia do disparo (hCG)")),
    "Monitorização para FIV: no dia do disparo, endométrio trilaminar de 5 mm. Sobre esse achado:",
    ["Ideal para transferência", "Endométrio fino (< 7 mm) associa-se a menor taxa de gestação", "Indica hiperplasia", "Indica pólipo", "Contraindica a FIV definitivamente"],
    1,
    ["Não.", "Correta — avaliar causa (sinéquias, baixa resposta) e estratégias.", "Seria espesso.", "Não.", "Não."],
    "", "Literatura de reprodução assistida");

  q("2027-01-09", "gine", TG, setor(UT + ENDO + `<line x1="150" y1="142" x2="270" y2="142" stroke="#9a9a9a" stroke-width="4"/>` + circ(150, 142, 6, "#f2f2f2") + circ(270, 142, 6, "#f2f2f2") + `<path d="M144 148 L130 266 L170 266 L156 148Z" fill="#000" opacity=".6"/><path d="M264 148 L250 266 L290 266 L276 148Z" fill="#000" opacity=".6"/>` + txt(24, 22, "SIU de levonorgestrel")),
    "DIU hormonal (levonorgestrel): a haste aparece pouco ecogênica e os pontos mais visíveis são as extremidades, com sombras acústicas. Isso significa:",
    ["DIU fragmentado", "Aspecto habitual do SIU-LNG — localiza-se pela sombra e pelos braços; o 3D coronal ajuda", "DIU fora da cavidade", "Calcificações endometriais", "Perfuração"],
    1,
    ["Não.", "Correta — o DIU de cobre é que é muito ecogênico ao longo da haste.", "Está na cavidade.", "Não.", "Não."],
    "", "Rumack — DIU");

  q("2026-12-07", "gine", TG, preto(`<path d="M210 6 L22 266 A290 290 0 0 0 398 266 Z" fill="#1e1e1e"/>` + `<path d="M60 130 Q120 100 180 130 Q240 100 300 130 Q350 110 380 140" stroke="#7a7a7a" stroke-width="30" fill="none"/>` + pontos(60, 110, 320, 40, 30, 3, "#cfcfcf") + `<path d="M80 150 L60 266 M200 150 L190 266 M330 150 L340 266" stroke="#000" stroke-width="40" opacity=".6"/>` + txt(24, 22, "via abdominal · útero não identificado")),
    "Ultrassom pélvico por via abdominal: só se veem alças intestinais com gás e sombras; útero e ovários não são identificados. O que falta?",
    ["Aumentar a frequência", "Bexiga cheia (janela acústica) — ou fazer por via transvaginal", "Doppler colorido", "Jejum de 12 horas", "Decúbito lateral"],
    1,
    ["Pioraria a penetração.", "Correta — a bexiga afasta as alças e dá janela.", "Não.", "Não.", "Não."],
    "", "Rumack — técnica pélvica");

  /* ===================== OBSTETRÍCIA ===================== */
  q("2027-01-19", "obst", TO, setor(UT + circ(210, 142, 46, "#050505", `stroke="#d6d6d6" stroke-width="4"`) + circ(196, 142, 18, "none", `stroke="#f2f2f2" stroke-width="3"`) + elip(236, 150, 10, 5, "#bdbdbd") + cal(178, 142, 214, 142, "9 mm") + txt(24, 22, "7 semanas · embrião de 5 mm com BCF")),
    "Gestação de 7 semanas com embrião de 5 mm e BCF presente, mas vesícula vitelínica de 9 mm (calibradores). Interpretação:",
    ["Normal", "Achado suspeito (vesícula > 7 mm) — associado a pior prognóstico; repetir o exame", "Falha confirmada", "Gemelar", "Mola"],
    1,
    ["Habitualmente ≤ 6 mm.", "Correta — não é critério definitivo de falha.", "Há BCF.", "Não.", "Não."],
    "Achados suspeitos (SRU): vesícula aumentada, bradicardia, hematoma grande, âmnio vazio.", "Doubilet — NEJM 2013");

  q("2027-01-19", "obst", TO, setor(UT + circ(210, 120, 34, "#050505", `stroke="#d6d6d6" stroke-width="4"`) + elip(210, 128, 14, 6, "#cfcfcf") + modoM(true).replace(/L(\d+) (\d+)/g, (m, x, y) => `L${x} ${y}`) + txt(250, 176, "FC 78 bpm") + txt(24, 22, "6+5 semanas · CCN 7 mm")),
    "Embrião de 6+5 semanas com frequência cardíaca de 78 bpm no modo M. Interpretação:",
    ["Normal para a idade", "Bradicardia embrionária — achado suspeito de pior prognóstico; repetir em 7–10 dias", "Falha confirmada", "Taquicardia", "Bloqueio AV fetal — corticoide"],
    1,
    ["Espera-se ≥ 100–110 bpm nessa fase.", "Correta.", "Há atividade cardíaca.", "Não.", "Não."],
    "", "Doubilet — NEJM 2013");

  q("2027-01-22", "obst", TO, espectro(t => t < .45 ? 60 * Math.sin(t / .45 * Math.PI) : -95 * Math.pow(Math.sin((t - .45) / .55 * Math.PI), .6), { lim: 120, rotulo: "Doppler pulsado na valva tricúspide · 12+3 semanas" }),
    "Feto de 12+3 semanas: o Doppler na valva tricúspide mostra jato reverso de cerca de 95 cm/s durante mais da metade da sístole. Interpretação:",
    ["Normal", "Regurgitação tricúspide — marcador de trissomia 21 e de cardiopatia; recalcula o risco", "Aliasing", "Estenose pulmonar isolada", "Bloqueio AV"],
    1,
    ["Não.", "Correta — critério: ≥ metade da sístole e > 60 cm/s.", "Não.", "Não.", "Não."],
    "Técnica FMF: ângulo < 30° com o septo, amostra 2–3 mm.", "FMF — 11–13+6 semanas");

  q("2027-01-26", "obst", TO, preto(CRANIO + FOICE + `<path d="M120 100 Q210 70 300 100 Q300 124 210 118 Q120 124 120 100Z" fill="#050505"/>` + elip(200, 102, 30, 10, "#e6e6e6") + `<path d="M120 180 Q210 210 300 180" stroke="#050505" stroke-width="14" fill="none"/>` + seta(340, 40, 232, 98) + txt(18, 22, "axial · 30 semanas · ventrículo dilatado")),
    "Feto de 30 semanas: ventrículo lateral dilatado com material ecogênico no seu interior, aderido ao plexo (seta), e parede ventricular ecogênica. Diagnóstico:",
    ["Cisto do plexo coroide", "Hemorragia intraventricular fetal", "Holoprosencefalia", "Cisto aracnoide", "Normal"],
    1,
    ["Anecoico e no 2º trimestre.", "Correta — investigar trombocitopenia aloimune, trauma, infecções.", "Ventrículo único.", "Extra-axial.", "Não."],
    "", "ISUOG — SNC");

  q("2027-01-26", "obst", TO, preto(CRANIO + `<path d="M150 160 Q210 150 270 160 L272 240 Q210 250 148 240Z" fill="#050505"/>` + elip(178, 180, 26, 20, "#7a7a7a") + elip(242, 180, 26, 20, "#7a7a7a") + `<path d="M196 178 Q210 168 224 178 L224 210 Q210 216 196 210Z" fill="#9a9a9a"/>` + elip(210, 228, 18, 10, "#050505", `stroke="#bdbdbd" stroke-width="1.5"`) + seta(330, 260, 226, 230) + txt(18, 22, "transcerebelar · 22 semanas · cisterna magna 6 mm")),
    "Plano transcerebelar com 22 semanas: vérmis de tamanho normal, discretamente rodado para cima, cisterna magna de tamanho normal e cisto infravermiano comunicando com o 4º ventrículo (seta). Diagnóstico mais provável:",
    ["Dandy-Walker", "Cisto da bolsa de Blake", "Megacisterna magna", "Hipoplasia vermiana", "Encefalocele"],
    1,
    ["Vérmis hipoplásico e fossa posterior aumentada.", "Correta — em geral bom prognóstico isoladamente.", "Cisterna > 10 mm com vérmis normal.", "Vérmis pequeno.", "Defeito ósseo."],
    "", "ISUOG — SNC (2021)");

  q("2027-01-27", "obst", TO, preto(CORACAO + `<line x1="210" y1="40" x2="210" y2="130" stroke="#cfcfcf" stroke-width="5"/><line x1="210" y1="152" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/>` + `<path d="M180 141 L240 141" stroke="#e0362c" stroke-width="10"/>` + elip(250, 120, 20, 14, "#050505", `stroke="#cfcfcf" stroke-width="2"`) + seta(330, 60, 238, 136) + txt(18, 22, "5 câmaras · color · 24 semanas") + txt(18, 270, "Ao = aorta saindo do VE")),
    "Corte de 5 câmaras com color: fluxo cruzando o septo interventricular logo abaixo da valva aórtica (seta). Diagnóstico:",
    ["Comunicação interatrial", "Comunicação interventricular perimembranosa", "Canal AV total", "Normal", "Ventrículo único"],
    1,
    ["Fica no septo atrial.", "Correta — avaliar associação com cardiopatias conotruncais e aneuploidias.", "Defeito central nos dois septos.", "Não.", "Não."],
    "CIV pequenas muitas vezes fecham espontaneamente.", "ISUOG — coração (2023)");

  q("2027-01-27", "obst", TO, preto(`<circle cx="210" cy="150" r="110" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/>` + circ(210, 250, 12, "#e6e6e6") + circ(210, 140, 12, "#050505", `stroke="#f2f2f2" stroke-width="2"`) + `<path d="M150 110 Q170 170 210 176 Q250 170 270 110" stroke="#2f6fdb" stroke-width="12" fill="none"/>` + txt(212, 132, "T") + seta(340, 60, 262, 118) + txt(18, 22, "3 vasos e traqueia · color")),
    "Corte dos 3 vasos e traqueia: os arcos ductal e aórtico formam um 'U' que envolve a traqueia (T), com o arco aórtico passando à direita dela (seta). Diagnóstico:",
    ["Normal", "Arco aórtico à direita com canal à esquerda — anel vascular", "Coarctação", "Transposição", "ARSA"],
    1,
    ["No normal, os dois arcos formam um 'V' à esquerda da traqueia.", "Correta — avaliar 22q11 e compressão traqueal após o nascimento.", "Istmo fino.", "Vasos paralelos.", "Vaso fino retrotraqueal."],
    "", "ISUOG — coração (2023)");

  q("2027-01-28", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="150" ry="100" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/>` + circ(140, 130, 36, "#2a2a2a", `stroke="#cfcfcf" stroke-width="3"`) + circ(280, 130, 36, "#2a2a2a", `stroke="#cfcfcf" stroke-width="3"`) + circ(140, 116, 16, "none", `stroke="#cfcfcf" stroke-width="2"`) + circ(280, 116, 16, "#e6e6e6") + seta(360, 40, 292, 108) + txt(18, 22, "órbitas · axial · 26 semanas")),
    "Corte axial das órbitas com 26 semanas: cristalino direito normal (anel fino com centro anecoico) e esquerdo totalmente ecogênico (seta). Diagnóstico:",
    ["Normal", "Catarata congênita", "Microftalmia", "Hipertelorismo", "Dacriocistocele"],
    1,
    ["Cristalino normal é anecoico com borda fina.", "Correta — investigar infecções (rubéola), genéticas e metabólicas.", "Órbita pequena.", "Distância interorbitária aumentada.", "Cisto medial inferior."],
    "", "Callen — face fetal");

  q("2027-01-29", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="160" ry="100" fill="#4f4f4f"/>` + elip(130, 120, 50, 26, "#6a6a6a") + `<path d="M260 100 L330 104 M262 112 L330 116" stroke="#2a2a2a" stroke-width="7"/>` + elip(300, 150, 40, 20, "#4f4f4f", `stroke="#6a6a6a" stroke-width="1" stroke-dasharray="3 3"`) + num(130, 82, 1) + seta(380, 60, 334, 106) + txt(18, 22, "coronal posterior · 22 semanas") + txt(18, 270, "loja renal esquerda vazia")),
    "Corte coronal: rim direito normal (1); na loja renal esquerda não há rim, e a adrenal aparece alongada e paralela ao psoas (seta). Esse sinal e o próximo passo:",
    ["Hiperplasia adrenal — dosar 17-OH", "Adrenal 'deitada' — rim ausente da loja; procurar rim ectópico (pelve) antes de concluir agenesia", "Neuroblastoma", "Sequestro pulmonar", "Normal"],
    1,
    ["Não.", "Correta — usar Doppler da aorta para ver artérias renais.", "Massa, não glândula alongada.", "Supradiafragmático em geral.", "Não."],
    "", "Callen — rins fetais");

  q("2027-02-02", "obst", TO, preto(`<rect x="40" y="30" width="350" height="220" fill="#0e0e0e" stroke="#333"/>` + [0.2, 0.5, 0.8].map((k, i) => `<path d="M50 ${230 - k * 60} Q220 ${160 - k * 90} 380 ${110 - k * 80}" stroke="#7fd3ff" stroke-width="1.5" fill="none" ${i === 1 ? "" : 'stroke-dasharray="4 4"'}/>`).join("") + [[120, 196], [190, 170], [260, 160], [330, 156]].map(([x, y]) => circ(x, y, 5, "#ffd400")).join("") + txt(342, 136, "P50") + txt(342, 98, "P97") + txt(342, 176, "P3") + txt(48, 24, "circunferência abdominal × idade gestacional") + txt(48, 266, "Doppler umbilical e ACM normais · 36 semanas")),
    "Gestação de 36 semanas: a circunferência abdominal caiu e cruzou abaixo do P3 (pontos amarelos), com Doppler normal. Pelo consenso Delphi, esta é:",
    ["Feto PIG constitucional — sem seguimento", "Restrição de crescimento tardia (CA ou PFE < P3 basta, mesmo com Doppler normal)", "Erro de datação", "Normal", "RCF precoce"],
    1,
    ["PIG não exclui RCF quando < P3.", "Correta — critério isolado para RCF tardia (≥ 32 semanas).", "Datação feita no 1º trimestre.", "Não.", "Após 32 semanas = tardia."],
    "Queda de > 2 quartis também é critério contributivo.", "Gordijn et al. — Delphi (UOG 2016)");

  q("2027-02-19", "obst", TO, setor(`<path d="M40 100 Q210 70 380 100 L380 150 Q210 120 40 150Z" fill="#9a9a9a"/>` + `<path d="M210 132 Q230 180 200 220 Q180 250 220 266" stroke="#bdbdbd" stroke-width="14" fill="none"/>` + `<line x1="120" y1="10" x2="206" y2="128" stroke="#f2f2f2" stroke-width="2.5"/>` + num(110, 26, 1) + txt(24, 270, "cordocentese · 26 semanas")),
    "Cordocentese guiada: a agulha (1) é dirigida a um ponto específico do cordão. Qual é o local preferido e por quê?",
    ["Alça livre — mais fácil", "Inserção placentária do cordão — segmento fixo, menor mobilidade", "Inserção abdominal fetal — menor risco", "Qualquer ponto, às cegas", "Veia intra-hepática nunca é usada"],
    1,
    ["Móvel; maior chance de falha.", "Correta — alternativa: veia umbilical intra-hepática.", "Mais dor fetal e bradicardia.", "Nunca às cegas.", "É uma alternativa."],
    "Risco de perda maior que o da amniocentese.", "ISUOG — procedimentos (2016)");

  q("2027-02-20", "obst", TO, preto(CORACAO + `<path d="M210 50 L328 150 L210 240 L92 150Z" fill="none" stroke="#111" stroke-width="5"/>` + `<line x1="210" y1="40" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/><line x1="80" y1="150" x2="340" y2="150" stroke="#cfcfcf" stroke-width="3"/>` + seta(370, 200, 300, 186) + txt(18, 22, "4 câmaras · 26 semanas · faixa hipoecoica de 1,5 mm") + txt(18, 270, "sem hidropsia · demais achados normais")),
    "Faixa hipoecoica de 1,5 mm ao redor dos ventrículos, sem acúmulo nos átrios, em feto sem outros achados (seta). Interpretação:",
    ["Derrame pericárdico — investigar hidropsia", "Pseudoderrame (camada miocárdica) — normal até cerca de 2 mm", "Cardiomiopatia", "Rabdomioma", "Pericardite viral"],
    1,
    ["Derrame verdadeiro > 2 mm, ou chegando aos átrios.", "Correta.", "Não.", "Não.", "Não."],
    "", "Callen — coração fetal");

  /* ===================== MAMA ===================== */
  q("2027-03-01", "mama", TM, linear(MAMA + elip(220, 132, 34, 22, "#4a4a4a", `stroke="#cfcfcf" stroke-width="1.5"`) + `<rect x="188" y="156" width="64" height="20" fill="#bdbdbd" opacity=".25"/>` + seta(340, 60, 250, 120) + txt(24, 270, "44 anos · achado isolado em rastreamento")),
    "Achado único em rastreamento: lesão oval, circunscrita, com ecos internos homogêneos de baixa amplitude, sem fluxo, sem componente sólido (seta). Categoria mais adequada:",
    ["BI-RADS 2", "BI-RADS 3 (cisto complicado isolado) — controle em 6 meses ou aspiração", "BI-RADS 4C", "BI-RADS 5", "BI-RADS 0"],
    1,
    ["Seria 2 se múltiplos e bilaterais.", "Correta.", "Não.", "Não.", "O ultrassom já caracteriza."],
    "", "ACR BI-RADS 2013; Berg");

  q("2027-03-04", "mama", TM, linear(MAMA + `<path d="M160 110 Q200 80 250 100 Q280 130 250 160 Q200 176 170 150 Q150 130 160 110Z" fill="#3a3a3a" stroke="#e0362c" stroke-width="5"/>` + [[182,120],[200,136],[226,118],[240,146],[214,154],[192,146],[250,124],[230,134],[206,112],[184,134]].map(([x, y]) => circ(x, y, 3, "#9a9a9a")).join("") + seta(340, 60, 262, 108) + txt(24, 270, "lactante · febre · mama dolorosa e eritematosa")),
    "Lactante com febre e mama dolorosa: coleção irregular com debris e borda hiperêmica ao color (seta). Conduta:",
    ["Suspender a amamentação definitivamente", "Abscesso — aspiração/drenagem guiada por ultrassom + antibiótico; a amamentação pode continuar", "Biópsia por suspeita de carcinoma", "Só compressa", "Mastectomia"],
    1,
    ["Não é necessário.", "Correta.", "Só se não evoluir como esperado.", "Coleção precisa de drenagem.", "Não."],
    "Persistência após tratamento → biópsia (carcinoma inflamatório).", "Stavros — mastite e abscesso");

  q("2027-02-24", "mama", TM, linear(`<rect x="18" y="12" width="384" height="16" fill="#cfcfcf"/>` + `<rect x="18" y="28" width="384" height="80" fill="#5a5a5a"/>` + Array.from({ length: 10 }, (_, k) => `<path d="M${30 + k * 38} 34 L${30 + k * 38} 100" stroke="#bdbdbd" stroke-width="2"/>`).join("") + `<path d="M18 60 L402 60 M18 84 L402 84" stroke="#bdbdbd" stroke-width="2"/>` + `<rect x="18" y="108" width="384" height="166" fill="#7a7a7a"/>` + cal(60, 12, 60, 28, "5 mm") + txt(24, 270, "mama aumentada e endurecida")),
    "Pele de 5 mm e subcutâneo com rede de linhas ecogênicas (aspecto em 'paralelepípedo'). Como se descreve e o que considerar?",
    ["Normal", "Achados associados: espessamento cutâneo e edema — mastite, carcinoma inflamatório, insuficiência cardíaca, pós-radioterapia", "Linfonodo", "Calcificações", "Implante rompido"],
    1,
    ["Pele normal ≤ 2–3 mm.", "Correta — o contexto clínico decide.", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS 2013 — achados associados");

  q("2027-02-22", "mama", TM, linear(AXILA + `<path d="M120 60 Q210 40 300 70 Q320 130 280 170 Q210 190 140 160 Q100 110 120 60Z" fill="#9a9a9a"/>` + `<path d="M150 80 Q200 110 260 90 M160 130 Q210 150 270 130" stroke="#5a5a5a" stroke-width="3" fill="none"/>` + txt(24, 270, "axila direita · 'nódulo' que aumenta na menstruação")),
    "Abaulamento axilar que aumenta no período pré-menstrual: tecido de mesma ecotextura do parênquima mamário, sem massa, no subcutâneo da axila. Diagnóstico:",
    ["Linfonodo metastático", "Tecido mamário acessório (axilar) — BI-RADS 1/2", "Lipoma", "Hidradenite", "Cisto sebáceo"],
    1,
    ["Teria córtex e hilo.", "Correta — pode ter as mesmas doenças da mama.", "Isoecoico à gordura, encapsulado.", "Pele/folículos.", "Na derme."],
    "", "Stavros — anatomia");

  q("2027-03-10", "mama", TM, linear(MAMA + `<line x1="214" y1="120" x2="232" y2="122" stroke="#ffffff" stroke-width="4"/>` + elip(222, 122, 24, 14, "none", `stroke="#9a9a9a" stroke-width="1.5" stroke-dasharray="3 3"`) + seta(330, 60, 232, 118) + txt(24, 270, "após biópsia de carcinoma · antes da quimioterapia neoadjuvante")),
    "Após core biopsy de carcinoma que fará quimioterapia neoadjuvante, foi colocado um marcador metálico (seta, foco ecogênico linear). Para que serve?",
    ["Tratamento local", "Localizar o leito tumoral se houver resposta completa à quimioterapia", "Reduzir sangramento", "Substituir a mamografia", "Marcar linfonodo sentinela"],
    1,
    ["Não.", "Correta — guia a cirurgia (agulhamento/semente).", "Não.", "Não.", "Linfonodos podem ser marcados, mas não é o caso."],
    "", "ACR — procedimentos guiados");

  q("2027-02-25", "mama", TM, linear(MAMA + `<path d="M170 110 Q200 80 240 96 Q270 112 256 146 Q240 170 204 166 Q176 150 170 110Z" fill="#2a2a2a"/>` + `<path d="M166 108 L150 96M246 92 L258 76M262 150 L278 162" stroke="#2a2a2a" stroke-width="3"/>` + txt(24, 270, "carcinoma comprovado em biópsia · avaliação antes da cirurgia")),
    "Paciente com carcinoma já comprovado por biópsia, examinada para planejamento antes do tratamento definitivo. Categoria BI-RADS do laudo:",
    ["4C", "6", "5", "0", "3"],
    1,
    ["Já há diagnóstico histológico.", "Correta — malignidade conhecida, comprovada por biópsia.", "5 é para lesão suspeita ainda sem biópsia.", "Não.", "Não."],
    "", "ACR BI-RADS 2013");
})();
