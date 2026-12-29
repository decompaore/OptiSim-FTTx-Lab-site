/* =====================================================================
 * OptiSim FTTx Lab — gabarit.js
 * Auteur : Hassami COMPAORE · decompaore@gmail.com · +226 79 00 03 04
 *
 * Gabarit HTML sûr (étape R1 de la refonte, docs/AUDIT-ET-MAINTENANCE.md).
 * Sans DOM : utilisable dans le navigateur et sous Node (tests).
 *
 *   const { html, brut, esc, url } = OptiGabarit;
 *   html`<td title="${nom}">${nom}</td>`   // nom est échappé, toujours
 *
 * Règles :
 * - toute valeur insérée dans html`…` est échappée (& < > " '), sauf ce qui est déjà « sûr » :
 *   le résultat d'un autre html`…`, de esc() ou de brut() ;
 * - un tableau est joint sans séparateur (chaque élément suit la même règle) ;
 *   null, undefined et false donnent du vide (0 donne « 0 ») ;
 * - brut(s) déclare sûr un HTML écrit par le programme (jamais une donnée d'un fichier ou d'une saisie) ;
 * - les attributs sont toujours entre guillemets ; un lien (href, src) passe par url(), qui refuse
 *   javascript:, vbscript:, data: (hors images) et tout schéma inconnu ;
 * - le résultat se comporte comme une chaîne : innerHTML = …, `${…}`, + '…', .join() fonctionnent ;
 *   une erreur de migration donne donc du HTML affiché en clair (visible, sans danger), jamais du code exécuté.
 * - contrôle : si la page définit window.__optisimVeilleGabarit (tests-navigateur.js seulement), chaque chaîne
 *   ordinaire qui ressemble à du HTML (balise ou attribut) et qui va être échappée lui est signalée.
 * ===================================================================== */
(function (global) {
  'use strict';

  /** Chaîne HTML déjà sûre. */
  class Sur {
    constructor(s) { this.s = s; }
    toString() { return this.s; }
    valueOf() { return this.s; }
    toJSON() { return this.s; }
    get length() { return this.s.length; }
  }

  const ENT = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const echapper = s => String(s).replace(/[&<>"']/g, c => ENT[c]);

  const HTML_ORDINAIRE = /<\/?[a-z][a-z0-9-]*[\s>/]|(?:^|\s)[a-z][a-z-]*="/i;

  function valeur(v) {
    if (v instanceof Sur) return v.s;
    if (v === null || v === undefined || v === false) return '';
    if (Array.isArray(v)) return v.map(valeur).join('');
    if (typeof v === 'string' && typeof global.__optisimVeilleGabarit === 'function' && HTML_ORDINAIRE.test(v)) global.__optisimVeilleGabarit(v);
    return echapper(v);
  }

  /** Gabarit étiqueté : html`…${v}…` échappe chaque valeur insérée. */
  function html(parts, ...vals) {
    let s = parts[0];
    for (let i = 0; i < vals.length; i++) s += valeur(vals[i]) + parts[i + 1];
    return new Sur(s);
  }

  /** Texte échappé, déjà sûr (jamais échappé une seconde fois). */
  const esc = s => (s instanceof Sur ? s : new Sur(s === null || s === undefined ? '' : echapper(s)));

  /** HTML écrit par le programme, déclaré sûr. À n'utiliser que pour un texte qui ne vient d'aucun fichier ni d'aucune saisie. */
  const brut = s => (s instanceof Sur ? s : new Sur(s === null || s === undefined ? '' : String(s)));

  /** Joint des éléments (chacun échappé s'il n'est pas déjà sûr) avec un séparateur. */
  const joindre = (liste, sep = '') => new Sur((liste || []).map(valeur).join(valeur(sep)));

  /** Adresse sûre pour href / src : relative, #ancre, http(s), mailto, tel ou image data: ; sinon « # ». */
  function url(u) {
    const s = String(u === null || u === undefined ? '' : u).trim();
    const nettoye = s.replace(/[\u0000- \u007f-\u009f]/g, '');       // « java\tscript: » et assimilés
    const schema = /^([a-z][a-z0-9+.-]*):/i.exec(nettoye);
    if (!schema) return esc(s);
    const nom = schema[1].toLowerCase();
    if (nom === 'http' || nom === 'https' || nom === 'mailto' || nom === 'tel') return esc(s);
    if (nom === 'data' && /^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=\s]*$/i.test(nettoye)) return esc(s);
    return esc('#');
  }

  const estSur = v => v instanceof Sur;

  global.OptiGabarit = { html, esc, brut, joindre, url, estSur };
})(typeof globalThis !== 'undefined' ? globalThis : this);
