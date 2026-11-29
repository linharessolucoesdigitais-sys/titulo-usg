/* Título USG — questões com imagem, lote 15 (23 EXTRAS de mama para dias que não tinham imagem). */
(function () {
  const U = window.USG;
  const { linear, preto, seta, num, txt, cal, circ, elip, MAMA, AXILA } = U;
  const q0 = U.lote("im15-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TM = "Imagem — mama";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const reforco = (x, w) => `<rect x="${x - w / 2}" y="168" width="${w}" height="30" fill="#bdbdbd" opacity=".3"/>`;
  const sombra = (x, w) => `<path d="M${x - w / 2} 160 L${x - w / 2 - 6} 274 L${x + w / 2 + 6} 274 L${x + w / 2} 160Z" fill="#000" opacity=".6"/>`;
  const irregular = (cx, cy, s = 1) => `<path d="M${cx - 40 * s} ${cy - 10 * s} L${cx - 10 * s} ${cy - 30 * s} L${cx + 20 * s} ${cy - 22 * s} L${cx + 42 * s} ${cy} L${cx + 26 * s} ${cy + 26 * s} L${cx - 6 * s} ${cy + 20 * s} L${cx - 34 * s} ${cy + 22 * s}Z" fill="#2a2a2a"/>`;
  const espiculas = (cx, cy) => [[-44, -14, -64, -26], [24, -26, 34, -46], [46, 0, 68, -6], [28, 28, 40, 48], [-38, 24, -56, 40]].map(([a, b, c, d]) => `<line x1="${cx + a}" y1="${cy + b}" x2="${cx + c}" y2="${cy + d}" stroke="#2a2a2a" stroke-width="3"/>`).join("");

  q("2027-02-22", "mama", TM, linear(MAMA + num(380, 14, 1) + num(380, 44, 2) + num(380, 130, 3) + num(380, 248, 4)),
    "Camadas da mama no ultrassom: pele (1), camada subcutânea/pré-mamária com ligamentos de Cooper (2), parênquima fibroglandular (3) e músculo peitoral (4). Os ligamentos de Cooper aparecem como:",
    ["Faixas hipoecoicas no parênquima", "Linhas ecogênicas finas e curvas na gordura pré-mamária, ligando o parênquima à pele", "Nódulos ovais", "Sombra acústica no músculo", "Vasos"],
    1,
    ["Não.", "Correta — podem gerar sombra se insonados obliquamente (comprimir e angular).", "Não.", "Não.", "Não."],
    "Lóbulos de gordura são hipoecoicos; parênquima, ecogênico.", "Stavros — anatomia");

  q("2027-02-25", "mama", TM, linear(MAMA + elip(220, 130, 40, 22, "#3a3a3a") + reforco(220, 70) + txt(24, 270, "28 anos · nódulo não palpável · BI-RADS 3")),
    "Nódulo oval, circunscrito, paralelo, classificado como BI-RADS 3. Esquema de seguimento habitual:",
    ["Biópsia imediata", "Ultrassom em 6 meses, depois 12 e 24 meses (2 anos de estabilidade)", "Repetir em 1 mês", "Alta, sem controle", "Ressonância anual"],
    1,
    ["Não é necessária em BI-RADS 3.", "Correta — crescimento significativo → biópsia.", "Muito curto.", "Precisa de controle.", "Não."],
    "", "ACR BI-RADS 2013");

  q("2027-02-28", "mama", TM, linear(MAMA + elip(220, 130, 56, 22, "#3a3a3a") + txt(24, 270, "massa · maior eixo")),
    "Massa cujo maior eixo é paralelo à pele ('mais larga que alta'). Descritor de orientação e significado:",
    ["Não paralela — suspeita", "Paralela — característica frequente em lesões benignas", "Redonda", "Irregular", "Indistinta"],
    1,
    ["Não.", "Correta — sozinha não exclui malignidade.", "Forma, não orientação.", "Forma.", "Margem."],
    "", "ACR BI-RADS 2013");

  q("2027-02-28", "mama", TM, linear(MAMA + irregular(220, 130, .9) + [[206, 120], [222, 132], [234, 118], [214, 142], [240, 138]].map(([x, y]) => circ(x, y, 2.5, "#ffffff")).join("") + seta(340, 60, 236, 116) + txt(24, 270, "mamografia: calcificações pleomórficas no mesmo local")),
    "Massa hipoecoica irregular com focos ecogênicos puntiformes no interior (seta), correspondendo a calcificações pleomórficas na mamografia. Como se descrevem no ultrassom?",
    ["Artefato", "Calcificações em massa — achado suspeito; o ultrassom pode guiar a biópsia", "Calcificações benignas", "Cisto oleoso", "Linfonodo"],
    1,
    ["Não.", "Correta — microcalcificações ficam mais visíveis dentro de massa hipoecoica.", "O contexto é suspeito.", "Não.", "Não."],
    "", "ACR BI-RADS 2013");

  q("2027-03-06", "mama", TM, linear(MAMA + `<path d="M196 16 L224 16 L228 30 L192 30Z" fill="#8a8a8a"/>` + `<path d="M210 34 Q240 60 290 70 Q330 76 370 70" stroke="#2a2a2a" stroke-width="14" fill="none"/>` + [[250, 62], [290, 70], [330, 72]].map(([x, y]) => circ(x, y, 3, "#9a9a9a")).join("") + seta(330, 140, 300, 78) + txt(24, 270, "secreção esverdeada bilateral · multiductal")),
    "Derrame papilar esverdeado, bilateral e multiductal: ductos dilatados com ecos que se movem com a compressão, sem massa intraductal (seta). Interpretação:",
    ["Papiloma — biópsia", "Ectasia ductal — achado benigno (derrame fisiológico)", "Carcinoma", "Abscesso", "Galactocele"],
    1,
    ["Sem massa intraductal.", "Correta — derrame suspeito é espontâneo, unilateral, uniductal, sanguinolento ou cristalino.", "Não.", "Não.", "Não."],
    "", "Stavros — derrame papilar");

  q("2027-03-06", "mama", TM, linear(MAMA + `<path d="M120 50 Q210 60 330 50" stroke="#050505" stroke-width="22" fill="none"/>` + elip(230, 56, 22, 9, "#8a8a8a") + `<path d="M230 64 L232 80" stroke="#e0362c" stroke-width="4"/>` + seta(330, 130, 248, 64) + txt(24, 270, "derrame sanguinolento · ducto único")),
    "Derrame sanguinolento de ducto único: massa sólida dentro do ducto dilatado, com vaso no pedículo (seta). Categoria e conduta:",
    ["BI-RADS 2 — controle", "BI-RADS 4 — biópsia/excisão (papiloma × carcinoma)", "BI-RADS 3", "BI-RADS 0", "Nenhuma"],
    1,
    ["Não.", "Correta.", "Não.", "O ultrassom já mostra o alvo.", "Não."],
    "", "ACR BI-RADS 2013");

  q("2027-03-07", "mama", TM, linear(MAMA + elip(220, 120, 44, 30, "#050505", `stroke="#bdbdbd" stroke-width="1.5"`) + `<path d="M178 132 Q220 132 262 132 L258 142 Q220 154 182 142Z" fill="#8a8a8a"/>` + reforco(220, 80) + seta(340, 60, 256, 136) + txt(24, 270, "42 anos · nível horizontal que muda com o decúbito")),
    "Cisto com nível horizontal entre líquido anecoico em cima e debris ecogênico embaixo, que se redistribui ao mudar o decúbito (seta). Classificação:",
    ["Massa complexa — BI-RADS 4", "Cisto complicado (nível líquido-debris) — benigno", "Carcinoma intracístico", "Dermoide", "Abscesso obrigatoriamente"],
    1,
    ["Não há componente sólido vascularizado.", "Correta — BI-RADS 2 (múltiplos) ou 3 (isolado, conforme contexto).", "Teria nódulo mural com fluxo.", "Não.", "Sem clínica."],
    "", "ACR BI-RADS 2013");

  q("2027-03-07", "mama", TM, linear(MAMA + `<path d="M196 16 L224 16 L228 30 L192 30Z" fill="#8a8a8a"/>` + `<path d="M210 34 Q230 50 260 56" stroke="#3a3a3a" stroke-width="14" fill="none"/>` + `<path d="M200 40 Q230 60 270 70 Q300 76 300 90 Q260 100 220 80 Q196 66 200 40Z" fill="#5a5a5a" stroke="#e0362c" stroke-width="3"/>` + txt(24, 270, "não lactante · dor periareolar · mamilo invertido")),
    "Não lactante com dor periareolar: ductos retroareolares de paredes espessadas, com halo hipoecoico inflamatório e hiperemia ao color, sem coleção. Diagnóstico mais provável:",
    ["Mastite puerperal", "Mastite periductal", "Carcinoma ductal", "Lipoma", "Doença de Mondor"],
    1,
    ["Não amamenta.", "Correta — associada ao tabagismo; pode evoluir para abscesso/fístula.", "Não.", "Não.", "Veia superficial."],
    "", "Stavros — mastites");

  q("2027-03-09", "mama", TM, linear(MAMA + `<path d="M60 40 L380 120" stroke="#3a3a3a" stroke-width="30" opacity=".85"/>` + elip(220, 82, 50, 18, "#2a2a2a") + txt(24, 270, "acidente de carro · dor e equimose em faixa")),
    "Após acidente de carro, equimose em faixa diagonal na mama: área hipoecoica mal delimitada no trajeto, sem fluxo. Diagnóstico e conduta:",
    ["Carcinoma — biópsia", "Hematoma/contusão pelo cinto de segurança — conduta expectante e controle", "Abscesso — drenagem", "Galactocele", "Mondor"],
    1,
    ["Não.", "Correta — pode evoluir para necrose gordurosa.", "Sem febre.", "Não.", "Não."],
    "", "Stavros — trauma");

  q("2027-03-12", "mama", TM, linear(MAMA + elip(220, 130, 34, 24, "#050505", `stroke="#d6d6d6" stroke-width="1.5"`) + reforco(220, 60) + txt(24, 270, "revisão rápida · paciente de 45 anos")),
    "Lesão anecoica, oval, circunscrita, de parede fina imperceptível e reforço acústico posterior. Categoria:",
    ["BI-RADS 3", "BI-RADS 2 — cisto simples", "BI-RADS 4A", "BI-RADS 0", "BI-RADS 1"],
    1,
    ["Não.", "Correta — não precisa de seguimento.", "Não.", "Não.", "1 = exame normal sem achados."],
    "", "ACR BI-RADS 2013");

  q("2027-03-12", "mama", TM, linear(MAMA + elip(300, 60, 24, 14, "#3a3a3a") + elip(306, 60, 12, 6, "#cfcfcf") + seta(380, 120, 316, 70) + txt(24, 270, "quadrante superolateral · 7 mm")),
    "Nódulo de 7 mm no quadrante superolateral: oval, com córtex hipoecoico fino e hilo ecogênico (seta). Categoria:",
    ["BI-RADS 4A", "BI-RADS 2 — linfonodo intramamário", "BI-RADS 3", "BI-RADS 5", "BI-RADS 0"],
    1,
    ["Não.", "Correta.", "Não precisa de seguimento.", "Não.", "Não."],
    "", "ACR BI-RADS 2013");

  q("2027-03-29", "mama", TM, linear(MAMA + circ(220, 130, 30, "#2a2a2a") + txt(24, 270, "descreva a forma")),
    "Massa cujos diâmetros são praticamente iguais em todas as direções. Descritor de forma BI-RADS:",
    ["Oval", "Redonda", "Irregular", "Lobulada", "Paralela"],
    1,
    ["Elíptica (pode ter até 3 ondulações).", "Correta.", "Nem oval nem redonda.", "Não é termo do léxico atual (incluído em oval).", "Orientação."],
    "", "ACR BI-RADS 2013");

  q("2027-03-29", "mama", TM, linear(MAMA + elip(220, 130, 40, 26, "#2a2a2a") + `<rect x="180" y="156" width="40" height="40" fill="#bdbdbd" opacity=".3"/>` + `<path d="M220 156 L222 274 L262 274 L260 156Z" fill="#000" opacity=".55"/>` + txt(24, 270, "achados posteriores")),
    "Atrás da massa, metade apresenta reforço e metade sombra. Pelo BI-RADS, os achados posteriores são:",
    ["Ausentes", "Combinados", "Só reforço", "Só sombra", "Não se descreve"],
    1,
    ["Não.", "Correta — comum em massas heterogêneas (fibroadenoma com calcificação, necrose gordurosa, carcinomas).", "Não.", "Não.", "Faz parte do léxico."],
    "", "ACR BI-RADS 2013");

  q("2027-03-30", "mama", TM, linear(MAMA + `<path d="M190 90 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 L244 150 q-8 10 -16 0 q-8 10 -16 0 q-8 10 -16 0 Z" fill="#2a2a2a"/>` + sombra(220, 40) + txt(24, 270, "massa não paralela, microlobulada, com sombra")),
    "Massa não paralela, de margens microlobuladas, com sombra acústica posterior, em mulher de 56 anos. Categoria mais adequada:",
    ["BI-RADS 3", "BI-RADS 4C/5 — alta suspeição", "BI-RADS 2", "BI-RADS 4A", "BI-RADS 0"],
    1,
    ["Não.", "Correta — vários descritores suspeitos juntos.", "Não.", "Baixa suspeição (2–10%).", "Não."],
    "4A 2–10% · 4B 10–50% · 4C 50–95% · 5 ≥ 95%.", "ACR BI-RADS 2013");

  q("2027-03-30", "mama", TM, linear(MAMA + elip(220, 130, 44, 26, "#3a3a3a", `stroke="#bdbdbd" stroke-width="1.5"`) + reforco(220, 80) + txt(24, 270, "mulher de 48 anos · massa estável há 3 anos")),
    "Massa oval circunscrita estável há 3 anos em exames sucessivos. Categoria:",
    ["BI-RADS 3 — controle por mais 2 anos", "BI-RADS 2 — benigna pela estabilidade documentada", "BI-RADS 4A", "BI-RADS 0", "BI-RADS 5"],
    1,
    ["Já cumpriu o seguimento.", "Correta.", "Não.", "Não.", "Não."],
    "", "ACR BI-RADS 2013");

  q("2027-03-31", "mama", TM, linear(MAMA + elip(220, 130, 56, 32, "#4a4a4a") + circ(200, 124, 7, "#050505") + circ(236, 138, 5, "#050505") + circ(222, 116, 2.5, "#ffffff") + txt(24, 270, "34 anos · core biopsy: fibroadenoma complexo")),
    "Core biopsy de massa oval com pequenos cistos e focos ecogênicos: fibroadenoma complexo. O que define 'complexo'?",
    ["Tamanho > 5 cm", "Cistos > 3 mm, adenose esclerosante, calcificações epiteliais ou metaplasia apócrina — leve aumento de risco", "Crescimento rápido em adolescente", "Hiperplasia atípica obrigatória", "Margens espiculadas"],
    1,
    ["Gigante/juvenil.", "Correta.", "Juvenil.", "Não.", "Não."],
    "", "Literatura de patologia mamária");

  q("2027-03-31", "mama", TM, linear(MAMA + elip(220, 46, 50, 20, "#3a3a3a", `stroke="#9a9a9a" stroke-width="1.5"`) + `<path d="M180 46 Q220 40 260 46 M186 54 Q220 50 254 54" stroke="#5a5a5a" stroke-width="2" fill="none"/>` + seta(340, 120, 260, 52) + txt(24, 270, "nódulo macio e móvel · compressível")),
    "Nódulo macio, oval, no subcutâneo, isoecoico à gordura, com linhas ecogênicas finas paralelas à pele e compressível (seta). Diagnóstico e categoria:",
    ["Carcinoma — BI-RADS 4", "Lipoma — BI-RADS 2", "Fibroadenoma — BI-RADS 3", "Cisto — BI-RADS 2", "Linfonodo"],
    1,
    ["Não.", "Correta.", "Fica no parênquima, hipoecoico.", "Anecoico.", "Tem hilo."],
    "", "Stavros — lesões benignas");

  q("2027-04-01", "mama", TM, linear(MAMA + circ(220, 130, 32, "#1e1e1e") + reforco(220, 64) + txt(24, 270, "29 anos · mutação BRCA1 · crescimento rápido")),
    "Mulher de 29 anos com mutação BRCA1: massa redonda, quase circunscrita, muito hipoecoica, com reforço posterior, de crescimento rápido. Hipótese a não perder:",
    ["Fibroadenoma — controle", "Carcinoma triplo-negativo — biópsia", "Cisto", "Lipoma", "Linfonodo"],
    1,
    ["Crescimento rápido em portadora BRCA1 não permite BI-RADS 3.", "Correta — pode imitar lesão benigna.", "Não é anecoico.", "Não.", "Não."],
    "", "Stavros — carcinomas circunscritos");

  q("2027-04-02", "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="60" fill="#4a4a4a"/><rect x="18" y="77" width="384" height="40" fill="#8a8a8a"/><rect x="18" y="117" width="384" height="30" fill="#565656"/>` + `<path d="M60 244 Q60 150 210 147 Q360 150 360 244Z" fill="#050505" stroke="#f2f2f2" stroke-width="4"/>` + num(380, 100, 1) + num(380, 132, 2) + txt(24, 270, "prótese de silicone · plano de colocação")),
    "Prótese de silicone situada abaixo de uma faixa muscular (2), que fica entre ela e o parênquima (1). Plano do implante:",
    ["Retroglandular (subglandular)", "Retromuscular (subpeitoral)", "Subcutâneo", "Intraparenquimatoso", "Pré-peitoral"],
    1,
    ["O implante ficaria logo abaixo do parênquima, acima do músculo.", "Correta.", "Não.", "Não.", "Acima do músculo."],
    "", "Stavros — implantes");

  q("2027-04-02", "mama", TM, linear(MAMA + `<path d="M60 266 Q60 200 210 196 Q360 200 360 266Z" fill="#050505" stroke="#f2f2f2" stroke-width="4"/>` + `<path d="M150 150 Q190 120 240 140 Q260 170 220 186 Q170 190 150 150Z" fill="#d6d6d6"/><path d="M160 186 L150 274 L250 274 L240 186Z" fill="#cfcfcf" opacity=".4"/>` + seta(340, 80, 246, 148) + txt(24, 30, "implante de silicone · massa no parênquima")),
    "Paciente com implante de silicone: área muito ecogênica no parênquima, com sombra 'suja' difusa ('tempestade de neve') fora da cápsula (seta). Diagnóstico:",
    ["Rotura intracapsular", "Rotura extracapsular com silicone livre (siliconoma)", "Contratura capsular", "Carcinoma", "Seroma"],
    1,
    ["O silicone fica contido pela cápsula.", "Correta — RM confirma.", "Cápsula espessa.", "Não.", "Anecoico."],
    "", "Stavros — implantes");

  q("2027-04-03", "mama", TM, linear(AXILA + elip(220, 110, 50, 30, "#2a2a2a") + `<path d="M196 96 Q220 80 244 96" stroke="#2a2a2a" stroke-width="18" fill="none"/>` + `<line x1="60" y1="40" x2="226" y2="90" stroke="#f2f2f2" stroke-width="3"/>` + txt(24, 270, "linfonodo axilar suspeito · córtex focal de 5 mm")),
    "Biópsia de linfonodo axilar suspeito com córtex espessado focalmente. Onde direcionar a agulha?",
    ["No hilo gorduroso", "Na área de córtex mais espessado", "Na gordura perinodal", "Em qualquer ponto", "Não se biopsia linfonodo"],
    1,
    ["Menor rendimento.", "Correta — PAAF ou core; considerar clipar o linfonodo antes de neoadjuvância.", "Não.", "Não.", "Biopsia-se."],
    "", "ACR — procedimentos guiados");

  q("2027-04-04", "mama", TM, linear(MAMA + irregular(150, 120, .7) + irregular(270, 140, .5) + espiculas(150, 120) + txt(24, 270, "dois carcinomas no mesmo quadrante, 3 cm de distância")),
    "Dois focos de carcinoma no mesmo quadrante, separados por 3 cm de tecido normal. Como se chama?",
    ["Multicêntrico", "Multifocal", "Bilateral sincrônico", "Inflamatório", "Recidiva"],
    1,
    ["Quadrantes diferentes.", "Correta — no mesmo quadrante.", "Mamas diferentes.", "Não.", "Não."],
    "Mapear toda a mama antes da cirurgia muda a conduta.", "Literatura de estadiamento");

  q("2027-04-04", "mama", TM, linear(MAMA + irregular(220, 130, .5) + seta(320, 60, 242, 122) + txt(24, 270, "mamografia densa sem achados · ultrassom de rastreamento")),
    "Mama densa com mamografia normal: o ultrassom suplementar mostra massa irregular de 8 mm, hipoecoica, de margem indistinta (seta). Conduta:",
    ["Ignorar, pois a mamografia é normal", "BI-RADS 4 — biópsia guiada por ultrassom", "BI-RADS 3", "Repetir mamografia apenas", "BI-RADS 1"],
    1,
    ["O ultrassom suplementar existe justamente para isso.", "Correta.", "Margem indistinta e forma irregular são suspeitas.", "Não.", "Não."],
    "", "ACR — mama densa; BI-RADS");
})();
