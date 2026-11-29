/* Título USG — questões com imagem, lote 7 (30 EXTRAS): ligadas ao resumo do tema (dia original), fora da sessão do dia;
   entram em simulados, treinos e "Treino com imagens". */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, CRANIO, FOICE, TORAX, ABD, espectro, g, P18, P19, P22 } = U;
  const q0 = U.lote("im7-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";

  /* ===== física (semana 1) ===== */
  q("2026-12-01", "fis", TD, preto(`<rect x="20" y="120" width="30" height="40" fill="#7a7a7a"/><path d="M50 120 L200 128 L380 90 L380 190 L200 152 L50 160Z" fill="#2f6fdb" opacity=".35"/><path d="M50 120 L200 128 L200 152 L50 160Z" fill="#2f6fdb" opacity=".35"/>` + num(120, 140, 1) + num(300, 140, 2) + txt(24, 30, "feixe de transdutor não focalizado") + txt(190, 176, "foco natural")),
    "No feixe ultrassônico não focalizado, as regiões 1 (até o foco natural, feixe paralelo) e 2 (após o foco, feixe divergente) são chamadas, respectivamente:",
    ["Fraunhofer e Fresnel", "Fresnel (campo próximo) e Fraunhofer (campo distante)", "Zona focal e zona morta", "Lobo lateral e lobo principal", "Elevação e azimute"],
    1,
    ["Invertido.", "Correta — a resolução lateral é melhor no foco e piora na zona divergente.", "Não.", "Não.", "Não."],
    "", "Kremkau — feixe");

  q("2026-12-02", "fis", TD, setor(`<g opacity=".35">${UT + ENDO}</g>` + txt(24, 22, "toda a imagem muito escura, inclusive estruturas superficiais")),
    "A imagem inteira está escura, inclusive os tecidos superficiais, com o TGC alinhado. O primeiro ajuste é:",
    ["Reduzir o ganho", "Aumentar o ganho geral (ou a potência, respeitando ALARA)", "Usar Doppler", "Aumentar a frequência", "Ligar o modo M"],
    1,
    ["Piora.", "Correta — prefira aumentar o ganho antes da potência (menor exposição).", "Não.", "Pioraria a penetração.", "Não."],
    "", "Kremkau — formação da imagem");

  q("2026-12-03", "fis", TD, preto(`<rect x="20" y="20" width="380" height="240" fill="#121212" stroke="#333"/>` + txt(40, 60, "Gestação de 9 semanas · Doppler pulsado no embrião") + `<text x="40" y="120" fill="#ffd400" font-size="26" font-weight="700">TIS 2,1   MI 1,3</text>` + txt(40, 170, "tempo de exposição: 4 minutos") + txt(40, 200, "objetivo: documentar BCF")),
    "Gestação de 9 semanas, Doppler pulsado sobre o embrião com TIS 2,1 por 4 minutos para documentar BCF. Conduta correta:",
    ["Manter: não há risco", "Preferir modo M para documentar BCF; se usar Doppler, IT ≤ 1 e o menor tempo possível (ALARA)", "Aumentar a potência", "Usar Doppler contínuo", "Ignorar os índices"],
    1,
    ["Viola ALARA.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG/AIUM — segurança");

  q("2026-12-04", "fis", TD, setor(`<path d="M60 200 L360 120" stroke="#e0362c" stroke-width="12"/><rect x="200" y="152" width="20" height="14" fill="none" stroke="#f2f2f2" stroke-width="2" transform="rotate(-15 210 159)"/><line x1="210" y1="40" x2="210" y2="240" stroke="#9aa4ae" stroke-dasharray="4 4"/><line x1="200" y1="180" x2="222" y2="138" stroke="#7fd3ff" stroke-width="2"/>` + txt(230, 120, "ângulo 72°") + txt(24, 22, "medida de velocidade")),
    "Para medir a velocidade de pico num vaso, o ângulo entre o feixe Doppler e o vaso está em 72° (com correção angular). Qual é o problema?",
    ["Nenhum, a correção resolve", "Acima de 60°, o erro na velocidade calculada fica grande — reduzir o ângulo (≤ 60°, ideal o menor possível)", "O ângulo deveria ser 90°", "Os índices dependem do ângulo", "Deveria usar modo M"],
    1,
    ["Não.", "Correta (cosseno muda muito perto de 90°).", "Sem desvio a 90°.", "IP/IR independem do ângulo.", "Não."],
    "", "Kremkau — equação Doppler");

  q("2026-12-05", "fis", TD, setor(elip(210, 140, 96, 74, "#7a7a7a") + circ(210, 140, 36, "#5a5a5a") + txt(24, 22, "ovário · Doppler colorido · escala ±60 cm/s · sem cor no estroma")),
    "Estudo do estroma ovariano sem nenhum sinal de cor com escala de ±60 cm/s, em paciente sem suspeita de torção. Antes de concluir “sem fluxo”, deve-se:",
    ["Concluir ausência de fluxo", "Reduzir a escala (PRF) e o filtro, aumentar o ganho de cor até o limite do ruído ou usar power Doppler", "Aumentar a escala", "Aumentar o filtro", "Usar Doppler contínuo"],
    1,
    ["Ajustes inadequados escondem fluxo lento.", "Correta.", "Piora.", "Piora.", "Não."],
    "Color score 1 só vale com ajustes otimizados (IOTA).", "Kremkau — Doppler; IOTA");

  /* ===== ginecologia ===== */
  q("2026-12-09", "gine", TG, setor(UT + ENDO + circ(250, 110, 40, "#4a4a4a") + circ(244, 104, 16, "#050505") + circ(262, 122, 10, "#050505") + seta(340, 50, 280, 90) + txt(24, 22, "18 semanas de gestação · dor localizada")),
    "Gestante de 18 semanas com dor localizada sobre um mioma conhecido, que agora tem áreas císticas internas (seta). Hipótese mais provável:",
    ["Sarcoma", "Degeneração do mioma (vermelha/cística) na gestação", "Descolamento", "Endometrioma", "Gestação ectópica"],
    1,
    ["Improvável.", "Correta — tratamento clínico (analgesia).", "Não.", "Não.", "Não."],
    "", "Literatura de miomas (semana 2)");

  q("2026-12-09", "gine", TG, setor(UT + ENDO + `<path d="M220 80 Q260 60 290 90" stroke="#f2f2f2" stroke-width="10" fill="none"/><rect x="220" y="92" width="70" height="170" fill="#050505" opacity=".85"/>` + seta(340, 40, 286, 82) + txt(24, 270, "72 anos · achado em exame de rotina")),
    "Mulher de 72 anos: nódulo uterino com borda densamente ecogênica e sombra acústica intensa (seta), estável. Interpretação:",
    ["Sarcoma", "Mioma calcificado (involução pós-menopausa)", "Corpo estranho", "Pólipo", "Adenomiose"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", "Literatura de miomas (semana 2)");

  q("2026-12-14", "gine", TG, setor(UT + `<path d="M85 142 Q200 116 315 142 Q200 168 85 142Z" fill="#e2e2e2"/>` + txt(24, 22, "30 anos · 24º dia do ciclo · endométrio 12 mm")),
    "Mulher de 30 anos no 24º dia do ciclo: endométrio de 12 mm, homogêneo e hiperecogênico, sem lesão focal. Interpretação:",
    ["Hiperplasia", "Endométrio secretor — normal", "Pólipo", "Carcinoma", "Endométrio proliferativo"],
    1,
    ["Não, na fase lútea isso é esperado.", "Correta.", "Não há lesão focal.", "Não.", "Trilaminar."],
    "", "IETA — Leone 2010");

  q("2026-12-21", "gine", TG, setor(elip(210, 140, 40, 26, "#8a8a8a") + cal(170, 140, 250, 140, "2,1 cm") + txt(24, 22, "66 anos · menopausa há 15 anos")),
    "Mulher de 66 anos: ovário de 2,1 cm, homogêneo, sem folículos e sem lesões. Interpretação:",
    ["Ovário anormal — investigar", "Ovário pós-menopausa normal (pequeno e sem folículos)", "Falência ovariana precoce", "Tumor sólido", "Agenesia"],
    1,
    ["Não.", "Correta.", "Não é precoce.", "Não.", "Ovário presente."],
    "", "Literatura do ovário normal (semana 4)");

  q("2026-12-23", "gine", TG, setor(elip(210, 140, 96, 70, "#050505", `stroke="#a0a0a0" stroke-width="3"`) + `<g stroke="#a0a0a0" stroke-width="3"><path d="M160 76 Q170 140 150 206"/><path d="M250 74 Q240 140 262 208"/><path d="M118 130 Q210 120 304 136"/></g>` + cal(114, 230, 306, 230, "8 cm") + txt(24, 22, "septos finos e lisos · color score 1")),
    "Massa multilocular de 8 cm com septos finos e lisos, sem componente sólido e sem fluxo. Pelas regras simples da IOTA:",
    ["Maligno (M4)", "Benigno (B4 e B5)", "Inconclusivo", "Maligno (M5)", "Fisiológico"],
    1,
    ["M4 exige sólido irregular ≥ 100 mm.", "Correta (multilocular liso < 100 mm e sem fluxo).", "Só regras B.", "Sem fluxo.", "Não."],
    "", "IOTA simple rules", P19);

  q("2026-12-26", "gine", TG, setor(elip(210, 140, 100, 76, "#3a3a3a", `stroke="#a8a8a8" stroke-width="2"`) + `<path d="M120 120 Q210 60 300 120 Z" fill="#a8a8a8"/><rect x="114" y="100" width="192" height="40" fill="#a8a8a8"/><path d="M112 140 L308 140" stroke="#e6e6e6" stroke-width="2"/><rect x="112" y="141" width="196" height="70" fill="#060606" opacity=".9"/>` + Array.from({ length: 10 }, (_, k) => `<line x1="${130 + k * 17}" y1="${160 + (k % 3) * 12}" x2="${142 + k * 17}" y2="${160 + (k % 3) * 12}" stroke="#d6d6d6" stroke-width="2"/>`).join("") + txt(24, 22, "27 anos · sem fluxo · nível gordura-líquido")),
    "Massa cística com nível horizontal — camada ecogênica (gordura/sebo) sobrenadando o líquido — e linhas ecogênicas finas (“cabelos”), sem fluxo. Diagnóstico:",
    ["Abscesso", "Teratoma cístico maduro (dermoide)", "Endometrioma", "Cistoadenoma mucinoso", "Hemorrágico"],
    1,
    ["Sem febre/parede espessa.", "Correta — O-RADS 2 se típico e < 10 cm.", "Vidro fosco homogêneo.", "Lóculos.", "Rendado."],
    "", "O-RADS US 2022", P22);

  q("2027-01-06", "gine", TG, setor(elip(150, 120, 60, 44, "#7a7a7a") + `<path d="M130 110 Q150 96 170 112 Q160 130 134 124Z" fill="#5a5a5a"/>` + `<path d="M40 190 Q210 160 380 200 L380 262 L40 262Z" fill="#141414"/>` + pontos(60, 200, 300, 50, 30, 4, "#5a5a5a") + txt(24, 22, "dor súbita após relação · β-hCG negativo") + txt(24, 270, "líquido livre com coágulos")),
    "Dor súbita após relação sexual, β-hCG negativo, hemodinamicamente estável: cisto ovariano colapsado e líquido livre com coágulos. Hipótese:",
    ["Gestação ectópica rota", "Cisto hemorrágico (corpo lúteo) roto com hemoperitônio", "Torção", "Apendicite", "Endometrioma roto"],
    1,
    ["β-hCG negativo.", "Correta — conduta conforme estabilidade.", "Ovário não aumentado.", "Não.", "Menos provável."],
    "", "Literatura de dor pélvica aguda (semana 6)");

  q("2027-01-07", "gine", TG, setor(elip(210, 150, 60, 44, "#7a7a7a") + `<g fill="none" stroke-width="10"><path d="M100 90 Q140 70 170 100 Q190 130 150 150" stroke="#2f6fdb"/><path d="M260 90 Q300 70 330 110 Q340 150 300 160" stroke="#e0362c"/><path d="M120 200 Q160 230 210 210" stroke="#2f6fdb"/></g>` + txt(24, 22, "dor pélvica crônica · veias periovarianas 8 mm · refluxo à Valsalva")),
    "Mulher com dor pélvica crônica que piora em pé: veias periovarianas tortuosas de 8 mm com refluxo à manobra de Valsalva. Hipótese:",
    ["Hidrossalpinge", "Síndrome de congestão pélvica (varizes pélvicas)", "Endometriose", "Cistos funcionais", "Normal"],
    1,
    ["Sem fluxo interno.", "Correta (veias > 5–6 mm com refluxo).", "Não.", "Não.", "Não."],
    "", "Literatura de dor crônica (semana 6)");

  q("2027-01-08", "gine", TG, setor(elip(140, 140, 56, 40, "#8a8a8a") + circ(126, 132, 6, "#060606") + circ(156, 146, 5, "#060606") + elip(290, 140, 56, 40, "#8a8a8a") + circ(282, 140, 6, "#060606") + txt(24, 22, "38 anos · 3º dia do ciclo · CFA total: 3")),
    "Mulher de 38 anos no 3º dia do ciclo: contagem total de folículos antrais (2–10 mm) de 3 nos dois ovários. Interpretação:",
    ["Reserva normal", "Baixa reserva ovariana — pior resposta à estimulação", "SOP", "Hiperestímulo", "Normal para a idade em qualquer caso"],
    1,
    ["CFA baixa (< 5–7).", "Correta.", "Teria ≥ 20 por ovário.", "Não.", "Não."],
    "Gabarito de 2022: CFA avalia reserva e prediz resposta.", "Literatura de infertilidade (semana 6)", P22);

  q("2027-01-09", "gine", TG, preto(`<path d="M110 40 Q210 20 310 40 Q370 120 310 232 Q210 250 110 232 Q50 120 110 40Z" fill="#6f6f6f"/><path d="M150 70 Q210 60 270 70 L232 180 Q210 196 188 180 Z" fill="#c4c4c4"/><path d="M210 170 L210 80 M160 80 L260 80" stroke="#f2f2f2" stroke-width="6" fill="none"/>` + txt(18, 22, "3D coronal · DIU de cobre") + txt(18, 262, "haste no corpo · braços abertos junto ao fundo")),
    "Reconstrução 3D: DIU com a haste no corpo uterino e os braços abertos junto ao fundo da cavidade, sem penetração no miométrio. Interpretação:",
    ["DIU deslocado", "DIU bem posicionado", "DIU encravado", "Perfuração", "Expulsão parcial"],
    1,
    ["Não.", "Correta.", "Braços no miométrio.", "Fora do útero.", "No colo."],
    "", "Literatura de DIU (semana 6)");

  q("2027-01-11", "gine", TG, setor(`<path d="M60 40 L300 40 Q320 100 250 130 L80 130 Q40 90 60 40Z" fill="#050505"/>` + `<path d="M110 176 Q150 140 220 150 Q270 160 290 170 Q270 190 220 196 Q150 206 110 176Z" fill="#6f6f6f"/><path d="M130 172 Q180 162 230 172" stroke="#d6d6d6" stroke-width="4" fill="none"/>` + cal(110, 216, 296, 216, "4,6 cm") + txt(24, 22, "menina de 7 anos · telarca e pubarca · crescimento acelerado") + txt(24, 270, "corpo > colo · eco endometrial presente")),
    "Menina de 7 anos com telarca, pubarca e aceleração do crescimento: útero de 4,6 cm, piriforme (corpo > colo), com eco endometrial; ovários com folículos > 4 mm. Interpretação:",
    ["Útero pré-puberal normal", "Útero com estímulo estrogênico — compatível com puberdade precoce (completar com idade óssea e dosagens)", "Agenesia", "Tumor uterino", "Telarca isolada"],
    1,
    ["Teria colo ≥ corpo e endométrio invisível.", "Correta.", "Não.", "Não.", "Na telarca isolada o útero é pré-puberal."],
    "", "Literatura de pelve pediátrica (semana 7)", P18);

  q("2027-01-13", "gine", TG, preto(`<path d="M110 40 Q210 30 310 40 Q370 120 310 232 Q210 250 110 232 Q50 120 110 40Z" fill="#6f6f6f"/><path d="M150 70 Q180 84 210 78 Q240 84 270 70 L232 180 Q210 196 188 180 Z" fill="#c4c4c4"/>` + cal(210, 66, 210, 78) + txt(220, 64, "6,8 mm") + txt(18, 22, "3D coronal") + txt(18, 262, "fundo externo convexo · ângulo > 90°")),
    "Reconstrução 3D coronal: fundo externo convexo e indentação interna de 6,8 mm com ângulo obtuso. Diagnóstico:",
    ["Útero arqueado", "Útero septado", "Útero bicorno", "Necessária RM", "Didelfo"],
    0,
    ["Correta (gabarito de 2022).", "Exigiria indentação ≥ 1 cm e ângulo < 90° (ASRM).", "Fundo externo é convexo.", "Não necessária.", "Não."],
    "", "ASRM 2021", P22);

  /* ===== obstetrícia ===== */
  q("2027-01-19", "obst", TO, setor(elip(210, 140, 150, 100, "#6a6a6a") + circ(210, 140, 56, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + circ(196, 124, 13, "none", `stroke="#e6e6e6" stroke-width="3"`) + cal(183, 124, 209, 124) + txt(214, 116, "8 mm") + txt(24, 22, "6 semanas · DMSG 14 mm · embrião ainda não visto")),
    "Gestação de 6 semanas com DMSG de 14 mm, sem embrião ainda e vesícula vitelina de 8 mm. Interpretação:",
    ["Normal", "Achado suspeito de mau prognóstico (vesícula > 7 mm) — repetir em 7–10 dias", "Falha definitiva", "Mola", "Ectópica"],
    1,
    ["Vesícula grande é sinal de alerta.", "Correta.", "Não preenche critério diagnóstico.", "Não.", "Saco intrauterino."],
    "", "SRU — Doubilet 2013");

  q("2027-01-22", "obst", TO, setor(`<path d="M80 200 Q80 110 150 80 Q200 64 240 86 Q280 110 270 150 L250 160" stroke="#d6d6d6" stroke-width="4" fill="#3a3a3a" transform="rotate(-25 170 140)"/><path d="M120 100 Q100 110 94 140" stroke="#e6e6e6" stroke-width="4" fill="none"/>` + txt(24, 22, "TN · 12+3 semanas · cabeça em hiperextensão")),
    "Medida da TN com o feto em hiperextensão do pescoço (imagem). O problema é:",
    ["Nenhum", "A hiperextensão aumenta a TN (e a flexão a reduz) — medir com a cabeça em posição neutra", "O feto deve estar fletido", "Medir só no plano coronal", "Usar Doppler"],
    1,
    ["Há erro.", "Correta.", "Flexão também erra.", "Sagital mediano.", "Não."],
    "Técnica da TN cobrada em 2019.", "ISUOG — 11–14 (2023)", P19);

  q("2027-01-26", "obst", TO, setor(CRANIO + FOICE + `<path d="M160 80 L190 140 L176 140 L150 84Z" fill="#050505"/><path d="M150 84 Q120 70 100 80" stroke="#bdbdbd" stroke-width="3" fill="none"/>` + `<path d="M120 120 Q200 110 250 124 Q200 132 120 128Z" fill="#050505"/>` + seta(60, 40, 152, 90) + txt(24, 270, "fenda revestida por córtex do ventrículo à superfície")),
    "Fenda preenchida por líquor que vai do ventrículo lateral até a superfície cerebral, revestida por córtex (seta). Diagnóstico:",
    ["Porencefalia", "Esquizencefalia", "Hidranencefalia", "Holoprosencefalia", "Cisto aracnoide"],
    1,
    ["Cavidade destrutiva sem revestimento cortical.", "Correta.", "Hemisférios substituídos.", "Ventrículo único.", "Extra-axial."],
    "Terminologia cobrada em 2019.", "ISUOG — CNS (2020)", P19);

  q("2027-01-27", "obst", TO, setor(TORAX + `<path d="M180 60 L320 100 L300 200 L170 190Z" fill="#8a8a8a"/>` + elip(210, 112, 30, 22, "#0a0a0a") + elip(292, 128, 12, 10, "#d6d6d6") + elip(214, 160, 26, 22, "#0a0a0a") + elip(270, 172, 14, 10, "#0a0a0a") + seta(380, 60, 300, 124) + txt(24, 22, "4 câmaras · 22 semanas")),
    "Corte de 4 câmaras: ventrículo esquerdo muito pequeno e ecogênico (seta), sem formar o ápice; átrio esquerdo pequeno. Diagnóstico:",
    ["DSAV", "Síndrome de hipoplasia do coração esquerdo", "Ebstein", "Transposição", "Normal"],
    1,
    ["Defeito central.", "Correta.", "AD gigante.", "4C normal.", "Não."],
    "", "ISUOG — heart (2023)");

  q("2027-01-28", "obst", TO, setor(`<path d="M80 210 Q90 110 170 90 Q200 84 222 96 L232 120 Q252 130 248 150 L232 156 Q222 168 210 170 Q200 172 196 186" stroke="#d6d6d6" stroke-width="4" fill="#3a3a3a"/>` + seta(320, 230, 208, 176) + txt(24, 22, "perfil mediano · 22 semanas · poli-hidrâmnio")),
    "Perfil mediano com mandíbula pequena e recuada (seta) e poli-hidrâmnio. Diagnóstico e associações:",
    ["Normal", "Micrognatia — T18, sequência de Pierre Robin; risco de via aérea ao nascer", "Fenda labial", "Macroglossia", "Holoprosencefalia"],
    1,
    ["Não.", "Correta.", "Coronal.", "Língua.", "Não."],
    "", "ISUOG — mid-trimester (2022)");

  q("2027-01-29", "obst", TO, setor(`<path d="M80 160 L170 140 L190 168 L300 150" stroke="#9a9a9a" stroke-width="10" fill="none" stroke-linecap="round"/>` + `<ellipse cx="210" cy="70" rx="90" ry="40" fill="none" stroke="#7a7a7a" stroke-width="3"/>` + seta(200, 230, 180, 166) + txt(24, 22, "fêmur curto e angulado · calota pouco ecogênica, deformável à pressão")),
    "Feto de 20 semanas: fêmur curto e angulado (fratura, seta), calota craniana hipoecoica que se deforma à pressão do transdutor. Diagnóstico:",
    ["Acondroplasia", "Osteogênese imperfeita tipo II", "Tanatofórica tipo II", "Camptomélica", "Normal"],
    1,
    ["Mineralização normal.", "Correta.", "Mineralização normal, trevo.", "Arqueamento sem fraturas múltiplas.", "Não."],
    "", "Callen — displasias esqueléticas");

  q("2027-02-01", "obst", TO, setor(`<path d="M100 150 L300 140" stroke="#f0f0f0" stroke-width="10" stroke-linecap="round"/><ellipse cx="320" cy="139" rx="16" ry="12" fill="#a8a8a8"/>` + cal(100, 170, 336, 160) + txt(200, 194, "caliper incluindo a epífise distal")),
    "Medida do comprimento do fêmur com os calipers incluindo a epífise distal (imagem). O efeito é:",
    ["Nenhum", "Superestima o fêmur — medir só a diáfise ossificada", "Subestima", "Só importa no 1º tri", "Melhora a precisão"],
    1,
    ["Há erro.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — biometria (2019)");

  q("2027-02-09", "obst", TO, setor(`<path d="M40 60 Q150 40 240 60 L240 100 Q150 84 40 100Z" fill="#9a9a9a"/>` + elip(330, 90, 40, 22, "#9a9a9a") + `<path d="M240 80 Q280 110 300 96" stroke="#e0362c" stroke-width="4" fill="none"/>` + seta(380, 200, 340, 116) + txt(24, 270, "vasos cruzando as membranas entre os dois lobos")),
    "Placenta com um lobo acessório menor, separado do corpo principal (seta), com vasos cruzando as membranas entre eles. Diagnóstico e cuidado:",
    ["Bilobada", "Succenturiada — procurar vasa prévia e lembrar do risco de retenção do lobo", "Circunvalada", "Prévia", "Acretismo"],
    1,
    ["Lobos de tamanho semelhante.", "Correta.", "Borda dobrada.", "Não.", "Não."],
    "Definição cobrada em 2019.", "Rumack — placenta", P19);

  q("2027-02-11", "obst", TO, setor(`<rect x="60" y="40" width="300" height="220" fill="#050505"/>` + cal(200, 50, 200, 250, "MBV 13 cm") + elip(310, 200, 40, 30, "#5a5a5a") + txt(24, 22, "30 semanas · bolsão livre de cordão")),
    "Gestação de 30 semanas com maior bolsão vertical de 13 cm, livre de cordão. Classificação e investigação:",
    ["Normal", "Poli-hidrâmnio moderado (12–15 cm) — investigar diabetes, malformações (digestório, SNC), infecções e anemia", "Oligo", "Poli leve", "Poli grave"],
    1,
    ["≥ 8 cm é poli.", "Correta.", "Não.", "8–11 cm.", "≥ 16 cm."],
    "", "SMFM — líquido amniótico");

  q("2027-02-20", "obst", TO, setor(TORAX + `<path d="M120 80 Q160 70 190 100 Q200 150 170 190 Q120 196 100 150Z" fill="#050505"/><path d="M230 100 L300 120 L290 180 L220 176Z" fill="#8a8a8a"/>` + elip(140, 140, 22, 30, "#7a7a7a") + seta(60, 40, 120, 90) + txt(24, 270, "28 semanas · sem ascite · sem edema")),
    "Feto de 28 semanas com derrame pleural unilateral volumoso (seta), comprimindo o pulmão e desviando o coração, sem outros sinais de hidropsia. Conduta:",
    ["Nada", "Investigar (cariótipo, infecções, ecocardiograma) e acompanhar; se volumoso/progressivo, toracocentese ou derivação toracoamniótica em centro", "Parto imediato", "Diurético materno", "Alta"],
    1,
    ["Não.", "Correta (quilotórax é causa comum).", "Não.", "Não.", "Não."],
    "", "SMFM #7 — hidropsia; Callen");

  /* ===== mama ===== */
  q("2027-02-23", "mama", TM, linear(MAMA + `<path d="M180 104 q6 -10 12 0 q6 -10 12 0 q6 -10 12 0 q8 6 0 12 q8 6 0 12 q-6 10 -12 0 q-6 10 -12 0 q-6 10 -12 0 q-8 -6 0 -12 q-8 -6 0 -12z" fill="#1e1e1e"/>` + seta(320, 60, 230, 106) + txt(24, 270, "1,3 cm · redonda")),
    "Massa redonda com margem microlobulada (pequenas ondulações em toda a borda, seta). Categoria:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 (biópsia)", "BI-RADS 1", "BI-RADS 0"],
    2,
    ["Não.", "Microlobulação é descritor suspeito.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.", P19);

  q("2027-03-10", "mama", TM, linear(MAMA + `<path d="M170 100 Q210 84 250 100 Q262 128 240 146 Q210 156 180 146 Q160 126 170 100Z" fill="#5a5a5a"/>` + pontos(180, 104, 64, 40, 18, 3, "#9a9a9a") + seta(330, 60, 254, 110) + txt(24, 270, "48 h após core biopsy · dor leve")),
    "48 horas após core biopsy, coleção heterogênea no trajeto da biópsia (seta), sem fluxo, com dor leve. Conduta habitual:",
    ["Cirurgia de urgência", "Hematoma pós-biópsia — compressão, analgesia e observação", "Nova biópsia imediata", "Antibiótico", "Mastectomia"],
    1,
    ["Não.", "Correta (a complicação mais comum).", "Não.", "Sem infecção.", "Não."],
    "", "ACR Practice Parameter — biópsia");

  q("2027-03-02", "mama", TM, linear(MAMA + `<path d="M120 60 Q200 70 260 90 Q320 104 360 100" stroke="#3a3a3a" stroke-width="14" fill="none"/>` + pontos(140, 58, 200, 34, 18, 1.8, "#ffffff") + seta(330, 160, 280, 100) + txt(24, 270, "mamografia: calcificações lineares finas segmentares")),
    "Ducto dilatado preenchido por material hipoecoico com focos ecogênicos puntiformes (seta), correspondente a calcificações lineares finas segmentares na mamografia. Hipótese e conduta:",
    ["Ectasia ductal — BI-RADS 2", "Carcinoma ductal in situ — biópsia (estereotaxia ou guiada por US)", "Papiloma benigno — nada", "Galactocele", "Abscesso"],
    1,
    ["Ectasia não tem calcificações suspeitas.", "Correta.", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");
})();
