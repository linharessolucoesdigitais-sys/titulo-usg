/* Título USG — questões com imagem, lote 10 (30 EXTRAS ligadas aos temas). Esquemas próprios. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, espectro, umb, g } = U;
  const q0 = U.lote("im10-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const CORACAO = `<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/><line x1="210" y1="40" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/><line x1="80" y1="150" x2="340" y2="150" stroke="#cfcfcf" stroke-width="3"/>`;

  /* ===================== FÍSICA ===================== */
  q("2026-12-04", "fis", TD, preto(`<rect x="20" y="30" width="180" height="240" fill="#262626"/><rect x="220" y="30" width="180" height="240" fill="#262626"/>` + `<path d="M30 150 Q110 130 190 160" stroke="#050505" stroke-width="14" fill="none"/><path d="M230 150 Q310 130 390 160" stroke="#e0362c" stroke-width="12" fill="none"/>` + txt(26, 22, "1 · escala ±80 cm/s") + txt(226, 22, "2 · escala ±15 cm/s") + txt(26, 268, "vaso ovariano · sem cor") + txt(226, 268, "mesmo vaso")),
    "Vaso ovariano de fluxo lento sem nenhum sinal de cor com escala de ±80 cm/s (1); ao reduzir a escala para ±15 cm/s (2), o vaso se preenche. Conclusão:",
    ["Havia trombose que se resolveu", "Escala (PRF) alta demais esconde fluxos lentos — ajustar a escala à velocidade esperada", "Escala baixa causa ausência de cor", "O ganho de cor foi reduzido", "Artefato de espelho"],
    1,
    ["Não.", "Correta — erro clássico ao concluir 'sem fluxo' (ex.: torção).", "Escala baixa demais causa aliasing, não ausência.", "Não foi alterado.", "Não."],
    "Antes de dizer 'sem fluxo': escala baixa, filtro baixo, ganho alto, ângulo adequado.", "Kremkau — Doppler colorido");

  const faixa = (x, n) => Array.from({ length: n }, (_, k) => `<rect x="${x + 10}" y="${50 + k * (210 / n)}" width="160" height="${210 / n}" fill="rgb(${Math.round(30 + 200 * k / (n - 1))},${Math.round(30 + 200 * k / (n - 1))},${Math.round(30 + 200 * k / (n - 1))})"/>`).join("");
  q("2026-12-02", "fis", TD, preto(faixa(20, 4) + faixa(220, 14) + txt(26, 22, "1 · faixa dinâmica 40 dB") + txt(226, 22, "2 · faixa dinâmica 70 dB") + txt(26, 274, "mais contraste") + txt(226, 274, "mais tons de cinza")),
    "As duas escalas mostram o efeito de um controle: em 1, poucos tons de cinza e muito contraste; em 2, mais tons e imagem mais 'suave'. O controle é:",
    ["Ganho", "Faixa dinâmica (compressão)", "TGC", "Frequência", "Persistência"],
    1,
    ["Clareia tudo por igual.", "Correta — faixa menor = mais contraste; faixa maior = mais tons de cinza.", "Atua por profundidade.", "Muda resolução/penetração.", "Média temporal de quadros."],
    "", "Kremkau — processamento");

  q("2027-03-13", "fis", TD, preto(CRANIO + FOICE + `<path d="M210 6 L150 266" stroke="#ffd400" stroke-width="1.5" stroke-dasharray="4 4"/>` + `<rect x="168" y="150" width="18" height="12" fill="none" stroke="#ffd400" stroke-width="2"/>` + txt(18, 22, "Doppler pulsado da ACM · 30 semanas") + txt(290, 22, "MI 1,0 · TIB 1,8")),
    "Doppler pulsado da ACM com 30 semanas, com osso da calota no trajeto do feixe. Qual índice térmico deve ser monitorado e qual a conduta com o valor mostrado?",
    ["TIS; nenhuma", "TIB; acima de 1,0 limitar o tempo de exposição e reduzir potência", "MI; nenhuma", "TIC; trocar transdutor", "TIS; parar o exame"],
    1,
    ["TIS vale para partes moles (antes de 10 semanas).", "Correta — após 10 semanas, com osso no feixe, usar TIB; manter o mais baixo possível.", "MI é efeito mecânico.", "TIC é para crânio adulto.", "Não."],
    "", "ISUOG — segurança (2022); BMUS");

  /* ===================== GINECOLOGIA ===================== */
  q("2027-01-09", "gine", TG, setor(UT + ENDO + `<path d="M50 148 L60 132 L100 150 L60 168 Z" fill="#6f6f6f"/>` + `<line x1="40" y1="150" x2="112" y2="150" stroke="#f8f8f8" stroke-width="6"/><line x1="40" y1="138" x2="40" y2="162" stroke="#f8f8f8" stroke-width="6"/>` + num(120, 120, 1) + num(270, 110, 2) + txt(24, 22, "sagital · DIU de cobre há 2 meses")),
    "DIU de cobre colocado há 2 meses: a haste (1) está inteira no canal cervical e o fundo da cavidade (2) está vazio. Classificação e conduta:",
    ["Bem posicionado — nada", "Mal posicionado (expulsão parcial) — menor eficácia; retirar e recolocar ou trocar o método", "Perfuração — laparoscopia", "Encravado no miométrio", "Normal se o fio estiver visível"],
    1,
    ["A haste deveria estar no corpo, perto do fundo.", "Correta.", "O DIU está na cavidade/canal, não fora do útero.", "Não está no miométrio.", "Fio visível não garante posição."],
    "Distância do topo do DIU ao fundo > 2–3 cm sugere deslocamento.", "Rumack — DIU");

  q("2026-12-26", "gine", TG, setor(`<rect x="60" y="40" width="300" height="50" fill="#9a9a9a"/>` + pontos(60, 40, 300, 50, 40, 3, "#d0d0d0") + `<path d="M40 100 Q210 92 380 100 L398 266 L22 266Z" fill="#050505"/>` + elip(220, 190, 70, 50, "#6a6a6a") + circ(200, 186, 18, "#050505") + circ(240, 196, 14, "#050505") + num(370, 66, 1) + num(330, 130, 2) + txt(24, 22, "66 anos · distensão abdominal")),
    "Mulher de 66 anos com massa anexial sólido-cística, ascite volumosa (2) e espessamento nodular do omento (1). O-RADS e hipótese:",
    ["O-RADS 3 — cistoadenoma", "O-RADS 5 — carcinoma (provavelmente seroso de alto grau) com carcinomatose", "O-RADS 4 — borderline", "O-RADS 2 — endometrioma", "Síndrome de Meigs"],
    1,
    ["Não.", "Correta — ascite e/ou nódulos peritoneais = O-RADS 5.", "Não.", "Não.", "Meigs: fibroma sólido, sem omento nodular."],
    "Encaminhar a oncologia ginecológica.", "O-RADS US 2022");

  q("2026-12-25", "gine", TG, setor(elip(210, 140, 100, 72, "#7a7a7a") + circ(210, 140, 40, "#050505") + anel(210, 140, 76, 54, 6, 7, "#1a1a1a") + cal(170, 140, 250, 140, "2,4 cm") + txt(24, 22, "30 anos · 11º dia do ciclo")),
    "Mulher de 30 anos no 11º dia: estrutura anecoica de 2,4 cm, de paredes finas, no ovário. Pelo O-RADS US:",
    ["O-RADS 2 — seguimento em 8–12 semanas", "O-RADS 1 — ovário normal (folículo ≤ 3 cm na pré-menopausa); sem seguimento", "O-RADS 3", "O-RADS 0", "Cisto funcional que exige RM"],
    1,
    ["Cisto simples > 3 cm a 5 cm é O-RADS 2 sem seguimento; 2,4 cm é folículo.", "Correta — não chamar de 'cisto'.", "Não.", "Avaliação completa.", "Não."],
    "", "O-RADS US 2022");

  q("2026-12-17", "gine", TG, setor(UT + `<path d="M85 142 Q200 116 315 142 Q200 168 85 142Z" fill="#c4c4c4"/><path d="M110 142 Q200 128 290 142 Q200 156 110 142Z" fill="#050505"/>` + cal(200, 120, 200, 128, "") + cal(200, 156, 200, 164, "") + txt(210, 112, "1,5 mm") + txt(210, 180, "1,4 mm") + txt(24, 22, "70 anos · assintomática · líquido na cavidade")),
    "Mulher de 70 anos assintomática com pequena quantidade de líquido na cavidade e endométrio fino ao redor. A medida correta do endométrio é:",
    ["Incluir o líquido na espessura total", "Medir as duas camadas separadamente, excluindo o líquido, e somar (aqui 2,9 mm)", "Medir só a camada mais espessa", "Não se mede com líquido", "Medir o líquido"],
    1,
    ["Superestima.", "Correta — camadas finas e regulares tranquilizam.", "Não.", "Mede-se sim.", "Não."],
    "Líquido com endométrio fino costuma decorrer de estenose cervical.", "IETA — Leone 2010");

  q("2026-12-08", "gine", TG, setor(`<path d="M120 110 Q200 60 300 90 Q350 120 320 170 Q300 210 250 210" stroke="#6f6f6f" stroke-width="64" fill="none" stroke-linecap="round"/><path d="M130 110 Q200 74 290 98 Q330 124 310 164 Q292 196 254 200" stroke="#c4c4c4" stroke-width="5" fill="none"/>` + elip(120, 200, 40, 30, "#6a6a6a") + num(330, 70, 1) + num(70, 200, 2) + txt(24, 22, "sagital · fundo voltado para trás · colo anteriorizado")),
    "Útero em forma de 'ponto de interrogação': corpo fletido para trás (1), fundo voltado para o fundo de saco e colo anteriorizado, com ovário (2) aderido atrás. A que este sinal se associa?",
    ["Útero normal em retroversão", "Endometriose posterior profunda e adenomiose", "Gestação", "Mioma pediculado", "Síndrome de Asherman"],
    1,
    ["Retroversão simples não deixa o corpo 'preso' com colo voltado para a bexiga.", "Correta — sinal do ponto de interrogação.", "Não.", "Não.", "Não."],
    "", "Di Donato et al. — question mark sign");

  q("2026-12-19", "gine", TG, setor(UT + `<path d="M85 142 Q200 100 315 142 Q200 184 85 142Z" fill="#050505"/>` + `<path d="M180 168 A38 38 0 0 1 256 168 L256 190 A38 38 0 0 1 180 190Z" fill="#4a4a4a"/>` + `<path d="M98 150 Q200 182 302 150" stroke="#bdbdbd" stroke-width="3" fill="none"/>` + seta(330, 70, 236, 142) + txt(24, 22, "histerossonografia · parede posterior")),
    "Histerossonografia: nódulo hipoecoico com menos da metade do volume dentro da cavidade, formando ângulo obtuso com a parede (seta). Classificação FIGO:",
    ["0", "2", "1", "4", "Pólipo"],
    1,
    ["Pedunculado, totalmente intracavitário.", "Correta — submucoso com < 50% intracavitário.", "≥ 50% intracavitário.", "Intramural puro.", "Ecogênico, sem sombra, com pedículo."],
    "Tipos 0 e 1: bons candidatos à histeroscopia.", "FIGO 2011/2018");

  q("2027-01-07", "gine", TG, linear(`<rect x="18" y="12" width="384" height="6" fill="#d8d8d8"/><rect x="18" y="18" width="384" height="70" fill="#4a4a4a"/><rect x="18" y="88" width="384" height="80" fill="#6a6a6a"/>` + `<path d="M180 80 Q200 54 230 66 Q256 60 250 92 Q262 120 228 124 Q200 132 186 112 Q170 96 180 80Z" fill="#2a2a2a"/>` + `<path d="M176 76 L160 64M250 70 L268 58M254 116 L272 128" stroke="#2a2a2a" stroke-width="3"/>` + seta(330, 200, 250, 120) + txt(24, 270, "cicatriz de Pfannenstiel · dor e aumento na menstruação")),
    "Mulher com cesárea prévia e nódulo doloroso na cicatriz, que aumenta na menstruação: lesão hipoecoica de bordas espiculadas no subcutâneo/aponeurose (seta). Diagnóstico:",
    ["Granuloma de fio", "Endometriose de parede abdominal", "Hérnia incisional", "Lipoma", "Seroma"],
    1,
    ["Não é cíclico.", "Correta — sintoma cíclico é a chave.", "Haveria conteúdo herniado que muda com Valsalva.", "Isoecoico, encapsulado.", "Anecoico."],
    "", "Literatura de endometriose extrapélvica");

  q("2027-01-12", "gine", TG, setor(circ(210, 140, 70, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + circ(160, 104, 14, "#050505", `stroke="#d6d6d6" stroke-width="2"`) + `<path d="M140 108 Q150 80 176 90" stroke="#7a7a7a" stroke-width="10" fill="none"/>` + seta(90, 60, 148, 98) + txt(24, 22, "recém-nascida · cisto abdominal de 4 cm")),
    "Recém-nascida com cisto abdominal de 4 cm; na parede do cisto, um pequeno cisto-filho (seta). O que este sinal indica?",
    ["Duplicação intestinal", "Origem ovariana do cisto", "Cisto de colédoco", "Linfangioma", "Hidronefrose"],
    1,
    ["Teria parede com camadas intestinais (sinal da dupla parede).", "Correta — o cisto-filho é um folículo no ovário (sinal do 'daughter cyst').", "Fica no hilo hepático.", "Multisseptado.", "Rim."],
    "Cistos > 4–5 cm têm maior risco de torção.", "Rumack — pelve pediátrica");

  q("2027-01-13", "gine", TG, preto(`<path d="M110 50 Q210 36 310 50 Q340 110 300 180 Q260 240 210 250 Q160 240 120 180 Q80 110 110 50Z" fill="#6f6f6f"/><path d="M130 76 L290 76 L250 100 L222 110 L222 200 L198 200 L198 110 L170 100Z" fill="#c4c4c4"/>` + txt(18, 22, "3D coronal · exposição intraútero ao DES na história")),
    "Reconstrução 3D coronal: cavidade em forma de T, com paredes laterais espessadas e contorno externo normal. Pela ESHRE/ESGE:",
    ["U0 — normal", "U1a — útero dismórfico em T", "U2 — septado", "U3 — bicorporal", "U4 — hemiútero"],
    1,
    ["Não.", "Correta — classicamente ligado ao dietilestilbestrol, hoje também a adenomiose/sinéquias.", "Septo projeta-se da linha média do fundo.", "Contorno externo seria endentado.", "Unicorno."],
    "", "ESHRE/ESGE 2016");

  /* ===================== OBSTETRÍCIA ===================== */
  q("2027-01-27", "obst", TO, preto(`<circle cx="210" cy="140" r="110" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/>` + circ(210, 238, 12, "#e6e6e6") + circ(140, 130, 26, "#050505") + `<path d="M230 90 L290 120 L270 180 L220 170Z" fill="#7a7a7a"/>` + num(110, 90, 1) + num(310, 110, 2) + txt(18, 22, "corte axial · lateralidade conferida pela posição fetal") + txt(30, 150, "D") + txt(380, 150, "E")),
    "Corte axial do abdome superior/tórax: estômago (1) à direita do feto e coração (2) com ápice à esquerda. Diagnóstico e o que investigar:",
    ["Situs solitus — normal", "Situs ambíguo (heterotaxia) — cardiopatia complexa, isomerismo, bloqueio AV e poliesplenia/asplenia", "Situs inversus total", "Hérnia diafragmática", "Atresia duodenal"],
    1,
    ["Estômago e coração estariam à esquerda.", "Correta — discordância entre abdome e coração.", "Seria tudo invertido (estômago à direita e coração à direita).", "Haveria conteúdo abdominal no tórax.", "Dupla bolha."],
    "Primeiro passo do coração fetal: definir a lateralidade.", "ISUOG — coração (2023)");

  q("2027-01-25", "obst", TO, preto(`<path d="M140 110 Q210 150 280 110 L290 200 Q210 240 130 200Z" fill="#6a6a6a" stroke="#cfcfcf" stroke-width="3"/>` + `<path d="M190 150 Q170 110 190 90 Q210 120 230 90 Q250 110 230 150 Z" fill="#9a9a9a" stroke="#e6e6e6" stroke-width="2"/>` + seta(320, 60, 236, 108) + txt(18, 22, "períneo · 28 semanas · feto masculino")),
    "Corte do períneo de feto masculino: o pênis curto e encurvado ventralmente entre as duas metades do escroto lembra uma tulipa (seta). Diagnóstico:",
    ["Normal", "Hipospádia (grave, com chordee)", "Hidrocele", "Criptorquidia isolada", "Megalouretra"],
    1,
    ["Não.", "Correta — sinal da tulipa; investigar síndromes e cariótipo/genitália ambígua.", "Líquido ao redor do testículo.", "Escroto vazio.", "Uretra dilatada."],
    "", "Callen — genitália fetal");

  q("2027-01-25", "obst", TO, preto(`<circle cx="210" cy="140" r="100" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/>` + circ(210, 228, 12, "#e6e6e6") + `<path d="M120 170 Q210 210 300 170 L300 190 Q210 236 120 190Z" fill="#050505"/>` + [[160, 110], [250, 130], [200, 160], [140, 150], [270, 100]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#fff"/><path d="M${x - 3} ${y + 6} L${x - 8} ${y + 30} L${x + 8} ${y + 30} L${x + 3} ${y + 6}Z" fill="#000" opacity=".7"/>`).join("") + seta(340, 50, 272, 94) + txt(18, 22, "abdome fetal · 30 semanas · ascite")),
    "Feto de 30 semanas com ascite e múltiplas calcificações puntiformes com sombra espalhadas pela cavidade peritoneal (seta). Hipótese principal e associação:",
    ["CMV — calcificações hepáticas isoladas", "Peritonite meconial (perfuração intestinal intraútero) — investigar fibrose cística", "Teratoma", "Normal", "Colelitíase fetal"],
    1,
    ["No CMV ficam no parênquima hepático, sem ascite peritoneal típica.", "Correta — pode formar pseudocisto meconial.", "Massa localizada.", "Não.", "Na vesícula."],
    "Avaliar alças dilatadas e poli-hidrâmnio.", "Callen — abdome fetal");

  q("2027-01-28", "obst", TO, preto(`<path d="M110 80 Q170 30 250 60 Q290 80 296 110 L302 130 Q312 140 302 150 L300 156 L300 186 Q296 200 282 210 Q240 232 200 232 Q140 230 110 180Z" fill="#6a6a6a" stroke="#d0d0d0" stroke-width="3"/><path d="M298 158 Q340 160 344 172 Q336 188 298 184Z" fill="#8a8a8a" stroke="#e6e6e6" stroke-width="2"/>` + seta(370, 230, 330, 182) + txt(18, 22, "perfil · 26 semanas · onfalocele e rins grandes")),
    "Feto de 26 semanas com onfalocele, rins aumentados e língua persistentemente protrusa (seta). Síndrome mais provável:",
    ["Trissomia 13", "Beckwith-Wiedemann", "Pierre Robin", "Down", "Meckel-Gruber"],
    1,
    ["Holoprosencefalia, fendas, polidactilia.", "Correta — macroglossia, onfalocele, organomegalia; risco de hipoglicemia neonatal e tumores (Wilms).", "Micrognatia.", "Macroglossia relativa, sem organomegalia.", "Rins policísticos + encefalocele + polidactilia."],
    "", "Callen — síndromes");

  q("2027-02-17", "obst", TO, espectro(t => Math.max(0, umb(0)(t) - 6), { lim: 100, rotulo: "artéria umbilical do feto menor · persistente em 3 exames" }),
    "Gemelar monocoriônica de 22 semanas: feto menor com PFE < P10 e discordância > 25%; a artéria umbilical dele mostra diástole ausente de forma persistente. Pela classificação de Gratacós:",
    ["Tipo I", "Tipo II", "Tipo III", "STFF estágio II", "TAPS"],
    1,
    ["Diástole positiva.", "Correta — diástole ausente/reversa persistente; pior prognóstico.", "Intermitente (ausente e positiva alternando).", "Exige oligo/poli.", "Discordância de ACM."],
    "Tipo III: risco de óbito súbito e lesão cerebral do maior.", "Gratacós (UOG 2007); ISUOG gemelar 2025");

  q("2027-02-16", "obst", TO, preto(`<rect x="20" y="30" width="180" height="240" fill="#121212"/><rect x="220" y="30" width="180" height="240" fill="#121212"/>` + `<path d="M30 30 L30 240 M220 30 L220 240" stroke="#333"/>` + `<rect x="34" y="200" width="160" height="2" fill="#7fd3ff"/><rect x="224" y="200" width="160" height="2" fill="#7fd3ff"/>` + Array.from({ length: 3 }, (_, k) => `<path d="M${44 + k * 50} 200 L${54 + k * 50} 70 L${76 + k * 50} 180 L${90 + k * 50} 200Z" fill="#e6e6e6"/><path d="M${234 + k * 50} 200 L${244 + k * 50} 150 L${266 + k * 50} 190 L${280 + k * 50} 200Z" fill="#e6e6e6"/>`).join("") + txt(26, 22, "ACM feto 1: 1,7 MoM") + txt(226, 22, "ACM feto 2: 0,8 MoM") + txt(26, 262, "placenta mais ecogênica") + txt(226, 262, "líquido normal nos dois")),
    "Gemelar monocoriônica de 28 semanas, sem discordância de líquido: PSV da ACM de 1,7 MoM no feto 1 e de 0,8 MoM no feto 2. Diagnóstico:",
    ["STFF estágio I", "TAPS (sequência anemia-policitemia) — feto 1 anêmico, feto 2 policitêmico", "RCF seletiva tipo II", "Normal", "Isoimunização"],
    1,
    ["Exige oligo/poli.", "Correta — critério: doador > 1,5 MoM e receptor < 1,0 MoM (ou diferença > 0,5 MoM).", "Diagnóstico é por peso e umbilical.", "Não.", "Afetaria ambos."],
    "Pode ser espontânea ou após laser.", "Tollenaar et al. (UOG 2019); ISUOG gemelar");

  q("2027-02-15", "obst", TO, setor(elip(120, 120, 46, 36, "#6a6a6a") + elip(300, 130, 46, 36, "#6a6a6a") + `<path d="M160 150 Q190 120 210 170 Q230 210 250 150 Q270 110 230 130 Q200 150 196 190 Q210 230 260 160" stroke="#e0362c" stroke-width="7" fill="none"/><path d="M170 170 Q200 200 220 140 Q240 100 260 180" stroke="#2f6fdb" stroke-width="7" fill="none"/>` + txt(24, 22, "gemelar · 16 semanas · sem membrana interfetal")),
    "Gemelar de 16 semanas, sem membrana interfetal em nenhum plano; ao color, os dois cordões formam um emaranhado único entre os fetos. Diagnóstico e implicação:",
    ["Dicoriônica — seguimento habitual", "Monoamniótica com entrelaçamento de cordões — seguimento intensivo e parto por cesárea por volta de 32–34 semanas", "Gemelar acárdico", "Gêmeos unidos", "STFF"],
    1,
    ["Haveria membrana espessa e lambda.", "Correta — entrelaçamento ocorre em quase todas as monoamnióticas.", "Um feto sem coração.", "Corpos fundidos.", "Exige oligo/poli."],
    "", "ISUOG — gemelar (2025)");

  q("2027-02-13", "obst", TO, setor(circ(210, 150, 80, "#4a4a4a", `stroke="#d6d6d6" stroke-width="5"`) + circ(178, 108, 14, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + circ(242, 108, 14, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M196 134 L210 150 L224 134" stroke="#bdbdbd" stroke-width="3" fill="none"/>` + txt(24, 22, "transabdominal · transverso suprapúbico · trabalho de parto")),
    "Ultrassom transabdominal suprapúbico em trabalho de parto: as duas órbitas e o nariz do feto estão voltados para o transdutor (anteriores). A posição é:",
    ["Occípito-anterior", "Occípito-posterior", "Occípito-transversa", "Pélvica", "Face"],
    1,
    ["Haveria occipital e coluna anteriores.", "Correta — face anterior = occipício posterior.", "Órbitas laterais.", "Não.", "Na face, o pescoço fica hiperestendido e a face é a parte que se apresenta."],
    "O ultrassom é mais preciso que o toque para a posição.", "ISUOG — intraparto (2018)");

  q("2027-02-10", "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 140 Q210 120 60 140Z" fill="#9a9a9a"/>` + elip(170, 100, 24, 12, "#050505") + elip(270, 96, 16, 9, "#050505") + pontos(150, 92, 30, 14, 4, 1.5, "#bdbdbd") + `<path d="M60 140 Q210 120 360 140" stroke="#5a5a5a" stroke-width="10" fill="none"/>` + txt(24, 22, "placenta posterior alta · sem cesárea · 30 semanas")),
    "Gestante sem cesárea e com placenta posterior alta: dois espaços anecoicos na placenta, com fluxo lento em 'redemoinho' no modo B, e miométrio preservado. Interpretação:",
    ["Acretismo placentário", "Lagos placentários (venosos) — sem significado clínico em geral", "Descolamento", "Corioangioma", "Infarto"],
    1,
    ["Sem fator de risco, sem perda da zona clara, placenta alta.", "Correta — achado comum.", "Coleção retro/subcoriônica.", "Massa sólida vascularizada.", "Área hipoecoica/heterogênea na base."],
    "Lacunas irregulares e numerosas com fluxo turbulento + cesárea prévia → acretismo.", "Callen — placenta");

  q("2027-02-19", "obst", TO, setor(`<path d="M30 70 Q210 40 390 70 L390 120 Q210 90 30 120Z" fill="#9a9a9a"/>` + `<path d="M60 200 Q210 260 360 200 Q330 150 220 150 Q100 160 60 200Z" fill="#555"/>` + `<line x1="110" y1="10" x2="180" y2="140" stroke="#f2f2f2" stroke-width="2.5"/><line x1="300" y1="10" x2="270" y2="140" stroke="#f2f2f2" stroke-width="2.5" stroke-dasharray="6 4"/>` + num(96, 30, 1) + num(316, 30, 2) + txt(24, 270, "amniocentese · placenta anterior")),
    "Amniocentese com placenta anterior. O trajeto 1 atravessa a placenta; o 2 chega a um bolsão livre pela borda da placenta, longe do feto e do cordão. Qual é a melhor escolha?",
    ["1 — a placenta protege o feto", "2 — evitar a placenta quando possível; se inevitável, cruzar onde ela é mais fina", "Tanto faz", "Adiar para 3º trimestre", "Fazer às cegas, no fundo uterino"],
    1,
    ["Aumenta sangramento/isoimunização.", "Correta — sempre guiado em tempo real.", "Não.", "Não.", "Nunca às cegas."],
    "Rh negativo: imunoglobulina anti-D após o procedimento.", "ISUOG — procedimentos (2016)");

  q("2027-02-18", "obst", TO, preto(CRANIO + FOICE + `<path d="M130 100 Q210 80 290 100" stroke="#050505" stroke-width="24" fill="none"/><path d="M130 180 Q210 200 290 180" stroke="#050505" stroke-width="24" fill="none"/>` + [[128, 88], [180, 84], [240, 84], [292, 90], [130, 192], [200, 210], [280, 196]].map(([x, y]) => circ(x, y, 4, "#fff")).join("") + circ(150, 106, 7, "#050505", `stroke="#bdbdbd"`) + seta(360, 40, 296, 86) + txt(18, 22, "axial · 30 semanas · PC < P3")),
    "Feto de 30 semanas com microcefalia, ventriculomegalia e calcificações em anel ao redor dos ventrículos (seta), além de pseudocistos periventriculares. A infecção mais provável é:",
    ["Toxoplasmose", "Citomegalovírus", "Rubéola", "Parvovírus B19", "Varicela"],
    1,
    ["Calcificações dispersas no parênquima/núcleos da base, macrocrania por hidrocefalia.", "Correta — padrão periventricular; também alterações do polo temporal e de giros.", "Cardiopatia e catarata.", "Anemia e hidropsia.", "Cicatrizes de pele e membros."],
    "", "ISUOG — infecções (2020)");

  q("2027-02-01", "obst", TO, preto(CRANIO + FOICE + `<path d="M170 170 Q210 210 250 170" stroke="#cfcfcf" stroke-width="3" fill="none"/>` + elip(186, 200, 22, 16, "#7a7a7a") + elip(234, 200, 22, 16, "#7a7a7a") + `<rect x="196" y="100" width="28" height="16" fill="#050505"/>` + seta(340, 250, 254, 206) + txt(18, 22, "plano escolhido para medir a circunferência cefálica")),
    "Imagem usada para medir a circunferência cefálica. Os hemisférios cerebelares (seta) aparecem no corte. O problema é:",
    ["Nenhum — é o plano correto", "Plano baixo/oblíquo: o plano transtalâmico não deve mostrar o cerebelo", "Falta o estômago", "A foice não deve aparecer", "O cavum não deve aparecer"],
    1,
    ["Não.", "Correta — plano transtalâmico: foice, cavum e tálamos; cerebelo fora.", "Não.", "A linha média aparece.", "O cavum faz parte."],
    "Plano errado superestima ou subestima a CC.", "ISUOG — biometria (2019)");

  /* ===================== MAMA ===================== */
  q("2027-03-11", "mama", TM, linear(`<rect x="18" y="12" width="384" height="6" fill="#d8d8d8"/><rect x="18" y="18" width="384" height="70" fill="#4a4a4a"/><rect x="18" y="88" width="384" height="186" fill="#6a6a6a"/>` + `<path d="M196 16 L224 16 L228 30 L192 30Z" fill="#8a8a8a"/>` + `<path d="M290 60 Q310 40 330 58 Q350 70 334 94 Q316 110 296 96 Q276 82 290 60Z" fill="#2a2a2a"/>` + `<path d="M286 56 L274 44M336 54 L348 40M340 96 L354 108" stroke="#2a2a2a" stroke-width="3"/>` + num(210, 46, 1) + seta(370, 160, 330, 100) + txt(24, 270, "homem de 68 anos · nódulo endurecido")),
    "Homem de 68 anos: massa irregular, espiculada, excêntrica em relação ao mamilo (1) (seta). Diagnóstico mais provável:",
    ["Ginecomastia nodular", "Carcinoma da mama masculina — BI-RADS 5", "Lipoma", "Pseudoginecomastia", "Cisto"],
    1,
    ["Ginecomastia é central, retroareolar, simétrica ao mamilo.", "Correta — excentricidade e espiculação.", "Não.", "Só gordura.", "Não."],
    "", "Stavros — mama masculina");

  q("2027-02-27", "mama", TM, linear(MAMA + `<path d="M180 110 Q210 90 250 104 Q270 130 248 156 Q214 170 190 150 Q170 130 180 110Z" fill="#2a2a2a"/>` + `<path d="M150 90 L200 120 L230 130 M260 80 L232 116 L220 140 M210 170 L214 140" stroke="#e0362c" stroke-width="3" fill="none"/>` + seta(340, 220, 246, 150) + txt(24, 270, "Doppler colorido")),
    "Massa sólida irregular com vasos que penetram em direção ao centro e se ramificam no seu interior (seta). Sobre o Doppler na mama:",
    ["Vasos penetrantes/ramificados favorecem malignidade, mas não mudam sozinhos a categoria de uma massa suspeita", "Ausência de fluxo garante benignidade", "Vasos só periféricos indicam carcinoma", "Doppler substitui a biópsia", "Fluxo interno só ocorre em fibroadenoma"],
    0,
    ["Correta — o Doppler é complementar.", "Carcinomas pequenos podem não ter fluxo detectável.", "Periféricos são mais típicos de lesões benignas.", "Não.", "Não."],
    "", "ACR BI-RADS 2013 — vascularização");

  q("2027-02-23", "mama", TM, linear(MAMA + `<path d="M170 110 L230 96 L262 112 L250 140 L272 160 L220 170 L180 156 L190 134Z" fill="#2a2a2a"/>` + seta(340, 60, 266, 110) + txt(24, 270, "massa de 14 mm")),
    "Massa cuja margem forma ângulos agudos em vários pontos (seta), sem espículas. Descritor de margem BI-RADS e significado:",
    ["Circunscrita — benigna", "Não circunscrita, angular — suspeita", "Microlobulada — benigna", "Indistinta — benigna", "Espiculada"],
    1,
    ["Não.", "Correta — angular é um dos subtipos de margem não circunscrita.", "Pequenas ondulações.", "Sem demarcação nítida — também suspeita.", "Sem linhas irradiando."],
    "Margens não circunscritas: indistinta, angular, microlobulada, espiculada.", "ACR BI-RADS 2013");

  q("2027-03-05", "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="30" fill="#3a3a3a"/><rect x="18" y="47" width="384" height="180" fill="#9a9a9a"/><rect x="18" y="227" width="384" height="47" fill="#565656"/>` + `<path d="M170 110 Q200 80 240 96 Q270 112 256 146 Q240 170 204 166 Q176 150 170 110Z" fill="#2a2a2a"/>` + `<path d="M166 108 L150 96M246 92 L258 76M262 150 L278 162" stroke="#2a2a2a" stroke-width="3"/>` + seta(340, 60, 256, 104) + txt(24, 270, "gestante de 24 semanas · nódulo palpável há 1 mês")),
    "Gestante de 24 semanas com nódulo palpável: parênquima denso e hipertrófico da gestação e massa irregular hipoecoica (seta). Conduta:",
    ["Aguardar o fim da lactação", "Biópsia por agulha grossa — a gestação não contraindica", "Repetir após o parto", "Mamografia é proibida e não há o que fazer", "BI-RADS 3"],
    1,
    ["Atrasa o diagnóstico de câncer associado à gestação.", "Correta — o ultrassom é o primeiro exame; mamografia com proteção, se preciso.", "Não.", "Mamografia pode ser feita com proteção abdominal.", "Não."],
    "", "ACR Appropriateness — gestação e lactação");

  q("2027-02-26", "mama", TM, linear(AXILA + elip(210, 120, 64, 36, "#2a2a2a") + elip(214, 122, 30, 14, "#cfcfcf") + cal(210, 84, 210, 100, "5 mm") + txt(24, 270, "vacina de COVID no braço esquerdo há 2 semanas · axila esquerda")),
    "Axila esquerda duas semanas após vacina no mesmo braço: linfonodo com córtex difusamente espessado (5 mm) e hilo preservado, sem achado mamário. Abordagem atual:",
    ["Biópsia imediata", "Provável linfonodo reacional — sem outros achados, pode ser benigno (BI-RADS 2) com seguimento clínico", "BI-RADS 5", "Ressonância obrigatória", "Repetir em 1 semana"],
    1,
    ["Não é necessária no contexto típico.", "Correta — persistência ou contexto oncológico mudam a conduta.", "Não.", "Não.", "Não muda tão rápido."],
    "Informar no laudo lado e data da vacina.", "SBI (2022); Grimm et al. (Radiology 2022)");

  q("2027-03-03", "mama", TM, preto(`<rect x="20" y="20" width="380" height="250" fill="#4a4a4a"/>` + `<circle cx="210" cy="40" r="10" fill="#1a1a1a"/>` + circ(240, 150, 18, "#1a1a1a") + Array.from({ length: 12 }, (_, k) => { const a = k / 12 * Math.PI * 2; return `<line x1="${240 + 18 * Math.cos(a)}" y1="${150 + 18 * Math.sin(a)}" x2="${(240 + 70 * Math.cos(a)).toFixed(0)}" y2="${(150 + 70 * Math.sin(a)).toFixed(0)}" stroke="#d6d6d6" stroke-width="2"/>`; }).join("") + txt(26, 262, "ultrassom automatizado (ABUS) · plano coronal") + txt(186, 36, "mamilo", "end")),
    "Ultrassom automatizado (ABUS), plano coronal, em mama densa: lesão hipoecoica com linhas ecogênicas convergindo como uma estrela. Este achado:",
    ["É artefato de compressão", "É o fenômeno de retração no coronal — sinal de alta suspeição", "Indica cisto", "É típico de fibroadenoma", "É o mamilo"],
    1,
    ["Não.", "Correta — corresponde à espiculação/distorção.", "Não.", "Não.", "O mamilo está marcado no alto."],
    "ABUS: rastreamento complementar em mama densa.", "Literatura de ABUS (mama densa)");
})();
