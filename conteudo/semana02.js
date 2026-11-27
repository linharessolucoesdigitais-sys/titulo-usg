/* Título USG — resumos da semana 2 (07 a 13/12/2026): útero, miométrio, miomas, adenomiose e colo. Autoria: Sofia. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const FIGO_SVG = `<div class="fig"><svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="11" font-weight="700">
<path d="M40 75 C40 20 120 15 200 30 C260 40 330 20 340 50 C350 80 300 85 260 95 C200 110 230 140 140 140 C70 140 40 120 40 75 Z" fill="#6f7883"/>
<path d="M90 78 C90 58 140 55 200 62 C250 68 300 60 315 66 C300 76 250 80 200 88 C150 96 90 98 90 78 Z" fill="#c9ced6"/>
<path d="M110 78 C130 70 200 70 300 67" stroke="#fff" stroke-width="2.5" fill="none"/>
<g fill="#fff" stroke="#26323f" stroke-width="1.2"><circle cx="150" cy="75" r="9"/><circle cx="125" cy="92" r="9"/><circle cx="150" cy="104" r="9"/><circle cx="178" cy="114" r="9"/><circle cx="78" cy="98" r="9"/><circle cx="70" cy="45" r="9"/><circle cx="100" cy="25" r="9"/><circle cx="160" cy="14" r="9"/><circle cx="135" cy="36" r="15"/></g>
<g fill="#26323f" text-anchor="middle"><text x="150" y="79">0</text><text x="125" y="96">1</text><text x="150" y="108">2</text><text x="178" y="118">3</text><text x="78" y="102">4</text><text x="70" y="49">6</text><text x="100" y="29">5</text><text x="160" y="18">7</text><text x="135" y="40" font-size="9">2–5</text></g></svg>
<div class="cap">Classificação FIGO dos miomas (esquema).</div></div>`;

  /* ---------- 07/12 ---------- */
  C("2026-12-07", "15 min", `
<h3>Técnica do exame pélvico</h3>
<table><tr><th></th><th>Transabdominal</th><th>Transvaginal</th></tr>
<tr><td>Bexiga</td><td><b>cheia</b> (janela acústica)</td><td><b>vazia</b></td></tr>
<tr><td>Frequência</td><td>2–6 MHz (convexo)</td><td>5–9 MHz (endocavitário)</td></tr>
<tr><td>Vantagem</td><td>visão panorâmica, massas grandes</td><td>resolução, endométrio, ovários, Doppler</td></tr>
<tr><td>Limite</td><td>obesidade, retroversão</td><td>campo pequeno; massas que sobem ao abdome</td></tr></table>
<p>As vias se complementam: útero miomatoso grande → comece pela abdominal.</p>

<h3>Posição e medidas</h3>
<ul>
<li><b>Versão</b> = colo em relação à vagina; <b>flexão</b> = corpo em relação ao colo. O mais comum: anteversoflexão (AVF).</li>
<li>Medidas: comprimento e AP no <b>sagital</b>; largura no <b>transversal</b>. <b>Volume = C × L × AP × 0,523.</b></li>
<li>O tamanho varia com idade e <b>paridade</b> (multíparas maiores); compare com exames anteriores.</li>
<li><b>Relação corpo/colo</b>: pré-púbere ≈1:1 (colo igual ou maior, útero tubular); adulta ≈2:1–3:1; pós-menopausa: atrofia.</li>
</ul>

<h3>Compartimentos pélvicos</h3>
<table><tr><th>Anterior</th><th>Médio</th><th>Posterior</th></tr>
<tr><td>bexiga, espaço vesicouterino</td><td>útero, anexos</td><td>Douglas, uterossacros, septo retovaginal, reto/retossigmoide</td></tr></table>
<div class="box prova"><b class="t">Na prova (2022)</b>Alternativa errada: “útero e bexiga localizam-se no compartimento médio” (a bexiga é anterior). Relação corpo/colo muda com a puberdade.</div>

<h3>Vascularização</h3>
<p>Artéria uterina (ilíaca interna) → chega no <b>istmo</b> e <b>cruza por cima do ureter</b> (“a água passa debaixo da ponte”, ≈1,5–2 cm do colo) → <b>arqueadas</b> (miométrio externo) → <b>radiais</b> → <b>basais e espiraladas</b> (endométrio).</p>
<ul><li><b>Veias arqueadas</b> dilatadas no terço externo = normal (Doppler mostra fluxo; não chamar de cisto).</li>
<li><b>Arqueadas calcificadas</b> em idosas/diabéticas = aterosclerose, sem significado.</li></ul>

<h3>3D coronal</h3>
<p>Único plano que mostra ao mesmo tempo a <b>cavidade</b> e o <b>contorno externo do fundo</b>: malformações müllerianas, posição do DIU, miomas que tocam a cavidade.</p>
<p class="ref muted small">Leitura: Rumack (ginecologia); Ceccato & Brock, <i>Ultrassonografia Ginecológica e Obstétrica</i> (2024), capítulo de anatomia/técnica.</p>`);

  /* ---------- 08/12 ---------- */
  C("2026-12-08", "15 min", `
<h3>MUSA em uma frase</h3>
<p><b>Morphological Uterus Sonographic Assessment</b> (Van den Bosch, UOG 2015): dicionário para descrever o <b>miométrio</b> e suas lesões. Não é escore de risco.</p>
<div class="box dica"><b class="t">Os 4 consensos do edital</b>MUSA = miométrio · IETA = endométrio · IOTA (e O-RADS) = anexos · IDEA = endometriose.</div>

<h3>O que descrever (roteiro MUSA)</h3>
<ol>
<li><b>Útero</b>: 3 diâmetros; paredes <b>simétricas ou assimétricas</b> (medir anterior e posterior no sagital); ecogenicidade homogênea ou não.</li>
<li><b>Lesão</b>: bem ou mal definida; número (1–4 exato; &gt;4 estimar e detalhar as relevantes); localização; <b>sítio FIGO</b>; tamanho.</li>
<li><b>Forma e ecogenicidade</b>: oval, lobulada, irregular; uniforme (hipo/iso/hiper) ou não uniforme (mista, áreas ecogênicas, áreas císticas).</li>
<li><b>Sombras</b>: de borda, internas, <b>em leque</b>.</li>
<li><b>Outros</b>: cistos, ilhas hiperecogênicas, linhas e brotos subendometriais.</li>
<li><b>Zona juncional</b>: regular, irregular, interrompida, não visível.</li>
<li><b>Vascularização</b>: padrão (circunferencial, translesional, ausente) + <b>escore de cor 1–4</b>.</li>
</ol>

<h3>Mioma × adenomiose pelos termos MUSA</h3>
<table><tr><th></th><th>Mioma</th><th>Adenomiose</th></tr>
<tr><td>Borda</td><td><b>bem definida</b> (pseudocápsula)</td><td><b>mal definida</b></td></tr>
<tr><td>Forma</td><td>redonda/oval, pode deformar contorno</td><td>útero globoso, contorno regular</td></tr>
<tr><td>Sombras</td><td>de borda e internas</td><td><b>em leque</b> (cortina)</td></tr>
<tr><td>Vasos</td><td><b>circunferenciais</b></td><td><b>translesionais</b></td></tr>
<tr><td>Outros</td><td>calcificação, degeneração</td><td>cistos, ilhas hiperecogênicas, linhas/brotos, ZJ irregular</td></tr></table>
<div class="fig"><svg viewBox="0 0 520 130" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">
<rect x="10" y="10" width="230" height="100" rx="12" fill="#8d96a3"/><circle cx="125" cy="60" r="34" fill="#5f6873" stroke="#fff" stroke-width="2"/>
<g stroke="#e5322d" stroke-width="2.5" fill="none"><path d="M91 60 a34 34 0 0 1 68 0"/><path d="M95 75 a34 34 0 0 0 60 0"/></g>
<text x="125" y="125" text-anchor="middle">mioma: vasos em volta</text>
<rect x="280" y="10" width="230" height="100" rx="12" fill="#8d96a3"/><ellipse cx="395" cy="60" rx="70" ry="38" fill="#7b8490"/>
<g stroke="#e5322d" stroke-width="2.5"><line x1="360" y1="25" x2="365" y2="95"/><line x1="395" y1="22" x2="395" y2="98"/><line x1="430" y1="25" x2="425" y2="95"/></g>
<circle cx="380" cy="55" r="4" fill="#111"/><circle cx="410" cy="70" r="3" fill="#111"/>
<text x="395" y="125" text-anchor="middle">adenomiose: vasos atravessam</text></svg></div>
<div class="box prova"><b class="t">Na prova</b>2022: “padrão vascular do adenomioma é periférico” — errado (periférico = mioma). 2018: “diferencial mioma × adenomioma pela localização e ecogenicidade” — errado (é por borda e vasos).</div>
<p class="ref muted small">Leitura: Van den Bosch et al. MUSA, UOG 2015;46:284-98 (as figuras do artigo são ótimas para revisar).</p>`);

  /* ---------- 09/12 ---------- */
  C("2026-12-09", "20 min", `
<h3>Classificação FIGO (PALM-COEIN)</h3>
${FIGO_SVG}
<table><tr><th>Tipo</th><th>Definição</th></tr>
<tr><td colspan="2"><b>Submucosos</b></td></tr>
<tr><td>0</td><td>pediculado, intracavitário</td></tr><tr><td>1</td><td>&lt; 50% intramural</td></tr><tr><td>2</td><td>≥ 50% intramural</td></tr>
<tr><td colspan="2"><b>Outros</b></td></tr>
<tr><td>3</td><td>toca o endométrio, 100% intramural</td></tr><tr><td>4</td><td>intramural</td></tr>
<tr><td>5</td><td>subseroso ≥ 50% intramural</td></tr><tr><td>6</td><td>subseroso &lt; 50% intramural</td></tr><tr><td>7</td><td>subseroso pediculado</td></tr>
<tr><td>8</td><td><b>outros: cervical, parasita, ligamento largo</b></td></tr>
<tr><td>2–5</td><td>híbrido: 1º nº = relação com endométrio; 2º = com a serosa</td></tr></table>
<div class="box dica"><b class="t">Truque</b>Pense pelo lado <b>intramural</b>: 70% na cavidade = 30% intramural = tipo 1.</div>

<h3>Aspecto e evolução</h3>
<ul>
<li>Nódulo bem definido, redondo/oval, hipo ou isoecoico, <b>sombras de borda e internas</b>, fluxo circunferencial.</li>
<li><b>Degenerações</b>: <b>hialina (a mais comum)</b>, cística, <b>vermelha/rubra (gestação, dor aguda)</b>, calcificação (pós-menopausa), lipomatosa (rara).</li>
<li>Hormônio-dependente (estrogênio <b>e progesterona</b>): cresce no menacme e no 1º trimestre; regride na menopausa.</li>
</ul>

<h3>Clínica × localização</h3>
<table><tr><th>Tipo</th><th>Repercussão principal</th></tr>
<tr><td>0–2</td><td><b>sangramento e infertilidade</b> (histeroscopia nos 0–1)</td></tr>
<tr><td>3–4</td><td>sangramento/infertilidade se grandes ou distorcem a cavidade</td></tr>
<tr><td>5–7</td><td>compressão (bexiga, reto), dor; tipo 7 pode torcer</td></tr>
<tr><td>8 (cervical)</td><td>obstrução do canal, distocia</td></tr></table>
<p><b>Mioma tipo 7 × tumor ovariano sólido</b>: procure a <b>ponte vascular</b> útero–massa e o ovário homolateral separado.</p>
<div class="box prova"><b class="t">Na prova</b>2022: mioma cervical com componente subseroso = <b>FIGO 8</b>; “categorias 4 e 5 têm relação com infertilidade” (errado); “lipomatosa é a mais frequente” (errado); “progesterona inibe o crescimento” (errado). 2019: FIGO 6 de 4 cm assintomático → <b>controle periódico</b>.</div>
<p class="ref muted small">Leitura: Munro et al. FIGO, IJGO 2011 e 2018; MUSA 2015.</p>`);

  /* ---------- 10/12 ---------- */
  C("2026-12-10", "20 min", `
<h3>Definição</h3>
<p>Presença de <b>endométrio (glândulas e estroma) no miométrio</b>, com hipertrofia muscular reativa. Clínica: <b>dismenorreia, sangramento aumentado, útero aumentado e doloroso</b>, associação com infertilidade e com endometriose. Regride na menopausa.</p>

<h3>MUSA revisado (Harmsen, UOG 2022)</h3>
<table><tr><th>Sinais DIRETOS (tecido endometrial visto)</th><th>Sinais INDIRETOS (consequências)</th></tr>
<tr><td><ul><li><b>Cistos miometriais</b></li><li><b>Ilhas hiperecogênicas</b></li><li><b>Linhas e brotos ecogênicos subendometriais</b></li></ul></td>
<td><ul><li>Útero globoso</li><li>Espessamento assimétrico das paredes</li><li>Sombra em leque</li><li>Vascularização translesional</li><li>ZJ irregular</li><li>ZJ interrompida</li></ul></td></tr></table>
<div class="box dica"><b class="t">Para decorar</b><b>3 diretos</b> (cistos, ilhas, linhas/brotos) e <b>6 indiretos</b>. Os diretos são os mais específicos; sinais indiretos isolados (como só o leque) sustentam menos o diagnóstico.</div>
<div class="fig"><svg viewBox="0 0 520 150" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<path d="M60 75 C60 20 200 10 330 30 C420 45 470 55 470 75 C470 95 420 105 330 120 C200 140 60 130 60 75 Z" fill="#8d96a3"/>
<path d="M120 75 C150 62 300 60 420 72 C300 86 150 88 120 75 Z" fill="#e9e9e9"/>
<g stroke="#fff" stroke-width="2"><line x1="200" y1="66" x2="196" y2="50"/><line x1="240" y1="66" x2="242" y2="48"/><line x1="280" y1="84" x2="282" y2="100"/></g>
<circle cx="320" cy="50" r="5" fill="#111"/><circle cx="170" cy="100" r="4" fill="#111"/>
<ellipse cx="360" cy="100" rx="9" ry="6" fill="#d6dbe2"/>
<text x="196" y="40" text-anchor="middle" fill="#0e6b75" font-weight="700">linhas/brotos</text>
<text x="330" y="22" fill="#0e6b75" font-weight="700">cisto</text>
<text x="375" y="128" fill="#0e6b75" font-weight="700">ilha hiperecogênica</text>
<text x="70" y="145" fill="#26323f">parede posterior mais espessa = assimetria (indireto)</text></svg></div>

<h3>Como descrever (além dos sinais)</h3>
<ul>
<li><b>Localização</b>: anterior, posterior, fundo, lateral.</li>
<li><b>Tipo</b>: <b>interna</b> (a partir da ZJ) × <b>externa</b> (a partir da serosa — associada à endometriose profunda posterior).</li>
<li><b>Padrão</b>: difusa, focal, <b>adenomioma</b> (focal com hipertrofia muscular, mal definido).</li>
<li>Presença de cistos, número de camadas acometidas, <b>extensão</b> (proporção do miométrio).</li>
</ul>
<p><b>RM</b>: zona juncional ≥ <b>12 mm</b> = critério clássico (&lt; 8 mm improvável). No 3D, irregularidade e interrupção da ZJ.</p>
<div class="box cuidado"><b class="t">Não confunda</b>Sliding sign negativo = obliteração do Douglas (endometriose), não adenomiose. Adenomiose típica: útero aumentado <b>de contorno regular</b>; não desloca a cavidade como massa.</div>
<div class="box prova"><b class="t">Na prova</b>2018: “estrias ecogênicas e cistos miometriais são as características mais associadas” (certa). 2022: contorno uterino geralmente regular (certa); padrão periférico, cistos subserosos e “menopausa não altera” (erradas). 2019: “aumento da ZJ e perda da interface” correlaciona com sangramento.</div>
<p class="ref muted small">Leitura: Harmsen et al., UOG 2022;60:118-31 (MUSA revisado); Van den Bosch, UOG 2015.</p>`);

  /* ---------- 11/12 ---------- */
  C("2026-12-11", "15 min", `
<h3>Quando pensar em sarcoma</h3>
<p>Sarcoma uterino é <b>raro</b>, mas é a preocupação diante de um “mioma diferente”, sobretudo na <b>pós-menopausa</b>.</p>
<table><tr><th>Favorece mioma</th><th>Favorece sarcoma</th></tr>
<tr><td>Bem definido, oval</td><td>Grande, solitário, <b>contorno irregular</b></td></tr>
<tr><td><b>Sombras</b> (borda, internas) e <b>calcificações</b></td><td><b>Sem sombras</b>, sem calcificações</td></tr>
<tr><td>Degeneração cística regular</td><td>Áreas císticas <b>irregulares</b> (necrose), ecogenicidade heterogênea</td></tr>
<tr><td>Fluxo circunferencial</td><td>Vascularização <b>central, irregular, abundante</b> (escore 4)</td></tr>
<tr><td>Estável ou regride na menopausa</td><td><b>Cresce na pós-menopausa</b> sem hormônio</td></tr></table>
<div class="box cuidado"><b class="t">Mitos</b><b>Crescimento rápido no menacme</b> tem baixo valor preditivo de sarcoma. <b>Hipervascularização isolada</b> não define malignidade (mioma celular é muito vascularizado). <b>IR baixo isolado</b> não diferencia.</div>

<h3>Conduta diante da suspeita</h3>
<ul>
<li>Avaliação especializada e <b>RM</b> quando a ultrassonografia é inconclusiva.</li>
<li><b>Evitar morcelamento</b> se houver suspeita (risco de disseminação).</li>
<li>Diagnóstico final é <b>histológico</b> (inclui variantes como leiomioma celular e STUMP, que se sobrepõem na imagem).</li>
</ul>

<h3>Doppler das lesões miometriais</h3>
<p>Configurar para fluxo lento (PRF 0,3–0,9 kHz, filtro 30–50 Hz, ganho até o ruído, caixa pequena). Descrever <b>padrão</b> (circunferencial × translesional × central caótico) e <b>escore de cor</b>; o padrão ajuda mais que os índices.</p>
<div class="box prova"><b class="t">Na prova (2022)</b>“A hipervascularização é indicativo de degeneração maligna no menacme e perimenopausa” — errado.</div>
<p class="ref muted small">Leitura: Ludovisi et al., UOG 2019 (MYLUNAR — características ultrassonográficas do sarcoma uterino); MUSA 2015.</p>`);

  /* ---------- 12/12 ---------- */
  C("2026-12-12", "20 min", `
<h3>Lesões benignas do colo</h3>
<table><tr><th>Lesão</th><th>Aspecto</th><th>Conduta</th></tr>
<tr><td><b>Cisto de Naboth</b></td><td>anecoico, parede fina, avascular, no estroma</td><td>nenhuma</td></tr>
<tr><td><b>Pólipo endocervical</b></td><td>ecogênico no canal, <b>pedículo vascular</b></td><td>exérese (especular/histeroscopia)</td></tr>
<tr><td><b>Mioma cervical</b></td><td>nódulo com sombras</td><td>FIGO 8; pode obstruir canal/parto</td></tr></table>
<p><b>Adenocarcinoma de desvio mínimo</b> (adenoma maligno): suspeitar com <b>múltiplos cistos profundos</b> + componente sólido vascularizado + corrimento aquoso.</p>
<p><b>Hematometra</b>: cavidade distendida por conteúdo ecogênico fino por estenose (pós-conização, câncer). Na adolescente: <b>hematocolpos</b> (hímen imperfurado, septo vaginal).</p>

<h3>Câncer de colo e ultrassom</h3>
<ul>
<li>Massa sólida hipo/isoecoica, mal delimitada, <b>vascularização abundante e irregular</b>.</li>
<li><b>TV em mãos treinadas</b>: boa para tamanho tumoral, paramétrios, vagina, bexiga e reto (acurácia semelhante à RM para o local).</li>
<li><b>Invasão parametrial</b>: tumor rompe o contorno/anel hiperecogênico do estroma e se estende ao tecido paracervical.</li>
<li><b>Ponto fraco</b>: linfonodos.</li>
<li>Rins (via abdominal): <b>hidronefrose = IIIB</b>.</li>
</ul>
<table><tr><th>FIGO 2018 (resumo)</th><th></th></tr>
<tr><td>IB1 / IB2 / IB3</td><td>restrito ao colo: ≤ 2 cm / 2–4 cm / &gt; 4 cm</td></tr>
<tr><td>IIA / IIB</td><td>2/3 superiores da vagina / paramétrio</td></tr>
<tr><td>IIIA / IIIB</td><td>1/3 inferior da vagina / parede pélvica ou hidronefrose</td></tr>
<tr><td>IIIC1 / IIIC2</td><td>linfonodos pélvicos / para-aórticos (imagem ou patologia)</td></tr>
<tr><td>IVA / IVB</td><td>bexiga ou reto / metástase a distância</td></tr></table>
<div class="box prova"><b class="t">Na prova (2022)</b>Câncer de colo: a correta envolvia invasão parametrial (perda do halo ecogênico). Erradas: “útil só acima do estágio 2”, “Doppler acrescenta pouco”, “alta acurácia para linfonodos”, “reto é de difícil avaliação”.</div>

<h3>Nicho (istmocele) da cesárea</h3>
<div class="fig"><svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12">
<path d="M20 60 C20 20 200 10 330 25 C430 35 500 45 500 60 C500 75 430 85 330 95 C200 110 20 100 20 60 Z" fill="#8d96a3"/>
<path d="M60 60 C120 50 300 48 460 58 C300 70 120 70 60 60 Z" fill="#e9e9e9"/>
<path d="M150 33 L165 55 L180 33 Z" fill="#111"/>
<line x1="165" y1="20" x2="165" y2="33" stroke="#b3261e" stroke-width="2"/><text x="172" y="22" fill="#b3261e">miométrio residual</text>
<text x="190" y="50" fill="#0e6b75">profundidade ≥ 2 mm = nicho</text></svg></div>
<p>Delphi europeu (Jordans, UOG 2019): <b>indentação ≥ 2 mm</b> na cicatriz. Medir <b>profundidade, comprimento, largura e miométrio residual</b> (sagital + transversal); soro ou gel (histerossonografia) delimita melhor.</p>
<p class="ref muted small">Leitura: Fischerova et al. (ultrassom no câncer de colo); FIGO 2018 — Bhatla et al.; Jordans et al., UOG 2019.</p>`);

  /* ---------- 13/12 ---------- */
  C("2026-12-13", "15 min", `
<h3>Mapa de revisão da semana</h3>
<table><tr><th>Tema</th><th>Frase para guardar</th></tr>
<tr><td>Técnica</td><td>TA bexiga cheia; TV bexiga vazia; 3D coronal = cavidade + fundo</td></tr>
<tr><td>Volume</td><td>C × L × AP × 0,523</td></tr>
<tr><td>Corpo/colo</td><td>pré-púbere 1:1; adulta 2–3:1</td></tr>
<tr><td>Vasos</td><td>uterina → arqueadas → radiais → espiraladas; uterina cruza sobre o ureter</td></tr>
<tr><td>MUSA</td><td>mioma bem definido, sombras, vasos em volta; adenomiose mal definida, leque, vasos atravessando</td></tr>
<tr><td>FIGO</td><td>0–2 submucosos; 3–4 intramurais; 5–7 subserosos; 8 cervical/outros; 2–5 híbrido</td></tr>
<tr><td>Degeneração</td><td>hialina = mais comum; vermelha = gestação</td></tr>
<tr><td>Adenomiose</td><td>3 diretos (cistos, ilhas, linhas/brotos) + 6 indiretos; interna × externa</td></tr>
<tr><td>Sarcoma</td><td>grande, irregular, sem sombras, necrose, vasos centrais, cresce na pós-menopausa</td></tr>
<tr><td>Colo</td><td>Naboth = nada; pólipo = pedículo; hidronefrose = IIIB; nicho ≥ 2 mm</td></tr></table>

<h3>Roteiro para a prova prática (útero)</h3>
<ol>
<li>Sagital: medir comprimento e AP; endométrio à parte.</li>
<li>Transversal: largura; varrer de corno a corno.</li>
<li>Descrever miométrio pelo MUSA (paredes, lesões, ZJ, vasos com escore de cor).</li>
<li>Mioma: número, tamanho, localização, <b>FIGO</b>, relação com a cavidade.</li>
<li>Colo: lesões, canal, Naboth.</li>
</ol>
<div class="box dica"><b class="t">Hoje</b>Questões mistas + revisões. Na semana 3 entra o endométrio (IETA) — a ponte com os miomas submucosos e os pólipos.</div>`);
})();
