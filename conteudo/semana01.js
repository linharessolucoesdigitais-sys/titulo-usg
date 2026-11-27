/* Título USG — resumos da semana 1 (30/11 a 06/12/2026): física, segurança e Doppler. Autoria: Sofia. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 30/11 ---------- */
  C("2026-11-30", "15 min", `
<h3>O que é o ultrassom</h3>
<p>Som é <b>energia mecânica</b> que se propaga como onda de <b>compressão e rarefação</b> (onda longitudinal) e precisa de um meio material. Acima de <b>20 kHz</b> (limite da audição) chama-se ultrassom. O diagnóstico usa <b>2 a 18 MHz</b>.</p>
<div class="fig"><svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<path d="M10 60 Q40 10 70 60 T130 60 T190 60 T250 60 T310 60 T370 60 T430 60 T490 60" stroke="#0e6b75" stroke-width="3" fill="none"/>
<line x1="70" y1="95" x2="190" y2="95" stroke="#b4480c" stroke-width="2"/><line x1="70" y1="88" x2="70" y2="102" stroke="#b4480c" stroke-width="2"/><line x1="190" y1="88" x2="190" y2="102" stroke="#b4480c" stroke-width="2"/>
<text x="130" y="115" text-anchor="middle" fill="#b4480c">comprimento de onda (λ)</text>
<line x1="40" y1="12" x2="40" y2="60" stroke="#6b3fa0" stroke-dasharray="3 3"/><text x="46" y="20" fill="#6b3fa0">amplitude</text>
<text x="505" y="25" text-anchor="end" fill="#1b1f24">frequência (f) = ciclos/segundo (Hz)</text></svg>
<div class="cap">λ = c / f — mais frequência, menor comprimento de onda.</div></div>
<div class="box conta"><b class="t">As 3 fórmulas que caem</b>
<b>λ = c / f</b> (ex.: 1.540 m/s ÷ 5 MHz = 0,31 mm) ·
<b>Profundidade = (c × tempo) / 2</b> (ida e volta) ·
<b>Impedância Z = densidade × velocidade</b></div>

<h3>Velocidade de propagação</h3>
<table><tr><th>Meio</th><th>Velocidade aproximada</th></tr>
<tr><td>Ar</td><td>330 m/s</td></tr><tr><td>Gordura</td><td>1.450 m/s</td></tr><tr><td>Silicone (implante)</td><td>≈1.000 m/s</td></tr>
<tr><td><b>Tecidos moles (padrão do aparelho)</b></td><td><b>1.540 m/s</b></td></tr><tr><td>Osso</td><td>≈4.080 m/s</td></tr></table>
<p>A velocidade depende da <b>rigidez</b> do meio (menos compressível = mais rápido), não da frequência. O aparelho <b>assume 1.540 m/s</b>; quando o tecido real é mais lento ou mais rápido, a estrutura aparece no lugar errado (artefato de velocidade de propagação).</p>

<h3>Interações do som com os tecidos</h3>
<ul>
<li><b>Reflexão especular</b>: em interfaces grandes e lisas (diafragma, cápsula, parede vesical). É máxima com feixe <b>perpendicular</b>.</li>
<li><b>Espalhamento (scattering)</b>: em estruturas pequenas (≤ λ) — forma a textura dos parênquimas (speckle). Hemácias = espalhamento Rayleigh, base do Doppler.</li>
<li><b>Refração</b>: mudança de direção ao passar <b>obliquamente</b> entre meios de velocidades diferentes (lei de Snell). Gera sombra de borda e duplicação.</li>
<li><b>Absorção</b>: energia vira calor — principal componente da atenuação e base do risco térmico.</li>
</ul>
<p>Quanto <b>maior a diferença de impedância</b> entre dois meios, mais forte o eco. Tecido–ar reflete &gt;99% → por isso o <b>gel</b> e por isso gás intestinal “apaga” a imagem.</p>

<h3>Atenuação</h3>
<p>Perda de intensidade com a profundidade = absorção + reflexão + espalhamento. Em partes moles ≈ <b>0,5 dB/cm/MHz</b>: cresce com a <b>frequência</b> e com a profundidade. Líquido atenua muito pouco (reforço atrás de cistos); osso e gás atenuam muito (sombra).</p>
<div class="box dica"><b class="t">Regra de ouro</b>Frequência alta = <b>melhor resolução</b>, <b>menor penetração</b>. Frequência baixa = penetra mais, resolve menos.</div>
<p><b>Decibéis:</b> −3 dB = metade da intensidade; −6 dB = 1/4; −10 dB = 1/10.</p>

<h3>O transdutor: efeito piezoelétrico</h3>
<p>Cristais (cerâmica PZT) <b>convertem energia elétrica em mecânica ao emitir</b> (efeito reverso) e <b>mecânica em elétrica ao receber</b> os ecos (efeito direto). A frequência de ressonância depende da <b>espessura do cristal</b>.</p>

<div class="box prova"><b class="t">Na prova (2018)</b>Questões de “princípios do modo B”: som é energia mecânica &gt; 20 kHz; atenuação aumenta com a frequência; impedância = densidade × velocidade; refração implica mudança de direção; som é mais lento no gás que no sólido.</div>
<div class="box cuidado"><b class="t">Pegadinhas</b>“Energia eletromagnética” (errado) · “mínimo de 2 MHz” (errado — o limite é 20 kHz) · “impedância = velocidade/densidade” (é produto) · “menor frequência, maior atenuação” (é o contrário).</div>
<p class="ref muted small">Leitura: Rumack, <i>Tratado de Ultrassonografia Diagnóstica</i>, cap. 1 (física); Athayde & Azeredo, <i>Ultrassonografia Geral</i> (2024), capítulo de física.</p>`);

  /* ---------- 01/12 ---------- */
  C("2026-12-01", "15 min", `
<h3>O feixe e suas zonas</h3>
<div class="fig"><svg viewBox="0 0 540 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<rect x="6" y="45" width="28" height="60" rx="4" fill="#26323f"/><text x="20" y="125" text-anchor="middle">transdutor</text>
<path d="M34 45 L230 62 L520 20 L520 130 L230 88 L34 105 Z" fill="#cfe3f7" stroke="#1f5fae"/>
<line x1="230" y1="10" x2="230" y2="140" stroke="#b3261e" stroke-dasharray="4 3"/><text x="230" y="146" text-anchor="middle" fill="#b3261e" font-weight="700">foco</text>
<text x="130" y="30" text-anchor="middle" fill="#0e6b75" font-weight="700">Fresnel (campo próximo)</text>
<text x="380" y="30" text-anchor="middle" fill="#6b3fa0" font-weight="700">Fraunhofer (campo distante)</text>
<text x="380" y="80" text-anchor="middle">feixe diverge → resolução lateral piora</text></svg>
<div class="cap">Fresnel = perto (entre o transdutor e o foco); Fraunhofer = longe (além do foco).</div></div>
<p>O feixe é <b>mais estreito na zona focal</b>: ali estão a melhor resolução lateral e a maior intensidade. <b>Posicione o foco no nível (ou logo abaixo) da estrutura de interesse.</b></p>

<h3>Os quatro tipos de resolução</h3>
<table><tr><th>Resolução</th><th>O que distingue</th><th>Depende de</th><th>Como melhorar</th></tr>
<tr><td><b>Axial</b></td><td>2 pontos <b>ao longo</b> do feixe</td><td>comprimento do pulso (λ × nº de ciclos)</td><td>↑ frequência; amortecimento (backing)</td></tr>
<tr><td><b>Lateral</b></td><td>2 pontos <b>lado a lado</b></td><td>largura do feixe</td><td>foco na lesão; ↑ frequência</td></tr>
<tr><td><b>Elevação</b></td><td>espessura do corte</td><td>largura do feixe no 3º eixo</td><td>transdutores matriciais; foco</td></tr>
<tr><td><b>Temporal</b></td><td>quadros por segundo</td><td>profundidade, nº de focos, largura do setor</td><td>↓ profundidade, 1 foco, setor estreito</td></tr></table>
<div class="box dica"><b class="t">Memorize</b>Axial = <b>A</b>o longo do feixe = depende do comprimento de onda. Em geral a axial é melhor que a lateral.</div>
<p><b>Artefato de espessura de corte</b>: o feixe tem espessura; ecos do tecido vizinho “entram” num cisto e simulam sedimento. Muda ao inclinar o transdutor; harmônica e foco ajudam.</p>

<h3>Construção do transdutor</h3>
<ul>
<li><b>Cristal piezoelétrico</b>: emite e recebe.</li>
<li><b>Camada de amortecimento (backing)</b>: encurta o pulso → melhor resolução axial, banda larga.</li>
<li><b>Camada de acoplamento (matching layer)</b>: reduz a diferença de impedância cristal–pele.</li>
<li><b>Lente acústica</b> + atraso eletrônico dos elementos: focalizam o feixe.</li>
</ul>

<h3>Tipos de transdutor</h3>
<table><tr><th>Transdutor</th><th>Frequência</th><th>Uso</th></tr>
<tr><td>Linear</td><td>alta (≈5–18 MHz)</td><td>mama, tireoide, vasos superficiais, partes moles</td></tr>
<tr><td>Convexo</td><td>baixa/média (≈2–6 MHz)</td><td>abdome, pelve e obstetrícia transabdominais</td></tr>
<tr><td>Endocavitário</td><td>alta (≈5–9 MHz)</td><td>pelve transvaginal, 1º trimestre, colo</td></tr>
<tr><td>Setorial (phased array)</td><td>baixa</td><td>janela pequena (coração, intercostal)</td></tr></table>
<p>Transdutor linear <b>é o de escolha</b> para vasos superficiais (alternativa falsa em 2018: “lineares são ruins para avaliação vascular”).</p>

<h3>Escolhendo a frequência</h3>
<ul><li>Obesa / estrutura profunda: <b>reduzir a frequência</b>, usar harmônica, foco profundo; considerar via transvaginal.</li>
<li>Estrutura superficial / detalhe fino: <b>aumentar a frequência</b>.</li>
<li>O mesmo vale para o Doppler: frequência Doppler menor penetra mais e resolve menos.</li></ul>

<div class="box prova"><b class="t">Na prova</b>2022: “capacidade de diferenciar dois pontos no mesmo eixo, depende do comprimento de onda” = <b>resolução axial</b>. 2019: incorreta = “Fraunhofer fica entre o transdutor e o foco”. 2018: frequência das sondas.</div>
<p class="ref muted small">Leitura: Rumack, cap. 1; Ultrassonografia Geral (2024), física e instrumentação.</p>`);

  /* ---------- 02/12 ---------- */
  C("2026-12-02", "15 min", `
<h3>Controles que formam a imagem</h3>
<table><tr><th>Controle</th><th>O que faz</th><th>Observação</th></tr>
<tr><td><b>Ganho geral</b></td><td>amplifica todos os ecos recebidos</td><td>não aumenta a exposição — use antes da potência (ALARA)</td></tr>
<tr><td><b>TGC</b></td><td>amplifica por profundidade</td><td>compensa a atenuação; mal ajustado = faixas</td></tr>
<tr><td><b>Potência (output)</b></td><td>energia emitida</td><td>aumenta exposição — último recurso</td></tr>
<tr><td><b>Faixa dinâmica</b></td><td>nº de tons de cinza</td><td>↓ = mais contraste; ↑ = imagem mais suave</td></tr>
<tr><td><b>Harmônica tecidual</b></td><td>usa a 2ª harmônica gerada no tecido</td><td>menos artefato, cistos “limpos”, mais contraste; pode perder penetração</td></tr>
<tr><td><b>Compound espacial</b></td><td>combina vários ângulos</td><td>menos speckle; mas apaga sombra e reforço e reduz frame rate</td></tr></table>
<div class="box prova"><b class="t">Na prova (2019)</b>“Maior vantagem da harmônica” = <b>reduz artefatos em cistos</b>. Não diminui aliasing, não “aumenta o brilho”, não anula o TGC.</div>

<h3>Artefatos de atenuação</h3>
<div class="fig"><svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<rect x="0" y="0" width="520" height="150" fill="#3a3f46"/>
<circle cx="120" cy="50" r="28" fill="#0b0b0c"/><rect x="92" y="78" width="56" height="70" fill="#8d96a3" opacity=".9"/>
<text x="120" y="145" text-anchor="middle" fill="#fff">reforço (cisto)</text>
<path d="M375 40 q15 -18 30 0 q-15 12 -30 0z" fill="#fff"/><rect x="378" y="44" width="26" height="104" fill="#000"/>
<text x="390" y="145" text-anchor="middle" fill="#fff">sombra (cálculo/osso)</text>
<g stroke="#ddd" stroke-width="2"><line x1="230" y1="30" x2="290" y2="30"/><line x1="230" y1="50" x2="290" y2="50"/><line x1="230" y1="70" x2="290" y2="70"/><line x1="230" y1="90" x2="290" y2="90"/></g>
<text x="260" y="115" text-anchor="middle" fill="#fff">reverberação</text></svg></div>
<ul>
<li><b>Sombra acústica posterior</b>: atrás de estruturas de alta atenuação/reflexão. Calcificação/osso = sombra “limpa”; gás = sombra “suja”.</li>
<li><b>Reforço acústico posterior</b>: atrás de estruturas de baixa atenuação (cisto, bexiga). Lesões sólidas homogêneas também podem ter reforço.</li>
<li><b>Sombra de borda (refrativa)</b>: nas laterais de estruturas curvas — não significa calcificação.</li>
</ul>

<h3>Artefatos de múltiplas reflexões</h3>
<ul>
<li><b>Reverberação</b>: linhas paralelas equidistantes entre interfaces fortes (parede anterior da bexiga, DIU de cobre).</li>
<li><b>Cauda de cometa / ring-down</b>: reverberação curta e densa (metal, cristais, gás).</li>
</ul>

<h3>Na ginecologia</h3>
<ul>
<li><b>DIU de cobre</b>: hiperecogênico, reverberação/sombra. <b>DIU hormonal</b>: haste pouco ecogênica, reconhecido pela sombra. Posição: coronal 3D.</li>
<li><b>Teratoma</b>: componente ecogênico com sombra (“ponta do iceberg”).</li>
<li><b>Mioma calcificado</b>: sombra densa.</li>
</ul>
<div class="box cuidado"><b class="t">Cuidado</b>Antes de chamar um cisto de “complexo”, otimize: harmônica, foco, ângulo. Ecos que somem com o ajuste são artefato.</div>
<p class="ref muted small">Leitura: Rumack, cap. 1 (artefatos); Callen, capítulo de física.</p>`);

  /* ---------- 03/12 ---------- */
  C("2026-12-03", "15 min", `
<h3>Outros artefatos do modo B</h3>
<table><tr><th>Artefato</th><th>Causa</th><th>Aspecto</th></tr>
<tr><td><b>Imagem em espelho</b></td><td>reflexão num refletor forte e curvo</td><td>cópia da estrutura, mais profunda (diafragma)</td></tr>
<tr><td><b>Lobo lateral / grating lobe</b></td><td>energia fora do feixe principal</td><td>ecos falsos dentro de bexiga e cistos</td></tr>
<tr><td><b>Velocidade de propagação</b></td><td>tecido com c ≠ 1.540 m/s</td><td>estrutura deslocada em profundidade (atrás de silicone parece mais funda)</td></tr>
<tr><td><b>Espessura de corte</b></td><td>espessura do feixe</td><td>pseudo-sedimento em cistos</td></tr>
<tr><td><b>Twinkling (Doppler)</b></td><td>superfície rugosa muito refletora</td><td>mosaico de cor atrás de calcificação/cálculo</td></tr></table>

<h3>Segurança: os índices na tela</h3>
<table><tr><th>Índice</th><th>Avalia</th><th>Quando importa</th></tr>
<tr><td><b>TI</b> (térmico)</td><td>aquecimento</td><td>Doppler pulsado, tempo longo, febre</td></tr>
<tr><td>· TIS</td><td>tecido mole</td><td>gestação até ~10 semanas (antes da ossificação)</td></tr>
<tr><td>· <b>TIB</b></td><td>osso no foco</td><td><b>2º e 3º trimestres</b></td></tr>
<tr><td>· TIC</td><td>osso craniano adulto</td><td>transcraniano</td></tr>
<tr><td><b>MI</b> (mecânico)</td><td>cavitação</td><td>tecidos com gás, contraste de microbolhas</td></tr></table>
<div class="box conta"><b class="t">Números da ISUOG</b>Exame obstétrico de rotina: manter <b>TI ≤ 1,0</b>. Doppler pulsado no 1º trimestre: <b>não de rotina</b>; quando indicado (ducto venoso, tricúspide), TI ≤ 1,0 e o menor tempo possível.</div>

<h3>ALARA</h3>
<p><b>As Low As Reasonably Achievable</b>: menor exposição (potência × tempo) que ainda responda à pergunta clínica.</p>
<ol><li>Ganho antes de potência.</li><li>Congelar a imagem quando não estiver olhando.</li><li>Doppler pulsado só quando indicado e por pouco tempo.</li><li>Cuidado redobrado com febre materna.</li><li>Sem exames “de lembrança” com Doppler.</li></ol>
<p><b>Exposição crescente:</b> modo B &lt; Doppler colorido &lt; <b>Doppler pulsado</b> (energia concentrada num ponto fixo).</p>
<p><b>Aumentam o risco térmico:</b> febre materna, osso no foco, transdutor parado no mesmo ponto, Doppler pulsado prolongado. O <b>modo B em movimento é o de menor risco</b>.</p>
<div class="box prova"><b class="t">Na prova</b>Segurança aparece em física (índices, ALARA) e na técnica do 11–14 (Doppler do ducto venoso).</div>
<p class="ref muted small">Leitura: ISUOG Safety Statement; WFUMB/ISUOG sobre Doppler no 1º trimestre; Rumack, cap. 2 (bioefeitos).</p>`);

  /* ---------- 04/12 ---------- */
  C("2026-12-04", "20 min", `
<h3>O efeito Doppler</h3>
<div class="box conta"><b class="t">Equação</b><b>Δf = 2 · f₀ · v · cos θ / c</b> — o desvio cresce com a frequência emitida (f₀), com a velocidade do sangue (v) e com cos θ (ângulo menor).</div>
<div class="fig"><svg viewBox="0 0 520 140" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<rect x="20" y="85" width="480" height="26" rx="13" fill="#f2b8b8"/><text x="260" y="103" text-anchor="middle">vaso (fluxo →)</text>
<line x1="120" y1="10" x2="200" y2="96" stroke="#1f5fae" stroke-width="3"/><text x="70" y="20" fill="#1f5fae">feixe a 45°: bom sinal</text>
<line x1="380" y1="10" x2="380" y2="96" stroke="#b3261e" stroke-width="3"/><text x="390" y="25" fill="#b3261e">90°: cos = 0, sem sinal</text></svg></div>
<ul><li>Ângulo de <b>90°</b> → sem desvio, sem sinal.</li>
<li>Para medir <b>velocidade</b>: ângulo &lt; 60° (ideal próximo de 0° na ACM). Acima de 60° o erro cresce muito.</li>
<li><b>Índices (IP, IR, S/D) são razões</b>: dependem pouco do ângulo.</li></ul>

<h3>Modos de Doppler</h3>
<table><tr><th>Modo</th><th>Mostra</th><th>Prós / contras</th></tr>
<tr><td><b>Colorido</b></td><td>velocidade média e direção</td><td>convenção BART (Blue Away, Red Toward) — a cor indica direção, não artéria/veia</td></tr>
<tr><td><b>Power (amplitude)</b></td><td>energia do sinal</td><td>mais sensível a fluxo lento, pouco dependente do ângulo, sem aliasing; sem direção; mais artefato de movimento</td></tr>
<tr><td><b>Pulsado (espectral)</b></td><td>espectro de velocidades num ponto (gate)</td><td>localiza a profundidade; tem limite de Nyquist</td></tr>
<tr><td><b>Contínuo</b></td><td>todas as velocidades no trajeto</td><td>sem aliasing, sem saber a profundidade (eco cardíaco)</td></tr></table>

<h3>PRF, Nyquist e aliasing</h3>
<p><b>PRF</b> = pulsos por segundo (o que você muda na “escala”). <b>Limite de Nyquist = PRF / 2.</b> Se o desvio passa disso, ocorre <b>aliasing</b>: o pico “dá a volta” e aparece do outro lado da linha de base. Quanto mais profundo o vaso, menor a PRF possível → mais aliasing.</p>
<div class="box dica"><b class="t">Como corrigir o aliasing</b>↑ escala (PRF) · baixar a linha de base · ↓ frequência do transdutor · aproximar o vaso (menos profundidade) · ↑ ângulo (aceitando erro). <b>Aumentar a frequência piora.</b></div>
<p><b>No colorido</b>, aliasing = inversão passando pelas cores claras (amarelo/azul-claro); mudança real de direção passa pelo preto.</p>

<h3>Crosstalk e janela espectral</h3>
<ul><li><b>Crosstalk (espelho espectral)</b>: espectro simétrico acima e abaixo da linha de base, por ganho alto ou ângulo perto de 90°.</li>
<li><b>Janela espectral limpa</b> = fluxo laminar. Alargamento espectral = turbulência (ou gate grande/ganho alto).</li></ul>
<div class="box prova"><b class="t">Na prova (2019)</b>“Defina crosstalk”: quatro alternativas descreviam aliasing com palavras diferentes; a certa era o espectro simétrico com sinal alto. Leia todas as alternativas.</div>
<p class="ref muted small">Leitura: Rumack, cap. 1 (Doppler); ISUOG Practice Guidelines: use of Doppler velocimetry in obstetrics (2021).</p>`);

  /* ---------- 05/12 ---------- */
  C("2026-12-05", "20 min", `
<h3>Ajustes do Doppler espectral</h3>
<table><tr><th>Ajuste</th><th>Efeito</th><th>Na obstetrícia</th></tr>
<tr><td><b>Escala</b></td><td>faixa de velocidades da tela</td><td><b>reduzir a escala aumenta a altura da onda</b> (cuidado com aliasing)</td></tr>
<tr><td><b>Linha de base</b></td><td>desloca o zero</td><td>dá espaço ao fluxo e corrige aliasing</td></tr>
<tr><td><b>Ganho</b></td><td>brilho do espectro</td><td>alto = ruído, espelho, pico superestimado; baixo = subestima</td></tr>
<tr><td><b>Filtro de parede</b></td><td>corta baixas frequências</td><td><b>baixo (≈50–60 Hz)</b>; filtro alto apaga a diástole e cria falsa diástole zero</td></tr>
<tr><td><b>Gate (amostra)</b></td><td>região amostrada</td><td>cobrir o vaso; ducto venoso: 0,5–1 mm</td></tr>
<tr><td><b>Varredura (sweep)</b></td><td>ondas por tela</td><td>3–10 ondas semelhantes; ducto venoso: varredura rápida</td></tr>
<tr><td><b>Ângulo</b></td><td>cos θ</td><td>ACM ≈ 0°; DV e uterinas &lt; 30°</td></tr></table>
<div class="box prova"><b class="t">Na prova (2022)</b>“Melhor alternativa para aumentar a altura da onda espectral” = <b>reduzir a escala</b> (não é ganho, filtro, gate nem faixa dinâmica).</div>

<h3>Os índices</h3>
<div class="fig"><svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<line x1="20" y1="125" x2="500" y2="125" stroke="#26323f"/>
<path d="M30 110 L60 30 L90 85 L150 100 L180 110 L210 30 L240 85 L300 100 L330 110 L360 30 L390 85 L450 100 L480 110" stroke="#0e6b75" stroke-width="3" fill="none"/>
<text x="60" y="22" text-anchor="middle" fill="#b3261e" font-weight="700">S</text><text x="185" y="122" fill="#1f5fae" font-weight="700">D</text>
<line x1="20" y1="80" x2="500" y2="80" stroke="#6b3fa0" stroke-dasharray="4 3"/><text x="440" y="74" fill="#6b3fa0">média (TAMx)</text></svg></div>
<table><tr><th>Índice</th><th>Fórmula</th></tr>
<tr><td><b>IP</b> (pulsatilidade)</td><td>(S − D) / média</td></tr>
<tr><td><b>IR</b> (resistência)</td><td>(S − D) / S</td></tr>
<tr><td>S/D</td><td>S ÷ D</td></tr></table>
<p>O <b>IP</b> funciona com diástole zero ou reversa (o IR vira 1 ou &gt;1 e perde informação) — por isso é o índice padrão na obstetrícia.</p>

<h3>Técnica padronizada (ISUOG 2021 / FMF)</h3>
<ul>
<li><b>Artéria umbilical</b>: alça livre do cordão, feto em repouso e sem movimentos respiratórios, várias ondas iguais.</li>
<li><b>ACM</b>: corte axial do polígono de Willis, segmento <b>proximal</b> (perto da origem), ângulo ≈ 0°, sem comprimir a cabeça fetal. Pico sistólico = velocidade absoluta (anemia).</li>
<li><b>Ducto venoso (11–14 semanas)</b>: sagital do feto, zoom (tórax/abdome ocupando a tela), gate 0,5–1 mm, <b>ângulo &lt; 30°</b>, filtro baixo, varredura rápida, sem contaminação de veias vizinhas.</li>
<li><b>Uterinas (1º tri, FMF)</b>: sagital, nível do orifício interno, ângulo &lt; 30°, pico &gt; 60 cm/s (garante que não é a arqueada), IP médio dos dois lados.</li>
</ul>

<h3>Doppler colorido para fluxo lento (ginecologia)</h3>
<p>Escala baixa (PRF 0,3–0,9 kHz), filtro 30–50 Hz, ganho até o ruído, <b>caixa de cor pequena</b>. Presença de fluxo <b>não afasta</b> torção ovariana.</p>
<div class="box prova"><b class="t">Na prova (2019)</b>Ducto venoso no 1º trimestre — incorreta: “o ângulo de insonação deve ser maior que 30°”.</div>
<p class="ref muted small">Leitura: ISUOG Doppler 2021; ISUOG 11–14 semanas (2023); FMF — Doppler do ducto venoso e das uterinas.</p>`);

  /* ---------- 06/12 ---------- */
  C("2026-12-06", "15 min", `
<h3>Mapa de revisão da semana</h3>
<table><tr><th>Tema</th><th>Frase para guardar</th></tr>
<tr><td>Definição</td><td>Energia mecânica, &gt; 20 kHz; diagnóstico 2–18 MHz</td></tr>
<tr><td>Velocidade</td><td>Ar 330 &lt; partes moles 1.540 &lt; osso 4.080 m/s</td></tr>
<tr><td>Fórmulas</td><td>λ = c/f · Z = ρ × c · profundidade = c·t/2</td></tr>
<tr><td>Atenuação</td><td>≈0,5 dB/cm/MHz; ↑ com a frequência</td></tr>
<tr><td>Resolução axial</td><td>ao longo do feixe; depende de λ e do pulso</td></tr>
<tr><td>Resolução lateral</td><td>largura do feixe; melhor no foco</td></tr>
<tr><td>Zonas</td><td>Fresnel perto; Fraunhofer longe</td></tr>
<tr><td>Harmônica</td><td>menos artefato, cistos limpos</td></tr>
<tr><td>Sombra × reforço</td><td>alta × baixa atenuação</td></tr>
<tr><td>Índices</td><td>TIS até 10 sem; TIB 2º/3º tri; MI = cavitação; TI ≤ 1,0</td></tr>
<tr><td>Doppler</td><td>Δf ∝ f₀ · v · cos θ; 90° = sem sinal</td></tr>
<tr><td>Aliasing</td><td>desvio &gt; PRF/2; corrige com escala, linha de base, ↓ frequência</td></tr>
<tr><td>Altura da onda</td><td>reduzir a escala</td></tr>
<tr><td>Filtro</td><td>baixo na obstetrícia (diástole!)</td></tr>
<tr><td>IP</td><td>(S − D)/média; útil com diástole zero</td></tr></table>

<h3>Checklist para a prova prática</h3>
<ol>
<li>Profundidade adequada → foco na estrutura → ganho/TGC.</li>
<li>Estrutura profunda: ↓ frequência; superficial: ↑ frequência.</li>
<li>Doppler colorido: caixa pequena, escala adequada ao vaso, ganho até o ruído.</li>
<li>Espectral: gate no vaso, ângulo correto, filtro baixo, escala para a onda ocupar ~2/3 da tela, 3–10 ondas.</li>
<li>Saber explicar em 1 minuto: aliasing, índices, ALARA.</li>
</ol>
<div class="box dica"><b class="t">Hoje</b>Questões mistas da semana + as revisões dos erros que o programa trouxer. Anote no caderno só o que errou duas vezes.</div>`);
})();
