/* =====================================================================
 * OptiSim FTTx Lab — signal.js
 * Auteur : Hassami COMPAORE
 * Couche « signal » (maquette) : qualité de la transmission numérique
 * sur une liaison calculée par le moteur optique (physics.js).
 *   - dispersion chromatique (G.652) et modale (multimode OM3 / OM4) ;
 *   - pénalités de puissance (dispersion, taux d'extinction) ;
 *   - facteur Q et taux d'erreur binaire (BER) ;
 *   - diagramme de l'œil simulé (séquence PRBS7, filtrage, bruit).
 * Ne modifie aucun résultat du moteur : les valeurs des TP sont inchangées.
 * Aucun accès au DOM : testable sous Node.
 *
 * Modèle (pédagogique, niveau Master / ingénieur) :
 *   - réponse impulsionnelle gaussienne : σt² = σsource² + σsignal² + σmodal² (toutes proportionnelles à L) ;
 *     σsource = |D(λ)| · L · σλ (largeur spectrale de la source) ;
 *     σsignal = |D(λ)| · L · σλsignal, largeur du spectre du signal modulé lui-même (limite d'un laser
 *     à raie fine) : σλsignal = K · λ² B / c, avec K = 0,19 calé sur la tolérance usuelle d'un signal
 *     NRZ sans chirp, ≈ 1 000 ps/nm de dispersion cumulée à 10 Gbit/s pour 1 dB de pénalité
 *     (tolérance en 1/B² : ≈ 16 000 ps/nm à 2,5 Gbit/s) ;
 *     σmodal = 0,187 / f3dB avec f3dB = EMB / L ;
 *   - pénalité de dispersion : δd = −5 log10[1 − (4 B σt)²]
 *     (G. P. Agrawal, Fiber-Optic Communication Systems, § 5.4.4) ;
 *   - pénalité de taux d'extinction r : δex = 10 log10[(r + 1) / (r − 1)],
 *     comptée par rapport au taux de référence de la sensibilité (10 dB) ;
 *   - récepteur PIN limité par le bruit thermique : Q ∝ puissance reçue,
 *     Q = Qréf · 10^((Peff − S) / 10), où S est la sensibilité spécifiée
 *     au BER de référence (10⁻¹⁰ en GPON, UIT-T G.984.2 ; 10⁻¹² en Ethernet,
 *     IEEE 802.3) ; BER = ½ erfc(Q / √2) ;
 *   - portée : la plus courte des limites en puissance (sensibilité et, pour un OLT GPON, affaiblissement
 *     maximal de la classe G.984.2), en dispersion (pénalité 1 dB) et de la norme du système (NORMES).
 * ===================================================================== */
