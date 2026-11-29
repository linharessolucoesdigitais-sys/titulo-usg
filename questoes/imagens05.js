/* Título USG — questões com imagem, lote 5 (40): dias "Revisão leve" 23/04, 07/05, 10/05 e 11/05/2027. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, espectro, umb, g, P18, P19, P22 } = U;
  const q = U.lote("im5-");
  const A = "2027-04-23", B = "2027-05-07", C_ = "2027-05-10", D = "2027-05-11";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const BEX = `<path d="M60 50 L330 50 Q350 120 290 160 L110 160 Q40 120 60 50Z" fill="#050505"/>`;
  const COLO = `<path d="M40 150 Q210 110 380 150 L380 200 Q210 160 40 200Z" fill="#7a7a7a"/><path d="M70 170 Q210 138 350 170" stroke="#e0e0e0" stroke-width="3" fill="none"/>`;
  const mm = (linhas) => `<rect x="20" y="40" width="380" height="220" fill="#0a0a0a" stroke="#333"/>` + linhas;

  /* ===== 23/04 ===== */
  q(A, "gine", TG, setor(BEX + `<path d="M120 200 L300 200" stroke="#4a4a4a" stroke-width="10"/>` + elip(90, 220, 34, 24, "#7a7a7a") + anel(90, 220, 22, 14, 6, 4) + elip(330, 220, 34, 24, "#7a7a7a") + anel(330, 220, 22, 14, 6, 4) + seta(210, 250, 210, 206) + txt(24, 22, "17 anos · amenorreia primária · mamas e pelos normais") + txt(24, 270, "útero não identificado atrás da bexiga")),
    "Jovem de 17 anos com amenorreia primária, caracteres sexuais secundários normais e cariótipo 46,XX. Útero não identificado (seta), ovários normais. Hipótese:",
    ["Síndrome de insensibilidade androgênica", "Síndrome de Mayer-Rokitansky-Küster-Hauser", "Hímen imperfurado", "SOP", "Disgenesia gonadal"],
    1,
    ["Cariótipo 46,XY, sem ovários.", "Correta — avaliar os rins (associação renal).", "Teria hematocolpos.", "Útero presente.", "Ovários em fita, caracteres ausentes."],
    "", "Literatura de malformações (semana 7)");

  q(A, "gine", TG, setor(elip(210, 150, 110, 80, "#7a7a7a") + circ(210, 150, 62, "#4a4a4a") + [[180, 116], [236, 120], [252, 168], [176, 182]].map(([x, y]) => circ(x, y, 9, "#8a8a8a")).join("") + vasos([[180, 116, 3], [236, 120, 3], [252, 168, 3]]) + txt(24, 22, "gestante de 22 semanas · cisto ovariano conhecido desde antes")),
    "Gestante de 22 semanas com endometrioma conhecido antes da gestação: agora o cisto mostra projeções papilares lisas e vascularizadas na parede. Hipótese mais provável e conduta:",
    ["Carcinoma — cirurgia imediata", "Endometrioma decidualizado — seguimento e reavaliação (RM se dúvida), em geral após o parto", "Dermoide", "Corpo lúteo", "Abscesso"],
    1,
    ["Diferencial importante, mas o contexto favorece decidualização.", "Correta.", "Não.", "Não.", "Não."],
    "A decidualização imita malignidade (papilas vascularizadas).", "IOTA; literatura de massas na gestação");

  q(A, "obst", TO, preto(mm([90, 120].map(y => `<path d="M24 ${y} ${Array.from({ length: 38 }, (_, i) => `L${24 + i * 10} ${y + (i % 2 ? 4 : -4)}`).join(" ")}" stroke="#cfcfcf" stroke-width="2" fill="none"/>`).join("") + [180, 210].map(y => `<path d="M24 ${y} ${Array.from({ length: 13 }, (_, i) => `L${24 + i * 30} ${y + (i % 2 ? 10 : -10)}`).join(" ")}" stroke="#cfcfcf" stroke-width="2.5" fill="none"/>`).join("")) + txt(26, 34, "modo M · átrio (cima) e ventrículo (baixo)") + txt(300, 80, "átrio 140/min") + txt(300, 250, "ventrículo 55/min")),
    "Modo M com 24 semanas: frequência atrial de 140/min e ventricular de 55/min, sem relação entre elas. Diagnóstico e investigação materna:",
    ["Bradicardia sinusal — nada", "Bloqueio atrioventricular total — pesquisar anticorpos anti-Ro/SSA (lúpus, Sjögren)", "Taquicardia supraventricular", "Extrassístoles benignas", "Flutter atrial"],
    1,
    ["Átrio e ventrículo teriam a mesma frequência.", "Correta.", "Frequência alta.", "Irregulares e isoladas.", "Átrio > 300/min."],
    "", "ISUOG — heart (2023)");

  q(A, "obst", TO, setor(`<ellipse cx="190" cy="140" rx="140" ry="104" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7" stroke-dasharray="560 60" stroke-dashoffset="-280"/><path d="M322 120 Q380 110 384 150 Q378 190 322 166" fill="#5a5a5a" stroke="#cfcfcf" stroke-width="3"/>` + seta(370, 40, 350, 112) + txt(24, 22, "polo cefálico · 20 semanas")),
    "Polo cefálico com falha óssea occipital e saco com tecido cerebral herniado (seta). Diagnóstico e associação sindrômica clássica:",
    ["Higroma cístico — Turner", "Encefalocele occipital — Meckel-Gruber (com rins policísticos e polidactilia)", "Espinha bífida — Chiari II", "Cisto aracnoide", "Hemangioma de couro cabeludo"],
    1,
    ["Não há defeito ósseo no higroma.", "Correta.", "Defeito na coluna.", "Intracraniano.", "Sem defeito ósseo."],
    "Meckel-Gruber caiu em 2018 (imagem dos rins).", "ISUOG — CNS (2020)", P18);

  q(A, "obst", TO, setor(`<g fill="#e6e6e6">${Array.from({ length: 11 }, (_, i) => `<rect x="${60 + i * 26}" y="${150 - i * 3}" width="12" height="10" rx="3"/><rect x="${60 + i * 26}" y="${178 - i * 3}" width="12" height="10" rx="3"/>`).join("")}</g><path d="M60 140 Q200 110 330 110" stroke="#9a9a9a" stroke-width="3" fill="none"/><path d="M300 118 Q330 70 370 100 Q380 130 340 140Z" fill="#050505" stroke="#cfcfcf" stroke-width="2"/>` + seta(380, 40, 352, 92) + txt(24, 22, "coluna · corte sagital · região lombossacra")),
    "Corte sagital da coluna: interrupção da pele e dos elementos posteriores na região lombossacra, com saco cístico (seta). Diagnóstico e achados cranianos esperados:",
    ["Teratoma sacrococcígeo — hidropsia", "Mielomeningocele — sinais do limão e da banana, cisterna obliterada", "Higroma — Turner", "Cisto pilonidal", "Normal"],
    1,
    ["Massa sólido-cística do sacro, coluna íntegra.", "Correta.", "Pescoço.", "Pós-natal.", "Não."],
    "", "ISUOG — CNS (2020)", P22);

  q(A, "obst", TO, setor(ABD + circ(160, 150, 30, "#050505") + elip(250, 172, 22, 16, "#050505") + txt(24, 22, "feto feminino · 33 semanas · rins e estômago normais") + seta(90, 70, 138, 130) + txt(232, 206, "bexiga")),
    "Feto feminino de 33 semanas: cisto anecoico, de paredes finas, no abdome inferior lateral (seta), separado da bexiga, dos rins e do estômago. Hipótese mais provável:",
    ["Duplicação intestinal", "Cisto ovariano fetal (estímulo hormonal materno)", "Hidronefrose", "Megabexiga", "Teratoma"],
    1,
    ["Teria parede com camadas intestinais.", "Correta — risco de torção se grande; seguimento.", "Rins normais.", "A bexiga está ao lado.", "Seria sólido-cístico."],
    "", "Callen — massas abdominais fetais");

  q(A, "mama", TM, linear(MAMA + elip(210, 246, 44, 18, "#2a2a2a", `stroke="#bdbdbd" stroke-width="2"`) + `<rect x="168" y="262" width="84" height="12" fill="#050505"/>` + seta(330, 160, 256, 240) + txt(24, 30, "nódulo palpável?")),
    "Estrutura oval hipoecoica atrás do músculo peitoral (seta), com sombra posterior e localização em série com as vizinhas. Interpretação:",
    ["Carcinoma profundo — biópsia", "Costela/cartilagem costal — estrutura normal, não é lesão", "Linfonodo suspeito", "Lipoma", "Cisto complicado"],
    1,
    ["Está atrás do peitoral.", "Correta — confirmar em corte longitudinal (estrutura alongada).", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS — armadilhas");

  q(A, "fis", TD, espectro(t => 20 + 42 * g(t, .1, .05) + 10 * Math.pow(1 - t, 1.2), { lim: 80, rotulo: "pico sistólico 60 cm/s · diastólica final 20 cm/s" }),
    "No traçado, a velocidade sistólica de pico é 60 cm/s e a diastólica final, 20 cm/s. O índice de resistência (IR) e a relação S/D são:",
    ["IR 0,33 e S/D 3", "IR 0,67 e S/D 3", "IR 1,5 e S/D 0,33", "IR 0,67 e S/D 1,5", "IR 3 e S/D 0,67"],
    1,
    ["IR = (S − D)/S.", "Correta: (60 − 20)/60 = 0,67; 60/20 = 3.", "Invertido.", "S/D = 60/20.", "Não."],
    "IP = (S − D)/média.", "Kremkau — índices Doppler");

  q(A, "obst", TO, setor(`<path d="M80 200 Q90 110 170 90 Q200 84 222 96 L232 120 Q252 130 248 150 L230 158 Q220 180 200 190" stroke="#d6d6d6" stroke-width="4" fill="#3a3a3a"/><path d="M226 112 L246 128" stroke="#3a3a3a" stroke-width="2"/><path d="M168 96 Q196 90 218 100" stroke="#e6e6e6" stroke-width="6" fill="none"/>` + seta(330, 70, 244, 120) + txt(24, 22, "perfil · 12+4 semanas · plano sagital mediano") + txt(24, 270, "linha da pele do nariz presente; osso nasal não visto")),
    "Perfil mediano com 12+4 semanas: vê-se a pele do dorso do nariz, mas não a linha ecogênica do osso nasal abaixo dela (seta). Interpretação:",
    ["Normal", "Osso nasal ausente — marcador que aumenta o risco de T21", "Micrognatia", "Fenda palatina", "Holoprosencefalia"],
    1,
    ["O normal são duas linhas (pele e osso, este mais ecogênico).", "Correta.", "Mandíbula.", "Não.", "Não."],
    "Imagem de osso nasal caiu em 2018.", "ISUOG — 11–14 (2023); FMF", P18);

  q(A, "gine", TG, setor(UT + `<path d="M85 142 Q200 100 315 142 Q200 184 85 142Z" fill="#050505"/><g stroke="#cfcfcf" stroke-width="4"><line x1="160" y1="122" x2="170" y2="164"/><line x1="230" y1="118" x2="222" y2="166"/></g>` + seta(330, 230, 232, 150) + txt(24, 22, "histerossonografia · 34 anos · curetagens prévias")),
    "Histerossonografia em mulher com curetagens prévias e hipomenorreia: faixas ecogênicas atravessando a cavidade distendida (seta). Diagnóstico:",
    ["Septo uterino", "Sinéquias intrauterinas (síndrome de Asherman)", "Pólipos múltiplos", "Mioma submucoso", "Coágulos"],
    1,
    ["Septo é uma estrutura fúndica única e espessa.", "Correta.", "Lesões focais arredondadas.", "Nódulo.", "Móveis, sem ligar as paredes."],
    "", "Literatura de histerossonografia (semana 3)");

  /* ===== 07/05 ===== */
  q(B, "gine", TG, setor(UT.replace('cx="200"', 'cx="140"').replace('rx="135"', 'rx="110"') + `<path d="M50 142 Q140 108 230 142 Q140 176 50 142Z" fill="#cfcfcf"/>` + elip(320, 140, 70, 60, "#6a6a6a") + pontos(268, 96, 104, 90, 26, 6, "#101010") + vasos([[300, 120], [340, 150], [320, 170, 3]]) + txt(24, 22, "45 anos · menorragia · endométrio 24 mm")),
    "Mulher de 45 anos com sangramento aumentado: endométrio de 24 mm e massa ovariana sólida multicística (“em esponja”), vascularizada. Hipótese:",
    ["Fibroma com hiperplasia", "Tumor de células da granulosa (produtor de estrogênio) com hiperplasia endometrial", "Corpo lúteo hemorrágico", "Endometrioma", "Teratoma"],
    1,
    ["Fibroma não produz estrogênio.", "Correta.", "Não.", "Não.", "Não."],
    "Caso semelhante a 2019 — confira o gabarito oficial.", "Literatura de tumores ovarianos (semana 4)", P19);

  q(B, "gine", TG, setor(elip(125, 140, 75, 60, "#6a6a6a") + elip(300, 140, 75, 60, "#6a6a6a") + vasos([[110, 130], [140, 150], [290, 130], [315, 150]]) + `<path d="M40 230 Q210 210 380 230 L380 262 L40 262Z" fill="#050505"/>` + txt(24, 22, "55 anos · câncer gástrico em tratamento") + txt(24, 270, "massas sólidas bilaterais · ascite")),
    "Mulher com câncer gástrico: massas ovarianas sólidas, bilaterais, de contornos relativamente regulares, vascularizadas, com ascite. Hipótese principal:",
    ["Fibromas bilaterais", "Metástases ovarianas (tumor de Krukenberg)", "Endometriomas", "Cistos funcionais", "Teratomas"],
    1,
    ["Não com esse contexto.", "Correta (O-RADS 5).", "Não.", "Não.", "Não."],
    "", "Literatura de tumores ovarianos (semana 4)");

  q(B, "obst", TO, setor(`<path d="M80 80 Q140 60 190 90 L200 140 Q160 160 120 150Z" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="2"/><path d="M190 120 Q300 100 340 170 Q330 240 240 240 Q180 230 180 170Z" fill="#6a6a6a"/>` + circ(230, 180, 18, "#050505") + circ(290, 200, 14, "#050505") + vasos([[250, 150], [300, 160], [270, 220], [220, 210, 3]]) + seta(380, 60, 314, 150) + txt(24, 22, "feto de 24 semanas · região sacral")),
    "Massa sólido-cística, muito vascularizada, saindo da região sacral do feto (seta), com coluna íntegra. Diagnóstico e principal risco:",
    ["Mielomeningocele — Chiari II", "Teratoma sacrococcígeo — insuficiência cardíaca de alto débito/hidropsia", "Higroma", "Cisto de duplicação", "Hemangioma"],
    1,
    ["Coluna íntegra.", "Correta — acompanhar volume, vascularização e sinais de hidropsia.", "Pescoço.", "Não.", "Não."],
    "", "Callen — tumores fetais");

  q(B, "obst", TO, preto(mm([90, 120, 180, 210].map(y => `<path d="M24 ${y} ${Array.from({ length: 64 }, (_, i) => `L${24 + i * 6} ${y + (i % 2 ? 5 : -5)}`).join(" ")}" stroke="#cfcfcf" stroke-width="1.6" fill="none"/>`).join("")) + txt(26, 34, "modo M · átrio e ventrículo") + txt(300, 250, "240/min · 1:1")),
    "Modo M com 28 semanas: frequência atrial e ventricular de 240/min, com condução 1:1, sustentada. Diagnóstico e risco:",
    ["Normal", "Taquicardia supraventricular — risco de hidropsia; tratamento antiarrítmico transplacentário", "Bloqueio AV", "Bradicardia", "Extrassístoles"],
    1,
    ["Normal 110–160/min.", "Correta.", "Frequência baixa e dissociação.", "Não.", "Isoladas."],
    "", "ISUOG — heart (2023)");

  q(B, "obst", TO, setor(`<ellipse cx="150" cy="120" rx="60" ry="44" fill="#6a6a6a"/><ellipse cx="160" cy="120" rx="30" ry="18" fill="#050505"/><path d="M190 140 Q240 170 220 200 Q200 230 250 250" stroke="#050505" stroke-width="22" fill="none"/>` + seta(340, 200, 252, 214) + txt(24, 22, "feto de 26 semanas · corte longitudinal") + txt(24, 270, "bexiga normal · LA normal")),
    "Feto de 26 semanas: hidronefrose com ureter tortuoso e dilatado em todo o trajeto até a bexiga (seta), que é normal; LA normal. Hipótese:",
    ["Estenose da junção ureteropélvica", "Megaureter (obstrução/refluxo na junção ureterovesical)", "Válvula de uretra posterior", "Displasia multicística", "Normal"],
    1,
    ["Ureter seria normal.", "Correta.", "Bexiga grande e espessa.", "Cistos sem pelve.", "Não."],
    "", "UTD — Nguyen 2014");

  q(B, "obst", TO, setor(`<path d="M150 80 L270 80 Q300 120 280 180 L150 200 Q120 140 150 80Z" fill="#6a6a6a"/><g stroke="#e6e6e6" stroke-width="7" stroke-linecap="round"><path d="M170 110 L250 140"/><path d="M168 130 L252 160"/><path d="M190 96 L230 176"/></g>` + seta(360, 60, 262, 112) + txt(24, 22, "mão fetal · 20 semanas · imagem persistente")),
    "Mão fetal persistentemente fechada, com o 2º dedo sobreposto ao 3º e o 5º ao 4º (seta), em feto com RCF precoce. Hipótese:",
    ["T21", "T18", "Turner", "Normal", "Acondroplasia"],
    1,
    ["Clinodactilia, sandal gap.", "Correta — oferecer diagnóstico invasivo.", "Higroma, coarctação.", "Persistente não é normal.", "Mão em tridente."],
    "", "Agathokleous 2013; FMF");

  q(B, "obst", TO, setor(`<circle cx="210" cy="110" r="64" fill="#5a5a5a" stroke="#d6d6d6" stroke-width="4"/><path d="M160 180 Q210 210 260 180" fill="none"/><path d="M130 186 Q210 230 290 186" stroke="#e0362c" stroke-width="7" fill="none"/><path d="M134 196 Q210 238 286 196" stroke="#2f6fdb" stroke-width="6" fill="none"/>` + seta(360, 230, 288, 200) + txt(24, 22, "pescoço fetal · Doppler colorido · 34 semanas")),
    "Gestação de 34 semanas, sem intercorrências: ao color, o cordão envolve o pescoço fetal (seta). Interpretação:",
    ["Indicação de cesárea imediata", "Circular de cordão — achado comum, isoladamente não indica cesárea", "Nó verdadeiro", "Vasa prévia", "Higroma"],
    1,
    ["Não.", "Correta.", "Não visível assim.", "Não.", "Não."],
    "", "Rumack — cordão");

  q(B, "mama", TM, linear(`<rect x="190" y="6" width="40" height="10" fill="#7a7a7a"/>` + MAMA + `<rect x="190" y="17" width="40" height="160" fill="#050505" opacity=".85"/>` + seta(320, 60, 234, 80) + txt(24, 270, "região retroareolar · transdutor perpendicular")),
    "Sombra acústica vertical logo abaixo do mamilo (seta), que some ao angular o transdutor e comprimir com bastante gel. Interpretação:",
    ["Carcinoma retroareolar", "Artefato de sombra do mamilo", "Papiloma", "Ectasia ductal", "Abscesso"],
    1,
    ["Não persiste.", "Correta — examinar em ângulo e com compressão.", "Não.", "Não.", "Não."],
    "", "ACR Practice Parameter — breast US");

  q(B, "fis", TD, setor(`<rect x="40" y="70" width="340" height="180" fill="#5a5a5a"/>` + elip(200, 130, 56, 34, "#8a8a8a") + `<path d="M40 210 L144 210 M144 222 L256 222 M256 210 L380 210" stroke="#f2f2f2" stroke-width="5"/>` + seta(330, 260, 220, 226) + txt(24, 22, "massa gordurosa · interface profunda “quebrada” atrás dela")),
    "Uma interface reta e profunda aparece “quebrada” e deslocada exatamente atrás de uma massa gordurosa (seta). O artefato é:",
    ["Reverberação", "Velocidade de propagação (o som é mais lento na gordura)", "Espelho", "Lobo lateral", "Sombra de borda"],
    1,
    ["Linhas repetidas.", "Correta — o aparelho supõe 1.540 m/s.", "Duplicação.", "Ecos em estrutura anecoica.", "Linhas escuras laterais."],
    "", "Kremkau — artefatos");

  q(B, "fis", TD, setor(elip(210, 140, 110, 70, "#050505") + `<path d="M110 176 Q210 196 310 176 L300 196 Q210 214 120 196Z" fill="#4a4a4a" opacity=".85"/>` + seta(340, 240, 280, 196) + txt(24, 22, "bexiga · ecos na porção pendente que somem ao mudar o plano")),
    "Ecos de baixa amplitude na porção pendente de uma estrutura anecoica (seta), que desaparecem ao mudar o plano e o foco, sem se mover com o decúbito. O artefato é:",
    ["Debris real", "Espessura de corte (largura do feixe em elevação)", "Reverberação", "Espelho", "Twinkling"],
    1,
    ["Debris se move com o decúbito.", "Correta — resolução em elevação.", "Linhas repetidas.", "Duplicação.", "Doppler."],
    "", "Kremkau — resolução e artefatos");

  /* ===== 10/05 ===== */
  q(C_, "gine", TG, setor(UT.replace('cx="200"', 'cx="160"').replace('rx="135"', 'rx="110"') + ENDO.replace('M85 142 Q200 124 315 142 Q200 158 85 142Z', 'M70 142 Q150 128 230 142 Q150 156 70 142Z') + `<path d="M230 110 Q300 96 350 130 Q360 170 300 186 Q250 190 236 170Z" fill="#3a3a3a"/>` + vasos([[270, 130], [300, 150], [320, 136], [280, 170, 3]]) + `<path d="M350 130 Q380 150 392 140" stroke="#3a3a3a" stroke-width="10"/>` + seta(370, 60, 340, 120) + txt(24, 22, "colo uterino · 48 anos · sinusorragia")),
    "Mulher de 48 anos com sinusorragia: massa cervical hipoecoica, vascularizada, com perda da interface ecogênica do colo em direção ao paramétrio (seta). O achado sugere:",
    ["Pólipo endocervical", "Carcinoma de colo com invasão parametrial", "Cistos de Naboth", "Mioma cervical FIGO 8", "Colo normal"],
    1,
    ["Lesão pequena pediculada.", "Correta (gabarito de 2022: perda do halo ecogênico).", "Anecoicos.", "Sombras, limites nítidos.", "Não."],
    "", "Literatura de colo (semana 2)", P22);

  q(C_, "gine", TG, setor(elip(210, 140, 90, 72, "#050505", `stroke="#a8a8a8" stroke-width="2"`) + `<path d="M150 170 Q170 130 210 140 Q230 160 214 196 Q180 204 150 170Z" fill="#9a9a9a"/><rect x="160" y="190" width="56" height="76" fill="#000" opacity=".85"/>` + txt(24, 22, "40 anos · color score 1 · componente sólido de 18 mm com sombra")),
    "Cisto unilocular com componente sólido de 18 mm que produz sombra acústica, sem fluxo (color score 1), em mulher de 40 anos. Pelas regras simples da IOTA:",
    ["Maligno (M1)", "Benigno (B3 e B5, sem regra M)", "Inconclusivo obrigatório", "Maligno (M3)", "Fisiológico"],
    1,
    ["Não é sólido irregular.", "Correta (aspecto de cistoadenofibroma).", "Há regras B e nenhuma M.", "Não há ≥ 4 papilas.", "Não."],
    "", "IOTA simple rules");

  q(C_, "obst", TO, setor(ABD + `<rect x="180" y="110" width="20" height="10" fill="#5a5a5a"/>` + txt(24, 22, "abdome fetal · 30 semanas · estômago não visto") + txt(24, 270, "poli-hidrâmnio (MBV 11 cm)")),
    "Feto de 30 semanas com poli-hidrâmnio e estômago não visualizado em exames repetidos. Hipótese principal:",
    ["Atresia duodenal", "Atresia de esôfago", "Agenesia renal", "Gastrosquise", "Normal"],
    1,
    ["Teria dupla bolha.", "Correta (gabarito de 2019 sobre poli + estômago ausente).", "Anidrâmnio.", "Alças fora.", "Não."],
    "", "Callen — trato gastrointestinal fetal", P19);

  q(C_, "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 130 Q210 110 60 130Z" fill="#9a9a9a"/><path d="M60 128 Q80 160 120 150 Q100 130 60 128Z" fill="#cfcfcf"/><path d="M360 128 Q340 160 300 150 Q320 130 360 128Z" fill="#cfcfcf"/>` + seta(80, 230, 98, 154) + txt(24, 22, "placenta posterior · borda elevada e dobrada")),
    "A borda da placenta forma uma prateleira elevada, com as membranas dobrando-se em direção ao centro da face fetal (seta). Diagnóstico e associações:",
    ["Placenta succenturiada", "Placenta circunvalada — sangramento, descolamento, RCF, parto pré-termo", "Acretismo", "Prévia", "Normal"],
    1,
    ["Lobo acessório.", "Correta.", "Não.", "Não.", "Não."],
    "Definição cobrada em 2019.", "Rumack — placenta", P19);

  q(C_, "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 140 Q210 120 60 140Z" fill="#9a9a9a"/>` + elip(220, 150, 46, 32, "#4a4a4a", `stroke="#cfcfcf" stroke-width="2"`) + vasos([[210, 140], [230, 150], [220, 165], [240, 140, 3], [200, 158, 3]]) + seta(330, 230, 252, 170) + txt(24, 22, "face fetal da placenta · 28 semanas · poli-hidrâmnio")),
    "Massa bem definida, hipoecoica, na face fetal da placenta, com fluxo intenso (seta), e poli-hidrâmnio. Diagnóstico e risco:",
    ["Hematoma — absorção espontânea", "Corioangioma — se grande: poli, anemia, insuficiência cardíaca e hidropsia fetal", "Lago venoso — nenhum", "Mioma — dor", "Placenta succenturiada"],
    1,
    ["Sem fluxo interno.", "Correta.", "Intraplacentário com fluxo lento.", "No miométrio.", "Não."],
    "", "Rumack — placenta");

  q(C_, "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 150 Q210 130 60 150Z" fill="#9a9a9a"/>` + pontos(80, 70, 270, 60, 40, 5, "#141414") + elip(220, 210, 40, 22, "#5a5a5a") + txt(24, 22, "16 semanas · β-hCG elevado") + txt(24, 270, "feto com RCF precoce assimétrica")),
    "Gestação de 16 semanas com placenta espessa e múltiplos espaços císticos, feto presente com RCF precoce. Hipótese:",
    ["Mola completa", "Mola parcial (triploidia diândrica)", "Corioangioma", "Gemelar com mola", "Normal"],
    1,
    ["Sem feto.", "Correta.", "Massa única.", "Teria placenta normal separada.", "Não."],
    "", "FIGO — doença trofoblástica", P22);

  q(C_, "obst", TO, setor(elip(210, 140, 150, 100, "#6a6a6a") + circ(240, 140, 50, "#050505", `stroke="#cfcfcf" stroke-width="3"`) + `<path d="M190 100 Q140 140 190 182 Q170 140 190 100Z" fill="#2a2a2a"/>` + `<path d="M228 150 q10 -12 24 -2 q-6 10 -24 2z" fill="#9a9a9a"/>` + seta(80, 230, 168, 160) + txt(24, 22, "8 semanas · BCF presente · sangramento leve")),
    "Gestação de 8 semanas com embrião vivo e sangramento leve: área em crescente hipoecoica entre o saco e a parede uterina (seta). Diagnóstico:",
    ["Gestação gemelar", "Hematoma subcoriônico", "Mola", "Cavidade amniótica", "Mioma"],
    1,
    ["Sem segundo saco/embrião.", "Correta — prognóstico pior se grande.", "Não.", "O âmnio fica dentro do saco.", "Não."],
    "", "Rumack — 1º trimestre");

  q(C_, "mama", TM, linear(MAMA + elip(210, 128, 150, 70, "#3a3a3a") + `<path d="M120 120 Q210 100 300 126" stroke="#5a5a5a" stroke-width="6" fill="none"/>` + txt(24, 270, "14 anos · massa de 8 cm de crescimento rápido")),
    "Adolescente de 14 anos com massa de 8 cm, oval, circunscrita, paralela, de crescimento rápido. Hipótese principal:",
    ["Carcinoma", "Fibroadenoma juvenil (gigante)", "Abscesso", "Linfoma", "Ginecomastia"],
    1,
    ["Raríssimo nessa idade.", "Correta — exérese pelo tamanho/crescimento (diferencial com filoides).", "Sem inflamação.", "Raro.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(C_, "mama", TM, linear(MAMA + [[110, 90], [210, 120], [310, 96]].map(([x, y]) => elip(x, y, 30, 18, "#e6e6e6") + `<rect x="${x - 26}" y="${y + 14}" width="52" height="${150 - y + 60}" fill="#6a6a6a" opacity=".7"/>`).join("") + txt(24, 270, "injeção de silicone líquido há 20 anos")),
    "Mulher com injeção de silicone líquido nas mamas há 20 anos: múltiplas áreas ecogênicas com sombra “suja” que impedem ver o parênquima profundo. Melhor complemento:",
    ["Elastografia", "Ressonância magnética", "Doppler", "PAAF de todas", "Nada"],
    1,
    ["Não resolve a sombra.", "Correta.", "Não.", "Inviável.", "Não."],
    "", "ACR BI-RADS — implantes");

  q(C_, "fis", TD, setor(`<rect x="40" y="60" width="340" height="190" fill="#4c4c4c"/><rect x="80" y="120" width="120" height="10" fill="#f2f2f2"/><rect x="80" y="134" width="120" height="10" fill="#f2f2f2" opacity="0"/><rect x="230" y="120" width="120" height="6" fill="#f2f2f2"/><rect x="230" y="134" width="120" height="6" fill="#f2f2f2"/>` + num(140, 170, 1) + num(290, 170, 2) + txt(24, 22, "duas interfaces a 1 mm uma da outra, no eixo do feixe")),
    "Duas interfaces separadas por 1 mm no eixo do feixe aparecem como uma só (1) e, após um ajuste, como duas (2). O que melhora essa resolução?",
    ["Reduzir a frequência", "Aumentar a frequência (pulso mais curto) — resolução axial", "Aumentar a profundidade", "Aumentar o ganho", "Usar Doppler"],
    1,
    ["Piora.", "Correta (gabarito de 2022 sobre resolução axial).", "Não.", "Não.", "Não."],
    "", "Kremkau — resolução", P22);

  /* ===== 11/05 ===== */
  q(D, "gine", TG, preto(`<path d="M110 40 Q210 20 310 40 Q370 120 310 232 Q210 250 110 232 Q50 120 110 40Z" fill="#6f6f6f"/><path d="M150 70 Q210 60 270 70 L232 180 Q210 196 188 180 Z" fill="#c4c4c4"/><path d="M200 150 L210 100 M170 96 L210 100 L246 92 M246 92 L300 80" stroke="#f2f2f2" stroke-width="5" fill="none"/>` + seta(360, 40, 290, 78) + txt(18, 22, "3D coronal · DIU") + txt(18, 262, "um braço penetra o miométrio")),
    "Reconstrução 3D coronal: um dos braços do DIU penetra o miométrio (seta), sem ultrapassar a serosa. Diagnóstico:",
    ["DIU bem posicionado", "DIU encravado (penetração parcial no miométrio)", "Perfuração completa", "Expulsão", "DIU no colo"],
    1,
    ["Os braços devem ficar na cavidade.", "Correta — pode causar dor/sangramento; a retirada pode exigir histeroscopia.", "Teria passado a serosa.", "Está no útero.", "Não."],
    "", "Literatura de DIU (semana 6)");

  q(D, "gine", TG, setor(BEX.replace('fill="#050505"', 'fill="#060606"') + circ(300, 200, 44, "#050505", `stroke="#cfcfcf" stroke-width="2"`) + txt(24, 22, "recém-nascida de 15 dias · ovário direito") + cal(256, 200, 344, 200, "4,1 cm")),
    "Recém-nascida de 15 dias com cisto simples de 4,1 cm no ovário direito. Diagnóstico mais provável:",
    ["Neoplasia cística", "Cisto funcional (estímulo hormonal materno)", "Teratoma", "Cisto mesotelial", "Hidrossalpinge"],
    1,
    ["Improvável.", "Correta (gabarito de 2022) — seguimento; risco de torção se grande.", "Teria componente sólido/gordura.", "Não.", "Não."],
    "", "Literatura de pelve pediátrica (semana 7)", P22);

  q(D, "obst", TO, setor(`<path d="M40 150 Q210 110 380 150 L380 200 Q210 160 40 200Z" fill="#7a7a7a"/><path d="M70 170 Q210 138 350 170" stroke="#e0e0e0" stroke-width="3" fill="none"/>` + cal(70, 170, 350, 170, "38 mm") + txt(24, 22, "22 semanas · transvaginal · OI fechado · sem afunilamento")),
    "Cervicometria transvaginal com 22 semanas: colo de 38 mm, orifício interno fechado, sem afunilamento nem sludge. Interpretação:",
    ["Colo curto", "Colo longo, OI fechado, sem afunilamento — normal", "Colo curto com afunilamento", "Insuficiência istmocervical", "Sludge"],
    1,
    ["> 25 mm.", "Correta.", "Não.", "Não.", "Não há material ecogênico."],
    "Imagem de colo caiu em 2019.", "ISUOG — preterm birth (2022)", P19);

  q(D, "obst", TO, setor(`<rect x="60" y="60" width="300" height="190" fill="#050505"/><path d="M120 120 Q160 160 140 220" stroke="#e0362c" stroke-width="8" fill="none"/><path d="M126 124 Q166 164 146 224" stroke="#2f6fdb" stroke-width="6" fill="none"/>` + cal(150, 70, 150, 240, "MBV 6,8 cm") + `<rect x="200" y="80" width="140" height="150" fill="#5a5a5a"/>` + txt(24, 22, "maior bolsão vertical · Doppler colorido")),
    "Medida do maior bolsão vertical (MBV) de 6,8 cm, com o caliper atravessando alças de cordão (em cor). O correto é:",
    ["Aceitar a medida", "Medir um bolsão livre de cordão e de partes fetais, com transdutor perpendicular ao chão", "Somar com o cordão", "Usar o bolsão horizontal", "Medir sem color"],
    1,
    ["Superestima o líquido.", "Correta.", "Não.", "Vertical.", "O color ajuda a excluir o cordão."],
    "", "SMFM — líquido amniótico");

  q(D, "obst", TO, setor(`<path d="M60 60 Q210 40 360 60 L360 260 L60 260Z" fill="#2a2a2a"/><circle cx="210" cy="96" r="42" fill="#3a3a3a" stroke="#e6e6e6" stroke-width="6"/><path d="M190 140 Q210 220 230 140" fill="#4a4a4a"/>` + `<path d="M150 250 Q210 230 270 250" stroke="#cfcfcf" stroke-width="5" fill="none"/>` + txt(24, 22, "36 semanas · corte longitudinal") + txt(214, 30, "fundo uterino") + txt(214, 276, "pelve materna") + seta(330, 60, 254, 92)),
    "Gestação de 36 semanas: o polo cefálico está no fundo uterino (seta) e as nádegas na pelve materna. Diagnóstico e conduta frequentemente oferecida:",
    ["Apresentação cefálica — rotina", "Apresentação pélvica — oferecer versão cefálica externa se não houver contraindicação", "Situação transversa — cesárea imediata", "Óbito", "Gemelar"],
    1,
    ["Cabeça está em cima.", "Correta.", "Eixo longitudinal.", "Não.", "Não."],
    "", "ISUOG — 3º trimestre (2024)");

  q(D, "obst", TO, setor(`<path d="M120 200 L150 90 L176 90 L170 200Z M180 200 L196 80 L222 80 L212 200Z M222 200 L242 84 L266 86 L252 200Z M262 200 L286 98 L308 104 L290 200Z M296 200 L320 118 L338 126 L318 200Z" fill="#8a8a8a"/><path d="M322 200 L346 140 L360 150 L342 204Z" fill="#8a8a8a"/><path d="M110 200 Q210 250 350 210" stroke="#8a8a8a" stroke-width="40" fill="none"/>` + seta(390, 100, 356, 146) + txt(24, 22, "mão fetal · 22 semanas · seis dedos")),
    "Mão fetal com seis dedos, o extra ao lado do 5º dedo (seta). Classificação e associação a considerar:",
    ["Polidactilia pré-axial — Fanconi", "Polidactilia pós-axial — pode ser isolada/familiar ou associada a T13 e síndromes (Meckel-Gruber)", "Sindactilia — triploidia", "Clinodactilia — T21", "Normal"],
    1,
    ["Pré-axial = lado do polegar.", "Correta.", "Não.", "Não.", "Não."],
    "", "Callen — extremidades");

  q(D, "obst", TO, setor(`<path d="M70 210 Q80 110 170 90 Q200 84 224 98 L236 120 Q256 132 252 152 L230 160 Q220 180 200 192" stroke="#d6d6d6" stroke-width="4" fill="#3a3a3a"/><path d="M130 110 Q110 120 104 150" stroke="#e6e6e6" stroke-width="4" fill="none"/><path d="M128 112 Q106 124 98 154" stroke="#e6e6e6" stroke-width="4" fill="none"/>` + cal(116, 112, 104, 132, "TN 3,8 mm") + txt(24, 22, "12+6 semanas · CCN 66 mm · sagital mediano")),
    "Medida da TN de 3,8 mm com 12+6 semanas (CCN 66 mm), em plano correto. Conduta:",
    ["Calcular o risco e decidir só depois", "Oferecer diagnóstico invasivo/genético e ecocardiograma fetal", "Repetir em 4 semanas", "Nada", "DNA fetal e alta"],
    1,
    ["Com TN ≥ 3,5 mm, independe do risco.", "Correta.", "Não.", "Não.", "Insuficiente."],
    "Técnica da TN caiu em 2019.", "ISUOG — 11–14 (2023)", P19);

  q(D, "mama", TM, linear(MAMA + `<path d="M100 100 Q160 80 210 110 Q260 140 320 120" stroke="#2a2a2a" stroke-width="16" fill="none"/><path d="M210 110 Q220 150 200 190" stroke="#2a2a2a" stroke-width="12" fill="none"/>` + elip(150, 92, 20, 12, "#2a2a2a") + vasos([[120, 90], [300, 120], [210, 160, 3]]) + txt(24, 270, "33 anos · 2 filhos · fístulas cutâneas")),
    "Mulher de 33 anos, com dois filhos, não lactante: trajetos e coleções hipoecoicas tubulares que chegam à pele, com hiperemia. Conduta para o diagnóstico:",
    ["Antibiótico e alta", "Biópsia (mastite granulomatosa × carcinoma)", "Mastectomia", "Controle anual", "Nada"],
    1,
    ["Recidiva comum, e o diagnóstico precisa de histologia.", "Correta.", "Não.", "Não.", "Não."],
    "", "ACR Appropriateness Criteria");

  q(D, "fis", TD, espectro(t => 20 + 70 * g(t, .1, .05) + 10 * Math.pow(1 - t, 1.2), { lim: 120, rotulo: "amostra grande · ganho alto" }) .replace(/opacity="\.92"/, 'opacity=".55"'),
    "O traçado espectral está “cheio”, sem a janela espectral limpa abaixo da curva, num vaso sem estenose, com ganho alto e amostra grande. A correção é:",
    ["Aumentar ainda mais o ganho", "Reduzir o ganho e o tamanho da amostra (centralizada no vaso)", "Aumentar o filtro para 500 Hz", "Mudar para modo M", "Nada"],
    1,
    ["Piora.", "Correta — o alargamento espectral é artefato técnico aqui.", "Cortaria a diástole.", "Não.", "Não."],
    "", "Kremkau — Doppler");

  q(D, "obst", TO, setor(circ(210, 120, 70, "#050505", `stroke="#d0d0d0" stroke-width="3"`) + `<path d="M180 120 q20 -20 44 -4 q-8 16 -44 4z" fill="#9a9a9a"/><path d="M224 130 Q260 170 250 210" stroke="#7a7a7a" stroke-width="8" fill="none"/>` + circ(254, 180, 12, "#050505", `stroke="#cfcfcf" stroke-width="2"`) + seta(340, 230, 266, 186) + txt(24, 22, "10 semanas · CCN e BCF normais")),
    "Gestação de 10 semanas com embrião normal: pequeno cisto anecoico no cordão umbilical (seta). Interpretação:",
    ["Onfalocele", "Cisto de cordão no 1º trimestre — muitas vezes transitório; reavaliar e checar anatomia/cariótipo se persistir", "Vesícula vitelina", "Mola", "Gemelar"],
    1,
    ["Teria conteúdo abdominal.", "Correta.", "A vesícula fica no celoma, não no cordão.", "Não.", "Não."],
    "", "Rumack — 1º trimestre");

  /* ---------- roteiros (CONTEUDO) ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const tab = (titulo, linhas) => `<h3>${titulo}</h3><p>Dia leve: revisões pendentes e 10 questões de imagem.</p><table><tr><th>Imagem</th><th>Chave</th></tr>${linhas.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>`;
  C(A, "10 min", tab("Revisão leve com imagens — 23/04", [["Útero ausente, ovários normais, 46,XX", "MRKH"], ["Endometrioma com papilas na gestação", "decidualizado"], ["Átrio 140 × ventrículo 55", "BAV total (anti-Ro)"], ["Falha óssea occipital com saco", "encefalocele"], ["Saco lombossacro", "mielomeningocele"], ["Cisto abdominal em feto feminino", "cisto ovariano fetal"], ["Oval atrás do peitoral com sombra", "costela"], ["IR", "(S − D)/S"], ["Sem linha do osso nasal", "marcador"], ["Faixas na cavidade", "sinéquias"]]));
  C(B, "10 min", tab("Revisão leve com imagens — 07/05", [["Endométrio espesso + massa ovariana em esponja", "granulosa"], ["Sólidos bilaterais + câncer gástrico", "Krukenberg"], ["Massa sacral vascular", "teratoma sacrococcígeo"], ["240/min 1:1", "TSV"], ["Ureter dilatado até a bexiga", "megaureter"], ["Dedos sobrepostos", "T18"], ["Cordão no pescoço", "circular (não indica cesárea sozinha)"], ["Sombra sob o mamilo", "artefato"], ["Interface quebrada atrás de gordura", "velocidade de propagação"], ["Ecos pendentes que somem", "espessura de corte"]]));
  C(C_, "10 min", tab("Revisão leve com imagens — 10/05", [["Massa cervical com perda do halo", "invasão parametrial"], ["Sólido com sombra sem fluxo", "IOTA benigno"], ["Estômago ausente + poli", "atresia de esôfago"], ["Borda placentária dobrada", "circunvalada"], ["Massa vascular na face fetal da placenta", "corioangioma"], ["Placenta cística + feto com RCF", "mola parcial"], ["Crescente ao lado do saco", "hematoma subcoriônico"], ["Massa enorme na adolescente", "fibroadenoma juvenil"], ["Silicone livre", "RM"], ["Separar pontos no eixo", "↑ frequência (axial)"]]));
  C(D, "10 min", tab("Revisão leve com imagens — 11/05", [["Braço do DIU no miométrio", "encravado"], ["Cisto simples na recém-nascida", "funcional"], ["Colo 38 mm fechado", "normal"], ["MBV com cordão", "medir bolsão livre"], ["Cabeça no fundo", "pélvica"], ["Dedo extra ao lado do 5º", "pós-axial"], ["TN ≥ 3,5 mm", "invasivo + eco"], ["Trajetos com fístulas", "biópsia (granulomatosa)"], ["Espectro cheio", "↓ ganho e amostra"], ["Cisto de cordão no 1º tri", "reavaliar"]]));
})();
