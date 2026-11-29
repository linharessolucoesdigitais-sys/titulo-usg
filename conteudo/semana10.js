/* Título USG — resumos da semana 10 (01 a 07/02/2027): crescimento, Doppler e pré-eclâmpsia. Autoria: Sofia.
   Base: ISUOG — biometria e crescimento (Salomon, UOG 2019); Delphi RCF (Gordijn, UOG 2016); ISUOG — RCF/PIG (Lees, UOG 2020);
   ISUOG — Doppler em obstetrícia (Bhide, UOG 2021); ISUOG — pré-eclâmpsia (Sotiriadis, UOG 2019); ASPRE (Rolnik, NEJM 2017);
   Mari et al. (NEJM 2000, ACM na anemia); ACOG CO 700 (datação). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 01/02 ---------- */
  C("2027-02-01", "20 min", `
<h3>Biometria — ISUOG 2019</h3>
<table><tr><th>Medida</th><th>Plano</th><th>Calipers</th></tr>
<tr><td><b>DBP / CC</b></td><td>transtalâmico: CSP + tálamos, foice contínua, <b>sem cerebelo</b>, calota simétrica</td><td>DBP externo-interno ou externo-externo (conforme a curva usada); CC por elipse na borda externa</td></tr>
<tr><td><b>CA</b></td><td>transverso, redondo, <b>estômago + veia umbilical no seio portal</b>, sem rins, uma costela de cada lado</td><td>elipse na <b>pele</b></td></tr>
<tr><td><b>CF</b></td><td>diáfise inteira, ângulo &lt; 45° (ideal próximo da horizontal)</td><td>extremidades da diáfise ossificada, <b>sem epífise</b> nem esporões</td></tr></table>
<ul>
<li>Peso fetal estimado: <b>Hadlock</b> (CC, CA, CF) é a fórmula mais validada; erro de ≈ ±10–15%.</li>
<li>Curvas: preferir <b>padrões prescritivos</b> (INTERGROWTH-21st, OMS) ou curvas locais validadas — e usar <b>a mesma</b> curva no seguimento.</li>
<li>Intervalo mínimo entre biometrias para avaliar velocidade: <b>2–3 semanas</b> (abaixo disso, o erro de medida supera o crescimento).</li>
</ul>
<div class="box conta"><b class="t">Datação depois do 1º trimestre (ACOG CO 700)</b>Mudar a DPP da DUM se o ultrassom diferir mais que: <b>14+0–15+6</b> sem: 7 dias · <b>16+0–21+6</b>: 10 dias · <b>22+0–27+6</b>: 14 dias · <b>≥ 28</b>: 21 dias. Datação pelo 3º trimestre é a menos precisa — e <b>nunca</b> se “redata” por alteração do ritmo de crescimento (2019 cobrou como errada).</div>
<div class="box cuidado"><b class="t">Diâmetro transverso do cerebelo</b>Relativamente preservado na RCF — ajuda a estimar a IG quando não há datação precoce; <b>não</b> serve para diagnosticar RCF (2018).</div>
<div class="box prova"><b class="t">Na prova</b>2019: CA “no seio portal da veia umbilical e estômago”. 2018: “o melhor parâmetro no 2º trimestre é o fêmur” (errado) e “DTC para diagnóstico de RCF” (errado). 2019: “no 2º e 3º trimestres, se houver alteração do crescimento, a IG deve ser modificada” (errado).</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines: ultrasound assessment of fetal biometry and growth, UOG 2019;53:715-23; ACOG CO 700 (2017).</p>`);

  /* ---------- 02/02 ---------- */
  C("2027-02-02", "25 min", `
<h3>PIG × RCF — consenso Delphi (Gordijn 2016) / ISUOG 2020</h3>
<ul>
<li><b>PIG</b> (pequeno para a idade gestacional): peso estimado ou CA &lt; P10 — pode ser constitucional e saudável.</li>
<li><b>RCF</b>: o feto não atingiu seu potencial de crescimento — em geral por insuficiência placentária. A definição usa tamanho <b>+ função</b> (Doppler).</li>
</ul>
<table><tr><th>RCF PRECOCE (&lt; 32 sem, sem malformações)</th><th>RCF TARDIA (≥ 32 sem, sem malformações)</th></tr>
<tr><td><b>Isolados:</b> CA ou PFE <b>&lt; P3</b> ou <b>diástole zero</b> na artéria umbilical<br><br><b>Ou</b> CA/PFE &lt; P10 <b>+</b> IP da artéria uterina &gt; P95 e/ou IP da umbilical &gt; P95</td><td><b>Isolado:</b> CA ou PFE <b>&lt; P3</b><br><br><b>Ou 2 de 3:</b> CA/PFE &lt; P10 · queda de &gt; 2 quartis (≈ 50 percentis) na curva · <b>RCP &lt; P5</b> ou IP da umbilical &gt; P95</td></tr></table>
<table><tr><th></th><th>Precoce</th><th>Tardia</th></tr>
<tr><td>Frequência</td><td>≈ 20–30% das RCF</td><td>≈ 70–80%</td></tr>
<tr><td>Placenta</td><td>insuficiência grave; associa-se à <b>pré-eclâmpsia</b></td><td>insuficiência leve</td></tr>
<tr><td>Doppler</td><td><b>umbilical alterada</b>; sequência previsível até o ducto venoso</td><td>umbilical quase sempre <b>normal</b>; a pista é a <b>ACM/RCP</b></td></tr>
<tr><td>Desafio</td><td>conduzir (prematuridade × hipóxia)</td><td><b>detectar</b>; tolerância à hipóxia menor — risco de óbito/sofrimento</td></tr></table>
<div class="box prova"><b class="t">Na prova (2022)</b>“Critério isolado de restrição de crescimento” → <b>CA ou peso fetal abaixo do P3</b>. Outra questão pediu a definição de RCF precoce: <b>&lt; 32 semanas</b>, sem malformações, PFE/CA &lt; P3 ou diástole zero na umbilical, ou PFE/CA &lt; P10 combinado com Doppler alterado.</div>
<div class="box cuidado"><b class="t">Antes de rotular RCF</b>Conferir a datação; procurar malformações, marcadores de aneuploidia e de infecção (CMV) — sobretudo na RCF muito precoce e simétrica, com Doppler normal.</div>
<p class="ref muted small">Leitura: Gordijn et al., UOG 2016;48:333-9; ISUOG Practice Guidelines: diagnosis and management of SGA fetus and FGR, UOG 2020;56:298-312.</p>`);

  /* ---------- 03/02 ---------- */
  C("2027-02-03", "25 min", `
<h3>Técnica do Doppler obstétrico — ISUOG 2021</h3>
<ul>
<li><b>Feto em repouso</b> (sem movimentos respiratórios nem corporais); <b>ângulo o mais próximo possível de 0°</b>; 3–10 ondas semelhantes; varredura que separe bem as ondas; filtro baixo (≈ 50–70 Hz); escala ajustada para a onda ocupar ≈ 75% da tela.</li>
<li>Os índices (IP, IR, S/D) independem do ângulo; <b>velocidades absolutas</b> (pico sistólico da ACM) dependem — por isso ângulo ≈ 0°.</li>
</ul>
<table><tr><th>Vaso</th><th>Onde e como</th><th>Normal × alterado</th></tr>
<tr><td><b>Artéria umbilical</b></td><td>alça livre (ou local fixo — a extremidade fetal tem IP maior; usar curva adequada ao local)</td><td>diástole positiva, IP cai com a IG · IP &gt; P95 → diástole zero → diástole reversa</td></tr>
<tr><td><b>Cerebral média (ACM)</b></td><td>corte axial transtalâmico deslizando para a base do crânio; polígono de Willis em color; amostra no <b>terço proximal</b>, junto à carótida interna; <b>sem pressionar</b> a cabeça</td><td>alta resistência normal · IP baixo = vasodilatação (centralização) · pico sistólico ↑ = anemia</td></tr>
<tr><td><b>RCP</b></td><td>IP da ACM ÷ IP da umbilical</td><td>&lt; P5 (ou &lt; 1 como regra prática) = redistribuição</td></tr>
<tr><td><b>Ducto venoso</b></td><td>sagital mediano ou transverso oblíquo do abdome; color mostra <b>aliasing</b> na entrada (istmo); amostra pequena, ângulo baixo</td><td>onda a positiva · IP ↑ → onda a ausente/reversa (fase grave)</td></tr>
<tr><td><b>Artérias uterinas</b></td><td>TV: sagital do colo, deslocar lateral até o vaso no orifício interno · TA: sagital, lateral, onde a uterina cruza a ilíaca externa</td><td>IP médio &gt; P95 para a IG; incisura isolada não é mais usada</td></tr></table>
<div class="fig"><svg viewBox="0 0 540 140" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<line x1="10" y1="100" x2="530" y2="100" stroke="#888"/>
<path d="M20 100 L30 30 L50 72 L80 84 L90 100 M90 100 L100 30 L120 72 L150 84 L160 100" fill="none" stroke="#1f6feb" stroke-width="2.5"/>
<text x="90" y="128" text-anchor="middle">umbilical normal</text>
<path d="M200 100 L210 30 L230 90 L265 100 L275 100 M275 100 L285 30 L305 90 L340 100" fill="none" stroke="#b54708" stroke-width="2.5"/>
<text x="270" y="128" text-anchor="middle">diástole zero</text>
<path d="M380 100 L390 30 L405 112 L430 108 L450 100 M450 100 L460 30 L475 112 L500 108 L520 100" fill="none" stroke="#b42318" stroke-width="2.5"/>
<text x="450" y="128" text-anchor="middle">diástole reversa</text></svg></div>
<div class="box prova"><b class="t">Na prova</b>2019 (1º tri): técnica do ducto venoso — ângulo &lt; 30°, amostra pequena, varredura rápida, sem contaminação; imagem pedindo o parâmetro errado. 2022: uterinas podem ser estudadas por via <b>abdominal ou transvaginal</b>.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines (updated): use of Doppler velocimetry in obstetrics, UOG 2021;58:331-9.</p>`);

  /* ---------- 04/02 ---------- */
  C("2027-02-04", "25 min", `
<h3>Doppler na RCF — a sequência e a conduta</h3>
<div class="fig"><svg viewBox="0 0 540 110" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="11">
<defs><marker id="sa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8z" fill="#555"/></marker></defs>
<g text-anchor="middle">
<rect x="5" y="20" width="95" height="44" rx="8" fill="#e8f0fe"/><text x="52" y="38">Umbilical</text><text x="52" y="54">IP &gt; P95</text>
<rect x="112" y="20" width="95" height="44" rx="8" fill="#fef0c7"/><text x="160" y="38">ACM IP ↓</text><text x="160" y="54">RCP &lt; P5</text>
<rect x="219" y="20" width="95" height="44" rx="8" fill="#fde2c8"/><text x="266" y="38">Umbilical</text><text x="266" y="54">diástole 0 / reversa</text>
<rect x="326" y="20" width="95" height="44" rx="8" fill="#fbd5d5"/><text x="373" y="38">Ducto venoso</text><text x="373" y="54">IP ↑ → onda a 0/rev.</text>
<rect x="433" y="20" width="100" height="44" rx="8" fill="#f4b4b4"/><text x="483" y="38">CTG: VC ↓</text><text x="483" y="54">desacelerações</text></g>
<g stroke="#555" stroke-width="1.6" marker-end="url(#sa)"><line x1="100" y1="42" x2="110" y2="42"/><line x1="207" y1="42" x2="217" y2="42"/><line x1="314" y1="42" x2="324" y2="42"/><line x1="421" y1="42" x2="431" y2="42"/></g>
<text x="270" y="92" text-anchor="middle">RCF precoce: da adaptação (esquerda) à descompensação (direita)</text></svg></div>
<table><tr><th>Achado (RCF precoce)</th><th>Conduta sugerida (ISUOG 2020, TRUFFLE)</th></tr>
<tr><td>Umbilical IP &gt; P95, diástole positiva</td><td>vigilância seriada; parto até ≈ 37 semanas</td></tr>
<tr><td>Diástole <b>zero</b> na umbilical</td><td>corticoide; parto com <b>≈ 32–34 semanas</b></td></tr>
<tr><td>Diástole <b>reversa</b> na umbilical</td><td>parto com <b>≈ 30–32 semanas</b></td></tr>
<tr><td>Ducto venoso com onda <b>a ausente/reversa</b> ou CTG computadorizada alterada</td><td>parto após corticoide, a partir da viabilidade (≈ 26 semanas) — <b>marcador de gravidade/óbito iminente</b></td></tr>
<tr><td>RCF tardia (RCP baixa)</td><td>vigilância e parto a partir de ≈ <b>37–38 semanas</b></td></tr></table>
<div class="box conta"><b class="t">Por que a ACM importa na RCF tardia</b>A umbilical só se altera quando ≈ 30–50% das vilosidades estão comprometidas. Na RCF tardia, a lesão é menor: a umbilical fica normal e a hipóxia aparece como <b>vasodilatação cerebral</b> (IP da ACM baixo, RCP &lt; P5) — associada a sofrimento intraparto e pior desfecho.</div>
<div class="box prova"><b class="t">Na prova</b>2018: 36–37 semanas, feto no P15, umbilical normal e ACM com IP baixo (relação umbílico-cerebral &gt; 1, ou seja, <b>RCP &lt; 1</b>) — os casos pediam reconhecer a <b>redistribuição/insuficiência placentária tardia</b> e decidir a conduta (confira o gabarito oficial). 2022: entre as opções, o preditor de gravidade apontado foi o <b>aumento do IP da umbilical</b> (a onda a <b>positiva</b> do DV é normal).</div>
<div class="box cuidado"><b class="t">Doppler da umbilical em alto risco</b>Reduz a mortalidade perinatal (Cochrane) — é o único Doppler com esse benefício comprovado em gestações de alto risco. Em baixo risco, não.</div>
<p class="ref muted small">Leitura: ISUOG — SGA/FGR (UOG 2020); Lees et al., TRUFFLE (Lancet 2015); Cochrane — Doppler umbilical em alto risco.</p>`);

  /* ---------- 05/02 ---------- */
  C("2027-02-05", "25 min", `
<h3>Pré-eclâmpsia — rastreamento combinado (FMF / ISUOG 2019)</h3>
<ul>
<li><b>Quando:</b> 11+0 a 13+6 semanas, junto com o exame de 1º trimestre.</li>
<li><b>Como:</b> algoritmo bayesiano com <b>fatores maternos</b> + <b>PAM</b> (pressão arterial média) + <b>IP médio das artérias uterinas</b> + <b>PlGF</b> (ou PAPP-A, se não houver PlGF).</li>
<li><b>Desempenho</b> (FPR 10%): ≈ 90% da PE <b>precoce</b> (&lt; 32 sem), ≈ 75% da PE <b>pré-termo</b> (&lt; 37 sem) e só ≈ 40–50% da PE a termo.</li>
<li><b>Prevenção:</b> risco ≥ 1:100 → <b>AAS 150 mg à noite</b>, iniciado <b>antes de 16 semanas</b> e mantido até 36 semanas: reduz a PE pré-termo em ≈ 60% (ASPRE).</li>
</ul>
<table><tr><th>Artérias uterinas — pontos de prova</th><th></th></tr>
<tr><td>Via</td><td><b>Abdominal ou transvaginal</b>, conforme recurso local — cada via com sua curva de referência</td></tr>
<tr><td>Índice</td><td><b>IP médio</b> (direita + esquerda ÷ 2); &gt; P95 para a IG = alterado</td></tr>
<tr><td>Valor de referência</td><td>11–13 semanas: P95 ≈ 2,3–2,5 → IP médio de 3,18 com 12 semanas está <b>aumentado</b></td></tr>
<tr><td>Incisura</td><td>subjetiva, pouco reprodutível — <b>não</b> é usada como critério isolado</td></tr>
<tr><td>Doppler no 2º tri</td><td>IP médio alterado associa-se a PE e RCF precoces; baixa sensibilidade para PE tardia</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2022: uterinas “podem ser usadas por via abdominal ou transvaginal” (correta) e IP médio de <b>3,18 com 12+2 semanas = aumentado</b>. 2018: o Doppler das uterinas <b>não</b> rastreia bem a PE tardia, a incisura <b>não</b> é o principal parâmetro e o ducto venoso não entra no rastreamento de PE; o Doppler umbilical em <b>alto risco</b> reduz a morbimortalidade.</div>
<div class="box cuidado"><b class="t">Relação sFlt-1/PlGF</b>No 2º/3º trimestre com suspeita clínica, a relação ≤ 38 tem alto valor preditivo negativo para PE na semana seguinte. É exame laboratorial — mas aparece em casos clínicos.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines: role of ultrasound in screening for and follow-up of pre-eclampsia, UOG 2019;53:7-22; Rolnik et al., NEJM 2017;377:613-22 (ASPRE).</p>`);

  /* ---------- 06/02 ---------- */
  C("2027-02-06", "20 min", `
<h3>Anemia fetal — pico sistólico da ACM</h3>
<ul>
<li>Na anemia, o sangue fica menos viscoso e o débito aumenta → <b>velocidade sistólica máxima (PSV) da ACM sobe</b>.</li>
<li><b>PSV &gt; 1,5 MoM</b> para a IG → anemia moderada/grave (Mari 2000): sensibilidade ≈ 100% e falso-positivo ≈ 12% → indicar <b>cordocentese</b> com sangue pronto para <b>transfusão intrauterina</b>.</li>
<li>Técnica: ACM proximal, junto à carótida, <b>ângulo ≈ 0°</b> (correção angular só se inevitável), feto em repouso, repetir e usar o maior valor confiável; falso-positivos aumentam após ≈ 35 semanas.</li>
<li>Causas: <b>aloimunização</b> (anti-D, anti-Kell — Kell suprime a medula), <b>parvovírus B19</b>, hemorragia feto-materna, <b>TAPS</b> (gemelar monocoriônico), alfa-talassemia.</li>
<li>Sinais tardios: cardiomegalia, derrame pericárdico, ascite → <b>hidropsia</b> (anemia grave, Hb &lt; ≈ 5 g/dL ou &lt; 0,47 MoM).</li>
</ul>
<div class="box prova"><b class="t">Na prova (2019)</b>“Ferramenta mais adequada para avaliar anemia fetal” → <b>pico de velocidade sistólica da artéria cerebral média</b>.</div>
<h3>Macrossomia e GIG</h3>
<ul>
<li><b>GIG</b>: PFE &gt; P90. <b>Macrossomia</b>: peso ≥ 4.000 g (ou ≥ 4.500 g, conforme a fonte).</li>
<li>Diabetes: crescimento <b>assimétrico</b> (CA desproporcional — ombros e abdome) → risco de distocia de ombro; CA &gt; P90 é usada para ajustar o tratamento.</li>
<li>Precisão do peso estimado no termo: erro de ≈ 10–15% — superestima e subestima; não usar isoladamente para indicar via de parto.</li>
<li>ACOG: considerar cesárea eletiva com PFE ≥ <b>5.000 g</b> sem diabetes ou ≥ <b>4.500 g</b> com diabetes.</li>
<li>Poli-hidrâmnio associado a macrossomia → pensar em diabetes mal controlado.</li>
</ul>
<p class="ref muted small">Leitura: Mari et al., NEJM 2000;342:9-14; ISUOG — Doppler (2021); ACOG Practice Bulletin 216 (macrossomia).</p>`);

  /* ---------- 07/02 ---------- */
  C("2027-02-07", "15 min", `
<h3>Mapa da semana — crescimento, Doppler e PE</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>CA</td><td>estômago + seio portal, sem rins, elipse na pele</td></tr>
<tr><td>CF</td><td>diáfise, sem epífise, ângulo &lt; 45°</td></tr>
<tr><td>Datação tardia</td><td>&gt; 7 / 10 / 14 / 21 dias; nunca redatar pelo crescimento</td></tr>
<tr><td>PIG × RCF</td><td>PIG = &lt; P10; RCF = tamanho + Doppler; &lt; P3 isolado basta</td></tr>
<tr><td>Precoce</td><td>&lt; 32 sem; P3 ou diástole zero; ou P10 + uterina/umbilical &gt; P95</td></tr>
<tr><td>Tardia</td><td>≥ 32 sem; P3; ou 2 de 3 (P10, queda de quartis, RCP &lt; P5/umbilical &gt; P95)</td></tr>
<tr><td>Técnica</td><td>feto em repouso, ângulo ≈ 0°, ACM proximal sem pressionar, DV com aliasing no istmo</td></tr>
<tr><td>Sequência</td><td>umbilical ↑ → ACM ↓ → diástole 0/reversa → DV a 0/reversa → CTG</td></tr>
<tr><td>Parto</td><td>diástole zero ≈ 32–34 · reversa ≈ 30–32 · DV a reversa → após corticoide · tardia ≈ 37–38</td></tr>
<tr><td>PE</td><td>11–13+6; fatores maternos + PAM + IP uterinas + PlGF; ≥ 1:100 → AAS 150 mg &lt; 16 sem até 36</td></tr>
<tr><td>Uterinas</td><td>TA ou TV; IP médio &gt; P95; incisura não</td></tr>
<tr><td>Anemia</td><td>PSV da ACM &gt; 1,5 MoM → cordocentese/transfusão</td></tr>
<tr><td>Macrossomia</td><td>≥ 4.000 g; diabetes = CA desproporcional; erro de 10–15%</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Mostrar e ajustar os três Dopplers (umbilical, ACM e DV), calcular a RCP em voz alta e interpretar a sequência: “o que esse feto tem e quando nasce”.</div>`);
})();
