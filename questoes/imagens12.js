/* Título USG — questões com imagem, lote 12 (30 EXTRAS ligadas aos temas). Esquemas próprios. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, espectro, umb, g } = U;
  const q0 = U.lote("im12-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const manchas = () => { let z = 7, h = ""; const rnd = () => (z = (z * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 520; k++) h += `<ellipse cx="${(20 + rnd() * 380).toFixed(0)}" cy="${(8 + rnd() * 264).toFixed(0)}" rx="${(2 + rnd() * 4).toFixed(1)}" ry="${(1 + rnd() * 1.6).toFixed(1)}" fill="${rnd() > .5 ? "#8a8a8a" : "#333"}"/>`; return h; };
  const vaso = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="5" fill="none"/>`;

  /* ===================== FÍSICA ===================== */
  q("2026-12-04", "fis", TD, setor(`<path d="M60 230 Q130 120 210 110" stroke="#e0362c" stroke-width="12" fill="none"/><path d="M210 110 Q290 120 360 230" stroke="#2f6fdb" stroke-width="12" fill="none"/>` + seta(90, 250, 140, 160) + seta(330, 250, 290, 160) + txt(24, 22, "transdutor setorial · vaso único em arco · fluxo da esquerda para a direita")),
    "Um único vaso em arco, com fluxo contínuo da esquerda para a direita, aparece vermelho de um lado e azul do outro (setas), com uma zona escura no topo. Explicação:",
    ["Há dois vasos com fluxos opostos", "A cor depende da direção em relação ao feixe: o fluxo se aproxima de um lado e se afasta do outro; no topo, fica perpendicular (sem cor)", "Aliasing", "Trombose no topo", "Espelho"],
    1,
    ["É o mesmo vaso.", "Correta.", "Aliasing tem mosaico e transição por cores claras.", "Ângulo de 90°, não trombo.", "Não."],
    "", "Kremkau — Doppler colorido");

  q("2026-12-02", "fis", TD, preto(`<rect x="20" y="30" width="180" height="230" fill="#262626"/><rect x="220" y="30" width="180" height="230" fill="#262626"/>` + Array.from({ length: 8 }, (_, i) => Array.from({ length: 8 }, (_, j) => `<rect x="${50 + i * 15}" y="${80 + j * 15}" width="15" height="15" fill="${(i + j) % 3 ? "#5a5a5a" : "#8a8a8a"}"/>`).join("")).join("") + circ(110, 140, 26, "none", `stroke="#cfcfcf" stroke-width="2"`) + circ(310, 145, 50, "#3a3a3a", `stroke="#e6e6e6" stroke-width="2"`) + pontos(270, 105, 80, 80, 24, 1.4, "#9a9a9a") + txt(26, 22, "1 · zoom de leitura") + txt(226, 22, "2 · zoom de escrita") + txt(26, 274, "pixels maiores") + txt(226, 274, "mais linhas na região")),
    "Duas formas de ampliar um ovário pequeno: em 1 a imagem fica 'quadriculada'; em 2 os detalhes melhoram. Diferença entre elas:",
    ["Nenhuma", "Zoom de escrita (2) reescaneia a região com mais linhas e melhora a resolução; o de leitura (1) só amplia os pixels já armazenados", "O zoom de leitura melhora a resolução", "Zoom de escrita funciona em imagem congelada", "Os dois mudam a frequência"],
    1,
    ["Não.", "Correta — o de escrita é aplicado antes de congelar.", "Só amplia.", "É o contrário: precisa ser ao vivo.", "Não."],
    "", "Kremkau — pré e pós-processamento");

  q("2026-12-03", "fis", TD, linear(`<rect x="18" y="6" width="384" height="268" fill="#555"/>` + manchas() + txt(24, 22, "parênquima homogêneo · textura granulosa")),
    "A textura granulosa que aparece em tecidos homogêneos (fígado, miométrio, placenta) corresponde a:",
    ["Microestruturas reais de cada célula", "Speckle — padrão de interferência dos ecos; não representa a anatomia ponto a ponto", "Calcificações", "Ruído elétrico", "Lobo lateral"],
    1,
    ["As células são muito menores que a resolução.", "Correta — a imagem composta (compound) e filtros reduzem o speckle.", "Não.", "Não.", "Não."],
    "", "Kremkau — formação da imagem");

  /* ===================== GINECOLOGIA ===================== */
  q("2026-12-09", "gine", TG, setor(UT + ENDO + circ(270, 110, 30, "#d8d8d8") + `<path d="M246 140 L230 266 M294 140 L310 266" stroke="#000" stroke-width="2" opacity=".5"/>` + seta(350, 50, 290, 92) + txt(24, 22, "62 anos · achado ocasional · sem fluxo interno")),
    "Nódulo miometrial bem delimitado, muito hiperecogênico e homogêneo, sem fluxo interno (seta), confirmado como gordura na RM. Diagnóstico:",
    ["Sarcoma", "Lipoleiomioma", "Adenomiose", "Calcificação distrófica", "Pólipo"],
    1,
    ["Heterogêneo com necrose e fluxo irregular.", "Correta — variante benigna rara de mioma com gordura.", "Mal definida, com cistos.", "Teria sombra densa.", "Fica na cavidade."],
    "", "Rumack — útero");

  q("2026-12-23", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + circ(210, 140, 52, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M180 108 Q186 100 194 110Z" fill="#cfcfcf"/>` + cal(180, 112, 196, 112, "") + txt(130, 86, "componente sólido de 5 mm") + txt(24, 22, "45 anos · cisto unilocular de 6 cm · sem fluxo")),
    "Cisto unilocular de 6 cm com um único componente sólido de 5 mm, sem fluxo. Pelas regras simples da IOTA, o achado é:",
    ["M1", "B2 — componentes sólidos com maior diâmetro < 7 mm", "M3", "B5", "Inconclusivo"],
    1,
    ["M1 é tumor sólido irregular.", "Correta.", "M3 é ascite.", "B5 é ausência de fluxo (color score 1).", "Só se houver B e M ao mesmo tempo."],
    "B1 unilocular · B2 sólido < 7 mm · B3 sombra · B4 multilocular liso < 10 cm · B5 sem fluxo.", "IOTA — regras simples");

  q("2026-12-24", "gine", TG, setor(elip(210, 150, 110, 84, "#6a6a6a") + `<path d="M140 100 Q210 70 290 110 Q300 180 240 210 Q170 220 140 180Z" fill="#8a8a8a"/>` + `<path d="M150 210 L130 266 L230 266 L210 210Z" fill="#000" opacity=".6"/>` + cor(250, 140, 10, 16) + cor(200, 120, 6, 10) + txt(24, 22, "52 anos · massa sólida irregular com sombra acústica")),
    "Massa sólida de contorno irregular (característica M) que também produz sombra acústica (característica B). Pelas regras simples da IOTA, e o que fazer?",
    ["Benigna, pois há sombra", "Inconclusiva (B e M) — usar ADNEX ou exame por ultrassonografista experiente", "Maligna, pois há M", "O-RADS 2", "Ignorar a sombra"],
    1,
    ["Não se anula o M.", "Correta.", "Também há B.", "Não.", "Não."],
    "", "IOTA — regras simples e ADNEX");

  q("2026-12-22", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + circ(210, 140, 56, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M170 150 Q180 120 210 126 Q240 118 246 150 Q232 176 210 168 Q188 178 170 150Z" fill="#9a9a9a"/><path d="M170 150 Q190 142 210 152 Q230 140 246 150" stroke="#050505" stroke-width="3" fill="none"/>` + seta(330, 60, 240, 130) + txt(24, 22, "27 anos · dor há 4 dias · sem fluxo na área ecogênica")),
    "Cisto com área ecogênica interna de bordas côncavas (retraída), avascular ao color (seta). Diagnóstico mais provável:",
    ["Papila — O-RADS 4", "Cisto hemorrágico com coágulo retraído", "Dermoide", "Cistoadenofibroma", "Carcinoma"],
    1,
    ["Papila tem borda convexa e costuma ter fluxo.", "Correta — controlar em 8–12 semanas se necessário.", "Gordura/sombra.", "Projeções sólidas com fluxo.", "Não."],
    "", "O-RADS 2022 — lesões clássicas");

  q("2027-01-06", "gine", TG, preto(`<path d="M30 60 Q120 30 250 60 L250 200 Q120 230 30 200Z" fill="#6a6a6a"/>` + `<path d="M250 60 Q330 80 390 140 Q340 200 250 200Z" fill="#7a7a7a"/>` + `<path d="M250 66 Q262 130 250 196" stroke="#050505" stroke-width="12" fill="none"/>` + pontos(244, 80, 14, 110, 8, 2, "#8a8a8a") + num(140, 130, 1) + num(320, 140, 2) + seta(220, 250, 252, 196) + txt(18, 22, "flanco direito · espaço hepatorrenal") + txt(18, 270, "β-hCG positivo · PA 80/50")),
    "Mulher com β-hCG positivo, dor e hipotensão: líquido com ecos no espaço hepatorrenal (entre fígado 1 e rim 2) (seta). Conduta:",
    ["Repetir β-hCG em 48 h", "Hemoperitônio volumoso — provável ectópica rota; cirurgia de urgência", "Metotrexato", "Alta", "Ressonância"],
    1,
    ["Paciente instável.", "Correta — líquido no Morison indica sangramento importante.", "Contraindicado com instabilidade/ruptura.", "Não.", "Não."],
    "", "ESHRE — gestação ectópica (2020)");

  q("2027-01-09", "gine", TG, setor(UT + ENDO + `<line x1="200" y1="110" x2="200" y2="176" stroke="#f8f8f8" stroke-width="5"/><line x1="186" y1="112" x2="214" y2="112" stroke="#f8f8f8" stroke-width="5"/>` + txt(24, 22, "sagital · DIU de cobre")),
    "Corte sagital: a haste do DIU aparece perpendicular ao eixo da cavidade, cruzando-a de parede a parede no corpo uterino. Interpretação:",
    ["Bem posicionado", "DIU rodado/transverso — mal posicionado; confirmar no 3D coronal e considerar troca", "Perfuração completa", "Expulsão", "Gestação"],
    1,
    ["A haste deveria acompanhar o eixo longo da cavidade, com braços no fundo.", "Correta — risco de encravamento e falha.", "Estaria fora do útero.", "Estaria no colo/fora.", "Não."],
    "", "Rumack — DIU");

  q("2027-01-12", "gine", TG, setor(`<ellipse cx="150" cy="90" rx="60" ry="30" fill="#6f6f6f"/>` + `<path d="M190 120 L300 150" stroke="#cfcfcf" stroke-width="3"/>` + [[220, 160], [250, 176], [236, 196], [270, 200], [210, 190], [262, 150]].map(([x, y]) => circ(x, y, 16, "#7a7a7a", `stroke="#bdbdbd" stroke-width="1.5"`)).join("") + seta(340, 250, 276, 208) + txt(24, 22, "menina de 3 anos · sangramento vaginal · massa em 'cacho'")),
    "Menina de 3 anos com sangramento vaginal: massa polipoide multilobulada em 'cacho de uva' na vagina (seta), vascularizada. Hipótese principal:",
    ["Corpo estranho", "Rabdomiossarcoma embrionário (sarcoma botrioide)", "Pólipo endocervical", "Prolapso uretral", "Hímen imperfurado"],
    1,
    ["Teria sombra e não seria vascularizado.", "Correta — encaminhar à oncologia pediátrica.", "Raro na infância.", "Massa na uretra, anterior.", "Sem massa."],
    "", "Rumack — pelve pediátrica");

  q("2027-01-14", "gine", TG, preto(`<path d="M80 50 Q140 40 190 80 L210 130 L230 80 Q280 40 340 50 Q370 120 320 180 Q270 240 210 250 Q150 240 100 180 Q50 120 80 50Z" fill="#6f6f6f"/><path d="M110 70 Q150 70 180 110 L196 190 L224 190 L240 110 Q270 70 310 70 L280 130 L236 210 L184 210 L140 130Z" fill="#c4c4c4"/>` + cal(210, 80, 210, 130, "") + txt(216, 100, "endentação > 50%") + txt(18, 22, "3D coronal")),
    "3D coronal: contorno externo do fundo com endentação maior que 50% da espessura da parede, dividindo o corpo em dois. Pela ESHRE/ESGE:",
    ["U2 — septado", "U3 — bicorporal", "U1 — dismórfico", "U4 — hemiútero", "U0 — normal"],
    1,
    ["Contorno externo normal (endentação < 50%).", "Correta — antigo 'bicorno'.", "Não.", "Um só corno.", "Não."],
    "O 3D coronal é o plano de escolha.", "ESHRE/ESGE 2016");

  q("2026-12-15", "gine", TG, setor(UT + `<path d="M85 142 Q200 104 315 142 Q200 180 85 142Z" fill="#a8a8a8"/>` + vaso("M150 180 Q160 150 150 130", "#e0362c") + vaso("M200 186 Q190 150 210 120", "#e0362c") + vaso("M240 184 Q250 160 236 130 Q230 120 244 112", "#2f6fdb") + vaso("M270 176 Q264 150 278 128", "#e0362c") + txt(24, 22, "66 anos · sangramento pós-menopausa · endométrio de 16 mm")),
    "Endométrio espessado e heterogêneo com múltiplos vasos entrando por vários pontos, de trajeto irregular. Pela terminologia IETA, este padrão vascular:",
    ["Vaso único pedicular — pólipo", "Vasos múltiplos multifocais — maior suspeita de malignidade", "Ausência de fluxo — benigno", "Fluxo circunferencial — mioma", "Normal"],
    1,
    ["Vaso único sugere pólipo.", "Correta — biópsia/histeroscopia.", "Não.", "Não.", "Não."],
    "", "IETA — Leone 2010");

  /* ===================== OBSTETRÍCIA ===================== */
  q("2027-01-20", "obst", TO, preto(`<rect x="20" y="30" width="180" height="230" fill="#1e1e1e"/><rect x="220" y="30" width="180" height="230" fill="#1e1e1e"/>` + `<path d="M40 120 Q110 90 180 120 L180 200 Q110 230 40 200Z" fill="#6f6f6f"/><path d="M240 120 Q310 90 380 120 L380 200 Q310 230 240 200Z" fill="#6f6f6f"/>` + elip(90, 180, 22, 14, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + elip(332, 150, 22, 14, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + seta(300, 70, 322, 136) + txt(26, 22, "1 · saco no istmo") + txt(226, 22, "2 · após pressão do transdutor") + txt(26, 274, "cesárea anterior · sangramento") + txt(226, 274, "saco deslizou para o canal")),
    "Saco gestacional irregular, sem embrião, na região ístmica de paciente com cesárea; com pressão do transdutor, ele desliza pelo canal (2). Diagnóstico:",
    ["Gestação em cicatriz de cesárea", "Aborto em curso (sinal do deslizamento positivo)", "Gestação cervical", "Ectópica intersticial", "Mola"],
    1,
    ["Implantada na cicatriz, não desliza e tem fluxo peritrofoblástico.", "Correta.", "Fixa no colo, com fluxo.", "Corno uterino.", "Não."],
    "", "ESHRE — gestação ectópica; literatura de gestação em cicatriz");

  q("2027-01-21", "obst", TO, setor(UT + ENDO + circ(240, 180, 30, "#4a4a4a") + `<rect x="214" y="160" width="10" height="8" fill="#e0362c"/><rect x="230" y="168" width="10" height="8" fill="#ffd400"/><rect x="250" y="176" width="10" height="8" fill="#2f6fdb"/><rect x="236" y="190" width="10" height="8" fill="#e0362c"/><rect x="254" y="160" width="10" height="8" fill="#ff8a00"/>` + seta(340, 250, 266, 200) + txt(24, 22, "8 semanas após esvaziamento de mola · β-hCG subindo") + txt(24, 270, "IR 0,30 · PSV alta")),
    "Oito semanas após esvaziamento de mola, β-hCG em ascensão: lesão miometrial hipervascular, de baixa resistência, sem saco gestacional (seta). Diagnóstico:",
    ["Restos de mola — nova curetagem", "Neoplasia trofoblástica gestacional (mola invasora/coriocarcinoma)", "Mioma", "Gestação nova", "Adenomiose"],
    1,
    ["Curetagem repetida não trata invasão e pode perfurar.", "Correta — o diagnóstico é pelo β-hCG; o ultrassom avalia a extensão.", "Não.", "Não há saco.", "Não."],
    "Quimioterapia é o tratamento principal.", "FIGO — NTG");

  q("2027-01-22", "obst", TO, setor(UT + circ(210, 140, 60, "#050505", `stroke="#d6d6d6" stroke-width="3"`) + elip(196, 146, 34, 14, "#bdbdbd") + circ(244, 146, 10, "none", `stroke="#f2f2f2" stroke-width="3"`) + cal(162, 146, 254, 146, "CCN") + txt(24, 22, "datação · 9 semanas")),
    "Medida do CCN para datação: o calibrador distal foi colocado além do embrião, sobre a vesícula vitelínica. Consequência:",
    ["Nenhuma", "Superestima o CCN e a idade gestacional — a vesícula não faz parte do embrião", "Subestima a idade", "Só altera o risco de T21", "É a técnica recomendada"],
    1,
    ["Não.", "Correta — medir o maior comprimento do embrião, em posição neutra.", "Não.", "Afeta a datação e todos os cálculos.", "Não."],
    "", "ISUOG — 1º trimestre (2023)");

  q("2027-01-25", "obst", TO, preto(`<path d="M60 140 L250 140" stroke="#e6e6e6" stroke-width="18" stroke-dasharray="14 6"/>` + `<path d="M60 120 Q160 112 250 122 L250 158 Q160 168 60 160Z" fill="none" stroke="#9a9a9a" stroke-width="2"/>` + `<path d="M250 110 Q330 130 360 200" stroke="#6a6a6a" stroke-width="30" fill="none"/>` + seta(300, 60, 254, 134) + txt(18, 22, "coluna sagital · 20 semanas · mãe com diabetes pré-gestacional") + txt(18, 270, "membros inferiores hipoplásicos")),
    "Filho de mãe com diabetes pré-gestacional: a coluna termina abruptamente na região lombar (seta), sem sacro, com membros inferiores hipoplásicos. Diagnóstico:",
    ["Mielomeningocele", "Síndrome de regressão caudal (agenesia sacral)", "Teratoma sacrococcígeo", "Displasia tanatofórica", "Normal"],
    1,
    ["Defeito posterior com saco.", "Correta — a anomalia mais típica do diabetes materno.", "Massa sacral.", "Ossos longos curtos.", "Não."],
    "Sirenomelia é a forma extrema (membros fundidos).", "Callen — coluna fetal");

  q("2027-01-26", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="160" ry="112" fill="#050505" stroke="#e6e6e6" stroke-width="7"/>` + FOICE + elip(196, 190, 20, 14, "#6a6a6a") + elip(224, 190, 20, 14, "#6a6a6a") + `<path d="M180 220 Q210 246 240 220 Q210 236 180 220Z" fill="#6a6a6a"/>` + txt(18, 22, "axial · 24 semanas · tálamos e cerebelo presentes")),
    "Crânio com 24 semanas totalmente preenchido por líquido, sem córtex visível; foice presente, tálamos e fossa posterior preservados. Diagnóstico:",
    ["Holoprosencefalia alobar", "Hidranencefalia", "Hidrocefalia grave", "Esquizencefalia", "Porencefalia"],
    1,
    ["Sem foice e com tálamos fundidos.", "Correta — destruição dos hemisférios (território das carótidas).", "Manto cortical fino presente.", "Fenda revestida de córtex.", "Cavidade focal."],
    "", "ISUOG — SNC");

  q("2027-01-27", "obst", TO, preto(`<circle cx="210" cy="150" r="110" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/>` + circ(210, 250, 12, "#e6e6e6") + `<line x1="210" y1="250" x2="210" y2="40" stroke="#7fd3ff" stroke-width="1.5" stroke-dasharray="4 4"/>` + `<path d="M150 150 L250 90 L320 160 L240 220Z" fill="#6a6a6a" stroke="#cfcfcf" stroke-width="2"/>` + `<line x1="210" y1="155" x2="320" y2="70" stroke="#ffd400" stroke-width="2"/>` + `<path d="M210 120 A35 35 0 0 1 238 133" stroke="#ffd400" stroke-width="2" fill="none"/>` + txt(244, 120, "eixo 38°") + circ(150, 170, 24, "#3a3a3a") + txt(18, 22, "4 câmaras · 22 semanas") + txt(18, 270, "massa ecogênica no hemitórax esquerdo")),
    "Corte de 4 câmaras: eixo cardíaco de 38° com o coração desviado. Sobre o eixo cardíaco fetal:",
    ["Normal é 90°", "Normal ≈ 45° ± 20°; fora disso, procurar massa torácica, hérnia diafragmática ou cardiopatia", "Não tem utilidade", "Só se mede no 3º trimestre", "Eixo à direita é sempre normal"],
    1,
    ["Não.", "Correta — aqui está no limite e há deslocamento do coração por massa.", "Ajuda a rastrear cardiopatias.", "Mede-se desde o 1º trimestre.", "Não."],
    "", "ISUOG — coração (2023)");

  q("2027-01-29", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="160" ry="100" fill="#4f4f4f"/>` + elip(140, 170, 50, 26, "#6a6a6a") + circ(150, 110, 30, "#8a8a8a", `stroke="#cfcfcf" stroke-width="2"`) + circ(160, 104, 9, "#050505") + elip(290, 130, 70, 50, "#6a6a6a") + num(110, 70, 1) + txt(260, 130, "fígado") + txt(18, 22, "coronal · 34 semanas · massa acima do rim direito")),
    "Feto de 34 semanas: massa sólido-cística acima do rim direito, separada dele e do fígado (1). Hipótese principal:",
    ["Rim multicístico", "Neuroblastoma (adrenal)", "Sequestro extralobar — típico à direita no 3º trimestre", "Hepatoblastoma", "Cisto de colédoco"],
    1,
    ["Substitui o rim.", "Correta — tumor fetal mais comum da adrenal, em geral no 3º trimestre.", "Costuma ser à esquerda e ecogênico, no 2º trimestre.", "Dentro do fígado.", "No hilo hepático."],
    "Bom prognóstico na maioria dos casos fetais.", "Callen — massas abdominais");

  q("2027-02-03", "obst", TO, preto(`<rect x="20" y="30" width="180" height="230" fill="#080808"/><rect x="220" y="30" width="180" height="230" fill="#080808"/>` + Array.from({ length: 3 }, (_, k) => `<path d="M${30 + k * 56} 220 L${40 + k * 56} 80 L${84 + k * 56} 170 L${86 + k * 56} 220Z" fill="#e6e6e6"/><path d="M${230 + k * 56} 220 L${240 + k * 56} 90 L${284 + k * 56} 150 L${286 + k * 56} 220Z" fill="#e6e6e6"/>`).join("") + txt(26, 22, "1 · perto da inserção fetal") + txt(226, 22, "2 · perto da placenta") + txt(26, 274, "IP 1,25") + txt(226, 274, "IP 0,95")),
    "Mesma artéria umbilical medida em dois segmentos: IP 1,25 junto à inserção abdominal fetal e 0,95 junto à placenta. Sobre a técnica:",
    ["Os valores devem ser iguais; um está errado", "O IP é maior perto do feto e menor perto da placenta — padronizar em alça livre", "Medir sempre perto da placenta para ter valores menores", "Medir sempre na inserção fetal", "O segmento não importa"],
    1,
    ["A impedância varia ao longo do cordão.", "Correta — as curvas de referência usam alça livre (ou especificam o local).", "Não.", "Não.", "Importa."],
    "", "ISUOG — Doppler (2021)");

  q("2027-02-12", "obst", TO, preto(`<rect x="20" y="30" width="180" height="230" fill="#1e1e1e"/><rect x="220" y="30" width="180" height="230" fill="#1e1e1e"/>` + elip(110, 80, 80, 40, "#050505") + `<path d="M50 150 L170 170" stroke="#cfcfcf" stroke-width="3"/><path d="M40 140 Q110 120 180 150 L180 190 Q110 196 40 180Z" fill="#6f6f6f" opacity=".7"/>` + `<path d="M260 150 L340 160" stroke="#cfcfcf" stroke-width="3"/><path d="M250 140 Q300 124 350 146 L350 180 Q300 186 250 174Z" fill="#6f6f6f" opacity=".7"/>` + txt(26, 22, "1 · abdominal, bexiga cheia: 42 mm") + txt(226, 22, "2 · transvaginal, bexiga vazia: 24 mm") + txt(26, 274, "bexiga")),
    "Mesmo colo, 22 semanas: 42 mm por via abdominal com bexiga cheia e 24 mm por via transvaginal com bexiga vazia. Qual medida vale e por quê?",
    ["A abdominal — mais confortável", "A transvaginal — a bexiga cheia comprime e alonga falsamente o colo", "A média das duas", "Nenhuma", "A maior, por segurança"],
    1,
    ["Não.", "Correta — 24 mm é colo curto.", "Não.", "Não.", "Não."],
    "Técnica: bexiga vazia, sem pressão excessiva, 3 medidas, menor válida.", "ISUOG — colo (2022)");

  q("2027-02-16", "obst", TO, setor(`<path d="M150 70 Q210 60 270 80" stroke="#f2f2f2" stroke-width="2"/>` + elip(130, 140, 60, 50, "#5a5a5a") + elip(300, 150, 50, 44, "#5a5a5a") + circ(130, 160, 16, "#050505") + `<path d="M210 70 L210 266" stroke="#f2f2f2" stroke-width="2"/>` + txt(316, 138, "?") + txt(24, 22, "monocoriônica · 20 semanas") + txt(24, 270, "receptor MBV 9 cm · doador MBV 1,5 cm, bexiga não vista") + txt(256, 120, "doador") + txt(96, 90, "receptor")),
    "Monocoriônica de 20 semanas: receptor com MBV de 9 cm e bexiga distendida; doador com MBV de 1,5 cm e bexiga não visualizada durante o exame. Doppler normal. Estágio de Quintero:",
    ["I", "II", "III", "IV", "V"],
    1,
    ["Bexiga do doador ainda visível.", "Correta — bexiga do doador não visível.", "Doppler crítico.", "Hidropsia.", "Óbito."],
    "Tratamento de escolha (16–26 semanas): laser fetoscópico.", "Quintero 1999; ISUOG gemelar");

  q("2027-02-18", "obst", TO, preto(`<ellipse cx="210" cy="150" rx="110" ry="80" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="6"/>` + `<path d="M120 90 Q170 30 250 40 Q300 50 320 100" stroke="#8a8a8a" stroke-width="10" fill="none"/>` + `<path d="M150 120 Q210 100 270 120 M150 180 Q210 200 270 180" stroke="#050505" stroke-width="22" fill="none"/>` + [[118, 140], [124, 170], [300, 140], [296, 170], [160, 220], [260, 220]].map(([x, y]) => circ(x, y, 4, "#fff")).join("") + seta(360, 40, 300, 60) + txt(18, 22, "axial · 30 semanas · PC < −3 DP")),
    "Feto com microcefalia grave, ventriculomegalia, calcificações na junção córtico-subcortical e pele do couro cabeludo redundante (seta), com artrogripose. Infecção mais provável:",
    ["Toxoplasmose", "Zika congênita", "Rubéola", "Parvovírus", "Sífilis"],
    1,
    ["Calcificações dispersas, sem pele redundante típica.", "Correta — o colapso do crânio deixa pele redundante.", "Catarata, cardiopatia.", "Hidropsia.", "Hepatomegalia, placenta espessa."],
    "CMV: calcificações periventriculares.", "ISUOG — infecções (2020)");

  q("2027-02-11", "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 150 Q210 130 60 150Z" fill="#9a9a9a"/>` + `<path d="M120 150 Q210 140 300 150 L300 190 Q210 200 120 190Z" fill="#8f8f8f"/>` + `<path d="M60 150 Q210 130 360 150" stroke="#cfcfcf" stroke-width="1" stroke-dasharray="3 3"/>` + cal(210, 52, 210, 194, "7 cm") + txt(24, 22, "33 semanas · dor súbita · útero hipertônico")),
    "Gestante de 33 semanas com dor súbita e hipertonia: a placenta parece espessada (7 cm) e heterogênea, com área isoecoica à placenta junto à base. Sobre o ultrassom no DPP:",
    ["Ultrassom normal exclui DPP", "O hematoma agudo pode ser isoecoico e simular placenta espessa; o diagnóstico é clínico e o ultrassom tem baixa sensibilidade", "Sempre se vê coleção anecoica", "O Doppler é diagnóstico", "Indica placenta acreta"],
    1,
    ["Falso — a maioria dos DPP não é vista.", "Correta.", "O aspecto muda com o tempo.", "Não.", "Não."],
    "", "Callen — descolamento");

  /* ===================== MAMA ===================== */
  q("2027-02-27", "mama", TM, preto(`<rect x="20" y="30" width="180" height="230" fill="#4a4a4a"/><rect x="220" y="30" width="180" height="230" fill="#2f6fdb" opacity=".45"/>` + `<rect x="220" y="30" width="180" height="230" fill="#2fb34a" opacity=".25"/>` + elip(110, 140, 30, 22, "#2a2a2a") + elip(310, 140, 50, 36, "#1f3f9a") + txt(26, 22, "1 · modo B: 12 mm") + txt(226, 22, "2 · elastografia (strain): 20 mm") + txt(226, 274, "azul = duro")),
    "Elastografia por strain: a área dura (azul) é bem maior que a lesão no modo B (20 × 12 mm). Interpretação:",
    ["Típico de cisto", "Relação elastografia/modo B > 1 favorece malignidade (infiltração do estroma)", "Típico de fibroadenoma", "Artefato sem significado", "Indica lipoma"],
    1,
    ["Cisto tem padrão em 'olho de boi' (BGR).", "Correta — a elastografia complementa, não substitui o BI-RADS.", "Costuma ser igual ou menor.", "Não.", "Não."],
    "", "WFUMB — elastografia de mama");

  q("2027-02-26", "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="50" fill="#4a4a4a"/><rect x="18" y="67" width="384" height="50" fill="#6a6a6a"/><rect x="18" y="140" width="384" height="40" fill="#6a6a6a"/><rect x="18" y="200" width="384" height="74" fill="#565656"/>` + elip(210, 128, 30, 12, "#2a2a2a") + elip(210, 128, 10, 4, "#cfcfcf") + num(380, 92, 1) + num(380, 160, 2) + seta(320, 250, 236, 136) + txt(24, 270, "entre o peitoral maior (1) e o menor (2)")),
    "Linfonodo localizado entre os músculos peitoral maior (1) e peitoral menor (2) (seta). Como se chama esse grupo?",
    ["Mamário interno", "Interpeitoral (de Rotter) — nível II", "Nível I", "Supraclavicular", "Intramamário"],
    1,
    ["Paraesternal, nos espaços intercostais.", "Correta.", "Lateral ao peitoral menor.", "Acima da clavícula.", "Dentro do parênquima."],
    "Nível I lateral, II atrás/entre os peitorais, III medial ao peitoral menor.", "Stavros — linfonodos");

  q("2027-03-02", "mama", TM, linear(MAMA + `<path d="M180 80 L250 80 L280 266 L150 266Z" fill="#000" opacity=".65"/>` + `<path d="M190 74 Q215 90 240 74" stroke="#4a4a4a" stroke-width="8" fill="none"/>` + seta(340, 60, 246, 92) + txt(24, 270, "mamografia: distorção arquitetural")),
    "Área com sombra acústica posterior intensa e sem massa bem definida (seta), correspondendo a distorção na mamografia. Tipo histológico que classicamente se apresenta assim:",
    ["Carcinoma mucinoso", "Carcinoma lobular invasivo", "Carcinoma medular", "Papiloma", "Fibroadenoma"],
    1,
    ["Circunscrito, com reforço.", "Correta — padrão infiltrativo em fila indiana.", "Circunscrito, com reforço.", "Intraductal.", "Circunscrito."],
    "", "Stavros — carcinomas");

  q("2027-03-03", "mama", TM, linear(MAMA + elip(110, 120, 26, 16, "#3a3a3a", `stroke="#bdbdbd" stroke-width="1.5"`) + elip(230, 140, 22, 14, "#3a3a3a", `stroke="#bdbdbd" stroke-width="1.5"`) + elip(330, 110, 24, 15, "#3a3a3a", `stroke="#bdbdbd" stroke-width="1.5"`) + txt(24, 270, "rastreamento · achados semelhantes também na outra mama")),
    "Rastreamento de mama densa: múltiplas massas ovais, circunscritas e semelhantes, nas duas mamas (pelo menos uma de cada lado). Categoria:",
    ["BI-RADS 3 para cada uma", "BI-RADS 2 — massas múltiplas bilaterais circunscritas", "BI-RADS 4A — biopsiar a maior", "BI-RADS 0", "BI-RADS 4B"],
    1,
    ["Massas múltiplas bilaterais semelhantes têm risco muito baixo.", "Correta — a menos que uma se destaque das demais.", "Só a que for diferente.", "Não.", "Não."],
    "", "Berg et al. (Radiology 2016); BI-RADS");

  q("2027-03-08", "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="60" fill="#4a4a4a"/>` + `<path d="M60 244 Q60 90 210 86 Q360 90 360 244Z" fill="#050505" stroke="#f2f2f2" stroke-width="7"/>` + `<path d="M110 150 Q140 130 170 150 M250 140 Q280 120 310 140" stroke="#bdbdbd" stroke-width="2" fill="none"/>` + seta(400, 60, 340, 120) + txt(24, 270, "dor e endurecimento da mama com prótese · Baker III")),
    "Prótese mamária com cápsula espessada e ecogênica, implante de forma arredondada (mais 'esférico') e dobras (seta), em mama endurecida e dolorosa. Diagnóstico:",
    ["Rotura intracapsular", "Contratura capsular", "Seroma tardio", "BIA-ALCL", "Normal"],
    1,
    ["Linhas paralelas dentro do implante (escada).", "Correta — diagnóstico principalmente clínico (Baker).", "Líquido ao redor.", "Seroma/massa > 1 ano após.", "Não."],
    "", "Stavros — implantes");

  q("2027-03-04", "mama", TM, linear(MAMA + `<path d="M196 16 L224 16 L228 30 L192 30Z" fill="#8a8a8a"/>` + `<path d="M210 36 Q230 60 260 70 Q300 76 320 50" stroke="#2a2a2a" stroke-width="14" fill="none"/>` + elip(250, 70, 30, 18, "#2a2a2a", `stroke="#e0362c" stroke-width="3"`) + `<path d="M320 50 L330 18" stroke="#2a2a2a" stroke-width="6"/>` + seta(370, 120, 300, 76) + txt(24, 270, "não lactante · fumante · 3º episódio")),
    "Mulher não lactante, fumante, com terceiro episódio de abscesso periareolar: coleção subareolar com trajeto até a pele junto à aréola (seta). Diagnóstico:",
    ["Mastite puerperal", "Abscesso subareolar recorrente (doença de Zuska) com fístula", "Carcinoma inflamatório", "Cisto sebáceo", "Galactocele"],
    1,
    ["Não amamenta.", "Correta — metaplasia escamosa dos ductos; tratamento cirúrgico do ducto.", "Pele espessa difusa.", "Na derme.", "Lactação."],
    "", "Stavros — mastites");
})();
