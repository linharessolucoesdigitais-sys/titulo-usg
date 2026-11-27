/* Título USG — resumos da semana 4 (21 a 27/12/2026): ovários e massas anexiais. Autoria: Sofia.
   Base: IOTA (Timmerman, UOG 2000 e 2008; Van Calster/ADNEX, BMJ 2014), O-RADS US (Andreotti, Radiology 2020; ACR v2022),
   Diretriz internacional de SOP 2023 (Teede). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 21/12 ---------- */
  C("2026-12-21", "15 min", `
<h3>Ovário normal e o ciclo</h3>
<ul>
<li><b>Folículos</b>: cistos anecoicos de paredes finas; o dominante cresce ≈ 2 mm/dia e rompe com ≈ 18–25 mm. Folículo até <b>3 cm</b> na menacme é fisiológico (O-RADS 1).</li>
<li><b>Corpo lúteo</b>: após a ovulação; parede espessa e crenada, conteúdo variável, <b>fluxo periférico intenso (“anel de fogo”)</b>. Pode ser hemorrágico. Fisiológico até ≈ 3 cm (O-RADS 1).</li>
<li><b>Volume ovariano</b> (elipsoide, × 0,523): diminui muito após a menopausa.</li>
<li><b>Contagem de folículos antrais (CFA)</b>: folículos de 2–10 mm nos dois ovários, no início da fase folicular — marcador de <b>reserva ovariana</b> (prediz resposta à estimulação, não a fertilidade natural).</li>
</ul>
<div class="fig"><svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<g><ellipse cx="90" cy="55" rx="70" ry="42" fill="#8d96a3"/><circle cx="90" cy="55" r="22" fill="#111"/><circle cx="55" cy="40" r="6" fill="#111"/><circle cx="125" cy="70" r="5" fill="#111"/><text x="90" y="115" text-anchor="middle">folículo dominante</text></g>
<g><ellipse cx="260" cy="55" rx="70" ry="42" fill="#8d96a3"/><circle cx="260" cy="55" r="20" fill="#5f6873" stroke="#ccc" stroke-width="5"/><circle cx="260" cy="55" r="26" fill="none" stroke="#e5322d" stroke-width="4" stroke-dasharray="6 3"/><text x="260" y="115" text-anchor="middle">corpo lúteo: “anel de fogo”</text></g>
<g><ellipse cx="430" cy="55" rx="72" ry="44" fill="#8d96a3"/><ellipse cx="430" cy="55" rx="30" ry="18" fill="#a9b1bc"/><g fill="#111"><circle cx="380" cy="45" r="5"/><circle cx="388" cy="70" r="5"/><circle cx="405" cy="88" r="5"/><circle cx="440" cy="94" r="5"/><circle cx="470" cy="84" r="5"/><circle cx="487" cy="62" r="5"/><circle cx="482" cy="36" r="5"/><circle cx="455" cy="18" r="5"/><circle cx="420" cy="14" r="5"/><circle cx="392" cy="24" r="5"/></g><text x="430" y="115" text-anchor="middle">morfologia policística</text></g></svg></div>

<h3>Síndrome dos ovários policísticos (diretriz internacional 2023)</h3>
<p><b>Rotterdam: 2 de 3</b> — oligo/anovulação · hiperandrogenismo clínico ou laboratorial · <b>morfologia ovariana policística (MOP)</b>, excluídas outras causas.</p>
<div class="box conta"><b class="t">Critério ultrassonográfico (transdutor transvaginal ≥ 8 MHz)</b><b>≥ 20 folículos por ovário</b> (2–9 mm) e/ou <b>volume ovariano ≥ 10 mL</b> (em qualquer ovário). Se não der para contar o total: ≥ 10 folículos num único corte. O AMH pode substituir o ultrassom no adulto.</div>
<ul>
<li><b>Adolescentes</b>: o ultrassom <b>não deve ser usado</b> para diagnosticar SOP nos primeiros <b>8 anos após a menarca</b> (MOP é comum e fisiológica).</li>
<li>Sem cisto dominante ou corpo lúteo na medida (se houver, repetir no ciclo seguinte).</li>
<li>Estroma aumentado e folículos periféricos (“colar de pérolas”) são descritivos, não critério.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2022)</b>Alternativa errada: “volume ovariano acima de 12 cc é diagnóstico da SOP” — o corte atual é 10 mL e ultrassom sozinho não diagnostica a síndrome. Cistos funcionais: não são mais frequentes na pós-menopausa; contracepção hormonal <b>reduz</b> sua formação.</div>
<p class="ref muted small">Leitura: Teede et al., diretriz internacional de SOP 2023; Rumack (ovário).</p>`);

  /* ---------- 22/12 ---------- */
  C("2026-12-22", "20 min", `
<h3>As lesões “clássicas” (reconhecimento de padrão)</h3>
<p>Na maioria das massas anexiais, o examinador experiente acerta o diagnóstico pela <b>impressão subjetiva</b>. Estas lesões, quando típicas e &lt; 10 cm, são <b>O-RADS 2</b>.</p>
<table><tr><th>Lesão</th><th>Aspecto típico</th><th>Armadilha</th></tr>
<tr><td><b>Cisto hemorrágico</b></td><td>padrão <b>reticular</b> (“teia de aranha”) e/ou <b>coágulo retraído</b> de bordas côncavas; <b>sem fluxo interno</b>; fluxo na parede</td><td>coágulo parece sólido → Doppler e controle em 6–12 semanas (some)</td></tr>
<tr><td><b>Endometrioma</b></td><td>unilocular (ou poucos lóculos), conteúdo em <b>vidro fosco</b> homogêneo, mulher na menacme</td><td>na gestação pode “decidualizar” com projeções vascularizadas (simula malignidade)</td></tr>
<tr><td><b>Teratoma maduro (dermoide)</b></td><td>tampão ecogênico (nódulo de Rokitansky), <b>linhas e pontos</b> (cabelos), <b>sombra acústica</b> (“ponta do iceberg”), nível gordura-líquido, bolas flutuantes</td><td>pequeno e ecogênico, some no meio do intestino</td></tr>
<tr><td><b>Hidrossalpinge</b></td><td>tubular, separada do ovário, <b>septos incompletos</b>, parede fina com pequenas projeções (“contas de rosário”)</td><td>não confundir com cisto multilocular; parede espessa com “roda dentada” = salpingite aguda</td></tr>
<tr><td><b>Cisto paraovariano</b></td><td>simples, <b>separado do ovário</b> (o ovário se move à parte)</td><td>—</td></tr>
<tr><td><b>Cisto de inclusão peritoneal</b></td><td>líquido com septos que <b>molda-se ao espaço</b> pélvico e envolve o ovário; cirurgia prévia</td><td>parece neoplasia multilocular</td></tr></table>
<div class="fig"><svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<g><circle cx="75" cy="55" r="45" fill="#3a3f46"/><g stroke="#cfd5dc" stroke-width="1.5" fill="none"><path d="M45 35 q15 10 30 0 q15 -10 30 5"/><path d="M40 55 q20 12 40 0 q15 -8 30 8"/><path d="M48 75 q15 8 28 -2 q14 -8 28 4"/></g><text x="75" y="115" text-anchor="middle">hemorrágico: reticular</text></g>
<g><circle cx="255" cy="55" r="45" fill="#7d858f"/><text x="255" y="115" text-anchor="middle">endometrioma: vidro fosco</text></g>
<g><circle cx="430" cy="55" r="45" fill="#3a3f46"/><path d="M405 40 q25 -18 50 0 q-25 20 -50 0z" fill="#f2f2f2"/><rect x="408" y="44" width="44" height="56" fill="#000"/><g stroke="#ddd"><line x1="400" y1="68" x2="415" y2="62"/><line x1="445" y1="70" x2="460" y2="64"/></g><text x="430" y="115" text-anchor="middle">dermoide: tampão + sombra</text></g></svg></div>
<div class="box prova"><b class="t">Na prova</b>2019: endometrioma = conteúdo em <b>vidro fosco</b>. 2022: cisto hemorrágico = <b>conteúdo heterogêneo sem vasos internos</b>; dermoide (linhas hiperecogênicas + esferas flutuantes, sem fluxo) = <b>O-RADS 2</b>; hidrossalpinge em mulher de 65 anos (septos incompletos, projeções sem fluxo) = <b>O-RADS 2</b>. 2018: cisto de 15 cm no ligamento largo = <b>paraovariano</b>.</div>
<div class="box cuidado"><b class="t">Cuidado</b>Dermoide não tem “ausência de calcificação ou gordura” — tem as duas (erro de 2018). Cisto hemorrágico <b>não</b> tem padrão Doppler típico próprio além da ausência de fluxo interno.</div>
<p class="ref muted small">Leitura: IOTA “simple descriptors” (Ameye, UOG 2012); O-RADS US 2022; Rumack (massas anexiais).</p>`);

  /* ---------- 23/12 ---------- */
  C("2026-12-23", "20 min", `
<h3>IOTA: os termos (Timmerman, UOG 2000)</h3>
<table><tr><th>Tipo de tumor</th><th>Definição</th></tr>
<tr><td>Unilocular</td><td>cisto sem septos, sem parte sólida</td></tr>
<tr><td>Unilocular-sólido</td><td>um lóculo + componente sólido (ex.: projeção papilar)</td></tr>
<tr><td>Multilocular</td><td>≥ 1 septo completo, sem parte sólida</td></tr>
<tr><td>Multilocular-sólido</td><td>septos + componente sólido</td></tr>
<tr><td>Sólido</td><td>≥ 80% sólido na maior secção</td></tr></table>
<ul>
<li><b>Projeção papilar</b>: componente sólido que se projeta na cavidade com <b>altura ≥ 3 mm</b>.</li>
<li><b>Septo incompleto</b> não faz lesão multilocular (pense em hidrossalpinge).</li>
<li><b>Conteúdo</b>: anecoico · baixo nível · vidro fosco · hemorrágico · misto.</li>
<li><b>Escore de cor</b> 1–4 (sem fluxo → muito fluxo).</li>
<li>Medir os <b>3 diâmetros da lesão</b> e o <b>maior componente sólido</b>.</li>
</ul>

<h3>Regras simples (Simple Rules, 2008)</h3>
<table><tr><th>Benignas (B)</th><th>Malignas (M)</th></tr>
<tr><td>B1 · cisto unilocular</td><td>M1 · tumor sólido irregular</td></tr>
<tr><td>B2 · componente sólido presente, com maior &lt; 7 mm</td><td>M2 · ascite</td></tr>
<tr><td>B3 · sombra acústica</td><td>M3 · ≥ 4 projeções papilares</td></tr>
<tr><td>B4 · multilocular regular &lt; 100 mm</td><td>M4 · multilocular-sólido irregular ≥ 100 mm</td></tr>
<tr><td>B5 · sem fluxo (escore 1)</td><td>M5 · fluxo muito intenso (escore 4)</td></tr></table>
<div class="box conta"><b class="t">Como classificar</b>Só características M → <b>maligno</b>. Só B → <b>benigno</b>. Nenhuma ou ambas → <b>inconclusivo</b> (≈ 20–25%): avaliar por examinador experiente, ADNEX ou RM.</div>
<div class="box prova"><b class="t">Na prova (2019)</b>Correta: “tumor sólido irregular = maligno” (M1). Erradas: multilocular regular de 140 mm “benigno” (B4 exige &lt; 100 mm → inconclusivo); conteúdo misto com sombra “maligno” (sombra é B3); multilocular com sólido &gt; 7 mm “benigno” (não tem B); unilocular de 8 cm com ascite “maligno” (B1 + M2 = inconclusivo).</div>
<p class="ref muted small">Leitura: Timmerman et al., UOG 2000 (termos) e UOG 2008 (regras simples).</p>`);

  /* ---------- 24/12 ---------- */
  C("2026-12-24", "15 min", `
<h3>Modelo ADNEX (Van Calster, BMJ 2014)</h3>
<p>Calcula a <b>probabilidade de malignidade</b> e diferencia <b>benigno, borderline, câncer estádio I, estádios II–IV e metástase</b> ovariana.</p>
<table><tr><th>3 variáveis clínicas</th><th>6 variáveis ultrassonográficas</th></tr>
<tr><td><ul><li>Idade</li><li>CA-125 (opcional)</li><li>Tipo de centro (oncológico de referência ou não)</li></ul></td>
<td><ul><li>Maior diâmetro da lesão</li><li>Maior diâmetro do componente sólido (proporção sólida)</li><li>&gt; 10 lóculos</li><li>Número de projeções papilares (0, 1, 2, 3, &gt; 3)</li><li>Sombra acústica</li><li>Ascite</li></ul></td></tr></table>
<p>Corte usual para encaminhar a centro oncológico: <b>risco ≥ 10%</b>. Funciona com ou sem CA-125.</p>

<h3>Descritores simples da IOTA (Ameye 2012)</h3>
<ul>
<li>Pré-menopausa, unilocular, <b>vidro fosco</b>, &lt; 10 cm → <b>endometrioma</b>.</li>
<li>Pré-menopausa, unilocular, ecogenicidade mista com <b>sombra</b>, &lt; 10 cm → <b>dermoide</b>.</li>
<li>Unilocular <b>anecoico</b>, paredes regulares, &lt; 10 cm → <b>cisto simples</b>.</li>
<li>Pós-menopausa com ascite e fluxo ao menos moderado → <b>maligno</b>.</li>
</ul>

<h3>Cisto simples na pós-menopausa</h3>
<ul>
<li>Cisto anecoico unilocular de paredes finas, sem parte sólida, sem fluxo interno: risco de malignidade <b>muito baixo</b> (O-RADS 2 até &lt; 10 cm).</li>
<li>Muitos correspondem a <b>cistos de inclusão</b> ou cistadenomas serosos benignos; a conduta é <b>acompanhamento</b>, não cirurgia nem punção.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2019, duas questões)</b>Pós-menopausa com cisto simples de 7 e de 8 cm → <b>cisto de inclusão / acompanhamento periódico</b>. Punção para citologia é sempre alternativa errada (baixa acurácia e risco de disseminação).</div>
<div class="box cuidado"><b class="t">Cuidado</b>“Septo e espessamento parietal são os sinais mais confiáveis de malignidade” — errado (2018). Os mais fortes são <b>componente sólido</b> (sobretudo irregular e vascularizado), <b>projeções papilares</b>, <b>ascite</b> e <b>fluxo intenso</b>.</div>
<p class="ref muted small">Leitura: Van Calster et al., BMJ 2014 (ADNEX); aplicativo IOTA (calculadoras gratuitas).</p>`);

  /* ---------- 25/12 ---------- */
  C("2026-12-25", "20 min", `
<h3>O-RADS US (ACR) — o que é</h3>
<p>Sistema de <b>risco e conduta</b> para massas anexiais baseado no léxico IOTA. Categorias por risco de malignidade:</p>
<table><tr><th>Categoria</th><th>Risco</th><th>Exemplos</th></tr>
<tr><td>0</td><td>exame incompleto</td><td>técnica inadequada</td></tr>
<tr><td>1</td><td>normal</td><td>folículo ≤ 3 cm, corpo lúteo ≤ 3 cm (menacme)</td></tr>
<tr><td><b>2</b></td><td><b>&lt; 1%</b></td><td>cisto simples &lt; 10 cm; lesões clássicas &lt; 10 cm (hemorrágico na pré-menopausa, dermoide, endometrioma, paraovariano, inclusão peritoneal, hidrossalpinge); unilocular liso não simples &lt; 10 cm na pré-menopausa</td></tr>
<tr><td>3</td><td>1 a &lt; 10%</td><td>cisto simples ou lesão clássica ≥ 10 cm; multilocular liso &lt; 10 cm com escore de cor 1–3; sólido liso com escore 1</td></tr>
<tr><td>4</td><td>10 a &lt; 50%</td><td>unilocular com componente sólido e &lt; 4 papilas; multilocular com sólido e escore 1–2; multilocular liso ≥ 10 cm ou escore 4; sólido liso com escore 2–3</td></tr>
<tr><td><b>5</b></td><td><b>≥ 50%</b></td><td><b>sólido irregular</b>; unilocular com <b>≥ 4 papilas</b>; multilocular com sólido e escore 3–4; sólido liso com escore 4; <b>ascite e/ou nódulos peritoneais</b></td></tr></table>
<div class="box dica"><b class="t">Raciocínio rápido</b>1) É fisiológico? → 1. 2) É lesão clássica &lt; 10 cm ou cisto simples &lt; 10 cm? → 2. 3) Tem componente sólido? Contorno irregular, papilas ≥ 4, fluxo intenso ou ascite → 5. Senão, decida entre 3 e 4 pelo tipo de lesão, tamanho e escore de cor.</div>

<h3>Conduta geral</h3>
<ul>
<li><b>O-RADS 2</b>: nada ou controle conforme a lesão e a idade.</li>
<li><b>O-RADS 3</b>: ginecologista; considerar RM se não for cirúrgica.</li>
<li><b>O-RADS 4</b>: ginecologista com apoio de oncologia ginecológica (ou RM).</li>
<li><b>O-RADS 5</b>: <b>oncologia ginecológica</b>.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2022)</b>Duas questões pediam a categoria O-RADS: dermoide típico de 5,6 cm → <b>2</b>; hidrossalpinge típica em mulher de 65 anos → <b>2</b>. Lesões clássicas &lt; 10 cm são O-RADS 2 também na pós-menopausa (exceto o hemorrágico, que na pós-menopausa não é esperado).</div>
<p class="ref muted small">Leitura: Andreotti et al., Radiology 2020 (O-RADS US); ACR O-RADS US v2022 (tabela oficial e atlas).</p>`);

  /* ---------- 26/12 ---------- */
  C("2026-12-26", "20 min", `
<h3>Neoplasias ovarianas: quem é quem</h3>
<table><tr><th>Grupo</th><th>Exemplos</th><th>Pistas na imagem e na clínica</th></tr>
<tr><td><b>Epiteliais</b> (a maioria)</td><td>cistadenoma seroso/mucinoso, borderline, carcinomas</td><td>seroso: unilocular simples ou com papilas; <b>mucinoso</b>: grande, multilocular, lóculos de ecogenicidades diferentes (“vitral”); borderline: unilocular-sólido com papilas; <b>carcinoma seroso de alto grau</b>: sólido-cístico irregular, bilateral, ascite, carcinomatose</td></tr>
<tr><td><b>Cordão sexual-estroma</b></td><td>fibroma/tecoma, granulosa, Sertoli-Leydig</td><td><b>fibroma</b>: sólido, homogêneo, sombras em faixas (síndrome de Meigs); <b>granulosa</b>: multilocular-sólido (“queijo suíço”), produz estrogênio → endométrio espesso, sangramento; <b>Sertoli-Leydig</b>: androgênios, virilização</td></tr>
<tr><td><b>Células germinativas</b></td><td>teratoma maduro, disgerminoma, seio endodérmico</td><td><b>teratoma maduro</b>: neoplasia benigna mais comum na mulher jovem; <b>disgerminoma</b>: jovem, sólido lobulado com septos fibrovasculares, geralmente unilateral</td></tr>
<tr><td><b>Metástases</b></td><td>Krukenberg (estômago), cólon, mama</td><td>sólidas, frequentemente <b>bilaterais</b>; cólon pode ser multilocular-sólido</td></tr></table>
<div class="box prova"><b class="t">Na prova (2018)</b>Correta: “a maioria dos tumores ovarianos é de origem epitelial e tem aspecto cístico”. Erradas: fibroma é o benigno mais comum na jovem (é o teratoma); disgerminoma bilateral e cístico; metástases unilaterais e raras; cisto &gt; 5 cm na menopausa sempre exige histologia; “serosos malignos com septos e sólido” foi explorado como característica.</div>

<h3>Torção anexial</h3>
<ul>
<li>Dor aguda, náuseas; mais comum em <b>jovens e crianças</b>; frequentemente há massa (dermoide, cisto) como “ponto de rotação”.</li>
<li>Ovário <b>aumentado</b>, estroma edemaciado, <b>folículos periféricos</b>, líquido livre, posição anômala (linha média/acima do útero).</li>
<li><b>Sinal do redemoinho</b> (whirlpool) no pedículo vascular.</li>
<li><b>Fluxo ao Doppler NÃO afasta torção</b> (dupla irrigação, torção intermitente). O diagnóstico é clínico-ultrassonográfico.</li>
</ul>
<div class="box cuidado"><b class="t">Na prova</b>2018: ovário aumentado com folículos periféricos em jovem com dor → a presença de folículos periféricos <b>não descarta</b> torção, a torção não é rara em jovens e o ovário torcido costuma estar <b>aumentado</b>. 2019: torção inicial pode ter <b>exame com fluxo presente</b>.</div>
<h3>Outros</h3>
<ul><li><b>Cistos tecaluteínicos</b>: múltiplos e bilaterais, por β-hCG alto (mola, gemelar, hiperestímulo).</li>
<li><b>Abscesso tubo-ovariano</b>: massa complexa com febre e dor, limites borrados.</li></ul>
<p class="ref muted small">Leitura: OMS 2020; IOTA; Rumack (massas anexiais, torção).</p>`);

  /* ---------- 27/12 ---------- */
  C("2026-12-27", "15 min", `
<h3>Mapa de revisão da semana</h3>
<table><tr><th>Tema</th><th>Frase para guardar</th></tr>
<tr><td>Fisiológico</td><td>folículo e corpo lúteo ≤ 3 cm = O-RADS 1; corpo lúteo = anel de fogo</td></tr>
<tr><td>SOP</td><td>≥ 20 folículos/ovário e/ou ≥ 10 mL; não usar ultrassom &lt; 8 anos da menarca</td></tr>
<tr><td>Hemorrágico</td><td>reticular, coágulo retraído, sem fluxo interno, some em 6–12 semanas</td></tr>
<tr><td>Endometrioma</td><td>vidro fosco, menacme</td></tr>
<tr><td>Dermoide</td><td>tampão, linhas e pontos, sombra, gordura</td></tr>
<tr><td>Hidrossalpinge</td><td>tubular, septos incompletos, contas de rosário (roda dentada = salpingite aguda)</td></tr>
<tr><td>Regras simples</td><td>5 B, 5 M; só M = maligno; só B = benigno; resto = inconclusivo</td></tr>
<tr><td>Papila</td><td>≥ 3 mm de altura; ≥ 4 papilas = M3 / O-RADS 5</td></tr>
<tr><td>ADNEX</td><td>idade, CA-125, centro + 6 achados; corte 10%</td></tr>
<tr><td>O-RADS</td><td>clássica ou simples &lt; 10 cm = 2; sólido irregular, ≥ 4 papilas, ascite = 5</td></tr>
<tr><td>Pós-menopausa cisto simples</td><td>inclusão/benigno → acompanhamento; nunca punção</td></tr>
<tr><td>Tumores</td><td>epiteliais = maioria; teratoma = benigno da jovem; metástase = bilateral</td></tr>
<tr><td>Torção</td><td>ovário aumentado, folículos periféricos, redemoinho; fluxo não exclui</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Descrever uma massa anexial em voz alta: lado, origem (ovário? tuba? separada?), 3 diâmetros, tipo IOTA, conteúdo, componente sólido (medida, contorno), papilas, sombra, escore de cor, ascite → regras simples → O-RADS.</div>`);
})();
