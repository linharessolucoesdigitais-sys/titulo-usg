/* Título USG — resumos da semana 16 (15 a 21/03/2027): revisão de ginecologia. Autoria: Sofia.
   Resumos condensados para revisão; os completos estão nos dias indicados em cada página.
   Base: MUSA (Van den Bosch, UOG 2015; Harmsen, UOG 2022); FIGO (Munro 2011/2018); IETA (Leone, UOG 2010); ACOG CO 734 (2018);
   IOTA simple rules (Timmerman 2008/2016), ADNEX (Van Calster 2014); O-RADS US v2022 (Strachowski, Radiology 2023); IDEA (Guerriero, UOG 2016). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 15/03 ---------- */
  C("2027-03-15", "20 min", `
<h3>Revisão: MUSA, miomas e adenomiose</h3>
<p class="muted small">Resumos completos: 08/12 (MUSA), 09/12 (miomas), 10/12 (adenomiose), 11/12 (sarcoma).</p>
<table><tr><th></th><th>Mioma</th><th>Adenomiose</th></tr>
<tr><td>Limites</td><td><b>bem definido</b>, redondo</td><td>mal definido</td></tr>
<tr><td>Sombra</td><td>sombras de borda e internas em leque</td><td><b>sombras em leque</b> (fan-shaped)</td></tr>
<tr><td>Doppler</td><td><b>fluxo circunferencial</b></td><td><b>vascularização translesional</b></td></tr>
<tr><td>Outros</td><td>efeito de massa, contorno lobulado</td><td>útero globoso, assimetria das paredes</td></tr></table>
<table><tr><th>Adenomiose — MUSA revisado (2022)</th><th></th></tr>
<tr><td><b>Diretos</b> (diagnósticos)</td><td><b>cistos miometriais</b> · <b>ilhas hiperecogênicas</b> · <b>linhas e brotos subendometriais ecogênicos</b></td></tr>
<tr><td>Indiretos</td><td>útero globoso · espessamento assimétrico · sombras em leque · vascularização translesional · zona juncional irregular ou interrompida</td></tr>
<tr><td>Descrição</td><td>localização, difusa × focal (adenomioma), camada envolvida, extensão (% do miométrio), tamanho</td></tr></table>
<table><tr><th>FIGO</th><th>Mioma</th></tr>
<tr><td>0</td><td>intracavitário pediculado</td></tr><tr><td>1</td><td>submucoso &lt; 50% intramural</td></tr><tr><td>2</td><td>submucoso ≥ 50% intramural</td></tr><tr><td>3</td><td>100% intramural, tocando o endométrio</td></tr><tr><td>4</td><td>intramural</td></tr><tr><td>5</td><td>subseroso ≥ 50% intramural</td></tr><tr><td>6</td><td>subseroso &lt; 50% intramural</td></tr><tr><td>7</td><td>subseroso pediculado</td></tr><tr><td>8</td><td>outros: <b>cervical</b>, parasita, ligamento largo</td></tr><tr><td>2–5</td><td>híbrido (submucoso e subseroso)</td></tr></table>
<div class="box cuidado"><b class="t">Sarcoma (suspeitar)</b>Massa solitária grande, de crescimento rápido (sobretudo na pós-menopausa), irregular, heterogênea, com áreas císticas irregulares, <b>sem sombras</b> e com vascularização central irregular e abundante.</div>
<div class="box prova"><b class="t">Na prova</b>2018: “estrias ecogênicas e cistos miometriais” são os achados mais associados à adenomiose. 2022: mioma cervical → FIGO 8; imagem de mioma pedindo a classificação FIGO; adenomiose (imagem).</div>`);

  /* ---------- 16/03 ---------- */
  C("2027-03-16", "20 min", `
<h3>Revisão: IETA e endométrio</h3>
<p class="muted small">Resumos completos: 14/12 (endométrio normal), 15/12 (IETA), 18/12 (pólipo, hiperplasia, câncer), 19/12 (histerossonografia).</p>
<table><tr><th>Medida (IETA)</th><th></th></tr>
<tr><td>Plano</td><td>sagital mediano, maior espessura, <b>dupla camada</b>, de interface a interface</td></tr>
<tr><td>Líquido na cavidade</td><td><b>não incluir</b>: medir as duas camadas separadamente e somar (2019)</td></tr>
<tr><td>Lesão focal</td><td>incluir na medida total e descrever à parte</td></tr></table>
<table><tr><th>Descritor IETA</th><th>Opções</th></tr>
<tr><td>Ecogenicidade</td><td>uniforme (hiper, iso, hipo, trilaminar) · não uniforme (com cistos regulares/irregulares)</td></tr>
<tr><td>Linha média</td><td>linear · não linear · irregular · não definida</td></tr>
<tr><td>Junção endométrio-miométrio</td><td>regular · irregular · <b>interrompida</b> · não definida</td></tr>
<tr><td>Color score</td><td>1 (sem fluxo) a 4 (fluxo abundante)</td></tr>
<tr><td>Padrão vascular</td><td><b>vaso dominante único</b> (pedículo → pólipo) · múltiplos vasos de origem focal · <b>múltiplos multifocais</b> (câncer) · dispersos</td></tr></table>
<table><tr><th>Pós-menopausa</th><th>Conduta</th></tr>
<tr><td><b>Com sangramento</b></td><td>endométrio <b>≤ 4 mm</b> (ACOG) = baixo risco; &gt; 4 mm, mal visto ou heterogêneo → amostragem/histeroscopia; sangramento persistente → investigar mesmo fino</td></tr>
<tr><td>Assintomática com endométrio espesso</td><td><b>não</b> há ponto de corte validado para biópsia de rotina; individualizar (fatores de risco, &gt; 11 mm, aspecto)</td></tr>
<tr><td>Tamoxifeno</td><td>espessamento com <b>cistos subendometriais</b> (no miométrio interno); rastreamento ultrassonográfico de rotina em assintomáticas não é recomendado</td></tr>
<tr><td>TRH sequencial</td><td>medir logo após o sangramento de privação</td></tr></table>
<div class="box conta"><b class="t">Pólipo × hiperplasia × câncer</b>Pólipo: lesão focal hiperecogênica, linha média preservada/deslocada, <b>vaso pediculado único</b>, às vezes cistos. Hiperplasia: espessamento difuso, cistos regulares. Câncer: heterogêneo, <b>junção interrompida</b>, vasos múltiplos multifocais, invasão miometrial.</div>`);

  /* ---------- 17/03 ---------- */
  C("2027-03-17", "20 min", `
<h3>Revisão: IOTA — regras simples e ADNEX</h3>
<p class="muted small">Resumos completos: 23/12 (regras simples), 24/12 (ADNEX e descritores).</p>
<table><tr><th>B — benignidade</th><th>M — malignidade</th></tr>
<tr><td>B1 cisto <b>unilocular</b></td><td>M1 tumor <b>sólido irregular</b></td></tr>
<tr><td>B2 componente sólido &lt; 7 mm</td><td>M2 <b>ascite</b></td></tr>
<tr><td>B3 <b>sombra acústica</b></td><td>M3 ≥ 4 projeções papilares</td></tr>
<tr><td>B4 multilocular liso &lt; 100 mm</td><td>M4 multilocular-sólido irregular ≥ 100 mm</td></tr>
<tr><td>B5 sem fluxo (color score 1)</td><td>M5 fluxo muito intenso (color score 4)</td></tr></table>
<div class="box conta"><b class="t">Leitura</b>Só B → benigno · só M → maligno · <b>nenhum ou ambos → inconclusivo</b> (usar ADNEX, examinador experiente ou RM).</div>
<ul>
<li><b>ADNEX</b>: 3 clínicas (idade, CA-125, tipo de centro — oncológico ou não) + 6 ultrassonográficas (maior diâmetro da lesão, maior diâmetro do sólido, &gt; 10 lóculos, nº de papilas, sombra, ascite). Corte usual: risco de malignidade ≥ 10%. Diferencia benigno, borderline, invasivo I e II–IV, metástase.</li>
<li><b>Descritores fáceis (benignos)</b>: unilocular em vidro fosco na menacme → endometrioma · unilocular de ecogenicidade mista com sombras na menacme → dermoide · unilocular anecoico liso &lt; 10 cm → cisto simples/cistoadenoma.</li>
<li>Papila = projeção sólida ≥ 3 mm de altura.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2019: “tumor sólido irregular é classificado como maligno” (M1) — correta; imagem de dermoide (sombra) → benigno. 2022: projeção sólida ≥ 7 mm com fluxo = característica de provável malignidade.</div>`);

  /* ---------- 18/03 ---------- */
  C("2027-03-18", "20 min", `
<h3>Revisão: O-RADS US (v2022)</h3>
<p class="muted small">Resumo completo: 25/12.</p>
<table><tr><th>Categoria</th><th>Risco</th><th>Exemplos</th><th>Conduta</th></tr>
<tr><td>0</td><td>—</td><td>exame incompleto</td><td>repetir/outro método</td></tr>
<tr><td>1</td><td>normal</td><td>folículo e corpo lúteo ≤ 3 cm na menacme</td><td>nada</td></tr>
<tr><td><b>2</b></td><td>&lt; 1%</td><td>cisto simples ≤ 10 cm; <b>lesões clássicas típicas &lt; 10 cm</b> (hemorrágico, <b>dermoide</b>, endometrioma); paraovariano simples; cisto de inclusão peritoneal; <b>hidrossalpinge</b>; unilocular liso não simples ≤ 3 cm na menacme</td><td>nada ou controle conforme lesão e idade</td></tr>
<tr><td><b>3</b></td><td>1–&lt; 10%</td><td>cisto ≥ 10 cm sem sólido; clássica ≥ 10 cm; unilocular de parede interna irregular (&lt; 3 mm); multilocular liso &lt; 10 cm com CS 1–3; sólido liso CS 1</td><td>ginecologista; RM opcional</td></tr>
<tr><td><b>4</b></td><td>10–&lt; 50%</td><td>multilocular liso ≥ 10 cm ou CS 4; unilocular com sólido (1–3 papilas ou sólido com CS 1–2); multilocular com sólido CS 1–2; sólido liso CS 2–3</td><td>ginecologista + oncologia (ou RM)</td></tr>
<tr><td><b>5</b></td><td>≥ 50%</td><td>unilocular com ≥ 4 papilas ou sólido CS 3–4; multilocular com sólido CS 3–4; <b>sólido irregular</b>; sólido liso CS 4; <b>ascite e/ou nódulos peritoneais</b></td><td><b>oncologia ginecológica</b></td></tr></table>
<div class="box cuidado"><b class="t">Detalhes que derrubam</b>Hemorrágico típico na pós-menopausa não é esperado (não é O-RADS 2). Ascite fisiológica pequena no fundo de saco não é “ascite” do O-RADS 5. Use sempre o descritor mais preocupante.</div>
<div class="box prova"><b class="t">Na prova (2022)</b>Dermoide típico (linhas e pontos, esferas flutuantes, sem fluxo) → <b>O-RADS 2</b>. Hidrossalpinge com septos incompletos e projeções sem fluxo em mulher de 65 anos → <b>O-RADS 2</b>.</div>`);

  /* ---------- 19/03 ---------- */
  C("2027-03-19", "20 min", `
<h3>Revisão: IDEA e endometriose</h3>
<p class="muted small">Resumos completos: 04/01 (passos 1–2), 05/01 (passos 3–4).</p>
<table><tr><th>Passo IDEA</th><th>O que avaliar</th></tr>
<tr><td>1 — útero e anexos</td><td>sinais de <b>adenomiose</b>; <b>endometrioma</b> (vidro fosco, unilocular, pouco fluxo); ovários “se beijando” (kissing) = aderências graves</td></tr>
<tr><td>2 — marcadores indiretos</td><td><b>dor localizada</b> ao toque do transdutor; <b>mobilidade dos ovários</b> (fixos = aderências)</td></tr>
<tr><td>3 — fundo de saco de Douglas</td><td><b>sliding sign</b>: útero desliza sobre o reto (positivo = livre); negativo = obliteração</td></tr>
<tr><td>4 — nódulos profundos</td><td>compartimento <b>anterior</b> (bexiga, espaço vesicouterino) e <b>posterior</b> (ligamentos uterossacros, torus, septo retovaginal, fórnice vaginal, <b>retossigmoide</b>); medir em 3 dimensões; distância da borda anal; ureteres e rins (hidronefrose)</td></tr></table>
<ul>
<li>Nódulo intestinal: <b>espessamento hipoecoico da muscular própria</b>, em forma de “cocar”/cometa; mucosa preservada (sangramento retal é menos comum).</li>
<li>Preparo intestinal ajuda no retossigmoide (não obrigatório para todos).</li>
<li>Endometriose ureteral → hidronefrose silenciosa: sempre olhar os rins.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2019: endometriose profunda → <b>espessamento hipoecoico da parede do sigmoide</b>. 2018 e 2019: casos de dispareunia/disquezia com espessamento do retossigmoide → endometriose profunda; hidronefrose em jovem com dispareunia → endometriose ureteral. 2022: nódulo doloroso na cicatriz de cesárea → endometriose de parede; imagem de nódulo intestinal.</div>`);

  /* ---------- 20/03 ---------- */
  C("2027-03-20", "20 min", `
<h3>Revisão: sangramento uterino anormal e pós-menopausa</h3>
<p class="muted small">Resumos completos: 16/12 (PALM-COEIN), 17/12 (pós-menopausa).</p>
<table><tr><th>PALM (estruturais — o ultrassom vê)</th><th>COEIN (não estruturais)</th></tr>
<tr><td><b>P</b>ólipo · <b>A</b>denomiose · <b>L</b>eiomioma (submucoso × outros) · <b>M</b>alignidade e hiperplasia</td><td><b>C</b>oagulopatia · disfunção <b>O</b>vulatória · <b>E</b>ndometrial · <b>I</b>atrogênica · <b>N</b>ão classificada</td></tr></table>
<ul>
<li>Na menacme, prefira examinar logo após a menstruação (dias 4–6) para endométrio fino e melhor visão de lesões focais.</li>
<li>Jovem com sangramento disfuncional (anovulatório): o ultrassom costuma ser <b>normal</b> (2019).</li>
<li>Histerossonografia/3D quando o endométrio é espesso ou mal definido: diferencia pólipo (lesão focal pediculada) de espessamento difuso; 3D coronal para malformações e relação do mioma com a cavidade.</li>
</ul>
<table><tr><th>Situação</th><th>Ponto-chave</th></tr>
<tr><td>Sangramento na pós-menopausa</td><td>≤ 4 mm: baixo risco (VPN alto) · &gt; 4 mm → investigação</td></tr>
<tr><td>Líquido na cavidade na pós-menopausa</td><td>medir as camadas sem o líquido; estenose cervical; se camadas finas e regulares, em geral benigno</td></tr>
<tr><td>Câncer de endométrio</td><td>sangramento + espesso, heterogêneo, junção interrompida, vasos multifocais; estadiamento por RM</td></tr>
<tr><td>Câncer de colo</td><td>massa cervical hipoecoica vascularizada; ultrassom avalia paramétrio (2022)</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2019: sangramento disfuncional na jovem → <b>exame normal</b>; líquido na cavidade → medir as paredes separadamente. 2019: 45 anos, sangramento, endométrio de 24 mm e massa ovariana sólida → tumor de células da granulosa com hiperplasia (estrogênio).</div>`);

  /* ---------- 21/03 ---------- */
  C("2027-03-21", "15 min", `
<h3>Mapa — revisão de ginecologia</h3>
<table><tr><th>Tema</th><th>Frase de bolso</th></tr>
<tr><td>Mioma</td><td>bem definido, sombra de borda, fluxo circunferencial</td></tr>
<tr><td>Adenomiose</td><td>cistos, ilhas, linhas/brotos (diretos); leque, translesional, globoso (indiretos)</td></tr>
<tr><td>FIGO</td><td>0 pediculado intracavitário … 7 subseroso pediculado; 8 cervical</td></tr>
<tr><td>IETA</td><td>dupla camada sem líquido; vaso único = pólipo; multifocal = câncer</td></tr>
<tr><td>Pós-menopausa</td><td>sangramento + ≤ 4 mm = baixo risco</td></tr>
<tr><td>IOTA</td><td>só B benigno, só M maligno, resto inconclusivo</td></tr>
<tr><td>O-RADS</td><td>2 &lt; 1% · 3 1–10% · 4 10–50% · 5 ≥ 50%</td></tr>
<tr><td>Clássicas</td><td>&lt; 10 cm = O-RADS 2 (dermoide, endometrioma, hidrossalpinge)</td></tr>
<tr><td>IDEA</td><td>útero/anexos → marcadores → sliding → nódulos</td></tr>
<tr><td>Intestino</td><td>espessamento hipoecoico da muscular própria</td></tr>
<tr><td>PALM-COEIN</td><td>ultrassom vê o PALM</td></tr></table>
<div class="box dica"><b class="t">Próxima semana</b>Revisão de obstetrícia (1º tri, morfológico, crescimento/Doppler, placenta/colo, gemelar, infecções).</div>`);
})();
