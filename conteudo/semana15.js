/* Título USG — resumos da semana 15 (08 a 14/03/2027): Mama 3 — implantes, procedimentos e revisões. Autoria: Sofia.
   Base: ACR BI-RADS Atlas 5ª ed.; FDA/ASPS — BIA-ALCL (2019–2023); NCCN — BIA-ALCL; ACR Practice Parameter — percutaneous breast biopsy;
   ISUOG/AIUM — segurança; Kremkau — física do ultrassom (revisão da semana 1). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 08/03 ---------- */
  C("2027-03-08", "25 min", `
<h3>Implantes mamários</h3>
<ul>
<li>Tipos: <b>silicone</b> (gel) ou <b>soro</b>; posição <b>retroglandular</b> ou <b>retromuscular</b> (subpeitoral). Em volta forma-se uma <b>cápsula fibrosa</b> (normal).</li>
<li>Implante íntegro: conteúdo anecoico, envelope em linha ecogênica tripla; <b>dobras radiais</b> (pregas da cápsula/envelope que vão até a periferia) são normais.</li>
<li>O método mais sensível para rotura de silicone é a <b>RM sem contraste</b>; o ultrassom é bom para triagem e para rotura extracapsular.</li>
</ul>
<table><tr><th>Rotura</th><th>Ultrassom</th><th>RM</th></tr>
<tr><td><b>Intracapsular</b> (envelope roto, silicone contido pela cápsula)</td><td>sinal do <b>degrau de escada</b> (stepladder): múltiplas linhas ecogênicas paralelas dentro do implante</td><td>sinal do <b>linguine</b>; gota/“lágrima”, “buraco de fechadura”</td></tr>
<tr><td><b>Extracapsular</b> (silicone fora da cápsula)</td><td>padrão em <b>“tempestade de neve”</b> (snowstorm): área ecogênica com sombra suja, no parênquima ou em <b>linfonodos</b> axilares (siliconoma)</td><td>silicone livre no tecido</td></tr>
<tr><td>Soro</td><td colspan="2">rotura = <b>esvaziamento</b> evidente clinicamente; soro é reabsorvido</td></tr></table>
<div class="box cuidado"><b class="t">BIA-ALCL</b>Linfoma anaplásico de grandes células associado a implantes <b>texturizados</b>. Apresentação típica: <b>seroma periprotético tardio</b> (≈ 8–10 anos após o implante; &gt; 1 ano), às vezes massa ou espessamento capsular. Conduta: <b>punção guiada</b> do líquido para citologia, <b>CD30</b> e citometria de fluxo; tratamento é capsulectomia total.</div>
<ul>
<li><b>Contratura capsular</b> (Baker I–IV): diagnóstico clínico; cápsula espessada, implante arredondado.</li>
<li>Silicone livre injetado (siliconomas): múltiplas áreas de “tempestade de neve” que limitam muito o exame — RM.</li>
</ul>
<p class="ref muted small">Leitura: FDA — breast implants and BIA-ALCL (2019–2023); ACR BI-RADS Atlas — implantes; Rumack — mama.</p>`);

  /* ---------- 09/03 ---------- */
  C("2027-03-09", "20 min", `
<h3>Emergências e trauma mamário</h3>
<table><tr><th>Quadro</th><th>Ultrassom</th></tr>
<tr><td><b>Hematoma</b></td><td>agudo ecogênico/heterogêneo → organiza → líquido; Doppler para sangramento ativo; trauma, pós-biópsia, anticoagulação</td></tr>
<tr><td><b>Necrose gordurosa</b></td><td>após trauma, cirurgia ou radioterapia; aspecto muito variável: <b>cisto oleoso</b>, massa hiperecogênica, massa complexa, área com sombra (pode <b>imitar carcinoma</b>); mamografia típica (cisto oleoso, calcificação em casca de ovo)</td></tr>
<tr><td>Lesão do cinto de segurança</td><td>faixa de necrose gordurosa/hematoma no trajeto do cinto</td></tr>
<tr><td><b>Abscesso</b></td><td>ver semana 14 — punção/drenagem guiada</td></tr>
<tr><td>Doença de Mondor</td><td>veia superficial tubular, não compressível, sem fluxo (trombose); autolimitada</td></tr>
<tr><td>Seroma pós-operatório</td><td>coleção anecoica no leito cirúrgico; aspirar se sintomático</td></tr>
<tr><td>Rotura de implante pós-trauma</td><td>ver dia anterior</td></tr></table>
<div class="box conta"><b class="t">Necrose gordurosa × recidiva</b>Na mama operada/irradiada: correlacionar com a data da cirurgia, comparar com exames anteriores (estável/diminuindo = favorável) e com mamografia; na dúvida, biópsia ou RM.</div>
<p class="ref muted small">Leitura: Rumack — trauma mamário e necrose gordurosa; ACR BI-RADS — casos especiais.</p>`);

  /* ---------- 10/03 ---------- */
  C("2027-03-10", "25 min", `
<h3>Procedimentos guiados por ultrassom</h3>
<table><tr><th>Procedimento</th><th>Uso</th><th>Detalhes</th></tr>
<tr><td><b>PAAF</b> (agulha fina)</td><td>esvaziar cisto sintomático; <b>linfonodo axilar</b>; citologia</td><td>não dá histologia nem invasão/receptores; líquido sanguinolento → citologia; massa residual após aspiração → biópsia</td></tr>
<tr><td><b>Core biopsy</b> (agulha grossa, 14 G)</td><td>padrão para massas BI-RADS 4/5</td><td>≥ 3–5 fragmentos; agulha <b>paralela à parede torácica</b>; documentar a agulha <b>atravessando</b> a lesão (pós-disparo); histologia, grau, receptores</td></tr>
<tr><td><b>Biópsia assistida a vácuo</b></td><td>lesões pequenas, calcificações (estereotaxia), papilomas; exérese de benignos</td><td>amostras maiores; menor subestimação</td></tr>
<tr><td><b>Clipe</b> metálico</td><td>após biópsia; <b>antes de quimioterapia neoadjuvante</b> (a lesão pode sumir); linfonodo positivo</td><td>confirmar posição por mamografia</td></tr>
<tr><td>Localização pré-operatória</td><td>lesões não palpáveis</td><td>fio-guia (agulhamento), semente radioativa ou magnética, ROLL</td></tr>
<tr><td>Drenagem</td><td>abscesso, seroma, galactocele</td><td>agulha ou cateter</td></tr></table>
<ul>
<li>Antes: indicação correta, consentimento, revisar anticoagulantes (core costuma ser possível com compressão), assepsia, anestesia local.</li>
<li>Complicações: <b>hematoma</b> (a mais comum), infecção, reação vasovagal; <b>pneumotórax</b> raro (por isso a agulha paralela).</li>
<li>Após: <b>concordância radiopatológica</b>; benigno concordante → seguimento (em geral 6–12 meses); discordante → nova biópsia/exérese; B3 → discutir exérese.</li>
</ul>
<p class="ref muted small">Leitura: ACR Practice Parameter for the performance of ultrasound-guided percutaneous breast interventional procedures.</p>`);

  /* ---------- 11/03 ---------- */
  C("2027-03-11", "20 min", `
<h3>Casos desafiadores de mama</h3>
<table><tr><th>Entidade</th><th>Dica</th></tr>
<tr><td><b>Cicatriz cirúrgica</b></td><td>área hipoecoica espiculada com sombra <b>no leito cirúrgico</b>, ligada à pele; estável ou diminuindo; correlacionar com a história</td></tr>
<tr><td>Mama irradiada</td><td>espessamento cutâneo e edema difusos que melhoram em 1–2 anos; piora tardia → suspeitar recidiva</td></tr>
<tr><td><b>Hamartoma</b></td><td>“mama dentro da mama”: massa circunscrita, encapsulada, com gordura e tecido fibroglandular</td></tr>
<tr><td>Lipoma</td><td>oval, iso/levemente hiperecoico à gordura, compressível</td></tr>
<tr><td><b>PASH</b> (hiperplasia estromal pseudoangiomatosa)</td><td>massa oval circunscrita hipoecoica, benigna; pode crescer</td></tr>
<tr><td><b>Mastopatia diabética</b></td><td>diabetes tipo 1 de longa data; área muito hipoecoica com <b>sombra intensa</b>, dura — imita carcinoma; biópsia</td></tr>
<tr><td><b>Cisto de inclusão epidérmica / sebáceo</b></td><td>caso especial “massa na pele”: na derme, com <b>trajeto até a pele</b>; pode ter aspecto “em camadas”; BI-RADS 2</td></tr>
<tr><td>Tecido mamário acessório</td><td>axila; mesmo aspecto do parênquima; pode ter as mesmas doenças</td></tr>
<tr><td>Multifocal × multicêntrico</td><td>vários focos no mesmo quadrante × em quadrantes diferentes (ou &gt; 4–5 cm de distância)</td></tr>
<tr><td>Distorção arquitetural sem massa</td><td>cicatriz radial, carcinoma lobular, pós-cirúrgico — se não houver cirurgia prévia, biópsia</td></tr></table>
<div class="box dica"><b class="t">Raciocínio de prova prática</b>1) É massa? 2) Onde está (pele, parênquima, peitoral, axila)? 3) Descritores na ordem do léxico. 4) História (cirurgia, trauma, lactação, implante, diabetes). 5) Categoria e conduta.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed. (casos especiais); Rumack — mama.</p>`);

  /* ---------- 12/03 ---------- */
  C("2027-03-12", "15 min", `
<h3>Inscrição na prova do CBR — conferir hoje</h3>
<div class="box cuidado"><b class="t">Ação do dia</b>Abrir o <b>edital 2027</b> do exame de suficiência para certificado de área de atuação em Ultrassonografia em GO no site do CBR e conferir: período de inscrição, documentos exigidos (comprovação de formação/residência ou tempo de atuação), taxa, data, local e formato da prova (teórica + teórico-prática com imagens). Fazer a inscrição se já estiver aberta e salvar o comprovante.</div>
<h3>Revisão-relâmpago de mama (números que caem)</h3>
<table><tr><th>Item</th><th>Valor</th></tr>
<tr><td>BI-RADS 3</td><td>≤ 2% · controle em 6 meses</td></tr>
<tr><td>4A / 4B / 4C / 5</td><td>2–10 / 10–50 / 50–95 / ≥ 95%</td></tr>
<tr><td>BI-RADS 6</td><td>câncer comprovado por biópsia</td></tr>
<tr><td>Pele</td><td>≤ 2 mm</td></tr>
<tr><td>Córtex do linfonodo</td><td>≥ 3 mm = suspeito</td></tr>
<tr><td>Septo/parede de cisto</td><td>≥ 0,5 mm = complexo</td></tr>
<tr><td>US complementar</td><td>+ 2–4 cânceres/1.000</td></tr>
<tr><td>Alto risco (RM)</td><td>risco vitalício ≥ 20%</td></tr>
<tr><td>BIA-ALCL</td><td>seroma tardio, implante texturizado, CD30</td></tr>
<tr><td>Core</td><td>14 G, agulha paralela, 3–5 fragmentos</td></tr></table>`);

  /* ---------- 13/03 ---------- */
  C("2027-03-13", "25 min", `
<h3>Revisão de física e Doppler (semana 1 condensada)</h3>
<table><tr><th>Conceito</th><th>Para lembrar</th></tr>
<tr><td>Frequência</td><td>↑ frequência = ↑ resolução e ↓ penetração (atenuação ≈ 0,5 dB/cm/MHz em partes moles)</td></tr>
<tr><td>Velocidade</td><td>média em partes moles 1.540 m/s; maior em sólidos/osso, menor em gás</td></tr>
<tr><td><b>Impedância</b></td><td><b>densidade × velocidade</b>; diferença de impedância gera reflexão</td></tr>
<tr><td><b>Resolução axial</b></td><td>separa pontos <b>no eixo do feixe</b>; = metade do comprimento espacial do pulso; depende do <b>comprimento de onda</b> (frequência) e do nº de ciclos</td></tr>
<tr><td>Resolução lateral</td><td>perpendicular ao feixe; depende da <b>largura do feixe</b> — melhor no foco</td></tr>
<tr><td>Harmônica</td><td>melhora contraste, reduz ruído e <b>artefatos em cistos</b></td></tr>
<tr><td>Artefatos</td><td>sombra, reforço, reverberação (cauda de cometa), espelho, lobo lateral, refração (sombra de borda), velocidade</td></tr>
<tr><td>Segurança</td><td>IT (térmico: ITS partes moles, ITO osso, ITC crânio) e IM (mecânico); ALARA; Doppler pulsado no 1º tri com cautela (IT ≤ 1)</td></tr></table>
<table><tr><th>Doppler</th><th>Para lembrar</th></tr>
<tr><td>Equação</td><td>Δf = 2·f₀·v·cos θ / c → ângulo ≤ 60° para velocidade</td></tr>
<tr><td><b>Nyquist</b></td><td>limite = <b>PRF/2</b>; acima → <b>aliasing</b></td></tr>
<tr><td>Corrigir aliasing</td><td>↑ escala (PRF), baixar a linha de base, ↓ frequência, ↓ profundidade, aumentar ângulo (↓ cos), contínuo</td></tr>
<tr><td>Onda pequena demais</td><td><b>reduzir a escala</b> (a onda “cresce” na tela)</td></tr>
<tr><td>Filtro de parede</td><td>alto demais corta a diástole (simula diástole zero)</td></tr>
<tr><td>Crosstalk (espelho espectral)</td><td>sinal simétrico acima e abaixo da linha de base por ganho alto ou ângulo ≈ 90°</td></tr>
<tr><td>Power Doppler</td><td>mais sensível a fluxo lento, sem direção nem aliasing</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2022: definição de <b>resolução axial</b> e “como aumentar a altura da onda espectral” → <b>reduzir a escala</b>. 2018: impedância = velocidade × densidade. 2019: vantagem da harmônica e definição de crosstalk.</div>
<p class="ref muted small">Leitura: Kremkau — Sonography principles and instruments; resumos da semana 1 (30/11 a 06/12).</p>`);

  /* ---------- 14/03 ---------- */
  C("2027-03-14", "15 min", `
<h3>Mapa da semana — mama 3 e física</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>Rotura intracapsular</td><td>degrau de escada (US) · linguine (RM)</td></tr>
<tr><td>Rotura extracapsular</td><td>tempestade de neve no tecido/linfonodo</td></tr>
<tr><td>Melhor exame p/ silicone</td><td>RM sem contraste</td></tr>
<tr><td>BIA-ALCL</td><td>seroma tardio, texturizado → punção, CD30</td></tr>
<tr><td>Necrose gordurosa</td><td>trauma/cirurgia; cisto oleoso; imita câncer</td></tr>
<tr><td>PAAF × core</td><td>citologia × histologia; core paralela, 14 G</td></tr>
<tr><td>Clipe</td><td>antes da neoadjuvância</td></tr>
<tr><td>Concordância</td><td>discordante → rebiópsia/exérese</td></tr>
<tr><td>Hamartoma</td><td>mama dentro da mama</td></tr>
<tr><td>Mastopatia diabética</td><td>sombra intensa, DM1</td></tr>
<tr><td>Física</td><td>axial = comprimento de onda; lateral = largura do feixe; Nyquist = PRF/2</td></tr></table>
<div class="box dica"><b class="t">Próxima semana</b>Começa o bloco de revisões: ginecologia (MUSA, IETA, IOTA, O-RADS, IDEA, sangramento).</div>`);
})();
