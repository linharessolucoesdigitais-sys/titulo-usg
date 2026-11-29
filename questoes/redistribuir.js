/* Título USG — redistribuição de questões extras com imagem.
   Temas com muitas extras (física, 1º trimestre, morfológico, ginecologia geral) cedem algumas para os dias de
   revisão e de "mapa da semana" do mesmo assunto, para que todo bloco de questões do dia tenha pelo menos 2 com imagem.
   O link "Estudar este tema" passa a apontar para o resumo do novo dia (que revisa o mesmo assunto). */
(function () {
  const MOVER = {
    /* física */
    "im12-003": "2026-11-30", "im10-001": "2026-12-06", "im11-001": "2026-12-06", "im11-003": "2027-03-14", "im12-001": "2027-03-14",
    /* ginecologia */
    "im11-006": "2027-03-15", "im12-004": "2027-03-15", "im12-007": "2027-03-17",
    "im11-005": "2027-01-10", "im12-008": "2027-01-10",
    "im11-010": "2027-01-15", "im11-011": "2027-01-15", "im12-009": "2027-01-16", "im11-007": "2027-01-16",
    "im12-010": "2027-01-17", "im12-011": "2027-01-17",
    /* obstetrícia — 1º trimestre */
    "im11-013": "2027-01-18", "im9-015": "2027-01-23", "im11-014": "2027-01-24", "im12-013": "2027-01-24",
    "im11-015": "2027-03-22", "im12-015": "2027-03-22", "im12-014": "2027-03-28",
    /* obstetrícia — morfológico */
    "im10-014": "2027-01-31", "im11-016": "2027-01-31", "im9-020": "2027-03-23", "im11-020": "2027-03-23", "im12-017": "2027-03-28",
    /* infecções e procedimentos */
    "im12-023": "2027-03-27", "im11-023": "2027-03-27",
    /* mama */
    "im12-027": "2027-04-01", "im11-029": "2027-04-03"
  };
  (window.QUESTOES || []).forEach(q => { if (MOVER[q.id]) q.dia = MOVER[q.id]; });
})();
