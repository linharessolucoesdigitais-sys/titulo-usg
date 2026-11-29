/* Título USG — resumos da semana 18 (29/03 a 04/04/2027): revisão de mama. Autoria: Sofia.
   Resumos condensados para revisão; os completos estão nos dias indicados em cada página.
   Base: ACR BI-RADS Atlas 5ª ed. (2013); Stavros (1995); Berg (2003; ACRIN 6666); CBR/SBM/FEBRASGO (2023); FDA (BIA-ALCL); ACR Practice Parameter. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 29/03 ---------- */
  C("2027-03-29", "20 min", `
<h3>Revisão: léxico BI-RADS (ultrassom)</h3>
<p class="muted small">Resumos completos: 22/02 a 24/02.</p>
<table><tr><th>Descritor</th><th>Benigno</th><th>Suspeito</th></tr>
<tr><td>Forma</td><td>oval (até 2–3 lobulações)</td><td>irregular (redonda: intermediária)</td></tr>
<tr><td>Orientação</td><td>paralela</td><td>não paralela (“mais alta que larga”)</td></tr>
<tr><td>Margem</td><td>circunscrita</td><td>indistinta · angulada · microlobulada · <b>espiculada</b></td></tr>
<tr><td>Eco</td><td>anecoico; hiperecoico homogêneo</td><td>hipoecoico acentuado; complexo cístico-sólido</td></tr>
<tr><td>Posterior</td><td>reforço (não garante!)</td><td>sombra</td></tr>
<tr><td>Associados</td><td>—</td><td>distorção, ductos alterados, pele &gt; 2 mm ou retraída, edema, vasos internos penetrantes, dureza</td></tr></table>
<div class="box conta"><b class="t">Stavros</b>Benignos: hiperecogenicidade acentuada, forma elíptica, 2–3 lobulações suaves, <b>cápsula fina ecogênica</b>. Malignos: espículas, não paralela, ângulos, microlobulações, hipoecogenicidade acentuada, sombra, calcificações, extensão ductal, padrão ramificado, halo espesso.</div>
<ul>
<li>Ecogenicidade descrita em relação à <b>gordura</b> (que é menos ecogênica que o parênquima).</li>
<li>Técnica: linear ≥ 10–12 MHz; radial/antirradial; localização em horas + distância do mamilo; 3 medidas em 2 planos.</li>
<li>Casos especiais: cisto simples, microcistos agrupados, cisto complicado, massa na pele, corpo estranho/implante, linfonodo intramamário, MAV, Mondor, coleção pós-operatória, necrose gordurosa.</li>
</ul>`);

  /* ---------- 30/03 ---------- */
  C("2027-03-30", "20 min", `
<h3>Revisão: categorias e conduta</h3>
<p class="muted small">Resumo completo: 25/02.</p>
<table><tr><th>Categoria</th><th>Risco</th><th>Conduta</th><th>Exemplos</th></tr>
<tr><td>0</td><td>—</td><td>exames adicionais</td><td>avaliação incompleta</td></tr>
<tr><td>1</td><td>0</td><td>rotina</td><td>sem achados</td></tr>
<tr><td>2</td><td>0</td><td>rotina</td><td>cisto simples, linfonodo intramamário, implante íntegro, cicatriz estável, cisto oleoso, lipoma, hamartoma típico</td></tr>
<tr><td>3</td><td>≤ 2%</td><td>6 meses → 6 → 12 (2–3 anos)</td><td>sólido oval paralelo circunscrito; cisto complicado isolado; microcistos agrupados</td></tr>
<tr><td>4A</td><td>2–10%</td><td rowspan="4">biópsia</td><td>um descritor levemente suspeito</td></tr>
<tr><td>4B</td><td>10–50%</td><td>vários descritores suspeitos</td></tr>
<tr><td>4C</td><td>50–95%</td><td>muito suspeito, não clássico</td></tr>
<tr><td>5</td><td>≥ 95%</td><td>irregular, espiculada, não paralela, sombra</td></tr>
<tr><td>6</td><td>—</td><td>tratamento</td><td>câncer comprovado por biópsia</td></tr></table>
<ul>
<li>Vale o descritor <b>mais suspeito</b>. Crescimento significativo de uma lesão BI-RADS 3 (≈ &gt; 20% do diâmetro em 6 meses) → 4.</li>
<li>Massa sólida <b>nova</b> na pós-menopausa merece cautela antes de chamar de 3.</li>
<li>Linfonodo axilar: córtex ≥ 3 mm (focal pior), perda do hilo, forma redonda, fluxo periférico → PAAF/core.</li>
</ul>`);

  /* ---------- 31/03 ---------- */
  C("2027-03-31", "20 min", `
<h3>Revisão: lesões benignas</h3>
<p class="muted small">Resumos completos: 01/03, 04/03, 05/03, 06/03.</p>
<table><tr><th>Lesão</th><th>Frase de bolso</th></tr>
<tr><td>Cisto simples</td><td>anecoico, parede fina, reforço → 2</td></tr>
<tr><td>Cisto complicado</td><td>ecos homogêneos/debris móvel, sem sólido nem fluxo → 2 (múltiplos) ou 3 (isolado)</td></tr>
<tr><td>Massa complexa</td><td>parede/septo ≥ 0,5 mm ou nódulo mural → 4</td></tr>
<tr><td>Fibroadenoma</td><td>jovem; oval, paralelo, circunscrito, hipoecoico; pipoca na pós-menopausa</td></tr>
<tr><td>Filoides</td><td>40–50 anos, grande, rápido, fendas císticas → exérese</td></tr>
<tr><td>Papiloma</td><td>massa intraductal com pedículo; derrame sanguinolento unilateral de ducto único</td></tr>
<tr><td>Abscesso</td><td>coleção com hiperemia periférica → punção/drenagem guiada</td></tr>
<tr><td>Galactocele</td><td>lactação; nível gordura-líquido; leite à punção</td></tr>
<tr><td>Mastite granulomatosa</td><td>jovem com filhos; trajetos hipoecoicos; imita câncer → biópsia</td></tr>
<tr><td>Necrose gordurosa</td><td>trauma/cirurgia; cisto oleoso; aspecto variável</td></tr>
<tr><td>Hamartoma / lipoma</td><td>mama dentro da mama / oval compressível</td></tr>
<tr><td>Ginecomastia</td><td>retroareolar central; câncer masculino é excêntrico</td></tr>
<tr><td>Botão mamário</td><td>nunca biopsiar</td></tr></table>`);

  /* ---------- 01/04 ---------- */
  C("2027-04-01", "20 min", `
<h3>Revisão: lesões malignas e mama densa</h3>
<p class="muted small">Resumos completos: 02/03 e 03/03.</p>
<table><tr><th>Tipo</th><th>Frase de bolso</th></tr>
<tr><td>Ductal invasivo (≈ 75–80%)</td><td>irregular, espiculado, não paralelo, sombra, halo</td></tr>
<tr><td>Lobular (≈ 10%)</td><td>sutil, distorção/sombra sem massa, multicêntrico, bilateral; RM</td></tr>
<tr><td>Alto grau / triplo-negativo / mucinoso</td><td>pode parecer circunscrito com reforço — avaliar toda a margem</td></tr>
<tr><td>CDIS</td><td>microcalcificações na mamografia; ductos com material no ultrassom</td></tr>
<tr><td>Inflamatório</td><td>pele espessa, edema, sem resposta a antibiótico → biópsia</td></tr>
<tr><td>Papilífero intracístico</td><td>massa sólida vascularizada dentro de cisto, idosa</td></tr>
<tr><td>Lesões B3</td><td>HDA, neoplasia lobular, cicatriz radial, papiloma atípico → exérese/discussão</td></tr></table>
<table><tr><th>Mama densa</th><th></th></tr>
<tr><td>Categorias</td><td>c (heterogeneamente densa) e d (extremamente densa)</td></tr>
<tr><td>Problema</td><td>efeito máscara + risco aumentado</td></tr>
<tr><td>US complementar</td><td>+ 2–4 cânceres/1.000, mais falso-positivos</td></tr>
<tr><td>RM</td><td>alto risco (≥ 20% vitalício, BRCA, radioterapia torácica jovem)</td></tr>
<tr><td>Rastreamento (sociedades)</td><td>mamografia anual a partir dos 40</td></tr></table>`);

  /* ---------- 02/04 ---------- */
  C("2027-04-02", "15 min", `
<h3>Revisão: implantes</h3>
<p class="muted small">Resumo completo: 08/03.</p>
<table><tr><th>Achado</th><th>Significado</th></tr>
<tr><td>Dobras radiais</td><td>normal</td></tr>
<tr><td>Degrau de escada (US) / linguine (RM)</td><td>rotura <b>intracapsular</b></td></tr>
<tr><td>Tempestade de neve (tecido/linfonodo)</td><td>rotura <b>extracapsular</b> / siliconoma</td></tr>
<tr><td>Esvaziamento</td><td>rotura de implante de soro</td></tr>
<tr><td>Seroma tardio (&gt; 1 ano) com implante texturizado</td><td><b>BIA-ALCL</b> até prova em contrário → punção (citologia, CD30, citometria)</td></tr>
<tr><td>Contratura</td><td>clínica (Baker)</td></tr></table>
<div class="box conta"><b class="t">Melhor exame</b>Rotura de silicone: <b>RM sem contraste</b>. O ultrassom é bom para triagem, axila e coleções.</div>`);

  /* ---------- 03/04 ---------- */
  C("2027-04-03", "15 min", `
<h3>Revisão: procedimentos</h3>
<p class="muted small">Resumo completo: 10/03.</p>
<table><tr><th>Procedimento</th><th>Frase de bolso</th></tr>
<tr><td>PAAF</td><td>cisto sintomático, linfonodo; citologia (sem receptores/invasão)</td></tr>
<tr><td>Core 14 G</td><td>padrão para BI-RADS 4/5; agulha paralela ao tórax; 3–5 fragmentos; documentar agulha na lesão</td></tr>
<tr><td>Vácuo</td><td>lesões pequenas, calcificações, exérese de benignos</td></tr>
<tr><td>Clipe</td><td>após biópsia; obrigatório antes da neoadjuvância</td></tr>
<tr><td>Localização</td><td>fio-guia, semente radioativa/magnética, ROLL</td></tr>
<tr><td>Complicação mais comum</td><td>hematoma</td></tr>
<tr><td>Depois</td><td>concordância radiopatológica; discordante → rebiópsia/exérese</td></tr>
<tr><td>Cisto aspirado</td><td>líquido sanguinolento → citologia; massa residual → biópsia</td></tr></table>`);

  /* ---------- 04/04 ---------- */
  C("2027-04-04", "15 min", `
<h3>Mista de mama — roteiro para casos</h3>
<ol>
<li>Qual a <b>idade</b> e o contexto (gestação, lactação, cirurgia, trauma, implante, diabetes, homem)?</li>
<li>É <b>massa</b>, cisto, distorção, ducto, linfonodo ou implante?</li>
<li>Descrever pelo <b>léxico</b> na ordem: forma → orientação → margem → eco → posterior → calcificações → associados.</li>
<li>Escolher a <b>categoria</b> pelo descritor mais suspeito.</li>
<li><b>Conduta</b>: rotina, 6 meses, biópsia (qual), drenagem, RM.</li>
</ol>
<div class="box cuidado"><b class="t">Armadilhas</b>Reforço posterior não é benignidade · halo ecogênico espesso é margem indistinta · cisto oleoso é típico na mamografia · BI-RADS 6 = biópsia já positiva · papiloma é a causa mais comum de derrame sanguinolento · botão mamário não se biopsia · seroma tardio com implante = pensar em BIA-ALCL.</div>
<div class="box dica"><b class="t">Próxima semana</b>Simulado 1 (física, gine, obstetrícia, mama e prova de 50 questões em 2h15).</div>`);
})();
