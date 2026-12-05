// Shared workbook helpers. Inlined into source.html by build.mjs, and run by build.mjs in Node
// to publish the blank template at /outils/modele-inscriptions-gala.xlsx. Expects a global ExcelJS.
const RED = 'FFC80F2E', BLUE = 'FF1D4ED8', REDBG = 'FFFDECEE', BLUEBG = 'FFEAF0FE', INK = 'FF141414', GREY = 'FFF2F2F0', LINE = 'FFD9D9D9', WARN = 'FFFFF1D0', MUTE = 'FF666666';
const fill = c => ({type: 'pattern', pattern: 'solid', fgColor: {argb: c}});
const thin = {style: 'thin', color: {argb: LINE}};
const INPUT_HEAD = ['Nom', 'Prénom', 'Sexe (F/M)', 'Date de naissance', 'Poids (kg)', 'Club', 'Discipline (BEA/Amateur)', 'Combats amateur', 'Assauts BEA', 'Fratrie (code)', "Repos médical jusqu'au", 'Prioritaire (oui/non)', 'Vedette (oui/non)', 'Remarques'];
const INPUT_W = [18, 14, 10, 15, 10, 28, 14, 11, 10, 11, 15, 12, 11, 34];

function table(wb, name, heads, rows, widths, opts = {}) {
 const sh = wb.addWorksheet(name, {pageSetup: {paperSize: 9, orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0}, views: [{state: 'frozen', ySplit: 1}]});
 sh.columns = widths.map(w => ({width: w}));
 const h = sh.getRow(1); h.values = heads; h.height = 22;
 h.eachCell(c => { c.fill = fill(INK); c.font = {name: 'Arial', bold: true, size: 10, color: {argb: 'FFFFFFFF'}}; c.alignment = {vertical: 'middle', wrapText: true}; });
 rows.forEach((v, k) => {
  const row = sh.getRow(k + 2); row.values = v;
  row.eachCell({includeEmpty: true}, (c, i) => {
   c.font = {name: 'Arial', size: 10}; c.alignment = {vertical: 'top', wrapText: true}; c.border = {bottom: thin};
   if (k % 2) c.fill = fill(GREY);
   if (c.value instanceof Date) c.numFmt = 'dd/mm/yyyy';
   if (opts.warnCol && i === opts.warnCol && c.value) { c.fill = fill(WARN); c.font = {name: 'Arial', size: 10, color: {argb: 'FF8A5300'}}; }
  });
 });
 if (heads.length) sh.autoFilter = {from: {row: 1, column: 1}, to: {row: 1, column: heads.length}};
 return sh;
}

// Blank registration template: « Inscriptions » sheet with drop-down lists, plus a « Mode d'emploi » sheet.
function modeleWorkbook() {
 const wb = new ExcelJS.Workbook(); wb.creator = 'Martinez Boxing Club · appariements';
 const sh = table(wb, 'Inscriptions', INPUT_HEAD, [], INPUT_W);
 for (let r = 2; r <= 300; r++) {
  sh.getCell(r, 4).numFmt = sh.getCell(r, 11).numFmt = 'dd/mm/yyyy';
  sh.getCell(r, 3).dataValidation = {type: 'list', allowBlank: true, formulae: ['"F,M"']};
  sh.getCell(r, 7).dataValidation = {type: 'list', allowBlank: true, formulae: ['"BEA,Amateur"']};
  for (const c of [12, 13]) sh.getCell(r, c).dataValidation = {type: 'list', allowBlank: true, formulae: ['"oui,non"']};
 }
 const help = [
  ['Nom, Prénom', 'Obligatoires.'],
  ['Sexe (F/M)', 'F pour une fille, M pour un garçon.'],
  ['Date de naissance', 'Au format jj/mm/aaaa. Sert à calculer la catégorie d\'âge et l\'écart d\'âge.'],
  ['Poids (kg)', 'Poids connu à l\'inscription, par exemple 42,5. À confirmer à la pesée du jour.'],
  ['Club', 'Nom du club, écrit de la même façon pour tous ses boxeurs.'],
  ['Discipline', 'BEA (boxe éducative assaut) ou Amateur.'],
  ['Combats amateur', 'Nombre de combats amateurs déjà disputés (amateur uniquement).'],
  ['Assauts BEA', 'Nombre d\'assauts déjà disputés (BEA uniquement).'],
  ['Fratrie (code)', 'Même code pour les frères et sœurs (par exemple F1) : ils ne seront jamais opposés.'],
  ["Repos médical jusqu'au", 'Date de fin d\'un repos médical en cours : le boxeur est écarté si elle tombe le jour du gala ou après.'],
  ['Prioritaire', 'oui pour les boxeurs à faire combattre en priorité (par exemple ceux du club organisateur).'],
  ['Vedette', 'oui pour placer le combat en fin de soirée.'],
  ['Remarques', 'Libre, non utilisé pour les calculs.']
 ];
 table(wb, 'Mode d\'emploi', ['Colonne', 'À remplir'], help, [24, 90]);
 return wb;
}