(function (global) {
  'use strict';
  const P = global.OptiPhysics;

  /* ---------------- Paramètres de la fibre ---------------- */
  /**
   * Dispersion chromatique G.652 : D(λ) = S0/4 · (λ − λ0⁴/λ³), en ps/(nm·km).
   * UIT-T G.652 : λ0 entre 1 300 et 1 324 nm, S0 ≤ 0,092 ps/(nm²·km). Valeurs retenues :
   * λ0 = 1 312 nm, S0 = 0,092 → D ≈ 17,4 ps/(nm·km) à 1 550 nm (valeur typique ≈ 17).
   */
  const G652 = { lambda0: 1312, s0: 0.092 };
  function dispersionSMF(lambda) { return G652.s0 / 4 * (lambda - Math.pow(G652.lambda0, 4) / Math.pow(lambda, 3)); }
  /** Dispersion chromatique typique d'une fibre multimode 50 µm à 850 nm (ps/(nm·km)) ; ≈ 0 vers 1 300 nm. */
  const D_MMF_850 = -100;
  /** Largeur spectrale RMS du signal modulé (nm) : K · λ² B / c (λ en nm, B en Gbit/s, c = 299 792 458 m/s). */
  const K_SIGNAL = 0.19;
  const sigmaSignal = (lambda, debit) => K_SIGNAL * lambda * lambda * debit / 299792458;
  /** Bande passante modale effective (MHz·km), CEI 60793-2-10 : OM3 2 000 / 500, OM4 4 700 / 500 (850 / 1 300 nm). */
  const EMB = { om3: { 850: 2000, 1300: 500 }, om4: { 850: 4700, 1300: 500 } };

  /* ---------------- Sources ---------------- */
  /** Largeur spectrale RMS σλ (nm) des sources usuelles (valeurs typiques). */
  const SOURCES = {
    dfb:   { label: 'Laser DFB modulé directement (monomode longitudinal)', short: 'DFB', sigma: 0.16, note: 'Raie élargie par la modulation (chirp) : largeur à −20 dB jusqu\'à 1 nm (pire cas UIT-T G.984.2) → σλ ≈ 0,16 nm.' },
    dfbf:  { label: 'Laser DFB à modulateur externe (raie fine)', short: 'DFB + modulateur', sigma: 0, note: 'Raie très fine, sans chirp : seule la largeur du spectre du signal modulé compte (σsignal).' },
    fp:    { label: 'Laser Fabry-Pérot (multimode longitudinal)', short: 'Fabry-Pérot', sigma: 1.4, note: 'Plusieurs raies : σλ ≈ 1,4 nm (typique, émetteur montant GPON bas coût).' },
    vcsel: { label: 'VCSEL 850 nm (multimode)', short: 'VCSEL', sigma: 0.45, note: 'σλ ≤ 0,45 nm (IEEE 802.3ae, 10GBASE-SR).' }
  };
  /** Débits en ligne proposés (Gbit/s). */
  const DEBITS = [
    [0.125, '125 Mbit/s (100BASE-FX)'], [1.25, '1,25 Gbit/s (1000BASE-X)'], [2.48832, '2,488 Gbit/s (GPON descendant)'],
    [9.8304, '9,83 Gbit/s (CPRI option 7)'], [9.95328, '9,95 Gbit/s (XGS-PON)'], [10.3125, '10,3 Gbit/s (10GBASE)'], [25.78125, '25,8 Gbit/s (eCPRI 25G)']
  ];
  const ER_REF = 10;   // taux d'extinction de référence de la sensibilité (dB) : minimum G.984.2 en descendant

  function defaultDebit(src) {
    if (!src) return 1.25;
    if (src.type === 'olt') return 2.48832;
    if (src.type === 'switch_aon') return +src.props.portSpeed === 100 ? 0.125 : 1.25;
    if (src.type === 'bbu') return /25/.test(src.props.interface || '') ? 25.78125 : 9.8304;
    return 1.25;
  }
  /**
   * Portée normative du système (km), d'après le débit, la longueur d'onde et la fibre. null si la norme
   * ne fixe pas de portée (CPRI : portée du fournisseur).
   */
  function normeOf(srcType, debit, lambda, mmf, fibres) {
    const near = v => Math.abs(debit - v) / v < 0.01;
    const om4 = fibres.om4 >= fibres.om3;
    if (srcType === 'olt' && near(2.48832)) return { nom: 'GPON', ref: 'UIT-T G.984.1', km: 20 };
    if (near(9.95328)) return { nom: 'XGS-PON', ref: 'UIT-T G.9807.1', km: 20 };
    if (near(9.8304)) return null;
    if (near(0.125)) return mmf ? { nom: '100BASE-FX', ref: 'IEEE 802.3', km: 2 } : { nom: '100BASE-LX10', ref: 'IEEE 802.3ah', km: 10 };
    if (near(1.25)) return mmf ? { nom: '1000BASE-SX', ref: 'IEEE 802.3z', km: 0.55 } : lambda >= 1530 ? null : { nom: lambda === 1490 ? '1000BASE-BX10' : '1000BASE-LX10', ref: 'IEEE 802.3ah', km: 10 };   // 1 550 nm : modules « ZX » hors norme
    if (near(10.3125)) return mmf ? { nom: '10GBASE-SR', ref: 'IEEE 802.3ae', km: om4 ? 0.4 : 0.3 } : lambda >= 1530 ? { nom: '10GBASE-ER', ref: 'IEEE 802.3ae', km: 40 } : { nom: '10GBASE-LR', ref: 'IEEE 802.3ae', km: 10 };
    if (near(25.78125)) return mmf ? { nom: '25GBASE-SR', ref: 'IEEE 802.3by', km: om4 ? 0.1 : 0.07 } : { nom: '25GBASE-LR', ref: 'IEEE 802.3cc', km: 10 };
    return null;
  }
  function defaultSource(src, lambda) { return lambda === 850 ? 'vcsel' : 'dfb'; }
  /** BER de référence de la sensibilité spécifiée. */
  function berRef(src) { return src && src.type === 'olt' ? 1e-10 : 1e-12; }

  /* ---------------- Fonctions mathématiques ---------------- */
  /** erfc(x), précision relative ≈ 1,2·10⁻⁷ (approximation de Tchebychev, Numerical Recipes § 6.2). */
  function erfc(x) {
    const z = Math.abs(x), t = 1 / (1 + 0.5 * z);
    const r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 +
      t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
    return x >= 0 ? r : 2 - r;
  }
  const berOfQ = q => 0.5 * erfc(q / Math.SQRT2);
  /** Facteur Q donnant le BER visé (dichotomie). */
  function qOfBer(ber) {
    let lo = 0, hi = 40;
    for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (berOfQ(m) > ber) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const erPenalty = erDb => { const r = Math.pow(10, erDb / 10); return 10 * Math.log10((r + 1) / (r - 1)); };

  /** Générateur pseudo-aléatoire reproductible (mulberry32). */
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  /** Séquence PRBS7 (x⁷ + x⁶ + 1), 127 bits. */
  function prbs7() {
    let s = 0x7f; const out = [];
    for (let i = 0; i < 127; i++) { const b = ((s >> 6) ^ (s >> 5)) & 1; s = ((s << 1) | b) & 0x7f; out.push(b); }
    return out;
  }

  /* ---------------- Analyse d'une liaison ---------------- */
  /**
   * Qualité du signal reçu par l'équipement `devId`.
   * opts : { source: 'dfb'|'fp'|'vcsel', debit: Gbit/s, er: dB, extraKm: km de fibre ajoutés (simulation) }
   * Renvoie { etat: 'ok'|'aucun'|'sombre'|'los', … }.
   */
  function analyze(engine, devId, opts = {}) {
    const d = engine.dev.get(devId);
    if (!d) return { etat: 'aucun' };
    const best = engine.bestIn(devId);
    if (!best) return { etat: 'aucun' };
    const res = best.res;
    if (res.dark) return { etat: 'sombre' };
    const src = engine.dev.get(res.src);
    const lambda = res.lambda;
    const sens = engine.sensOf(d, res);
    // Longueurs de fibre du chemin, par type
    const fibres = { smf: 0, om3: 0, om4: 0 };
    let fibLoss = 0, fibLen = 0;
    for (const seg of res.segments) {
      if (seg.kind !== 'link') continue;
      const link = engine.topo.links.find(l => l.id === seg.id);
      const type = link && P.CABLES[link.type] ? P.CABLES[link.type].fiber : null;
      for (const it of seg.items) if (it.kind === 'fiber' && type) { fibres[type] += it.len; fibLoss += it.loss; fibLen += it.len; }
    }
    const principal = Object.keys(fibres).reduce((a, b) => (fibres[b] > fibres[a] ? b : a), 'smf');
    const extraKm = Math.max(0, +opts.extraKm || 0);
    const attExtra = P.attFor(principal === 'smf' ? 'smf' : principal, lambda);
    fibres[principal] += extraKm * 1000;
    const sourceKey = SOURCES[opts.source] ? opts.source : defaultSource(src, lambda);
    const source = SOURCES[sourceKey];
    const debit = +opts.debit > 0 ? +opts.debit : defaultDebit(src);
    const er = +opts.er > 1 ? +opts.er : ER_REF;
    const B = debit * 1e9;

    // Dispersion
    const D = dispersionSMF(lambda);
    const lam = lambda <= 900 ? 850 : 1300;
    const sChrom = Math.abs(D) * (fibres.smf / 1000) * source.sigma;   // ps (monomode)
    const sChromMM = Math.abs(lambda <= 900 ? D_MMF_850 : 0) * ((fibres.om3 + fibres.om4) / 1000) * source.sigma;
    let sModal = 0;
    for (const t of ['om3', 'om4']) if (fibres[t] > 0) { const f3 = EMB[t][lam] * 1e6 / (fibres[t] / 1000); sModal = Math.hypot(sModal, 0.187 / f3 * 1e12); }
    const sChromT = sChrom + sChromMM;
    const sSignal = Math.abs(D) * (fibres.smf / 1000) * sigmaSignal(lambda, debit);   // ps (spectre du signal)
    const sigmaT = Math.hypot(sChromT, sSignal, sModal);              // ps
    const eps = 4 * B * sigmaT * 1e-12;
    const penDisp = eps < 1 ? -5 * Math.log10(1 - eps * eps) : Infinity;
    const penER = erPenalty(er) - erPenalty(ER_REF);
    // Longueur maximale (pénalité de dispersion ≤ 1 dB) : σt est proportionnel à la longueur
    // (chemin allongé dans les mêmes proportions).
    const eps1 = Math.sqrt(1 - Math.pow(10, -0.2));
    const totalLen = fibres.smf + fibres.om3 + fibres.om4;
    const lDisp = sigmaT > 0 ? totalLen * (eps1 / (4 * B * sigmaT * 1e-12)) : Infinity;
    const mmf = fibres.om3 + fibres.om4 > fibres.smf;
    const norme = normeOf(src ? src.type : null, debit, lambda, mmf, fibres);

    const lost = res.lost;
    const pRx = lost ? null : engine.power(res) - extraKm * attExtra;
    const out = {
      etat: lost ? 'los' : 'ok', lambda, src: src ? src.props.name : '—', srcType: src ? src.type : null,
      sourceKey, source, debit, er, sens: sens.sens, over: sens.over, passive: sens.passive, ref: sens.ref,
      berRef: berRef(src), qRef: qOfBer(berRef(src)),
      fibres, longueur: totalLen, extraKm, attExtra, principal,
      D: Math.round(D * 100) / 100, sChrom: sChromT, sSignal, sModal, sigmaT, bitPs: 1e12 / B, eps,
      penDisp, penER, lDisp, norme, lNorme: norme ? norme.km * 1000 : Infinity, pRx
    };
    if (lost) return out;
    out.pEff = pRx - penDisp - penER;
    out.q = isFinite(out.pEff) ? out.qRef * Math.pow(10, (out.pEff - sens.sens) / 10) : 0;
    out.qDb = out.q > 0 ? 20 * Math.log10(out.q) : -Infinity;
    out.ber = out.q > 0 ? berOfQ(out.q) : 0.5;
    // Bruit seul (sans pénalité de dispersion) : sert au tracé de l'œil, où l'interférence entre symboles est simulée
    out.qBruit = out.qRef * Math.pow(10, (pRx - penER - sens.sens) / 10);
    out.marge = out.pEff - sens.sens;   // marge en dB au BER de référence
    out.sature = !sens.passive && pRx > sens.over;
    // Limite en puissance : longueur de fibre ajoutée qui amènerait le signal à la sensibilité
    const attKm = fibLen > 0 ? fibLoss / (fibLen / 1000) : attExtra;
    let reserve = pRx - penER - sens.sens;                              // dB disponibles (dispersion non comptée)
    const cl = src && src.type === 'olt' ? P.GPON_CLASSES[src.props.classe] : null;
    if (cl) { out.classe = { nom: src.props.classe, max: cl.max }; reserve = Math.min(reserve, cl.max - (res.loss + extraKm * attExtra)); }
    out.lPuissance = totalLen + Math.max(0, reserve) / attKm * 1000;
    const lims = [['puissance', out.lPuissance], ['dispersion', out.lDisp], ['norme', out.lNorme]];
    const lim = lims.reduce((m, x) => (x[1] < m[1] ? x : m));
    out.limite = lim[0]; out.portee = lim[1];
    out.verdict = out.ber <= out.berRef ? 'ok' : out.ber <= 1e-3 ? 'fec' : 'ko';
    return out;
  }

  /**
   * Diagramme de l'œil simulé : 127 bits PRBS7, NRZ, filtrage gaussien (fibre + émetteur / récepteur),
   * bruit gaussien d'écart-type (P1 − P0) / (2 Q), Q hors dispersion (l'interférence entre symboles est
 * produite par le filtrage). Puissances normalisées (moyenne = 1).
   * Renvoie { traces: [[y…]], n (échantillons par bit), p1, p0, seuil, ouverture (fraction, sans bruit) }.
   */
  function eye(an, opts = {}) {
    const N = opts.n || 32, bits = prbs7(), nb = bits.length, M = nb * N;
    const r = Math.pow(10, an.er / 10), p1 = 2 * r / (r + 1), p0 = 2 / (r + 1);
    const T = an.bitPs;
    const sigSys = 0.2 * T;   // émetteur + récepteur (typique)
    const sig = Math.hypot(an.sigmaT, sigSys) / T * N;   // en échantillons
    const half = Math.min(Math.ceil(4 * sig), Math.floor(M / 2) - 1);
    const ker = []; let ks = 0;
    for (let k = -half; k <= half; k++) { const v = Math.exp(-k * k / (2 * sig * sig)); ker.push(v); ks += v; }
    const raw = new Float64Array(M);
    for (let i = 0; i < M; i++) raw[i] = bits[Math.floor(i / N)] ? p1 : p0;
    const y = new Float64Array(M);
    for (let i = 0; i < M; i++) { let s = 0; for (let k = -half; k <= half; k++) s += raw[(i + k + M) % M] * ker[k + half]; y[i] = s / ks; }
    // Ouverture verticale au centre du bit, sans bruit
    let min1 = Infinity, max0 = -Infinity;
    for (let b = 0; b < nb; b++) { const v = y[b * N + Math.floor(N / 2)]; if (bits[b]) min1 = Math.min(min1, v); else max0 = Math.max(max0, v); }
    const ouverture = Math.max(0, (min1 - max0) / (p1 - p0));
    const q = an.qBruit > 0 ? an.qBruit : 0.01;
    const sn = (p1 - p0) / (2 * q), rnd = rng(opts.seed || 12345);
    const gauss = () => { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
    const traces = [];
    for (let b = 0; b < nb; b++) {
      const t = [];
      for (let j = -Math.floor(N / 2); j <= N + Math.floor(N / 2); j++) t.push(y[(b * N + j + M) % M] + sn * gauss());
      traces.push(t);
    }
    return { traces, n: N, p1, p0, seuil: (p1 + p0) / 2, ouverture };
  }

  /** BER lisible : « 1,2 × 10⁻¹⁵ », « < 10⁻⁴⁰ ». */
  function fmtBer(ber) {
    const sup = s => String(s).replace(/[-0-9]/g, c => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-0123456789'.indexOf(c)]);
    if (!(ber > 1e-40)) return '< 10' + sup(-40);
    if (ber >= 0.1) return P.fmt(ber, 2);
    const e = Math.floor(Math.log10(ber)), m = ber / Math.pow(10, e);
    return `${P.fmt(m, 1)} × 10${sup(e)}`;
  }

  global.OptiSignal = { G652, EMB, SOURCES, K_SIGNAL, sigmaSignal, normeOf, DEBITS, ER_REF, dispersionSMF, erfc, berOfQ, qOfBer, erPenalty, prbs7, defaultDebit, berRef, analyze, eye, fmtBer };
})(typeof window !== 'undefined' ? window : globalThis);
