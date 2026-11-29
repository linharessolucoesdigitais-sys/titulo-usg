/* Título USG — questões com imagem, lote 16 (10): dia "Revisão leve" 09/04/2027 (semana do Simulado 1). Esquemas próprios. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, circ, elip, UT, ENDO, MAMA, TORAX, ABD, espectro, umb } = U;
  const q = U.lote("im16-");
  const A = "2027-04-09";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const CORACAO = `<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/>`;

  /* física */
  q(A, "fis", TD, espectro(umb(35), { lim: 100, ciclos: 1.2, rotulo: "artéria umbilical · velocidade de varredura alta" }),
    "Doppler da artéria umbilical: a tela mostra pouco mais de um ciclo, muito 'esticado' na horizontal. Para medir o IP com segurança, o ajuste é:",
    ["Aumentar a escala", "Reduzir a velocidade de varredura (sweep) para mostrar 3 a 5 ciclos uniformes", "Aumentar o filtro de parede", "Inverter o espectro", "Aumentar o volume de amostra"],
    1,
    ["Não muda o número de ciclos.", "Correta — o IP deve ser a média de vários ciclos iguais.", "Apagaria a diástole.", "Só muda o lado da linha de base.", "Não."],
    "", "ISUOG — Doppler (2021)");

  /* ginecologia */
  q(A, "gine", TG, setor(`<rect x="100" y="80" width="230" height="44" rx="22" fill="#6a6a6a"/>` + `<rect x="110" y="150" width="210" height="34" rx="17" fill="#7a7a7a"/><line x1="120" y1="167" x2="310" y2="167" stroke="#cfcfcf" stroke-width="3"/>` + elip(190, 140, 22, 15, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + num(350, 100, 1) + num(345, 170, 2) + seta(130, 250, 182, 154) + txt(24, 22, "via translabial · parede vaginal anterolateral")),
    "Cisto anecoico de paredes finas na parede anterolateral da vagina, entre a uretra/bexiga (1) e o canal vaginal (2), assintomático (seta). Diagnóstico mais provável:",
    ["Cisto de Bartholin", "Cisto do ducto de Gartner (resto mesonéfrico)", "Divertículo uretral", "Endometrioma vaginal", "Hematocolpo"],
    1,
    ["Fica no introito, posterolateral.", "Correta — benigno; pode associar-se a anomalias renais ipsilaterais.", "Comunica-se com a uretra, em geral posterior a ela.", "Ecos em vidro fosco e dor cíclica.", "Distende todo o canal."],
    "", "Rumack — vagina e vulva");

  q(A, "gine", TG, setor(elip(210, 70, 50, 24, "#050505") + `<path d="M120 120 Q210 100 300 120 L300 230 Q210 250 120 230Z" fill="#9a9a9a"/>` + `<path d="M160 100 Q210 80 260 100 L250 124 Q210 116 170 124Z" fill="#9a9a9a" stroke="#cfcfcf" stroke-width="2"/>` + num(270, 66, 1) + num(330, 180, 2) + txt(24, 22, "recém-nascida · massa pélvica e abdominal") + txt(24, 270, "conteúdo anecoico/com ecos finos")),
    "Recém-nascida com massa pélvica: atrás da bexiga (1), uma estrutura tubular grande cheia de líquido (2), que continua com o útero também distendido. Diagnóstico:",
    ["Cisto ovariano simples", "Hidrometrocolpo (obstrução vaginal: hímen imperfurado, atresia, seio urogenital)", "Bexiga neurogênica", "Teratoma sacrococcígeo", "Duplicação intestinal"],
    1,
    ["Não se continua com o útero.", "Correta — avaliar rins (hidronefrose) e anomalias de cloaca.", "A bexiga está à frente.", "Massa sólido-cística sacral.", "Parede intestinal em camadas."],
    "Na adolescente com o mesmo mecanismo: hematocolpo.", "Rumack — pelve pediátrica");

  /* obstetrícia */
  q(A, "obst", TO, preto(ABD + elip(250, 110, 30, 22, "#050505", `stroke="#bdbdbd" stroke-width="1.5"`) + elip(170, 116, 16, 10, "#050505") + `<path d="M232 92 Q220 74 200 70" stroke="#050505" stroke-width="6" fill="none"/>` + num(290, 80, 1) + num(150, 96, 2) + txt(18, 22, "abdome fetal · 28 semanas · líquido normal")),
    "Feto de 28 semanas com líquido normal: cisto no quadrante superior direito (1), separado da vesícula biliar (2), com um ducto que chega até ele vindo do hilo hepático. Hipótese principal:",
    ["Atresia duodenal", "Cisto de colédoco", "Cisto ovariano", "Cisto renal", "Cisto de duplicação gástrica"],
    1,
    ["Dupla bolha comunicante com o estômago e poli-hidrâmnio.", "Correta — a comunicação com as vias biliares é a chave.", "Fica na pelve/abdome inferior, em feto feminino.", "Rim.", "Junto ao estômago."],
    "Diagnóstico precoce evita colangite e cirrose.", "Callen — abdome fetal");

  q(A, "obst", TO, preto(TORAX + `<path d="M150 150 L210 90 L270 150 L210 200Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="2"/>` + `<path d="M244 182 L300 150 L290 214Z" fill="#cfcfcf"/>` + `<path d="M210 238 Q240 220 300 196" stroke="#e0362c" stroke-width="5" fill="none"/>` + seta(370, 250, 296, 206) + txt(18, 22, "tórax inferior esquerdo · 24 semanas · color")),
    "Feto de 24 semanas: massa triangular homogênea e muito ecogênica na base do pulmão esquerdo (seta), com um vaso que nasce diretamente da aorta. Diagnóstico:",
    ["MAC (malformação adenomatoide) macrocística", "Sequestro broncopulmonar (irrigação sistêmica)", "Hérnia diafragmática", "Teratoma mediastinal", "Derrame pleural"],
    1,
    ["Cistos visíveis; irrigação pulmonar.", "Correta — o vaso aórtico é o sinal que define.", "Estômago/alças no tórax.", "Heterogêneo e mediastinal.", "Anecoico."],
    "Muitos regridem; derrame/hidropsia piora o prognóstico.", "Callen — tórax fetal");

  q(A, "obst", TO, preto(`<path d="M120 150 Q210 110 300 150 Q300 230 210 240 Q120 230 120 150Z" fill="#5a5a5a" stroke="#cfcfcf" stroke-width="3"/>` + elip(170, 190, 38, 30, "#050505") + elip(250, 190, 38, 30, "#050505") + elip(166, 196, 16, 12, "#9a9a9a") + elip(254, 196, 16, 12, "#9a9a9a") + txt(18, 22, "escroto fetal · 32 semanas")),
    "Feto masculino de 32 semanas: líquido anecoico envolvendo os dois testículos no escroto, sem outras alterações. Interpretação:",
    ["Torção testicular", "Hidrocele — achado comum que costuma regredir", "Hérnia inguinal encarcerada", "Tumor testicular", "Ascite fetal grave"],
    1,
    ["Testículo heterogêneo/aumentado.", "Correta — ver se há ascite associada.", "Alças no escroto.", "Massa sólida.", "Não há líquido abdominal."],
    "", "Callen — genitália fetal");

  q(A, "obst", TO, preto(CORACAO + elip(172, 108, 30, 24, "#050505") + elip(250, 108, 32, 24, "#050505") + elip(178, 196, 14, 18, "#050505") + elip(252, 192, 44, 42, "#050505") + `<line x1="210" y1="40" x2="210" y2="160" stroke="#cfcfcf" stroke-width="5"/><line x1="210" y1="178" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/>` + `<line x1="140" y1="150" x2="206" y2="150" stroke="#f2f2f2" stroke-width="9"/>` + num(120, 150, 1) + num(150, 214, 2) + txt(150, 76, "AD") + txt(240, 76, "AE") + txt(250, 196, "VE") + txt(18, 22, "4 câmaras · 22 semanas")),
    "Corte de 4 câmaras: no lugar da valva tricúspide há uma faixa ecogênica fixa, sem abertura (1); o ventrículo direito é pequeno (2) e há comunicação interventricular. Diagnóstico:",
    ["Atresia tricúspide", "Ebstein", "Canal AV", "Hipoplasia do coração esquerdo", "Normal"],
    0,
    ["Correta — conexão AV direita ausente; fisiologia univentricular.", "Valva deslocada para o ápice, átrio direito enorme.", "Defeito central.", "VE pequeno.", "Não."],
    "", "ISUOG — coração (2023)");

  q(A, "obst", TO, setor(`<ellipse cx="110" cy="210" rx="60" ry="36" fill="#6f6f6f"/><path d="M70 210 Q110 204 150 210" stroke="#c4c4c4" stroke-width="3" fill="none"/>` + elip(260, 130, 110, 80, "#050505") + `<ellipse cx="250" cy="130" rx="60" ry="36" fill="#5a5a5a" stroke="#cfcfcf" stroke-width="2"/>` + `<path d="M330 70 Q370 100 360 150" stroke="#9a9a9a" stroke-width="18" fill="none"/>` + num(80, 170, 1) + seta(200, 270, 236, 170) + txt(24, 22, "20 semanas · dor abdominal · útero vazio (1)")),
    "Gestante de 20 semanas com dor: o útero (1) está vazio e separado; o feto está na cavidade abdominal, sem miométrio ao redor do saco (seta), com placenta implantada no peritônio. Diagnóstico:",
    ["Gestação tópica em útero retrovertido", "Gestação abdominal", "Útero bicorno com gestação no corno", "Gestação em cicatriz", "Gemelar"],
    1,
    ["Haveria miométrio ao redor do saco.", "Correta — risco de hemorragia grave; em geral não se remove placenta aderida a vísceras.", "O corno tem miométrio.", "Istmo anterior.", "Não."],
    "", "ESHRE — gestação ectópica (2020)");

  /* mama */
  q(A, "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="60" fill="#4a4a4a"/><rect x="18" y="77" width="384" height="197" fill="#565656"/>` + `<path d="M196 16 L224 16 L228 26 L192 26Z" fill="#8a8a8a"/>` + `<path d="M170 40 Q210 26 250 40 Q256 60 210 66 Q164 60 170 40Z" fill="#2a2a2a"/><path d="M200 44 L220 44" stroke="#9a9a9a" stroke-width="3"/>` + seta(320, 120, 246, 54) + txt(24, 270, "menina de 7 anos · 'caroço' sob o mamilo")),
    "Menina de 7 anos com 'caroço' sob o mamilo: tecido hipoecoico retroareolar em forma de disco, com centro ecogênico (seta). Diagnóstico e conduta:",
    ["Fibroadenoma — biópsia", "Broto mamário (telarca) — não biopsiar; avaliar puberdade precoce se outros sinais", "Abscesso — drenar", "Carcinoma — cirurgia", "Lipoma"],
    1,
    ["Não.", "Correta — biópsia ou exérese pode impedir o desenvolvimento da mama.", "Sem coleção.", "Não.", "Não."],
    "", "Rumack — mama pediátrica");

  q(A, "mama", TM, linear(MAMA + elip(220, 130, 46, 30, "#050505", `stroke="#d6d6d6" stroke-width="1.5"`) + `<rect x="176" y="160" width="88" height="30" fill="#bdbdbd" opacity=".3"/>` + `<line x1="40" y1="60" x2="208" y2="126" stroke="#f2f2f2" stroke-width="3"/>` + txt(24, 270, "cisto simples doloroso de 3,5 cm · aspiração guiada")),
    "Cisto simples de 3,5 cm, doloroso, aspirado com agulha guiada por ultrassom; o líquido é amarelo-esverdeado e o cisto desaparece por completo. O que fazer com o líquido?",
    ["Sempre mandar para citologia", "Desprezar — citologia só se o líquido for sanguinolento ou se restar massa", "Cultura obrigatória", "Dosar CEA", "Repetir a punção em 1 semana"],
    1,
    ["Baixo rendimento em líquido não sanguinolento.", "Correta — massa residual ou recidiva rápida → biópsia.", "Só se houver sinais de infecção.", "Não.", "Não."],
    "", "Stavros — cistos");

  /* roteiro do dia */
  window.CONTEUDO[A] = { tempo: "10 min", html: `<h3>Revisão leve com imagens — 09/04</h3><p>Dia leve na semana do Simulado 1: revisões pendentes e 10 questões de imagem. Amanhã é o simulado, então durma cedo.</p><table><tr><th>Imagem</th><th>Chave</th></tr>${[
    ["Um ciclo 'esticado' no espectro", "reduzir a velocidade de varredura"],
    ["Cisto na parede vaginal anterolateral", "Gartner"],
    ["Vagina e útero distendidos na recém-nascida", "hidrometrocolpo"],
    ["Cisto no QSD ligado às vias biliares", "cisto de colédoco"],
    ["Massa ecogênica com vaso da aorta", "sequestro pulmonar"],
    ["Líquido ao redor dos testículos", "hidrocele"],
    ["Tricúspide fechada + VD pequeno", "atresia tricúspide"],
    ["Feto fora do útero, sem miométrio", "gestação abdominal"],
    ["Disco hipoecoico retroareolar na menina", "broto mamário — não biopsiar"],
    ["Cisto aspirado, líquido claro, sumiu", "desprezar o líquido"]
  ].map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</table>` };
})();
