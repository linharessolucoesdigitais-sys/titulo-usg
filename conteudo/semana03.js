/* Título USG — resumos da semana 3 (14 a 20/12/2026): endométrio e sangramento. Autoria: Sofia.
   Base: IETA (Leone, UOG 2010), FIGO PALM-COEIN (Munro 2011/2018), ACOG CO 734 (2018), WHO 2020. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 14/12 ---------- */
  C("2026-12-14", "15 min", `
<h3>O endométrio ao longo do ciclo</h3>
<div class="fig"><svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<g><rect x="10" y="20" width="120" height="70" rx="10" fill="#8d96a3"/><rect x="20" y="53" width="100" height="4" fill="#e9e9e9"/><text x="70" y="108" text-anchor="middle" font-weight="700">menstrual</text><text x="70" y="123" text-anchor="middle">fino, 1–4 mm</text></g>
<g><rect x="145" y="20" width="120" height="70" rx="10" fill="#8d96a3"/><rect x="155" y="42" width="100" height="26" fill="#5f6873"/><rect x="155" y="42" width="100" height="2" fill="#fff"/><rect x="155" y="54" width="100" height="2" fill="#fff"/><rect x="155" y="66" width="100" height="2" fill="#fff"/><text x="205" y="108" text-anchor="middle" font-weight="700">proliferativo</text><text x="205" y="123" text-anchor="middle">trilaminar, 5–11 mm</text></g>
<g><rect x="280" y="20" width="120" height="70" rx="10" fill="#8d96a3"/><rect x="290" y="35" width="100" height="40" fill="#e9e9e9"/><text x="340" y="108" text-anchor="middle" font-weight="700">secretor</text><text x="340" y="123" text-anchor="middle">ecogênico, 7–16 mm</text></g>
<g><rect x="415" y="20" width="120" height="70" rx="10" fill="#8d96a3"/><rect x="425" y="53" width="100" height="3" fill="#e9e9e9"/><text x="475" y="108" text-anchor="middle" font-weight="700">pós-menopausa</text><text x="475" y="123" text-anchor="middle">atrófico, ≤ 4 mm</text></g></svg></div>
<ul>
<li><b>Proliferativo (fase folicular)</b>: padrão <b>trilaminar</b> — linha central ecogênica + camada funcional hipoecoica + basal ecogênica. Melhor fase para ver <b>pólipos</b> (contraste com a lesão ecogênica).</li>
<li><b>Periovulatório</b>: trilaminar mais espesso; pode haver líquido livre e muco cervical.</li>
<li><b>Secretor (fase lútea)</b>: <b>hiperecogênico e homogêneo</b> (glândulas cheias de secreção) — esconde lesões pequenas.</li>
</ul>

<h3>Como medir (IETA)</h3>
<ol>
<li>Corte <b>sagital mediano</b>, endométrio inteiro, do fundo ao canal.</li>
<li>Medir a <b>maior espessura</b>, perpendicular à linha média, de interface a interface (<b>“camada dupla”</b>, as duas paredes juntas).</li>
<li><b>Não incluir</b> o halo hipoecoico subendometrial (é miométrio interno).</li>
<li><b>Com líquido na cavidade</b>: medir <b>cada parede separadamente</b> e somar; o líquido não entra na medida.</li>
<li>Lesão focal: medir também a lesão e descrevê-la.</li>
</ol>
<div class="box prova"><b class="t">Na prova (2019)</b>Líquido na cavidade: correta = “deve ser medida a espessura das paredes anterior e posterior separadamente”. Erradas: incluir o líquido; calcular volume; dispensar a descrição do conteúdo; exigir RM.</div>
<div class="box cuidado"><b class="t">Cuidado</b>Endométrio trilaminar ou fino não exclui lesão focal. E o laudo deve dizer em que fase do ciclo a paciente está (DUM).</div>
<p class="ref muted small">Leitura: Leone et al. IETA, UOG 2010;35:103-12; Ceccato & Brock (2024), endométrio.</p>`);

  /* ---------- 15/12 ---------- */
  C("2026-12-15", "15 min", `
<h3>IETA: o dicionário do endométrio</h3>
<p><b>International Endometrial Tumor Analysis</b> (Leone, UOG 2010): termos para escala de cinza, Doppler e histerossonografia. Padroniza a descrição; os modelos de risco vieram depois.</p>
<table><tr><th>Item</th><th>Termos</th></tr>
<tr><td><b>Espessura</b></td><td>camada dupla, no sagital; com líquido, soma das paredes</td></tr>
<tr><td><b>Ecogenicidade</b></td><td><b>uniforme</b> (hiper, iso, hipo, trilaminar) × <b>não uniforme</b> (heterogêneo, com cistos regulares ou irregulares)</td></tr>
<tr><td><b>Linha média</b></td><td>linear · não linear · irregular · não definida</td></tr>
<tr><td><b>Junção endométrio-miométrio</b></td><td>regular · irregular · <b>interrompida</b> · não definida</td></tr>
<tr><td><b>Líquido intracavitário</b></td><td>anecoico · ecos de baixo nível · vidro fosco · misto</td></tr>
<tr><td><b>Escore de cor</b></td><td>1 sem fluxo · 2 mínimo · 3 moderado · 4 abundante</td></tr>
<tr><td><b>Padrão vascular</b></td><td>vaso dominante único (com/sem ramos) · múltiplos vasos de origem focal · múltiplos de origem multifocal · vasos dispersos · fluxo circular</td></tr></table>
<div class="fig"><svg viewBox="0 0 540 110" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<g><ellipse cx="90" cy="45" rx="80" ry="30" fill="#8d96a3"/><ellipse cx="90" cy="45" rx="55" ry="14" fill="#e9e9e9"/><path d="M90 75 L90 50 M90 55 l-8 -6 M90 55 l8 -6" stroke="#e5322d" stroke-width="2.5"/><text x="90" y="100" text-anchor="middle">vaso único → pólipo</text></g>
<g><ellipse cx="270" cy="45" rx="80" ry="30" fill="#8d96a3"/><ellipse cx="270" cy="45" rx="55" ry="14" fill="#e9e9e9"/><g stroke="#e5322d" stroke-width="2.5"><path d="M235 72 L240 48"/><path d="M262 75 L265 50"/><path d="M290 74 L285 50"/><path d="M308 70 L300 48"/></g><text x="270" y="100" text-anchor="middle">multifocal → atenção (câncer)</text></g>
<g><ellipse cx="450" cy="45" rx="80" ry="30" fill="#8d96a3"/><ellipse cx="450" cy="45" rx="55" ry="14" fill="#e9e9e9"/><circle cx="450" cy="45" r="11" fill="none" stroke="#e5322d" stroke-width="3"/><text x="450" y="100" text-anchor="middle">circular → mioma submucoso</text></g></svg></div>
<div class="box conta"><b class="t">Ajuste do Doppler (IETA)</b>PRF 0,3–0,9 kHz · filtro 30–50 Hz · ganho reduzido até sumirem os artefatos · caixa incluindo o endométrio e o miométrio adjacente.</div>
<h3>Na histerossonografia (IETA)</h3>
<ul>
<li>Lesão <b>localizada</b> (&lt; 25% da superfície) × <b>extensa</b> (≥ 25%).</li>
<li><b>Pediculada</b> × <b>séssil</b>; superfície <b>lisa, ondulada, polipoide ou irregular</b>.</li>
<li>Medir <b>cada parede</b> sem o soro.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>IETA aparece por nome no edital. Os casos clínicos de 2019 descrevem “interface miometrial íntegra” e “pedículo vascular” — linguagem IETA.</div>
<p class="ref muted small">Leitura: Leone et al., UOG 2010 (as figuras do artigo resumem tudo).</p>`);

  /* ---------- 16/12 ---------- */
  C("2026-12-16", "15 min", `
<h3>PALM-COEIN (FIGO)</h3>
<table><tr><th>Estruturais — PALM (a imagem ajuda)</th><th>Não estruturais — COEIN (imagem normal)</th></tr>
<tr><td><b>P</b>ólipo<br><b>A</b>denomiose<br><b>L</b>eiomioma (submucoso × outros)<br><b>M</b>alignidade e hiperplasia</td>
<td><b>C</b>oagulopatia<br><b>O</b>vulatória (disfunção)<br><b>E</b>ndometrial (distúrbio primário)<br><b>I</b>atrogênica (DIU, hormônios, anticoagulantes)<br><b>N</b>ão classificada</td></tr></table>
<p>O ultrassom transvaginal é o <b>exame de 1ª linha</b> no sangramento uterino anormal: procura causas PALM. Se for normal, pensa-se em COEIN.</p>
<div class="box prova"><b class="t">Na prova</b>2018: mulher de 25 anos, sangramento súbito, USG normal, endométrio 4,9 mm → <b>sangramento uterino disfuncional</b> (ovulatório/endometrial). 2019: jovem com sangramento disfuncional → aspecto mais provável = <b>exame normal</b>.</div>

<h3>Raciocínio por faixa etária</h3>
<table><tr><th>Fase</th><th>Causas mais comuns</th><th>O que o ultrassom procura</th></tr>
<tr><td>Adolescente</td><td>anovulação, coagulopatia</td><td>normal; excluir malformação/obstrução</td></tr>
<tr><td>Menacme</td><td>gestação (β-hCG!), pólipo, mioma, adenomiose, anovulação</td><td>lesões PALM, gestação, DIU</td></tr>
<tr><td>Perimenopausa</td><td>anovulação, pólipo, mioma, hiperplasia</td><td>espessamento, lesões focais</td></tr>
<tr><td>Pós-menopausa</td><td><b>atrofia</b> (a mais comum), pólipo, hiperplasia, câncer (~10%)</td><td>espessura (≤ 4 mm), lesões</td></tr></table>

<h3>Quando ir além do ultrassom</h3>
<ul>
<li>Lesão focal suspeita (pólipo, mioma submucoso) → <b>histerossonografia</b> ou <b>histeroscopia</b> (diagnóstica e terapêutica).</li>
<li>Espessamento difuso com fatores de risco → amostragem endometrial.</li>
<li>Endométrio não visualizado adequadamente → histerossonografia/histeroscopia.</li>
</ul>
<div class="box cuidado"><b class="t">Sempre</b>Na mulher em idade reprodutiva com sangramento: <b>β-hCG</b> antes de qualquer hipótese.</div>
<p class="ref muted small">Leitura: Munro et al., FIGO PALM-COEIN, IJGO 2011 e 2018.</p>`);

  /* ---------- 17/12 ---------- */
  C("2026-12-17", "20 min", `
<h3>Sangramento na pós-menopausa</h3>
<div class="box conta"><b class="t">O número que mais cai</b>Endométrio <b>≤ 4 mm</b> (camada dupla, bem visualizado) em mulher com sangramento pós-menopausa → risco de câncer muito baixo (valor preditivo negativo &gt; 99%). <b>&gt; 4 mm ou mal visualizado</b> → investigar (biópsia/histeroscopia). <i>ACOG Committee Opinion 734 (2018).</i></div>
<ul>
<li>Causa mais comum de sangramento pós-menopausa: <b>atrofia endometrial</b>. Câncer: ≈ 10% dos casos.</li>
<li>Sangramento <b>persistente ou recorrente</b> exige investigação mesmo com endométrio fino.</li>
<li>Endométrio fino com <b>lesão focal</b> ou mal visto → histerossonografia/histeroscopia.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2019)</b>55 anos, sangramento único que cessou, endométrio 3,9 mm, cavidade bem avaliada → <b>endométrio atrófico / controle periódico</b>. Outra: 60 anos assintomática, endométrio 12 mm com interface definida → <b>pólipo / controle ou histerossonografia/histeroscopia</b>.</div>

<h3>Assintomática</h3>
<ul>
<li><b>Não há indicação de ultrassom de rotina para rastrear câncer de endométrio</b> (alternativa errada em 2018).</li>
<li>Achado incidental de espessamento: não há corte universal; muitos usam <b>~11 mm</b> como limiar para investigar, considerando fatores de risco (obesidade, diabetes, anovulação crônica, Lynch).</li>
</ul>

<h3>Terapia hormonal (TH)</h3>
<ul>
<li>Endométrio é mais espesso que na pós-menopausa sem TH.</li>
<li>Esquema <b>sequencial</b>: avaliar logo após o sangramento de privação (quando está mais fino).</li>
<li>Esquema <b>contínuo combinado</b>: espera-se endométrio fino; sangramento após os primeiros meses merece avaliação.</li>
<li>Estrogênio isolado sem progestagênio (com útero) → risco de hiperplasia.</li>
</ul>

<h3>Tamoxifeno</h3>
<ul>
<li>Efeito estrogênico no útero: <b>aumenta o risco de hiperplasia, pólipos e câncer de endométrio</b> (correta na prova de 2018).</li>
<li>Aspecto típico: “espessamento” heterogêneo com <b>pequenos cistos subendometriais</b> (alterações estromais/adenomiose-like) — às vezes é miométrio interno, não endométrio verdadeiro; a histerossonografia esclarece.</li>
<li><b>Não se recomenda rastreamento ultrassonográfico rotineiro</b> em usuária assintomática; <b>sangramento = investigar</b>.</li>
</ul>
<p class="ref muted small">Leitura: ACOG Committee Opinion 734 (2018); IETA 2010; Ceccato & Brock (2024).</p>`);

  /* ---------- 18/12 ---------- */
  C("2026-12-18", "20 min", `
<h3>Pólipo × hiperplasia × câncer</h3>
<table><tr><th></th><th>Pólipo</th><th>Hiperplasia</th><th>Câncer</th></tr>
<tr><td>Forma</td><td>focal, oval</td><td>espessamento difuso, uniforme</td><td>difuso ou focal, irregular</td></tr>
<tr><td>Ecogenicidade</td><td>hiperecoico, <b>borda brilhante</b>, cistos regulares</td><td>hiperecoico, pode ter cistos pequenos regulares</td><td><b>heterogêneo</b>, não uniforme</td></tr>
<tr><td>Junção E-M</td><td>preservada</td><td>regular</td><td><b>irregular/interrompida</b></td></tr>
<tr><td>Vasos</td><td><b>vaso dominante único</b> (pedículo)</td><td>dispersos/poucos</td><td><b>múltiplos, multifocais</b>, escore alto</td></tr>
<tr><td>Diagnóstico</td><td>histeroscopia (trata)</td><td>histológico</td><td>histológico</td></tr></table>

<h3>Hiperplasia (OMS 2020)</h3>
<ul><li><b>Sem atipia</b> (risco baixo de progressão) × <b>com atipia / neoplasia intraepitelial endometrial (EIN)</b> (risco alto; coexistência com câncer frequente).</li>
<li>Fatores: estrogênio sem oposição (anovulação, obesidade, TH só com estrogênio, tamoxifeno).</li>
<li>Ultrassom sugere; <b>só a histologia diagnostica</b>.</li></ul>

<h3>Câncer de endométrio</h3>
<ul>
<li>Mais comum: <b>endometrioide</b> (estrogênio-dependente, obesidade). Tipos não endometrioides (seroso, células claras) são mais agressivos. Classificação molecular entrou no estadiamento FIGO 2023.</li>
<li>Ultrassom transvaginal por examinador experiente avalia <b>invasão miometrial</b> (&lt; ou ≥ 50%) e <b>estroma cervical</b> com acurácia próxima à da RM.</li>
<li>Sinais de invasão profunda: junção E-M interrompida em grande extensão, tumor ocupando &gt; metade da espessura do miométrio.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2018: “fluxo + interface preservada = hiperplasia” (errado: são achados de pólipo). 2022: “pólipo melhor identificado na 2ª fase” (errado: 1ª fase/proliferativa). 2019: “interface definida e pedículo vascular = pólipo” (correta).</div>

<h3>Outros achados da cavidade</h3>
<ul>
<li><b>Restos ovulares</b>: material ecogênico na cavidade pós-aborto/parto, <b>com fluxo</b> em contato com o miométrio (coágulo não tem fluxo).</li>
<li><b>Piometra/hematometra</b>: líquido na cavidade; em idosa, pensar em estenose cervical por câncer.</li>
<li><b>Atrofia cística</b>: endométrio fino com pequenos cistos, interface íntegra.</li>
</ul>
<p class="ref muted small">Leitura: IETA 2010; OMS 2020 (tumores do trato genital feminino); FIGO 2023 (endométrio).</p>`);

  /* ---------- 19/12 ---------- */
  C("2026-12-19", "15 min", `
<h3>Histerossonografia (sono-histerografia)</h3>
<p>Ultrassom transvaginal + <b>soro na cavidade</b>: separa as paredes e mostra o que está dentro da cavidade. Fase com <b>espuma</b> (HyFoSy) avalia as tubas.</p>
<table><tr><th>Item</th><th>Recomendação</th></tr>
<tr><td>Indicações</td><td>SUA com endométrio espesso ou mal visto; suspeita de pólipo/mioma submucoso; infertilidade; sinéquias; nicho de cesárea</td></tr>
<tr><td>Contraindicações</td><td><b>gestação</b>, infecção pélvica ativa</td></tr>
<tr><td>Momento</td><td><b>fase folicular</b>, após o fim do sangramento e antes da ovulação (≈ 5º–10º dia); pós-menopausa: qualquer dia</td></tr>
<tr><td>Material</td><td>espéculo, cateter (ex.: Foley nº 8 de silicone), SF morno, seringas</td></tr>
<tr><td>Técnica</td><td>USG basal → cateter → balão com 1–2 mL → 5–20 mL de soro devagar → varredura sagital e transversal (+3D) → <b>esvaziar o balão</b> para ver istmo/canal</td></tr>
<tr><td>Antibiótico</td><td>não é rotina (considerar se DIP prévia ou hidrossalpinge)</td></tr>
<tr><td>Complicações</td><td>dor, reflexo vasovagal, infecção (rara), intravasação (na fase de espuma)</td></tr></table>
<div class="box dica"><b class="t">Medida</b>Com soro, <b>cada parede</b> do endométrio é medida separadamente.</div>

<h3>Ultrassonografia 3D</h3>
<ul>
<li><b>Plano coronal</b>: cavidade e contorno externo do fundo ao mesmo tempo.</li>
<li>Usos: <b>malformações müllerianas</b> (septo × bicorno × arqueado), <b>posição do DIU</b>, miomas que tocam a cavidade (FIGO), adenomiose (zona juncional), nicho.</li>
<li>Pode ser combinado com a histerossonografia (cavidade distendida).</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2018 trouxe imagem de corte coronal 3D do útero; 2019 cita “histerossonografia ou histeroscopia” como conduta diante de pólipo. Seu material completo de histerossonografia está na pasta Estudo/Histerossonografia.</div>
<p class="ref muted small">Leitura: parâmetro ACR–ACOG–AIUM–SRU (sono-histerografia); seu guia prático de histerossonografia.</p>`);

  /* ---------- 20/12 ---------- */
  C("2026-12-20", "15 min", `
<h3>Mapa de revisão da semana</h3>
<table><tr><th>Tema</th><th>Frase para guardar</th></tr>
<tr><td>Ciclo</td><td>menstrual fino · proliferativo trilaminar · secretor ecogênico</td></tr>
<tr><td>Medida</td><td>sagital, camada dupla, sem o halo; com líquido = soma das paredes</td></tr>
<tr><td>Pólipo</td><td>melhor na fase proliferativa; borda brilhante, vaso único</td></tr>
<tr><td>IETA</td><td>ecogenicidade, linha média, junção E-M, líquido, escore e padrão de vasos</td></tr>
<tr><td>Padrão vascular</td><td>único = pólipo · multifocal = câncer · circular = mioma</td></tr>
<tr><td>PALM-COEIN</td><td>PALM = estrutural (vê na imagem) · COEIN = imagem normal</td></tr>
<tr><td>Jovem com SUA disfuncional</td><td>ultrassom normal</td></tr>
<tr><td>Pós-menopausa com sangramento</td><td>≤ 4 mm = baixo risco; &gt; 4 mm ou mal visto = investigar; persistente = investigar</td></tr>
<tr><td>Causa mais comum</td><td>atrofia</td></tr>
<tr><td>Assintomática</td><td>não rastrear com ultrassom</td></tr>
<tr><td>Tamoxifeno</td><td>↑ hiperplasia, pólipo, câncer; cistos subendometriais; sangrou = investigar</td></tr>
<tr><td>Câncer</td><td>heterogêneo, junção interrompida, vasos multifocais; invasão ≥ 50%</td></tr>
<tr><td>Histerossonografia</td><td>fase folicular; contraindicada na gestação e DIP</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Medir o endométrio em voz alta: “sagital mediano, maior espessura, camada dupla, sem o halo”. Descrever pelo IETA em 4 itens: espessura, ecogenicidade, junção, vasos.</div>`);
})();
