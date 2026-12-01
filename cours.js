/* =====================================================================
 * OptiSim FTTx Lab — cours.js
 * Auteur : Hassami COMPAORE · decompaore@gmail.com · Tél. / WhatsApp : +226 79 00 03 04
 *
 * Cours de fibre optique intégré à la documentation, du débutant à l'expert :
 *   1. Optique et ondes optiques   2. La fibre optique
 *   3. Les réseaux FTTx            4. Les technologies de la fibre
 * Chaque chapitre : repères de niveau (Débutant / Intermédiaire / Expert), exemples
 * chiffrés, « À retenir », « Testez-vous » (corrigé dépliable) et liens vers les TP.
 * Valeurs : celles des recommandations citées (UIT-T, IEEE, CEI) ou valeurs typiques,
 * signalées comme telles. Aucun accès au DOM (testable sous Node).
 * ===================================================================== */
(function (global) {
  'use strict';

  const deb = '<span class="niv niv-deb">Débutant</span>';
  const int = '<span class="niv niv-int">Intermédiaire</span>';
  const exp = '<span class="niv niv-exp">Expert</span>';
  const ex = (titre, corps) => `<div class="exemple"><b>Exemple concret — ${titre}</b>${corps}</div>`;
  const retenir = items => `<div class="tip"><b>À retenir</b><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
  const test = qs => `<h3>Testez-vous</h3>${qs.map(([q, r]) => `<details class="quiz"><summary>${q}</summary><p>${r}</p></details>`).join('')}`;
  const tp = html => `<p class="pratique"><b>Pour pratiquer dans OptiSim :</b> ${html}</p>`;

  const G1 = 'Cours 1 — Optique et ondes optiques';
  const G2 = 'Cours 2 — La fibre optique';
  const G3 = 'Cours 3 — Les réseaux FTTx';
  const G4 = 'Cours 4 — Les technologies de la fibre';

  const DOCS = [
    /* ================================================================ */
    { id: 'cours-intro', group: G1, cours: true, title: 'Présentation du cours et parcours', html: `
<p>Ce cours accompagne OptiSim FTTx Lab, <b>du Bac Pro Télécommunications au cycle d'ingénieur</b>. Il part des bases de l'optique et va jusqu'aux technologies des réseaux actuels. Chaque chapitre est découpé en niveaux :</p>
<table class="doc-table"><tr><th>Repère</th><th>Pour qui</th><th>Ce que l'on y trouve</th></tr>
<tr><td>${deb}</td><td>Bac Pro, CAP, première découverte, techniciens en reconversion</td><td>les notions, le vocabulaire du métier, des ordres de grandeur, des gestes</td></tr>
<tr><td>${int}</td><td>Bac Pro (approfondissement), BTS, Licence, techniciens confirmés</td><td>les calculs (décibels, bilan, distances), les normes principales, les méthodes de mesure</td></tr>
<tr><td>${exp}</td><td>Licence, Master, cycle d'ingénieur, bureaux d'études</td><td>les modèles physiques, le dimensionnement, les limites des technologies, les recommandations détaillées</td></tr></table>
<h3>Le parcours</h3>
<table class="doc-table"><tr><th>Partie</th><th>Chapitres</th></tr>
<tr><td><b>1. Optique et ondes optiques</b></td><td>la lumière, onde électromagnétique · propagation, réfraction, réflexion totale · puissance optique, décibels, dBm · émetteurs et récepteurs · fenêtres de transmission</td></tr>
<tr><td><b>2. La fibre optique</b></td><td>structure et fabrication · monomode et multimode · atténuation · dispersion · câbles, connecteurs, épissures · mesures · qualité du signal (portée, œil, taux d'erreur)</td></tr>
<tr><td><b>3. Les réseaux FTTx</b></td><td>réseaux d'accès et FTTx · architecture FTTH · point à point et PON · ingénierie et bilan · déploiement et recette</td></tr>
<tr><td><b>4. Les technologies de la fibre</b></td><td>GPON en détail · PON de nouvelle génération · Ethernet optique et datacenter · WDM et transport · applications et tendances</td></tr></table>
<h3>Comment travailler</h3>
<ul><li><b>Débutant :</b> lisez les parties ${deb} de chaque chapitre, puis faites les TP 1 à 3.</li>
<li><b>Intermédiaire :</b> ajoutez les parties ${int}, refaites les exemples à la main, puis faites les TP 4, 5, 10, 11 et 13.</li>
<li><b>Expert :</b> lisez tout, et traitez les questions « Pour aller plus loin » des TP 13 et 14, puis le TP 18 (portée, dispersion et taux d'erreur, onglet « Signal »).</li></ul>
<div class="tip">Chaque page se termine par <b>« Testez-vous »</b> : cliquez sur une question pour afficher la réponse. Le bouton <b>Imprimer</b>, en haut de chaque chapitre, produit un support papier du chapitre, de la partie ou du cours entier.</div>
<p class="small">Valeurs : celles des recommandations citées (UIT-T, IEEE, CEI) ou des valeurs typiques, signalées comme telles. Les normes évoluent : pour un dimensionnement réel, consultez l'édition en vigueur et les règles d'ingénierie de l'opérateur.</p>
` },

    /* ================================ PARTIE 1 ================================ */
    { id: 'cours-onde', group: G1, cours: true, title: '1.1 La lumière, une onde électromagnétique', html: `
<h3>${deb} Qu'est-ce que la lumière ?</h3>
<p>La lumière est une <b>onde électromagnétique</b> : un champ électrique et un champ magnétique qui oscillent ensemble et se propagent, même dans le vide. La radio, le Wi-Fi, les rayons X et la lumière sont la même famille d'ondes : seule leur <b>fréquence</b> change.</p>
<p>Dans les télécommunications optiques, on utilise surtout l'<b>infrarouge proche</b>, invisible à l'œil : 850 nm, 1310 nm, 1490 nm, 1550 nm. Le rouge visible du stylo optique (VFL) est vers 650 nm.</p>
<table class="doc-table"><tr><th>Domaine</th><th>Longueur d'onde</th><th>Usage</th></tr>
<tr><td>Visible (rouge)</td><td>≈ 650 nm</td><td>stylo optique VFL : repérer une fibre, une cassure</td></tr>
<tr><td>Infrarouge proche</td><td>850 nm</td><td>fibre multimode, datacenter, réseaux d'entreprise</td></tr>
<tr><td>Infrarouge proche</td><td>1260 – 1625 nm</td><td>fibre monomode : FTTH, transport, liaisons longues</td></tr></table>
<h3>${int} Longueur d'onde, fréquence, vitesse</h3>
<p class="formula">c = λ × f &nbsp;&nbsp; avec c ≈ 3 × 10⁸ m/s (vitesse de la lumière dans le vide)</p>
<p>λ (lambda) est la longueur d'onde en mètres, f la fréquence en hertz. Plus la longueur d'onde est grande, plus la fréquence est basse.</p>
${ex('fréquence d\'une onde à 1550 nm', `<p>f = c / λ = 3 × 10⁸ / 1550 × 10⁻⁹ ≈ <b>193,4 × 10¹² Hz = 193,4 THz</b>. C'est cette fréquence qui sert de repère à la grille DWDM (UIT-T G.694.1, ancrée à 193,1 THz).</p>`)}
<h3>${exp} L'aspect corpusculaire : le photon</h3>
<p>La lumière est aussi un flux de <b>photons</b>. L'énergie d'un photon vaut E = h × f (h = 6,626 × 10⁻³⁴ J·s). En électronvolts, une formule pratique : <b>E (eV) ≈ 1240 / λ (nm)</b>.</p>
${ex('énergie des photons', `<p>À 1550 nm : E ≈ 1240 / 1550 = <b>0,80 eV</b> ; à 850 nm : ≈ <b>1,46 eV</b>. Cela explique le choix des détecteurs : le silicium (bande interdite ≈ 1,12 eV) détecte le 850 nm mais pas le 1550 nm, pour lequel on utilise de l'InGaAs (≈ 0,75 eV).</p>
<p>Nombre de photons dans 1 mW à 1550 nm : P / E = 10⁻³ / (0,80 × 1,6 × 10⁻¹⁹) ≈ <b>7,8 × 10¹⁵ photons par seconde</b>.</p>`)}
${retenir(['La lumière est une onde électromagnétique ; en télécommunications, on travaille dans l\'infrarouge proche.', 'c = λ × f : 1550 nm correspond à environ 193 THz.', 'Le photon d\'une grande longueur d\'onde a moins d\'énergie : le choix du détecteur en dépend.'])}
${test([['Le stylo optique est-il visible à l\'œil ? Et le signal d\'un OLT à 1490 nm ?', 'Oui pour le stylo (rouge, ≈ 650 nm). Non pour le 1490 nm, qui est dans l\'infrarouge : c\'est pourquoi il ne faut jamais regarder une fibre en service.'], ['Quelle est la fréquence d\'une onde à 1310 nm ?', 'f = 3 × 10⁸ / 1310 × 10⁻⁹ ≈ 229 THz.'], ['Pourquoi un détecteur au silicium ne convient-il pas à 1550 nm ?', 'Le photon à 1550 nm (≈ 0,80 eV) a moins d\'énergie que la bande interdite du silicium (≈ 1,12 eV) : il n\'est pas absorbé. On utilise de l\'InGaAs.']])}
` },

    { id: 'cours-propagation', group: G1, cours: true, title: '1.2 Propagation : réfraction et réflexion totale', html: `
<h3>${deb} La lumière ralentit dans la matière</h3>
<p>Dans le verre, la lumière va moins vite que dans le vide. On le mesure par l'<b>indice de réfraction</b> n :</p>
<p class="formula">n = c / v &nbsp;&nbsp; (v : vitesse dans le matériau)</p>
<p>La silice d'une fibre a un indice d'environ <b>1,46</b> : la lumière y parcourt environ 200 000 km par seconde, soit <b>environ 5 µs par kilomètre</b>.</p>
<h3>${deb} Réfraction et réflexion</h3>
<p>Quand la lumière passe d'un milieu à un autre (air → eau, cœur → gaine de la fibre), une partie est <b>réfléchie</b> et une partie est <b>réfractée</b> : elle change de direction. C'est la loi de <b>Snell-Descartes</b> :</p>
<p class="formula">n₁ × sin θ₁ = n₂ × sin θ₂</p>
<h3>${int} La réflexion totale interne : le principe de la fibre</h3>
<p>Si la lumière va d'un milieu d'indice élevé (cœur, n₁) vers un milieu d'indice plus faible (gaine, n₂), au-delà d'un <b>angle critique</b> θc elle est entièrement réfléchie : c'est la <b>réflexion totale interne</b>. La lumière reste alors piégée dans le cœur, rebondit de paroi en paroi et suit la fibre, même courbée.</p>
<p class="formula">sin θc = n₂ / n₁ &nbsp;&nbsp; (angle mesuré par rapport à la normale)</p>
${ex('angle critique d\'une fibre', `<p>Cœur n₁ = 1,468, gaine n₂ = 1,462 : sin θc = 1,462 / 1,468 = 0,9959, d'où <b>θc ≈ 84,8°</b>. Le rayon doit donc arriver presque parallèle à l'axe (à moins de 5,2° de l'axe) pour rester guidé.</p>`)}
<h3>${int} L'ouverture numérique</h3>
<p>L'<b>ouverture numérique</b> (ON, ou NA en anglais) indique le cône de lumière que la fibre accepte à son entrée :</p>
<p class="formula">ON = sin θa = √(n₁² − n₂²)</p>
${ex('cône d\'acceptance', `<p>Avec les mêmes indices : ON = √(1,468² − 1,462²) = √0,0176 ≈ <b>0,13</b>, soit un demi-angle d'acceptance θa ≈ <b>7,6°</b>. Une fibre multimode a une ouverture plus grande (≈ 0,20) : elle accepte plus facilement la lumière d'une source peu directive (LED, VCSEL).</p>`)}
<h3>${exp} Au-delà de l'optique géométrique</h3>
<p>Le modèle des rayons suffit pour comprendre le guidage, mais une fibre monomode (cœur de 9 µm, à peine 6 fois la longueur d'onde) se décrit avec les <b>équations de Maxwell</b> : la lumière se propage selon des <b>modes</b>, solutions de l'équation d'onde dans le guide. La <b>fréquence normalisée</b> V = (2π a / λ) × ON (a : rayon du cœur) fixe le nombre de modes : si V &lt; 2,405, un seul mode se propage (fibre monomode). La longueur d'onde à partir de laquelle la fibre devient monomode est la <b>longueur d'onde de coupure</b> (≤ 1260 nm pour une G.652 câblée).</p>
${ex('fibre monomode à 1310 nm ?', `<p>a = 4,1 µm, ON = 0,13, λ = 1310 nm : V = 2π × 4,1 / 1,31 × 0,13 ≈ <b>2,56</b>… légèrement au-dessus de 2,405 avec ces valeurs arrondies : c'est pourquoi les fabricants ajustent finement le cœur et l'indice pour que la coupure câblée reste sous 1260 nm. À 1550 nm, V ≈ 2,16 : monomode sans ambiguïté.</p>`)}
${retenir(['n = c / v ; dans la silice, n ≈ 1,46 et la lumière met environ 5 µs par km.', 'La fibre guide la lumière par réflexion totale : le cœur a un indice un peu plus élevé que la gaine.', 'L\'ouverture numérique décrit le cône d\'entrée ; la fréquence normalisée V décide si la fibre est monomode.'])}
${test([['Combien de temps la lumière met-elle pour parcourir 20 km de fibre ?', 'Environ 20 × 5 = 100 µs (indice de groupe ≈ 1,47).'], ['Pourquoi le cœur doit-il avoir un indice plus élevé que la gaine ?', 'La réflexion totale n\'existe que du milieu le plus réfringent vers le moins réfringent. Sinon la lumière s\'échappe dans la gaine.'], ['Une fibre a n₁ = 1,480 et n₂ = 1,460. Quelle est son ouverture numérique ?', 'ON = √(1,480² − 1,460²) = √0,0588 ≈ 0,24 : c\'est l\'ordre de grandeur d\'une fibre multimode.']])}
` },

    { id: 'cours-db', group: G1, cours: true, title: '1.3 Puissance optique, décibels et dBm', html: `
<h3>${deb} Pourquoi les décibels ?</h3>
<p>Les puissances optiques vont d'environ 10 mW (laser puissant) à quelques nanowatts (signal très affaibli). Plutôt que de manipuler des nombres très différents, on utilise une échelle <b>logarithmique</b> : le décibel. Avantage décisif : <b>les pertes s'additionnent</b> au lieu de se multiplier.</p>
<table class="doc-table"><tr><th>Grandeur</th><th>Unité</th><th>Formule</th></tr>
<tr><td>Puissance absolue</td><td><b>dBm</b> (référence 1 mW)</td><td>P (dBm) = 10 × log₁₀ (P / 1 mW)</td></tr>
<tr><td>Rapport, perte, gain</td><td><b>dB</b></td><td>A (dB) = 10 × log₁₀ (P entrée / P sortie)</td></tr></table>
<h3>${deb} Les valeurs à connaître par cœur</h3>
<table class="doc-table"><tr><th>Perte</th><th>La puissance est…</th></tr>
<tr><td>3 dB</td><td>divisée par 2</td></tr><tr><td>6 dB</td><td>divisée par 4</td></tr><tr><td>10 dB</td><td>divisée par 10</td></tr>
<tr><td>20 dB</td><td>divisée par 100</td></tr><tr><td>30 dB</td><td>divisée par 1 000</td></tr></table>
<table class="doc-table"><tr><th>Puissance</th><th>en dBm</th><th>Exemple</th></tr>
<tr><td>10 mW</td><td>+10 dBm</td><td>laser puissant, amplificateur</td></tr><tr><td>1 mW</td><td>0 dBm</td><td>référence</td></tr>
<tr><td>0,1 mW</td><td>−10 dBm</td><td>—</td></tr><tr><td>10 µW</td><td>−20 dBm</td><td>signal reçu par une ONT (liaison courte)</td></tr>
<tr><td>1 µW</td><td>−30 dBm</td><td>limite d'une ONT de classe C+</td></tr></table>
<h3>${int} La règle de calcul du bilan</h3>
<p class="formula">P reçue (dBm) = P émise (dBm) − Σ pertes (dB) &nbsp;&nbsp;·&nbsp;&nbsp; marge = P reçue − sensibilité</p>
<p>On n'additionne jamais deux dBm entre eux : on part d'une puissance en dBm et on retire des pertes en dB.</p>
${ex('liaison FTTH du TP 2', `<p>OLT +4 dBm ; pertes : ODF 0,5 + câble 3 km (0,75 + 2 épissures 0,10) + SRO 0,5 + coupleur 1:32 17,2 + câble 800 m (0,20 + 0,10) + drop et gaine (≈ 0,12) + PTO 0,5 ≈ <b>19,97 dB</b>.</p>
<p>P reçue = 4 − 19,97 = <b>−15,97 dBm</b>, soit environ 25 µW. Avec une ONT de sensibilité −27 dBm, la marge est de 11,03 dB.</p>`)}
<h3>${int} Convertir dans les deux sens</h3>
<p class="formula">P (mW) = 10^(P(dBm) / 10) &nbsp;&nbsp;·&nbsp;&nbsp; −27 dBm = 10^(−2,7) mW ≈ 2 µW</p>
<h3>${exp} Pièges fréquents</h3>
<ul><li><b>Additionner deux puissances</b> se fait en mW, pas en dBm : deux sources de 0 dBm donnent 2 mW, soit +3 dBm (et non 0 dBm).</li>
<li><b>Puissance moyenne et OMA</b> : les normes Ethernet expriment souvent la sensibilité en amplitude de modulation optique (OMA), plus contraignante que la puissance moyenne. Comparez toujours des grandeurs de même nature.</li>
<li><b>dB et dBm sur un photomètre</b> : en mode « absolu », il affiche des dBm ; en mode « relatif » (après référence sur la source), il affiche directement la perte en dB.</li></ul>
${retenir(['dBm = puissance absolue (référence 1 mW) ; dB = rapport ou perte.', '3 dB = moitié ; 10 dB = un dixième ; les pertes en dB s\'additionnent.', 'P reçue = P émise − Σ pertes ; marge = P reçue − sensibilité.'])}
${test([['Un OLT émet +3 dBm et la liaison perd 18 dB. Quelle puissance reçoit l\'ONT ?', '3 − 18 = −15 dBm.'], ['Combien de microwatts représente −20 dBm ?', '10^(−2) mW = 0,01 mW = 10 µW.'], ['Un coupleur 1:2 idéal partage la puissance en deux. Quelle est sa perte ? Pourquoi un coupleur réel perd-il environ 3,5 dB ?', 'Idéal : 10 log 2 ≈ 3,0 dB. Le coupleur réel ajoute des pertes d\'excès et d\'uniformité (≈ 0,5 dB).']])}
${tp('onglet « Bilan optique » de n\'importe quel TP : chaque perte est détaillée, élément par élément.')}
` },

    { id: 'cours-emetteurs', group: G1, cours: true, title: '1.4 Émetteurs et récepteurs optiques', html: `
<h3>${deb} De l'électrique à l'optique, et retour</h3>
<p>Une liaison optique comporte un <b>émetteur</b> (il transforme le signal électrique en lumière), la fibre, et un <b>récepteur</b> (il retransforme la lumière en signal électrique). Dans les équipements, émetteur et récepteur sont souvent réunis dans un <b>module SFP</b> enfichable.</p>
<h3>${int} Les sources de lumière</h3>
<table class="doc-table"><tr><th>Source</th><th>Principe</th><th>Usage typique</th></tr>
<tr><td>LED</td><td>émission spontanée, spectre large, peu directive</td><td>anciennes liaisons multimodes à faible débit</td></tr>
<tr><td>VCSEL</td><td>laser à cavité verticale, bon marché, ≈ 850 nm</td><td>multimode : 10GBASE-SR, datacenter</td></tr>
<tr><td>Laser Fabry-Pérot (FP)</td><td>plusieurs raies spectrales</td><td>liaisons monomodes courtes, ONT GPON (montant)</td></tr>
<tr><td>Laser DFB</td><td>une seule raie très fine</td><td>longues distances, OLT, liaisons 10G et plus, DWDM</td></tr></table>
<h3>${int} Les récepteurs</h3>
<ul><li><b>Photodiode PIN</b> : simple, peu bruitée, sensibilité moyenne.</li>
<li><b>Photodiode à avalanche (APD)</b> : multiplication interne du signal, meilleure sensibilité (utile en classe C+ et pour les longues portées), plus chère.</li></ul>
<p>Un récepteur a une <b>sensibilité</b> (puissance minimale pour un taux d'erreurs donné) et un <b>seuil de saturation</b> (puissance maximale). Entre les deux, la <b>plage dynamique</b>.</p>
${ex('ONT GPON de classe B+ (UIT-T G.984.2)', `<p>Sensibilité −27 dBm, saturation −8 dBm : l'ONT fonctionne entre ces deux valeurs. À −5 dBm, elle est <b>saturée</b> (trop de lumière, erreurs) ; à −29 dBm, elle est en <b>LOS</b> (perte du signal). En classe C+ : −30 dBm et −12 dBm.</p>`)}
<h3>${exp} Débit, taux d'erreurs et pénalités</h3>
<p>La sensibilité est définie pour un <b>taux d'erreurs binaires</b> (TEB, ou BER) donné : 10⁻¹⁰ pour le GPON (G.984.2), 10⁻¹² pour de nombreuses interfaces Ethernet, ou un seuil avant correction d'erreurs (FEC) pour les technologies récentes. Les normes ajoutent des <b>pénalités</b> : dispersion, réflexions, rapport d'extinction. Un bilan d'ingénieur compte la <b>puissance minimale garantie</b> de l'émetteur, la sensibilité au pire cas et ces pénalités.</p>
<h3>${deb} Sécurité laser</h3>
<div class="tip"><b>Ne jamais regarder l'extrémité d'une fibre ou d'un connecteur</b>, même si « rien ne s'allume » : le rayonnement infrarouge est invisible et peut brûler la rétine. Les produits laser sont classés selon la norme <b>CEI 60825-1</b> (sécurité des systèmes de télécommunications : CEI 60825-2). On inspecte un connecteur avec un <b>microscope à écran</b>, jamais à l'œil nu.</div>
${retenir(['Émetteur + fibre + récepteur ; souvent réunis dans un module SFP.', 'VCSEL à 850 nm pour le multimode, lasers FP / DFB pour le monomode.', 'Un récepteur fonctionne entre sa sensibilité et sa saturation.', 'Sécurité : ne jamais regarder une fibre.'])}
${test([['Une ONT B+ reçoit −6 dBm. Que se passe-t-il ?', 'Elle dépasse sa saturation (−8 dBm) : le signal est trop fort, il y a des erreurs. Il faut un atténuateur ou plus de pertes (classe B+ : au moins 13 dB de pertes).'], ['Pourquoi utilise-t-on une APD en classe C+ ?', 'Pour gagner en sensibilité (−30 dBm au lieu de −27 dBm) et accepter jusqu\'à 32 dB de pertes.']])}
${tp('TP 13 : la BBU à +4 dBm sature les têtes radio. TP 11 : seuil de saturation d\'une CPE point à point.')}
` },

    { id: 'cours-fenetres', group: G1, cours: true, title: '1.5 Fenêtres de transmission et bandes', html: `
<h3>${deb} Pourquoi ces longueurs d'onde ?</h3>
<p>La silice n'absorbe pas toutes les longueurs d'onde de la même façon. Historiquement, on a utilisé trois « fenêtres » où la fibre perd peu :</p>
<table class="doc-table"><tr><th>Fenêtre</th><th>Longueur d'onde</th><th>Atténuation typique</th><th>Usage</th></tr>
<tr><td>1ʳᵉ</td><td>850 nm</td><td>≈ 2,5 à 3 dB/km (multimode)</td><td>multimode, courtes distances</td></tr>
<tr><td>2ᵉ</td><td>1310 nm</td><td>≈ 0,35 dB/km</td><td>monomode ; dispersion chromatique quasi nulle</td></tr>
<tr><td>3ᵉ</td><td>1550 nm</td><td>≈ 0,20 à 0,22 dB/km</td><td>monomode ; minimum d'atténuation, longues distances, amplification</td></tr></table>
<h3>${int} Les bandes de l'UIT-T</h3>
<p>Pour la fibre monomode, l'UIT-T découpe le spectre en bandes (supplément G.Sup39) :</p>
<table class="doc-table"><tr><th>Bande</th><th>Plage</th><th>Exemples d'usage</th></tr>
<tr><td>O (Original)</td><td>1260 – 1360 nm</td><td>GPON montant (1310), XGS-PON montant (1270), 10GBASE-LR</td></tr>
<tr><td>E (Extended)</td><td>1360 – 1460 nm</td><td>CWDM (fibres « à faible pic d'eau » G.652.D)</td></tr>
<tr><td>S (Short)</td><td>1460 – 1530 nm</td><td>GPON descendant (1490)</td></tr>
<tr><td>C (Conventional)</td><td>1530 – 1565 nm</td><td>DWDM, amplificateurs EDFA, vidéo sur PON (1550)</td></tr>
<tr><td>L (Long)</td><td>1565 – 1625 nm</td><td>XGS-PON descendant (1577), DWDM étendu, mesure OTDR de maintenance (1625)</td></tr>
<tr><td>U (Ultra-long)</td><td>1625 – 1675 nm</td><td>surveillance des fibres en service</td></tr></table>
<h3>${exp} D'où vient la courbe d'atténuation ?</h3>
<ul><li><b>Diffusion Rayleigh</b> : due aux fluctuations microscopiques de densité du verre, elle varie en <b>1/λ⁴</b>. C'est elle qui domine aux courtes longueurs d'onde.</li>
<li><b>Absorption infrarouge</b> du verre de silice : elle remonte au-delà de 1600 nm.</li>
<li><b>Pic d'eau</b> vers 1383 nm (ions OH⁻) : fortement réduit dans les fibres G.652.D, ce qui libère la bande E.</li></ul>
${ex('effet de la loi en 1/λ⁴', `<p>Entre 1310 et 1550 nm, la diffusion Rayleigh diminue d'un facteur (1550 / 1310)⁴ ≈ <b>1,96</b> : c'est l'essentiel de l'écart entre 0,35 et 0,2 dB/km.</p>`)}
${retenir(['850 nm : multimode ; 1310 nm : faible dispersion ; 1550 nm : faible atténuation.', 'Bandes UIT-T : O, E, S, C, L, U.', 'Le GPON utilise 1490 nm (descendant) et 1310 nm (montant) sur la même fibre.'])}
${test([['Dans quelle bande se trouve le signal descendant du GPON ? Et celui du XGS-PON ?', 'GPON : 1490 nm, bande S. XGS-PON : 1577 nm, bande L.'], ['Pourquoi la fibre G.652.D permet-elle le CWDM sur 18 canaux ?', 'Son pic d\'eau à 1383 nm est fortement réduit : la bande E devient utilisable, ce qui ouvre toute la plage 1271 – 1611 nm.']])}
` },

    /* ================================ PARTIE 2 ================================ */
    { id: 'cours-structure', group: G2, cours: true, title: '2.1 Structure et fabrication de la fibre', html: `
<h3>${deb} De quoi est faite une fibre ?</h3>
<p>Une fibre optique est un fil de <b>verre de silice</b> très pur, de la taille d'un cheveu, protégé par des couches de plastique.</p>
<table class="doc-table"><tr><th>Couche</th><th>Diamètre</th><th>Rôle</th></tr>
<tr><td>Cœur</td><td>9 µm (monomode) · 50 ou 62,5 µm (multimode)</td><td>la lumière s'y propage</td></tr>
<tr><td>Gaine optique</td><td>125 µm</td><td>indice plus faible : confine la lumière dans le cœur</td></tr>
<tr><td>Revêtement primaire</td><td>250 µm (ou 200 µm)</td><td>protection mécanique, couleur d'identification</td></tr>
<tr><td>Revêtement secondaire (« tampon »)</td><td>900 µm</td><td>fibres de jarretières et de câbles intérieurs</td></tr></table>
<div class="tip">Le cœur et la gaine sont <b>tous les deux en verre</b> : on ne voit pas la séparation à l'œil nu. Le diamètre de 125 µm est commun à presque toutes les fibres de télécommunications, ce qui permet d'utiliser les mêmes outils (pinces, cliveuses, soudeuses).</div>
<h3>${int} Comment fabrique-t-on une fibre ?</h3>
<ol><li><b>Préforme</b> : un barreau de verre de quelques centimètres de diamètre est fabriqué par dépôt chimique en phase vapeur (MCVD, OVD, VAD). On dope le cœur (germanium) pour élever son indice.</li>
<li><b>Fibrage</b> : la préforme est chauffée vers 2000 °C au sommet d'une tour ; on en étire une fibre de 125 µm, à plusieurs dizaines de mètres par seconde.</li>
<li><b>Revêtement</b> : la fibre reçoit aussitôt ses revêtements, polymérisés aux UV, puis elle est testée (traction, atténuation, géométrie).</li></ol>
${ex('ordre de grandeur', `<p>Une préforme de 1 m de long et de 10 cm de diamètre donne plusieurs centaines de kilomètres de fibre. Le verre est si transparent qu'à 1550 nm, il faut 15 km de fibre pour perdre la moitié de la lumière (0,2 dB/km × 15 km = 3 dB).</p>`)}
<h3>${exp} Géométrie et tolérances</h3>
<p>Les recommandations (UIT-T G.652, CEI 60793-2-50) fixent la géométrie : diamètre de gaine 125 ± 0,7 µm, non-circularité, concentricité cœur-gaine (≤ 0,6 µm). Pour une fibre monomode, on ne parle pas de diamètre de cœur mais de <b>diamètre de champ de mode</b> (MFD) : environ 9,2 µm à 1310 nm et 10,4 µm à 1550 nm pour une G.652. Une différence de MFD entre deux fibres soudées crée une perte, et une « fausse » mesure OTDR, différente selon le sens : d'où la mesure <b>bidirectionnelle</b>.</p>
${retenir(['Cœur + gaine en verre (125 µm), revêtements en plastique (250 µm, 900 µm).', 'Fibre monomode : cœur ≈ 9 µm ; multimode : 50 ou 62,5 µm.', 'Fabrication : préforme, puis fibrage à haute température.'])}
${test([['Quel diamètre ont en commun presque toutes les fibres de télécommunications ?', '125 µm (diamètre de la gaine optique).'], ['Pourquoi une soudure entre deux fibres différentes donne-t-elle des mesures OTDR différentes selon le sens ?', 'Les diamètres de champ de mode et les coefficients de rétrodiffusion diffèrent : l\'OTDR voit un faux gain dans un sens et une perte exagérée dans l\'autre. La moyenne des deux sens donne la vraie perte.']])}
` },

    { id: 'cours-types', group: G2, cours: true, title: '2.2 Fibres monomodes et multimodes', html: `
<h3>${deb} Deux grandes familles</h3>
<table class="doc-table"><tr><th></th><th>Monomode (SM)</th><th>Multimode (MM)</th></tr>
<tr><td>Cœur</td><td>≈ 9 µm</td><td>50 µm (OM2 à OM5) ou 62,5 µm (OM1)</td></tr>
<tr><td>Modes</td><td>un seul trajet de la lumière</td><td>de nombreux trajets</td></tr>
<tr><td>Longueurs d'onde</td><td>1260 – 1625 nm</td><td>850 nm (et 1300 nm)</td></tr>
<tr><td>Distances</td><td>jusqu'à des dizaines de km sans amplification</td><td>quelques centaines de mètres à 10 Gbit/s</td></tr>
<tr><td>Usage</td><td>FTTH, transport, mobile, longues liaisons</td><td>datacenter, bâtiment, campus</td></tr>
<tr><td>Couleur usuelle de gaine</td><td>jaune</td><td>orange (OM1, OM2), aqua (OM3), violet ou aqua (OM4), vert citron (OM5)</td></tr></table>
<h3>${int} Les catégories normalisées</h3>
<table class="doc-table"><tr><th>Référence</th><th>Description</th><th>Usage</th></tr>
<tr><td><b>UIT-T G.652.D</b></td><td>monomode standard, faible pic d'eau</td><td>la fibre la plus déployée : transport, distribution</td></tr>
<tr><td><b>UIT-T G.657.A1 / A2</b></td><td>monomode insensible aux courbures (rayons 10 mm / 7,5 mm), compatible G.652.D</td><td>câbles d'immeuble, drop, colonne montante</td></tr>
<tr><td><b>UIT-T G.657.B3</b></td><td>très insensible aux courbures (rayon 5 mm)</td><td>logement, boîtiers compacts</td></tr>
<tr><td>UIT-T G.655</td><td>dispersion décalée non nulle</td><td>anciennes liaisons DWDM longue distance</td></tr>
<tr><td>UIT-T G.654</td><td>atténuation très faible, grande aire effective</td><td>liaisons sous-marines et terrestres très longues</td></tr>
<tr><td><b>OM3 / OM4</b> (CEI 60793-2-10)</td><td>multimode 50 µm optimisé laser ; bande passante modale 2000 / 4700 MHz·km à 850 nm</td><td>10G sur 300 m / 400 m</td></tr>
<tr><td>OM5</td><td>multimode large bande (850 – 950 nm)</td><td>multiplexage en courtes longueurs d'onde (SWDM)</td></tr></table>
${ex('quelle fibre choisir ?', `<p>Une dorsale de 250 m entre deux bâtiments d'un lycée à 10 Gbit/s : OM3 suffit (≤ 300 m). Une liaison de 2 km entre deux sites : monomode G.652.D obligatoire. Le câble d'un appartement qui passe dans une goulotte serrée : G.657.A2.</p>`)}
<h3>${exp} Dispersion modale et profils d'indice</h3>
<p>En multimode, les modes parcourent des chemins de longueurs différentes : une impulsion s'étale (<b>dispersion modale</b>). Avec un profil à <b>saut d'indice</b>, l'écart de temps vaut environ Δt ≈ (L × n₁ / c) × Δ, avec Δ = (n₁ − n₂) / n₁. Le profil à <b>gradient d'indice</b> (indice décroissant du centre vers la périphérie) fait aller plus vite les rayons qui font le plus long chemin, et réduit cet étalement d'un facteur de l'ordre de Δ / 8. La qualité d'un multimode se mesure par sa <b>bande passante modale</b> (MHz·km).</p>
${ex('saut d\'indice contre gradient', `<p>L = 1 km, n₁ = 1,48, Δ = 1 % : saut d'indice, Δt ≈ (1000 × 1,48 / 3 × 10⁸) × 0,01 ≈ <b>49 ns</b> (débit limité à quelques dizaines de Mbit/s). Avec un gradient d'indice, l'étalement tombe à quelques dixièmes de ns : c'est ce qui rend possibles les 10 Gbit/s de l'OM3 et de l'OM4.</p>`)}
${retenir(['Monomode (jaune) : longues distances, FTTH ; multimode : courtes distances, 850 nm.', 'G.652.D = standard ; G.657 = insensible aux courbures (bâtiment, abonné).', 'OM3 et OM4 ont la même atténuation ; l\'OM4 a une plus grande bande passante modale.'])}
${test([['Peut-on raccorder un SFP monomode sur une fibre OM4 ?', 'Non : les diamètres de cœur et les longueurs d\'onde ne correspondent pas ; la liaison sera très dégradée ou ne fonctionnera pas.'], ['Quelle fibre pour la colonne montante d\'un immeuble ?', 'Une monomode G.657 (A1 ou A2), insensible aux courbures et compatible avec la G.652.D du réseau.']])}
${tp('exemple « Campus » (OM3), TP 14 (OM4 et MPO) ; le conseil de câble de la version enseignant signale une fibre mal choisie.')}
` },

    { id: 'cours-attenuation', group: G2, cours: true, title: '2.3 L\'atténuation', html: `
<h3>${deb} La lumière s'affaiblit avec la distance</h3>
<p>Le long de la fibre, une petite partie de la lumière est perdue. On l'exprime en <b>dB par kilomètre</b> (atténuation linéique).</p>
<p class="formula">Perte de la fibre (dB) = atténuation (dB/km) × longueur (km)</p>
<table class="doc-table"><tr><th>Fibre</th><th>Valeur typique</th><th>Maximum de norme (câble)</th></tr>
<tr><td>G.652.D à 1310 nm</td><td>0,35 dB/km</td><td>0,40 dB/km (UIT-T G.652)</td></tr>
<tr><td>G.652.D à 1490 nm</td><td>0,25 dB/km</td><td>—</td></tr>
<tr><td>G.652.D à 1550 nm</td><td>0,20 à 0,22 dB/km</td><td>0,30 dB/km (UIT-T G.652)</td></tr>
<tr><td>OM3 / OM4 à 850 nm</td><td>≈ 3 dB/km</td><td>3,5 dB/km (CEI 60793-2-10)</td></tr>
<tr><td>OM3 / OM4 à 1300 nm</td><td>≈ 1 dB/km</td><td>1,5 dB/km</td></tr></table>
${ex('20 km de fibre', `<p>À 1310 nm : 20 × 0,35 = <b>7,0 dB</b> (valeur typique) ou 20 × 0,40 = <b>8,0 dB</b> (pire cas de la norme). À 1490 nm : 20 × 0,25 = 5,0 dB. Un bureau d'études qui dimensionne au pire cas retient 8,0 dB pour le sens montant du GPON.</p>`)}
<h3>${int} Les causes de pertes</h3>
<ul><li><b>Intrinsèques</b> (dans le verre) : diffusion Rayleigh, absorption (voir chapitre 1.5).</li>
<li><b>Macrocourbures</b> : une courbure trop serrée laisse s'échapper la lumière. Plus la longueur d'onde est grande, plus la perte est forte : on contrôle donc les courbures à 1550 ou 1625 nm.</li>
<li><b>Microcourbures</b> : petites déformations du câble (écrasement, serrage, froid).</li>
<li><b>Raccordements</b> : épissures, connecteurs (chapitre 2.5).</li></ul>
${ex('diagnostiquer une courbure', `<p>Une liaison perd 0,3 dB de plus que prévu à 1310 nm, mais 2 dB de plus à 1550 nm. Une perte qui augmente fortement avec la longueur d'onde signe une <b>courbure</b> (goulotte trop serrée, câble écrasé), et non une mauvaise épissure, dont la perte change peu avec la longueur d'onde.</p>`)}
<h3>${exp} Spécifications de courbure (UIT-T G.657)</h3>
<p>G.657.A2, perte de macrocourbure maximale à 1550 nm (et à 1625 nm) : 10 tours sur un rayon de 15 mm : 0,03 dB (0,1 dB) ; 1 tour sur 10 mm : 0,1 dB (0,2 dB) ; 1 tour sur 7,5 mm : 0,5 dB (1,0 dB). Ces valeurs normatives expliquent qu'une G.657 supporte les cheminements serrés d'un logement là où une G.652 perdrait plusieurs dB. <i>Les valeurs précises sont à vérifier dans l'édition en vigueur de la recommandation.</i></p>
${retenir(['Perte = atténuation × longueur ; 0,35 dB/km à 1310 nm, ≈ 0,2 dB/km à 1550 nm.', 'Valeur typique ≠ maximum de norme : un dimensionnement au pire cas prend le maximum.', 'Une perte qui augmente fortement à 1550 nm signe une courbure.'])}
${test([['Quelle est la perte de 12 km de G.652.D à 1550 nm (valeur typique 0,22 dB/km) ?', '12 × 0,22 = 2,64 dB.'], ['Pourquoi teste-t-on les courbures à 1625 nm ?', 'Les grandes longueurs d\'onde sont les plus sensibles aux courbures : un défaut invisible à 1310 nm apparaît nettement à 1625 nm.']])}
${tp('mode Pannes : « Écrasement / courbure » ; comparez la mesure à 1310 et à 1550 nm avec l\'OTDR.')}
` },

    { id: 'cours-dispersion', group: G2, cours: true, title: '2.4 La dispersion', html: `
<h3>${deb} Les impulsions s'étalent</h3>
<p>Un signal numérique est une suite d'impulsions de lumière. En se propageant, chaque impulsion s'<b>élargit</b> : c'est la <b>dispersion</b>. Si elle s'étale trop, elle déborde sur sa voisine et le récepteur fait des erreurs, même si la puissance reçue est suffisante.</p>
<div class="tip">Une liaison peut donc être limitée par <b>l'atténuation</b> (pas assez de lumière) <b>ou par la dispersion</b> (lumière suffisante, mais signal brouillé). Le bilan de puissance ne dit pas tout.</div>
<h3>${int} Trois types de dispersion</h3>
<table class="doc-table"><tr><th>Type</th><th>Cause</th><th>Concerne</th></tr>
<tr><td>Modale</td><td>les modes ont des trajets de longueurs différentes</td><td>multimode uniquement</td></tr>
<tr><td>Chromatique</td><td>la vitesse dépend de la longueur d'onde ; une source n'est jamais parfaitement monochromatique</td><td>monomode, surtout à 1550 nm et au-delà de 10 Gbit/s</td></tr>
<tr><td>Modale de polarisation (PMD)</td><td>les deux polarisations ne vont pas exactement à la même vitesse</td><td>très hauts débits, longues distances</td></tr></table>
<h3>${int} La dispersion chromatique</h3>
<p class="formula">Δt (ps) = D (ps/(nm·km)) × L (km) × Δλ (nm)</p>
<p>Pour une G.652 : D ≈ 0 vers 1310 nm, et D ≈ <b>17 ps/(nm·km)</b> à 1550 nm.</p>
${ex('dispersion accumulée', `<p>80 km de G.652 à 1550 nm : dispersion cumulée = 17 × 80 = <b>1360 ps/nm</b>. Un émetteur 10 Gbit/s classique (modulation NRZ) tolère de l'ordre de 1000 ps/nm : la liaison est limitée vers 60 km par la dispersion, alors que le budget de puissance permettrait d'aller plus loin. Solutions : travailler à 1310 nm, compenser la dispersion, ou utiliser une transmission cohérente.</p>`)}
<h3>${exp} Pour l'ingénieur</h3>
<ul><li>La <b>PMD</b> croît comme la racine carrée de la longueur : Δt ≈ PMD (ps/√km) × √L. Les fibres récentes ont un coefficient de liaison ≤ 0,2 ps/√km (UIT-T G.652.D), contre plusieurs ps/√km pour d'anciennes fibres : c'est souvent la PMD qui empêche de passer d'anciennes fibres à 40 ou 100 Gbit/s.</li>
<li>En multimode, la dispersion modale se traduit par une <b>bande passante modale</b> (MHz·km) : elle explique les portées par débit de l'OM3 et de l'OM4.</li>
<li>Les systèmes <b>cohérents</b> (100 Gbit/s et plus) compensent numériquement la dispersion chromatique dans le récepteur.</li></ul>
${retenir(['La dispersion étale les impulsions et limite le débit × distance.', 'Monomode à 1550 nm : D ≈ 17 ps/(nm·km) ; quasi nulle à 1310 nm.', 'Une liaison peut être limitée par la dispersion alors que le bilan de puissance est bon.'])}
<p>Pour calculer une pénalité, un taux d'erreur et une portée, voir le chapitre <a href="#" data-doc-link="cours-signal">2.7 Qualité du signal</a>.</p>
${test([['Pourquoi le GPON transporte-t-il le sens montant à 1310 nm ?', 'Les lasers des ONT sont peu coûteux (spectre assez large) : à 1310 nm, la dispersion chromatique est quasi nulle, donc sans effet.'], ['Calculez la dispersion cumulée de 40 km de G.652 à 1550 nm.', '17 × 40 = 680 ps/nm.']])}
` },

    { id: 'cours-connectique', group: G2, cours: true, title: '2.5 Câbles, connecteurs et épissures', html: `
<h3>${deb} Les câbles</h3>
<table class="doc-table"><tr><th>Câble</th><th>Usage</th></tr>
<tr><td>Câble de transport à tubes (2 à plusieurs centaines de fibres)</td><td>conduites souterraines, aérien : NRO → SRO → PBO</td></tr>
<tr><td>Câble à micromodules</td><td>immeuble, colonne montante (piquage facile)</td></tr>
<tr><td>Câble de branchement (drop)</td><td>PBO → PTO de l'abonné, aérien ou façade</td></tr>
<tr><td>Câble intérieur LSZH</td><td>dans les bâtiments : faible fumée, sans halogène en cas d'incendie</td></tr>
<tr><td>Jarretière (patch cord)</td><td>brassage court dans une baie, raccordement d'un équipement</td></tr></table>
<h3>${deb} Identifier les fibres : le code couleur</h3>
<p>Dans un tube ou un module, chaque fibre a une couleur. Le code le plus répandu (TIA-598) :</p>
<p class="formula">1 bleu · 2 orange · 3 vert · 4 marron · 5 gris · 6 blanc · 7 rouge · 8 noir · 9 jaune · 10 violet · 11 rose · 12 aqua</p>
<p class="small">Certains opérateurs ou pays utilisent un autre ordre : respectez toujours le code du cahier des charges du chantier.</p>
<h3>${int} Les connecteurs</h3>
<table class="doc-table"><tr><th>Connecteur</th><th>Format</th><th>Usage</th></tr>
<tr><td>SC</td><td>carré, à enclenchement (férule 2,5 mm)</td><td>FTTH (PTO, ODF, ONT)</td></tr>
<tr><td>LC</td><td>petit format (férule 1,25 mm)</td><td>modules SFP, datacenter, haute densité</td></tr>
<tr><td>MPO / MTP</td><td>12 ou 24 fibres dans un seul connecteur</td><td>datacenter, liaisons 40/100G</td></tr>
<tr><td>FC</td><td>vissé</td><td>instruments de mesure, anciens équipements</td></tr></table>
<p><b>Polissage</b> : <b>UPC</b> (plat, bleu) ou <b>APC</b> (incliné à 8°, vert). L'APC renvoie beaucoup moins de lumière vers l'émetteur (réflectance typique ≤ −60 dB contre ≤ −50 dB en UPC) : il est obligatoire en FTTH, notamment avec la vidéo à 1550 nm. <b>On ne raccorde jamais un APC avec un UPC.</b></p>
<h3>${int} Épissures</h3>
<table class="doc-table"><tr><th>Épissure</th><th>Principe</th><th>Perte typique</th></tr>
<tr><td>Fusion</td><td>les deux fibres sont soudées par un arc électrique après alignement automatique</td><td>0,02 à 0,1 dB (0,05 dB dans OptiSim)</td></tr>
<tr><td>Mécanique</td><td>les fibres sont alignées et maintenues dans un gel adaptateur d'indice</td><td>0,1 à 0,5 dB (0,2 dB dans OptiSim)</td></tr></table>
<p>Étapes d'une épissure par fusion : dénuder, nettoyer à l'alcool, <b>cliver</b> (couper à 90°), placer dans la soudeuse, souder, protéger avec un manchon thermorétractable, ranger dans la cassette.</p>
${ex('budget de raccordement d\'une liaison', `<p>Une liaison NRO → abonné comprend typiquement 4 connecteurs (ODF, SRO, PTO, ONT) et 6 épissures. Pertes : 3 connecteurs comptés × 0,5 = 1,5 dB (la jarretière de l\'ONT est comptée dans la PTO) + 6 × 0,05 = 0,3 dB, soit <b>1,8 dB</b>, sans compter le coupleur et la fibre.</p>`)}
<h3>${exp} Qualité et contrôle</h3>
<ul><li><b>Inspection des connecteurs</b> : la norme CEI 61300-3-35 définit les zones de la férule et les critères d'acceptation (rayures, défauts). Une poussière sur le cœur peut ajouter plusieurs dB et endommager la férule à l'accouplement. Règle d'or : <b>inspecter, nettoyer, inspecter, puis connecter</b>.</li>
<li><b>Performances des connecteurs</b> : CEI 61753 / 61755 (grades de perte d'insertion et de réflectance).</li>
<li>L'estimation de perte d'une soudeuse n'est qu'une estimation : seule une mesure (OTDR bidirectionnel) fait foi en recette.</li></ul>
${retenir(['SC en FTTH, LC sur les SFP, MPO en datacenter.', 'APC (vert) et UPC (bleu) ne se raccordent jamais ensemble.', 'Épissure fusion ≈ 0,05 dB ; connecteur ≈ 0,5 dB (valeur de calcul).', 'Inspecter et nettoyer avant de connecter.'])}
${test([['Que se passe-t-il si l\'on raccorde une jarretière SC/UPC sur une PTO SC/APC ?', 'Le contact est mauvais (les férules ne sont pas polies pareil) : forte perte (plusieurs dB) et risque d\'endommager les férules. OptiSim ajoute 3 dB et un avertissement.'], ['Quelle est la couleur de la 7ᵉ fibre d\'un tube (code TIA-598) ?', 'Rouge.']])}
${tp('TP 4 : remplacez une jarretière SC/APC par une SC/UPC ; TP 14 : cassettes MPO faible perte et standard.')}
` },

    { id: 'cours-mesures', group: G2, cours: true, title: '2.6 Mesurer une liaison : photomètre, OTDR, VFL', html: `
<h3>${deb} Trois instruments</h3>
<table class="doc-table"><tr><th>Instrument</th><th>Ce qu'il mesure</th><th>Quand l'utiliser</th></tr>
<tr><td>Photomètre (wattmètre) + source</td><td>la puissance reçue (dBm) ou la perte totale (dB)</td><td>recette, mise en service, vérification rapide</td></tr>
<tr><td>Réflectomètre (OTDR)</td><td>une courbe de la liaison : position et perte de chaque événement</td><td>localiser un défaut, recette détaillée</td></tr>
<tr><td>Stylo optique (VFL)</td><td>une lumière rouge visible injectée dans la fibre</td><td>repérer une fibre, une cassure ou une courbure sur quelques km</td></tr></table>
<h3>${int} Le photomètre</h3>
<p>Deux usages : mesurer la <b>puissance</b> d'un signal en service (ex. à l'ONT, en dBm), ou mesurer la <b>perte</b> d'une liaison avec une source étalonnée (méthode « source + photomètre », CEI 61280-4-1 / 4-2), après avoir fait la référence.</p>
<h3>${int} L'OTDR</h3>
<p>L'OTDR envoie de courtes impulsions et écoute la lumière renvoyée : la <b>rétrodiffusion</b> (diffusion Rayleigh vers l'arrière) dessine une pente, et les <b>réflexions</b> (connecteurs, fin de fibre) dessinent des pics. Il calcule la distance d'un événement à partir du temps aller-retour :</p>
<p class="formula">d = (c × t) / (2 × n)</p>
${ex('localiser une coupure', `<p>L'OTDR reçoit une forte réflexion 20 µs après l'impulsion ; n = 1,468. d = (3 × 10⁸ × 20 × 10⁻⁶) / (2 × 1,468) ≈ <b>2 044 m</b>. La coupure est à environ 2 km du point de mesure (moins la bobine amorce si elle est incluse dans la distance affichée).</p>`)}
<table class="doc-table"><tr><th>Événement</th><th>Aspect sur la courbe</th></tr>
<tr><td>Connecteur</td><td>pic de réflexion + marche (perte)</td></tr>
<tr><td>Épissure par fusion</td><td>petite marche, sans pic</td></tr>
<tr><td>Coupleur</td><td>grande marche (10 à 20 dB)</td></tr>
<tr><td>Courbure</td><td>marche plus grande à 1550 qu'à 1310 nm</td></tr>
<tr><td>Fin de fibre ou coupure</td><td>pic (ou non) puis chute dans le bruit</td></tr></table>
<h3>${exp} Bonnes pratiques de mesure OTDR</h3>
<ul><li><b>Bobine amorce</b> (et bobine de fin) : quelques centaines de mètres de fibre pour sortir de la <b>zone morte</b> de l'instrument et voir le premier connecteur.</li>
<li><b>Largeur d'impulsion</b> : courte = bonne résolution mais faible portée ; longue = grande portée mais zones mortes plus longues.</li>
<li><b>Mesure bidirectionnelle</b> : la perte vraie d'une épissure est la moyenne des deux sens (CEI 61746 pour l'étalonnage des OTDR, recommandations de la série L de l'UIT-T pour la maintenance).</li>
<li>À travers un <b>coupleur</b> de PON, un OTDR tiré depuis le NRO voit la somme des branches : on mesure plutôt depuis l'abonné, ou avec un OTDR spécialisé PON.</li></ul>
${retenir(['Photomètre : puissance ou perte totale ; OTDR : où et combien ; VFL : voir le défaut.', 'd = c × t / (2n).', 'Bobine amorce et mesure bidirectionnelle pour une recette fiable.'])}
${test([['Pourquoi utilise-t-on une bobine amorce ?', 'Pour sortir de la zone morte de l\'OTDR : sans elle, le premier connecteur de la liaison serait invisible.'], ['Une épissure affiche +0,10 dB dans un sens et −0,02 dB (gain) dans l\'autre. Quelle est sa vraie perte ?', '(0,10 + (−0,02)) / 2 = 0,04 dB.']])}
${tp('mode « Mesure / Test » : photomètre, OTDR (aller et retour) et VFL ; TP 5 (dépannage) et exemple « Recette ».')}
` },

    { id: 'cours-signal', group: G2, cours: true, title: '2.7 Qualité du signal : portée, diagramme de l\'œil et taux d\'erreur', html: `
<h3>${deb} Des bits, et parfois des erreurs</h3>
<p>Une liaison optique transporte des <b>bits</b> : de la lumière pour un « 1 », très peu de lumière pour un « 0 ». Le récepteur compare chaque bit à un <b>seuil</b>. Si le bruit ou l'étalement des impulsions fait passer un bit du mauvais côté du seuil, il se trompe : c'est une <b>erreur binaire</b>.</p>
<p>Le <b>taux d'erreur binaire</b> (BER, <i>Bit Error Ratio</i>) est le nombre de bits faux divisé par le nombre de bits transmis. Les normes exigent un BER très faible : <b>10⁻¹⁰</b> en GPON (UIT-T G.984.2), <b>10⁻¹²</b> en Ethernet (IEEE 802.3).</p>
<div class="tip">BER = 10⁻¹² : une erreur pour mille milliards de bits. À 10 Gbit/s, cela fait environ <b>une erreur toutes les 100 secondes</b>.</div>
<h3>${deb} Le diagramme de l'œil</h3>
<p>On superpose à l'écran toutes les impulsions reçues, sur deux durées de bit : la figure ressemble à un œil. <b>Œil ouvert</b> : les « 1 » et les « 0 » sont bien séparés, le récepteur ne se trompe pas. <b>Œil fermé</b> : les niveaux se mélangent, la liaison est inexploitable.</p>
<table class="doc-table"><tr><th>Ce que l'on voit</th><th>Cause probable</th></tr>
<tr><td>Traits épais et flous, œil qui se referme en hauteur</td><td><b>bruit</b> : pas assez de puissance reçue</td></tr>
<tr><td>Plusieurs niveaux intermédiaires, transitions très lentes</td><td><b>interférence entre symboles</b> : les impulsions s'étalent trop (dispersion)</td></tr></table>
<h3>${int} Trois limites de portée</h3>
<p>La longueur d'une liaison est limitée par la plus sévère de ces trois contraintes :</p>
<table class="doc-table"><tr><th>Limite</th><th>Question posée</th><th>Ce qui la fixe</th></tr>
<tr><td><b>Puissance</b></td><td>Reste-t-il assez de lumière ?</td><td>bilan optique, sensibilité du récepteur, classe GPON</td></tr>
<tr><td><b>Dispersion</b></td><td>Les impulsions restent-elles séparées ?</td><td>débit, largeur spectrale de la source, D(λ) de la fibre</td></tr>
<tr><td><b>Norme</b></td><td>Le module est-il spécifié pour cette distance ?</td><td>GPON 20 km (G.984.1), 1000BASE-LX10 et 10GBASE-LR 10 km, 10GBASE-ER 40 km, 10GBASE-SR 300 m (OM3) / 400 m (OM4)</td></tr></table>
<p>L'étalement des impulsions se calcule comme au chapitre 2.4, avec la largeur spectrale <b>RMS</b> σλ de la source :</p>
<p class="formula">σ (ps) = |D| (ps/(nm·km)) × L (km) × σλ (nm)</p>
<p>Tant que <b>4 × B × σ</b> reste nettement inférieur à 1 (B : débit), la dispersion ne coûte presque rien. Quand ce produit approche 1, l'œil se ferme.</p>
${ex('liaison de collecte de 25 km (TP 18)', `<p>Fibre G.652 à 1550 nm, D = 17,35 ps/(nm·km). Laser DFB modulé directement : σλ ≈ 0,16 nm, donc σ ≈ 17,35 × 25 × 0,16 ≈ <b>69,4 ps</b>.</p>
<table class="doc-table"><tr><th>Débit</th><th>Durée d'un bit</th><th>4 B σ</th><th>Résultat</th></tr>
<tr><td>1,25 Gbit/s</td><td>800 ps</td><td>0,35</td><td>pénalité <b>0,28 dB</b> : œil ouvert</td></tr>
<tr><td>10,3 Gbit/s</td><td>97 ps</td><td>2,88</td><td><b>œil fermé</b> : liaison inexploitable</td></tr></table>
<p>À 10 Gbit/s, il faut un laser à raie fine suivi d'un <b>modulateur externe</b> : la pénalité tombe à <b>0,18 dB</b>, et la portée est fixée par la norme 10GBASE-ER (<b>40 km</b>). Le bilan de puissance, lui, permettrait plus de 100 km.</p>`)}
<h3>${exp} Facteur Q et taux d'erreur</h3>
<p>Le récepteur voit deux niveaux moyens I₁ et I₀, chacun entaché d'un bruit d'écart-type σ₁ et σ₀. Le <b>facteur Q</b> mesure leur séparation :</p>
<p class="formula">Q = (I₁ − I₀) / (σ₁ + σ₀) ; BER = ½ erfc(Q / √2)</p>
<table class="doc-table"><tr><th>BER</th><th>10⁻³</th><th>10⁻⁴</th><th>10⁻⁹</th><th>10⁻¹⁰</th><th>10⁻¹²</th><th>10⁻¹⁵</th></tr>
<tr><td>Q</td><td>3,09</td><td>3,72</td><td>6,00</td><td>6,36</td><td>7,03</td><td>7,94</td></tr>
<tr><td>20 log₁₀ Q (dB)</td><td>9,8</td><td>11,4</td><td>15,6</td><td>16,1</td><td>16,9</td><td>18,0</td></tr></table>
<ul><li><b>Récepteur PIN limité par le bruit thermique</b> : le bruit ne dépend pas du signal, donc Q est proportionnel à la puissance reçue. 3 dB de moins divisent Q par 2 : de 10⁻¹² (Q = 7,03), on passe à environ <b>2 × 10⁻⁴</b>. Le BER s'effondre brutalement autour de la sensibilité : c'est pourquoi on raisonne en <b>marge (dB)</b>.</li>
<li><b>Pénalité de dispersion</b> (impulsion gaussienne, G. P. Agrawal, <i>Fiber-Optic Communication Systems</i>, § 5.4.4) : δ = −5 log₁₀[1 − (4 B σ)²]. On l'ajoute au bilan comme une perte : la portée « dispersion » d'OptiSim est la longueur pour laquelle δ = 1 dB.</li>
<li><b>Largeur du spectre du signal</b> : même un laser parfait a un spectre de largeur proportionnelle au débit (≈ λ² B / c). D'où la tolérance usuelle d'un signal NRZ sans chirp : environ 1 000 ps/nm à 10 Gbit/s, 16 fois plus à 2,5 Gbit/s (elle varie en 1/B²).</li>
<li><b>Taux d'extinction</b> r = P₁ / P₀ : un « 0 » trop lumineux coûte δ = 10 log₁₀[(r + 1)/(r − 1)] ; la sensibilité est spécifiée pour un taux donné (10 dB en GPON descendant). À 6 dB au lieu de 10 dB, on perd 1,36 dB.</li>
<li><b>Correction d'erreurs (FEC)</b> : un code correcteur (Reed-Solomon RS(255,239) de G.975 en option en GPON, RS(248,216) en XGS-PON) ramène un BER brut de l'ordre de 10⁻⁴ à moins de 10⁻¹² en sortie, au prix de quelques pourcents de débit.</li></ul>
<p class="small">L'onglet « Signal » d'OptiSim applique ce modèle avec des valeurs typiques : impulsions gaussiennes, récepteur PIN, bruit thermique seul. Il ne modélise ni le chirp en détail, ni les photodiodes à avalanche (APD), ni le bruit des amplificateurs optiques : c'est un outil pour comprendre, pas un logiciel de conception.</p>
${retenir(['Une liaison est limitée par la puissance, par la dispersion ou par la norme : la plus sévère décide.', 'Étalement σ = |D| × L × σλ ; l\'œil se ferme quand 4 B σ approche 1.', 'Multiplier le débit par 8 divise la portée en dispersion par 8 environ (à source donnée).', 'BER = ½ erfc(Q/√2) : Q = 6,36 pour 10⁻¹⁰, 7,03 pour 10⁻¹² ; le BER chute brutalement près de la sensibilité.'])}
${test([['Une liaison reçoit 20 dB de plus que la sensibilité, mais son œil est fermé. Que se passe-t-il ?', 'La puissance n\'est pas en cause : c\'est la dispersion. Les impulsions s\'étalent au point de se chevaucher (interférence entre symboles). Il faut une source plus fine (modulateur externe), une autre longueur d\'onde (1310 nm), ou un débit plus faible.'], ['Pourquoi un module 10GBASE-LR (1310 nm) ne convient-il pas pour 25 km, alors que la dispersion y est quasi nulle ?', 'La norme IEEE 802.3ae ne le spécifie que jusqu\'à 10 km. À 25 km, il faut un 10GBASE-ER à 1550 nm (40 km).'], ['Calculez 4 B σ pour 10 km de G.652 à 1550 nm, une source σλ = 0,16 nm et 2,5 Gbit/s.', 'σ = 17,35 × 10 × 0,16 ≈ 27,8 ps ; 4 × 2,5 × 0,0278 ≈ 0,28 : pénalité faible (≈ 0,17 dB).']])}
${tp('onglet « Signal » de l\'inspecteur (sélectionnez un récepteur) ; TP 18 (portée d\'une liaison de collecte de 25 km) et ses fiches imprimables : <a href="tp-complementaires-imprimables.html#tp-18" target="_blank" rel="noopener">livret des TP complémentaires</a>. Revoir aussi le chapitre <a href="#" data-doc-link="cours-dispersion">2.4 La dispersion</a>.')}
` },

    /* ================================ PARTIE 3 ================================ */
    { id: 'cours-fttx', group: G3, cours: true, title: '3.1 Réseaux d\'accès et architectures FTTx', html: `
<h3>${deb} Le réseau d'accès</h3>
<p>Le <b>réseau d'accès</b> relie l'abonné au réseau de l'opérateur. Historiquement en cuivre (paire téléphonique, câble coaxial), il passe à la fibre : <b>FTTx</b> signifie « Fiber To The x », la fibre jusqu'à un point x.</p>
<table class="doc-table"><tr><th>Sigle</th><th>La fibre va jusqu'à…</th><th>Puis</th></tr>
<tr><td>FTTN / FTTC</td><td>une armoire de rue (Node, Curb)</td><td>cuivre (VDSL2) sur quelques centaines de mètres</td></tr>
<tr><td>FTTB</td><td>le pied de l'immeuble (Building)</td><td>cuivre ou Ethernet dans l'immeuble</td></tr>
<tr><td><b>FTTH</b></td><td>le logement (Home)</td><td>rien : fibre de bout en bout</td></tr>
<tr><td>FTTO</td><td>l'entreprise (Office), fibre dédiée</td><td>réseau local de l'entreprise</td></tr>
<tr><td>FTTA</td><td>l'antenne d'un site mobile</td><td>radio</td></tr>
<tr><td>FTTR</td><td>chaque pièce du logement (Room)</td><td>Wi-Fi par pièce</td></tr></table>
${ex('pourquoi la fibre ?', `<p>Sur la paire de cuivre, le VDSL2 atteint environ 100 Mbit/s à quelques centaines de mètres, et le débit chute avec la distance. Sur la fibre, un abonné GPON reçoit jusqu'à 1 Gbit/s à 20 km, et la même fibre passera au 10 Gbit/s (XGS-PON) en changeant seulement les équipements actifs.</p>`)}
<h3>${int} Comparer les architectures</h3>
<table class="doc-table"><tr><th>Critère</th><th>FTTC</th><th>FTTH</th><th>FTTO</th></tr>
<tr><td>Débit</td><td>limité par le cuivre</td><td>1 à 10 Gbit/s partagés</td><td>dédié, garanti</td></tr>
<tr><td>Coût par abonné</td><td>faible</td><td>moyen</td><td>élevé</td></tr>
<tr><td>Énergie dans la rue</td><td>armoire active alimentée</td><td>réseau passif</td><td>passif ou actif</td></tr>
<tr><td>Pérennité</td><td>faible</td><td>très bonne</td><td>très bonne</td></tr></table>
<h3>${exp} Enjeux d'un déploiement</h3>
<p>Le choix d'architecture dépend de la densité, du génie civil disponible (conduites, poteaux), du modèle économique (réseau d'un opérateur ou réseau mutualisé ouvert à plusieurs opérateurs), et du cadre réglementaire fixé par le régulateur du pays (en France, l'ARCEP ; au Burkina Faso, l'ARCEP Burkina Faso). Les règles de mutualisation, de point de mutualisation et d'accès aux infrastructures sont propres à chaque pays : un bureau d'études doit appliquer celles du territoire concerné.</p>
${retenir(['FTTx : la fibre jusqu\'à un point (armoire, immeuble, logement, entreprise, antenne, pièce).', 'Le FTTH supprime le cuivre et prépare les montées en débit.', 'Les règles de déploiement dépendent du régulateur du pays.'])}
${test([['Quelle différence entre FTTB et FTTH ?', 'En FTTB, la fibre s\'arrête au pied de l\'immeuble (puis cuivre ou Ethernet) ; en FTTH, elle va jusque dans le logement.'], ['Pourquoi dit-on que le FTTH est « pérenne » ?', 'La fibre posée supporte les technologies futures : on augmente le débit en changeant les équipements actifs, sans refaire le réseau.']])}
${tp('exemple FTTB, TP 2 et 3 (FTTH), TP 4 (FTTO), TP 13 (FTTA et armoire de rue).')}
` },

    { id: 'cours-ftth', group: G3, cours: true, title: '3.2 L\'architecture d\'un réseau FTTH', html: `
<h3>${deb} Du central à la prise de l'abonné</h3>
<p class="formula">NRO → (transport) → SRO / PM → (distribution) → PBO → (branchement) → PTO → ONT</p>
<table class="doc-table"><tr><th>Élément</th><th>Rôle</th></tr>
<tr><td><b>NRO</b> (nœud de raccordement optique)</td><td>local de l'opérateur : OLT, ODF, routeurs ; point de départ des fibres</td></tr>
<tr><td><b>SRO</b> ou point de mutualisation (PM)</td><td>armoire de rue : brassage et coupleurs, souvent point de partage entre opérateurs</td></tr>
<tr><td><b>PBO</b> (point de branchement optique)</td><td>boîtier sur poteau, en façade, en chambre ou sur le palier : départ des câbles vers les logements</td></tr>
<tr><td><b>PTO</b> (prise terminale optique)</td><td>prise murale dans le logement</td></tr>
<tr><td><b>ONT</b> / box</td><td>convertit le signal optique en Ethernet / Wi-Fi</td></tr></table>
<h3>${deb} Dans un immeuble</h3>
<p class="formula">câble opérateur → PMI (pied d'immeuble) → colonne montante → PBO d'étage → câble LSZH → PTO</p>
<p>La colonne montante passe dans la <b>gaine technique</b> ; à chaque étage (ou tous les deux étages), un PBO permet de « piquer » les fibres vers les logements du palier.</p>
${ex('dimensionner une colonne montante', `<p>Immeuble R+5, 4 logements par étage, 1 fibre par logement + 20 % de réserve : 24 logements × 1,2 ≈ 29 fibres → on pose un câble de colonne de <b>36 fibres</b> (capacité commerciale supérieure). Longueur de colonne du PMI au 5ᵉ étage : 5 × 3 m = 15 m (plus les lovages).</p>`)}
<h3>${int} Les segments du réseau</h3>
<ul><li><b>Transport</b> (NRO → SRO) : câbles de forte capacité (144 à 720 fibres et plus), en conduite.</li>
<li><b>Distribution</b> (SRO → PBO) : câbles de capacité moyenne, aérien ou souterrain.</li>
<li><b>Branchement</b> (PBO → PTO) : câble drop ou intérieur, posé au moment de l'abonnement (« raccordement final »).</li></ul>
<h3>${exp} Ingénierie de capacité</h3>
<p>Un bureau d'études dimensionne chaque segment avec des <b>taux de réserve</b>, la <b>capacité des boîtiers</b> (cassettes, nombre d'épissures), les <b>longueurs maximales</b> (bilan et règles d'opérateur) et la <b>localisation des coupleurs</b> (au SRO, au PBO, ou en cascade). Les livrables : synoptique, plan de boîtes, plan d'épissurage, dossier de recette. Les règles exactes (taille minimale d'un PM, distance maximale PBO – logement, etc.) dépendent de l'opérateur et du régulateur.</p>
${retenir(['NRO → SRO → PBO → PTO → ONT.', 'Immeuble : PMI, colonne montante, PBO d\'étage.', 'Transport, distribution, branchement : trois segments, trois types de câbles.'])}
${test([['Où se trouve en général le coupleur d\'un réseau FTTH ?', 'Au SRO / PM (coupleur centralisé), parfois au PBO ou en deux étages (cascade).'], ['Combien de fibres prévoir pour une colonne de 18 logements avec 20 % de réserve ?', '18 × 1,2 = 21,6 → câble de 24 fibres.']])}
${tp('TP 2 (villa via PBO extérieur), TP 3 (immeuble : PMI, colonne, PBO d\'étage), tutoriel « Bâtiments et immeubles ».')}
` },

    { id: 'cours-pon', group: G3, cours: true, title: '3.3 Point à point ou PON', html: `
<h3>${deb} Deux façons de desservir les abonnés</h3>
<table class="doc-table"><tr><th></th><th>Point à point (P2P)</th><th>PON (réseau optique passif)</th></tr>
<tr><td>Principe</td><td>une fibre et un port actif par abonné</td><td>une fibre partagée par plusieurs abonnés grâce à un coupleur passif</td></tr>
<tr><td>Débit</td><td>dédié</td><td>partagé entre les abonnés d'un port</td></tr>
<tr><td>Fibres au central</td><td>beaucoup</td><td>peu</td></tr>
<tr><td>Exemples</td><td>Active Ethernet (AON), FTTO, fronthaul mobile</td><td>GPON, XGS-PON, EPON</td></tr></table>
<h3>${int} Le coupleur</h3>
<p>Un coupleur 1:N divise la puissance vers N sorties. Sa perte idéale vaut 10 × log₁₀(N) ; la perte réelle est un peu plus élevée.</p>
<table class="doc-table"><tr><th>Coupleur</th><th>Perte idéale</th><th>Perte typique (OptiSim)</th></tr>
<tr><td>1:2</td><td>3,0 dB</td><td>3,5 dB</td></tr><tr><td>1:4</td><td>6,0 dB</td><td>7,2 dB</td></tr><tr><td>1:8</td><td>9,0 dB</td><td>10,5 dB</td></tr>
<tr><td>1:16</td><td>12,0 dB</td><td>13,8 dB</td></tr><tr><td>1:32</td><td>15,1 dB</td><td>17,2 dB</td></tr><tr><td>1:64</td><td>18,1 dB</td><td>21,0 dB</td></tr></table>
${ex('débit partagé', `<p>Un port GPON offre 2 488 Mbit/s descendants. Avec 32 abonnés actifs en même temps : 2 488 / 32 ≈ <b>78 Mbit/s</b> chacun au minimum ; avec 64 : ≈ 39 Mbit/s. En pratique, tous les abonnés ne consomment pas en même temps, et chacun peut atteindre son débit maximal (1 Gbit/s) quand le port est peu chargé.</p>`)}
<h3>${int} Coupleur centralisé ou en cascade</h3>
<ul><li><b>Centralisé</b> : un coupleur 1:32 ou 1:64 au SRO. Simple à exploiter, souple pour les opérateurs.</li>
<li><b>En cascade</b> : par exemple 1:4 au SRO puis 1:8 au PBO. Économise les fibres de distribution. La perte totale est la somme : 7,2 + 10,5 = 17,7 dB (contre 17,2 dB pour un 1:32 unique).</li></ul>
<h3>${exp} Comment les abonnés partagent la fibre</h3>
<p>En GPON, le sens descendant est <b>diffusé</b> à toutes les ONT (chacune ne garde que ses trames, chiffrées en AES) ; le sens montant est en <b>accès multiple à répartition dans le temps</b> (TDMA) : l'OLT attribue à chaque ONT des intervalles d'émission (allocation dynamique de bande passante, DBA) et compense les distances différentes par la mesure du temps de propagation (« ranging »). Descendant et montant utilisent deux longueurs d'onde différentes sur la même fibre (multiplexage en longueur d'onde).</p>
${retenir(['P2P : une fibre par abonné, débit dédié. PON : une fibre partagée par un coupleur.', 'Perte d\'un coupleur ≈ 10 log N + pertes d\'excès.', 'GPON : descendant diffusé et chiffré, montant en TDMA.'])}
${test([['Quelle est la perte d\'un coupleur 1:16 idéal ?', '10 log 16 ≈ 12,0 dB.'], ['Pourquoi le fronthaul d\'un site mobile n\'utilise-t-il pas de PON ?', 'Il exige un débit garanti et une très faible latence par secteur : chaque tête radio a sa fibre dédiée (point à point).']])}
${tp('TP 11 (Active Ethernet, point à point) et TP 10 (GPON) ; comparez la perte d\'un coupleur 1:32 et d\'une cascade 1:4 + 1:8.')}
` },

    { id: 'cours-ingenierie', group: G3, cours: true, title: '3.4 Ingénierie : bilan optique et classes', html: `
<h3>${deb} La méthode du bilan</h3>
<ol><li>Dessiner le chemin optique de l'émetteur au récepteur.</li>
<li>Lister chaque perte : fibre (atténuation × longueur), épissures, connecteurs, coupleurs.</li>
<li>Additionner les pertes (en dB).</li>
<li>Calculer : P reçue = P émise − Σ pertes, puis la marge = P reçue − sensibilité.</li>
<li>Conclure : la marge doit être positive et suffisante (OptiSim recommande au moins 3 dB).</li></ol>
${ex('bilan complet (TP 2, valeurs typiques, 1490 nm)', `<table class="doc-table"><tr><th>Élément</th><th>Calcul</th><th>Perte (dB)</th></tr>
<tr><td>ODF NRO</td><td>1 connecteur</td><td>0,50</td></tr>
<tr><td>Câble de transport</td><td>3 km × 0,25 + 2 épissures × 0,05</td><td>0,85</td></tr>
<tr><td>SRO</td><td>brassage 0,5 + coupleur 1:32 17,2</td><td>17,70</td></tr>
<tr><td>Câble de distribution</td><td>0,8 km × 0,25 + 2 × 0,05</td><td>0,30</td></tr>
<tr><td>Drop et gaine</td><td>60 m × 0,25 + 2 × 0,05</td><td>0,12</td></tr>
<tr><td>PTO</td><td>1 connecteur</td><td>0,50</td></tr>
<tr><th colspan="2">Total</th><th>19,97</th></tr></table>
<p>P reçue = 4 − 19,97 = <b>−15,97 dBm</b> ; marge = −15,97 − (−27) = <b>11,03 dB</b> : liaison correcte.</p>`)}
<h3>${int} Les classes optiques GPON (UIT-T G.984.2)</h3>
<p>La norme définit des <b>classes</b> : l'affaiblissement du réseau passif, de l'OLT à l'ONT, doit rester <b>entre un minimum et un maximum</b>.</p>
<table class="doc-table"><tr><th>Classe</th><th>Affaiblissement du réseau passif</th><th>ONT : sensibilité / saturation</th></tr>
<tr><td>B+</td><td>13 à 28 dB</td><td>−27 / −8 dBm</td></tr>
<tr><td>C+</td><td>17 à 32 dB</td><td>−30 / −12 dBm</td></tr></table>
<p>Le <b>maximum</b> garantit que le signal arrive ; le <b>minimum</b> évite la saturation des récepteurs proches de l'OLT. Avec 12,72 dB de pertes, un réseau est <b>sous le minimum</b> de la classe B+ : on ajoute un atténuateur.</p>
<h3>${int} Calculer une longueur maximale</h3>
${ex('portée maximale en classe B+', `<p>Pertes hors fibre : ODF 0,5 + SRO 0,5 + coupleur 1:32 17,2 + PTO 0,5 + 6 épissures 0,3 = 19,0 dB. Il reste 28 − 19,0 = 9,0 dB pour la fibre. Au pire cas en montant (1310 nm, 0,40 dB/km) : 9,0 / 0,40 = <b>22,5 km</b> ; avec la valeur typique 0,35 dB/km : 25,7 km. La norme limite par ailleurs la portée logique du GPON (20 km d'écart entre ONT d'un même port).</p>`)}
<h3>${exp} Dimensionner comme un bureau d'études</h3>
<ul><li><b>Pire cas</b> : maxima des normes (fibre 0,40 dB/km à 1310 nm, connecteurs et coupleurs au maximum), puissance minimale garantie de l'émetteur, sensibilité au pire cas.</li>
<li><b>Les deux sens</b> : en GPON, le sens montant (1310 nm) perd plus que le descendant (1490 nm) ; la conformité de classe se vérifie au pire cas de la plage de longueurs d'onde.</li>
<li><b>Pénalité de trajet optique</b> (prévue par G.984.2) et <b>marge d'exploitation</b> (vieillissement, réparations futures : souvent quelques dB selon l'opérateur).</li>
<li><b>Règles d'opérateur</b> : longueurs maximales, nombre de raccordements, coupleurs autorisés.</li></ul>
<p class="small">OptiSim calcule aujourd'hui le sens descendant avec des valeurs typiques ; le sens montant et le mode « pire cas » sont prévus dans une prochaine version.</p>
${retenir(['Bilan : lister, additionner, comparer à la sensibilité ; marge ≥ 3 dB conseillée.', 'Classe B+ : 13 à 28 dB ; C+ : 17 à 32 dB (minimum ET maximum).', 'Un vrai dimensionnement se fait au pire cas, dans les deux sens.'])}
${test([['Un réseau B+ a 29,5 dB de pertes. Est-il conforme ?', 'Non : au-dessus du maximum de 28 dB. Il faut réduire les pertes (coupleur plus petit, moins de raccordements) ou passer en classe C+.'], ['Pourquoi la classe a-t-elle aussi un minimum ?', 'Pour qu\'une ONT proche de l\'OLT ne reçoive pas trop de lumière (saturation).']])}
${tp('onglet « Bilan optique » : budget, marge, jauge et conformité de classe ; changez la classe de l\'OLT (B+ / C+).')}
` },

    { id: 'cours-deploiement', group: G3, cours: true, title: '3.5 Déploiement, raccordement et recette', html: `
<h3>${deb} Les étapes d'un déploiement FTTH</h3>
<ol><li><b>Études</b> : relevés de terrain, choix des tracés, dimensionnement, plans.</li>
<li><b>Génie civil</b> : conduites et chambres, poteaux, façades ; réutilisation des infrastructures existantes quand c'est possible.</li>
<li><b>Tirage des câbles</b> : aiguillage, tirage ou soufflage en conduite, pose aérienne.</li>
<li><b>Raccordement</b> : épissures dans les boîtiers (BPE, PBO), brassage dans les armoires.</li>
<li><b>Recette</b> : mesures, contrôle de conformité, dossier des ouvrages exécutés.</li>
<li><b>Raccordement final</b> de l'abonné : drop, PTO, mise en service de l'ONT.</li></ol>
<h3>${int} Les métiers du chantier</h3>
<table class="doc-table"><tr><th>Métier</th><th>Activités</th></tr>
<tr><td>Technicien de déploiement</td><td>tirage, pose des boîtiers, préparation des câbles</td></tr>
<tr><td>Technicien raccordeur (soudeur)</td><td>épissures par fusion, cassettes, plans d'épissurage</td></tr>
<tr><td>Technicien mesure et recette</td><td>photomètre, OTDR bidirectionnel, rapports</td></tr>
<tr><td>Technicien raccordement d'abonnés</td><td>drop, PTO, ONT, mise en service, satisfaction du client</td></tr>
<tr><td>Dessinateur-projeteur / bureau d'études</td><td>études, plans, dimensionnement, dossiers</td></tr>
<tr><td>Chef d'équipe, conducteur de travaux</td><td>organisation, sécurité, qualité, relations avec l'opérateur</td></tr></table>
<h3>${int} La recette</h3>
<ul><li><b>Photométrie</b> : perte de bout en bout de chaque fibre, comparée au calcul.</li>
<li><b>OTDR bidirectionnel</b> : chaque épissure et chaque connecteur, comparés aux seuils de l'opérateur.</li>
<li><b>Contrôle visuel</b> : lovages, rayons de courbure, étiquetage, propreté des connecteurs.</li>
<li><b>Dossier</b> : rapports de mesure, plans à jour (« dossier des ouvrages exécutés »).</li></ul>
${ex('comparer mesure et calcul', `<p>Calcul théorique d'une fibre : 19,97 dB. Mesure : 19,40 dB. Écart −0,57 dB : la liaison est meilleure que prévu, ce qui est normal (les valeurs de calcul sont prudentes). Si la mesure donnait 22,5 dB (+2,5 dB), on chercherait le défaut à l'OTDR : connecteur sale, mauvaise épissure, courbure.</p>`)}
<h3>${exp} Qualité, sécurité et exploitation</h3>
<ul><li><b>Sécurité</b> : travail en hauteur (nacelles, échelles), en chambre (atmosphère, signalisation), sur voirie ; sécurité laser ; gestion des déchets de fibre (éclats de verre).</li>
<li><b>Qualité</b> : traçabilité des fibres (étiquetage, plans d'épissurage), respect des rayons de courbure, protection des épissures.</li>
<li><b>Exploitation</b> : supervision des PON (alarmes de LOS, puissances remontées par l'OMCI), surveillance des fibres (OTDR en ligne sur la bande U), interventions de maintenance.</li></ul>
${retenir(['Études, génie civil, tirage, raccordement, recette, raccordement final.', 'Recette = photométrie + OTDR bidirectionnel + contrôle visuel + dossier.', 'Comparer la mesure au calcul : un écart important révèle un défaut.'])}
${test([['Une fibre mesure 3 dB de plus que le calcul. Que faites-vous ?', 'Un OTDR (bidirectionnel) pour localiser l\'événement anormal, puis inspection et nettoyage des connecteurs, reprise de l\'épissure ou du cheminement.'], ['Pourquoi garder un dossier des ouvrages exécutés ?', 'Pour savoir où passe chaque fibre et intervenir vite en cas de panne ou d\'extension du réseau.']])}
${tp('exemple « Recette » (mode réaliste) : fiche de recette, OTDR aller-retour, rapport imprimable ; examens de dépannage.')}
` },

    /* ================================ PARTIE 4 ================================ */
    { id: 'cours-gpon', group: G4, cours: true, title: '4.1 Le GPON en détail', html: `
<h3>${deb} Le GPON en quelques chiffres</h3>
<table class="doc-table"><tr><th>Caractéristique</th><th>Valeur (UIT-T G.984)</th></tr>
<tr><td>Débit descendant / montant</td><td>2,488 / 1,244 Gbit/s, partagés par port PON</td></tr>
<tr><td>Longueurs d'onde</td><td>1490 nm descendant, 1310 nm montant (+ 1550 nm pour la vidéo, en option)</td></tr>
<tr><td>Taux de couplage</td><td>jusqu'à 1:64 en pratique (1:128 prévu par la norme)</td></tr>
<tr><td>Portée</td><td>20 km (portée logique jusqu'à 60 km, écart de 20 km entre ONT d'un même port)</td></tr>
<tr><td>Classes optiques</td><td>B+ (13 à 28 dB), C+ (17 à 32 dB)</td></tr></table>
<h3>${int} Les équipements et leur rôle</h3>
<ul><li><b>OLT</b> : au NRO ; gère les ports PON, autorise les ONT (numéro de série), attribue les profils de service.</li>
<li><b>ONT</b> : chez l'abonné ; identifiée par son numéro de série ; configurée à distance par l'OLT grâce à l'<b>OMCI</b> (UIT-T G.988).</li>
<li><b>Services</b> : transportés dans des <b>VLAN</b> (IEEE 802.1Q) entre l'OLT, le routeur de collecte et la box : Internet, TV (multicast), téléphonie (VoIP).</li></ul>
${ex('mise en service d\'un abonné', `<p>L'opérateur déclare le numéro de série de l'ONT sur l'OLT, lui attribue un profil (triple play), puis la box ouvre sa session (DHCP ou PPPoE) vers le routeur de collecte. Si l'ONT n'est pas déclarée, elle reçoit bien la lumière (voyant PON) mais n'est pas autorisée : aucun service.</p>`)}
<h3>${exp} Trames, sécurité, qualité de service</h3>
<ul><li>Encapsulation <b>GEM</b> (GPON Encapsulation Method) : les flux sont découpés en ports GEM, regroupés en conteneurs de trafic (<b>T-CONT</b>) pour le sens montant.</li>
<li><b>DBA</b> : l'OLT ajuste en continu les intervalles d'émission de chaque ONT selon la demande et la qualité de service du T-CONT.</li>
<li><b>Sécurité</b> : le descendant étant diffusé, il est chiffré (AES-128) ; l'authentification repose sur le numéro de série et, éventuellement, un mot de passe.</li>
<li><b>Coexistence</b> : grâce aux longueurs d'onde distinctes, GPON et XGS-PON peuvent partager la même fibre (chapitre 4.2).</li></ul>
${retenir(['GPON : 2,5 / 1,25 Gbit/s partagés, 1490 / 1310 nm, jusqu\'à 1:64.', 'L\'OLT autorise les ONT par leur numéro de série et les configure par l\'OMCI.', 'Les services circulent dans des VLAN jusqu\'au routeur de collecte.'])}
${test([['Une ONT a son voyant PON allumé mais aucun service. Cause probable ?', 'Elle reçoit la lumière mais n\'est pas autorisée sur l\'OLT (numéro de série non déclaré) ou son profil ne contient pas le service.'], ['Pourquoi le flux descendant du GPON est-il chiffré ?', 'Il est diffusé à toutes les ONT du port : sans chiffrement, une ONT pourrait lire le trafic des voisins.']])}
${tp('TP 10 (mise en service FTTH : autorisation, PPPoE, VLAN) et l\'onglet « Configuration ».')}
` },

    { id: 'cours-ngpon', group: G4, cours: true, title: '4.2 Les PON de nouvelle génération', html: `
<h3>${deb} Monter en débit sans refaire le réseau</h3>
<p>Les PON successifs réutilisent <b>la même fibre et les mêmes coupleurs</b> : on change les équipements actifs (OLT, ONT) et on ajoute, si besoin, un filtre de coexistence au NRO.</p>
<table class="doc-table"><tr><th>Technologie</th><th>Référence</th><th>Débits (↓ / ↑)</th><th>Longueurs d'onde (↓ / ↑)</th></tr>
<tr><td>GPON</td><td>UIT-T G.984</td><td>2,5 / 1,25 Gbit/s</td><td>1490 / 1310 nm</td></tr>
<tr><td>XG-PON</td><td>UIT-T G.987</td><td>10 / 2,5 Gbit/s</td><td>1577 / 1270 nm</td></tr>
<tr><td><b>XGS-PON</b></td><td>UIT-T G.9807.1</td><td>10 / 10 Gbit/s</td><td>1577 / 1270 nm</td></tr>
<tr><td>NG-PON2</td><td>UIT-T G.989</td><td>4 à 8 × 10 Gbit/s (plusieurs longueurs d'onde accordables)</td><td>bandes L / C</td></tr>
<tr><td>10G-EPON</td><td>IEEE 802.3av</td><td>10 / 10 ou 10 / 1 Gbit/s</td><td>1577 / 1270 nm</td></tr>
<tr><td>50G-PON</td><td>UIT-T G.9804</td><td>50 Gbit/s descendant</td><td>nouvelles longueurs d'onde, coexistence prévue</td></tr></table>
<h3>${int} La coexistence</h3>
<p>Comme GPON (1490 / 1310) et XGS-PON (1577 / 1270) n'utilisent pas les mêmes longueurs d'onde, on peut les faire fonctionner <b>en même temps sur la même fibre</b>. Au NRO, un filtre de coexistence (CEx) combine les deux OLT ; il ajoute une perte (≈ 1 dB) au bilan. Chaque abonné migre en changeant simplement son ONT.</p>
${ex('migrer un quartier', `<p>Un port GPON dessert 32 abonnés ; 5 veulent un abonnement 8 Gbit/s. On installe une carte XGS-PON et un filtre de coexistence au NRO, puis on remplace l'ONT de ces 5 abonnés. Les 27 autres restent en GPON, sans intervention chez eux. Il faut seulement vérifier que le bilan supporte le dB supplémentaire du filtre et les classes optiques du XGS-PON.</p>`)}
<h3>${exp} Ce qui change pour l'ingénieur</h3>
<ul><li><b>Classes optiques</b> propres à chaque technologie (par exemple N1, N2, E1, E2 pour le XGS-PON), à vérifier dans les recommandations : un réseau conçu juste en B+ peut manquer de marge en 10G.</li>
<li><b>Correction d'erreurs (FEC)</b> obligatoire aux débits élevés : la sensibilité est donnée avant correction.</li>
<li><b>NG-PON2</b> : plusieurs couples de longueurs d'onde sur la même fibre, ONT accordables ; il ouvre la voie au partage d'un même réseau par plusieurs opérateurs.</li>
<li><b>Choix technico-économique</b> : coût des optiques, maturité de l'écosystème, besoins réels (résidentiel, entreprises, fronthaul mobile).</li></ul>
${retenir(['XGS-PON : 10 Gbit/s symétrique sur la même fibre que le GPON (1577 / 1270 nm).', 'La coexistence passe par un filtre au NRO (≈ 1 dB de plus).', 'Chaque technologie a ses classes optiques : refaire le bilan avant de migrer.'])}
${test([['Pourquoi GPON et XGS-PON peuvent-ils partager une fibre ?', 'Ils utilisent des longueurs d\'onde différentes (1490 / 1310 et 1577 / 1270 nm) : un filtre les sépare.'], ['Que faut-il vérifier avant de migrer un PON vers le XGS-PON ?', 'Le bilan optique, avec la perte du filtre de coexistence et les classes optiques du XGS-PON.']])}
` },

    { id: 'cours-ethernet', group: G4, cours: true, title: '4.3 Ethernet optique et datacenter', html: `
<h3>${deb} Les interfaces Ethernet optiques</h3>
<table class="doc-table"><tr><th>Interface (IEEE 802.3)</th><th>Débit</th><th>Fibre / λ</th><th>Portée typique</th></tr>
<tr><td>1000BASE-SX</td><td>1 Gbit/s</td><td>multimode, 850 nm</td><td>220 à 550 m</td></tr>
<tr><td>1000BASE-LX</td><td>1 Gbit/s</td><td>monomode, 1310 nm</td><td>5 à 10 km</td></tr>
<tr><td>1000BASE-BX</td><td>1 Gbit/s</td><td>monomode, une seule fibre (1310 / 1490 nm)</td><td>10 km et plus</td></tr>
<tr><td>10GBASE-SR</td><td>10 Gbit/s</td><td>multimode, 850 nm</td><td>300 m (OM3), 400 m (OM4)</td></tr>
<tr><td>10GBASE-LR</td><td>10 Gbit/s</td><td>monomode, 1310 nm</td><td>10 km</td></tr>
<tr><td>10GBASE-ER</td><td>10 Gbit/s</td><td>monomode, 1550 nm</td><td>40 km</td></tr>
<tr><td>100GBASE-SR4</td><td>100 Gbit/s</td><td>multimode, 8 fibres (MPO)</td><td>70 m (OM3), 100 m (OM4)</td></tr>
<tr><td>100GBASE-LR4</td><td>100 Gbit/s</td><td>monomode, 4 longueurs d'onde</td><td>10 km</td></tr></table>
<h3>${int} Le câblage d'un datacenter</h3>
<ul><li><b>Architecture leaf-spine</b> : chaque switch d'accès (leaf, en haut de baie) est relié à chaque switch de cœur (spine).</li>
<li><b>Câblage structuré</b> (ISO/CEI 11801, TIA-568) : trunks MPO pré-connectorisés entre baies, cassettes MPO ↔ LC, jarretières LC en façade.</li>
<li><b>Budget de canal</b> très serré : 2,6 dB pour 300 m d'OM3 en 10GBASE-SR (IEEE 802.3ae). Chaque connexion compte, d'où les connecteurs « faible perte ».</li></ul>
${ex('canal leaf → serveurs (TP 14)', `<p>Deux cassettes standard (2 × 1,25 dB) + 40 m d'OM4 (0,12 dB) + jarretières ≈ <b>2,63 dB</b> : sous les 2,9 dB d'usage pour l'OM4, mais au-dessus des 2,6 dB d'un canal OM3. Avec des cassettes faible perte : 1,88 dB.</p>`)}
<h3>${exp} Polarité, densité et évolutions</h3>
<ul><li><b>Polarité</b> : l'émission d'un côté doit arriver sur la réception de l'autre ; la norme TIA-568 décrit les méthodes A, B et C pour les liaisons MPO.</li>
<li><b>Migration</b> 10 → 40 → 100 → 400 Gbit/s : les liaisons parallèles (SR4, SR8) utilisent plusieurs fibres d'un connecteur MPO ; les liaisons monomodes multiplexent plusieurs longueurs d'onde (LR4, FR4) ou utilisent une modulation à 4 niveaux (PAM4).</li>
<li><b>Industrie</b> : la fibre résiste aux perturbations électromagnétiques des ateliers ; switchs durcis sur rail DIN, câbles armés, connecteurs étanches (indices IP).</li></ul>
${retenir(['SR = multimode 850 nm ; LR = monomode 1310 nm, 10 km ; ER = 1550 nm, 40 km.', 'Datacenter : leaf-spine, trunks MPO, cassettes, budget de canal serré.', 'Polarité MPO : méthodes A, B, C (TIA-568).'])}
${test([['Quelle interface pour relier deux bâtiments distants de 6 km à 10 Gbit/s ?', '10GBASE-LR (monomode 1310 nm, 10 km).'], ['Combien de fibres utilise un lien 100GBASE-SR4 ?', '8 fibres (4 en émission, 4 en réception) d\'un connecteur MPO.']])}
${tp('TP 14 (datacenter), exemple « Usine » (industrie), exemple « Campus ».')}
` },

    { id: 'cours-wdm', group: G4, cours: true, title: '4.4 Multiplexage en longueur d\'onde et transport', html: `
<h3>${deb} Plusieurs couleurs sur une même fibre</h3>
<p>Le <b>multiplexage en longueur d'onde</b> (WDM) fait passer plusieurs signaux sur une même fibre, chacun sur sa propre longueur d'onde, comme plusieurs couleurs de lumière. Des <b>multiplexeurs</b> passifs les combinent à l'entrée et les séparent à la sortie.</p>
<table class="doc-table"><tr><th></th><th>CWDM</th><th>DWDM</th></tr>
<tr><td>Référence</td><td>UIT-T G.694.2</td><td>UIT-T G.694.1</td></tr>
<tr><td>Canaux</td><td>18 canaux de 1271 à 1611 nm, espacés de 20 nm</td><td>40 à 96 canaux (et plus) en bande C, espacés de 100 ou 50 GHz (≈ 0,8 ou 0,4 nm)</td></tr>
<tr><td>Coût</td><td>faible (lasers non refroidis)</td><td>élevé (lasers stabilisés)</td></tr>
<tr><td>Amplification</td><td>non</td><td>oui (EDFA)</td></tr>
<tr><td>Usage</td><td>accès, fronthaul mobile, réseaux métropolitains courts</td><td>transport national et international, grands réseaux métropolitains</td></tr></table>
${ex('capacité d\'une fibre DWDM', `<p>80 canaux × 100 Gbit/s = <b>8 Tbit/s</b> sur une seule fibre ; avec des canaux à 400 Gbit/s, on dépasse 30 Tbit/s. C'est pourquoi quelques paires de fibres suffisent à relier des continents.</p>`)}
<h3>${int} Amplifier la lumière : l'EDFA</h3>
<p>L'<b>amplificateur à fibre dopée à l'erbium</b> (EDFA) amplifie directement le signal optique en bande C (≈ 1530 – 1565 nm), tous les canaux à la fois, sans le convertir en électrique. Placé tous les 80 à 100 km environ, il permet des liaisons de centaines ou de milliers de km. Revers : chaque amplificateur ajoute du <b>bruit</b>.</p>
<h3>${exp} Dimensionner une liaison amplifiée</h3>
<ul><li><b>OSNR</b> (rapport signal sur bruit optique) : il se dégrade à chaque amplificateur ; la liaison est limitée par l'OSNR minimal du récepteur, plus que par la puissance.</li>
<li><b>Effets non linéaires</b> (auto-modulation de phase, mélange à quatre ondes) : une puissance trop forte par canal dégrade aussi le signal ; il existe une puissance optimale.</li>
<li><b>Réseau de transport optique</b> (OTN, UIT-T G.709) : encapsulation, supervision et correction d'erreurs des signaux client ; <b>ROADM</b> : multiplexeurs reconfigurables qui aiguillent les longueurs d'onde à distance.</li>
<li><b>Transmission cohérente</b> : modulation de phase et d'amplitude, traitement numérique qui compense la dispersion : 100 à 800 Gbit/s par longueur d'onde.</li></ul>
${retenir(['WDM : plusieurs longueurs d\'onde sur une fibre ; CWDM (20 nm) ou DWDM (100 / 50 GHz).', 'EDFA : amplification en bande C, sans conversion électrique.', 'Liaisons amplifiées : limitées par l\'OSNR et les effets non linéaires.'])}
${test([['Combien de canaux comporte la grille CWDM ?', '18 canaux, de 1271 à 1611 nm, tous les 20 nm (UIT-T G.694.2).'], ['Pourquoi le CWDM n\'utilise-t-il pas d\'amplificateur EDFA ?', 'Ses canaux couvrent une très large plage (1271 – 1611 nm) alors que l\'EDFA n\'amplifie que la bande C.']])}
${tp('TP 13 (fronthaul) : imaginez le passage des 3 secteurs sur une seule fibre en CWDM (question « Pour aller plus loin »).')}
` },

    { id: 'cours-tendances', group: G4, cours: true, title: '4.5 Applications et tendances', html: `
<h3>${deb} La fibre partout</h3>
<table class="doc-table"><tr><th>Application</th><th>Ce que fait la fibre</th></tr>
<tr><td>Réseaux mobiles (4G / 5G)</td><td>backhaul des sites, fronthaul vers les têtes radio (FTTA)</td></tr>
<tr><td>Entreprises</td><td>fibre dédiée (FTTO), réseaux de campus</td></tr>
<tr><td>Datacenters</td><td>liaisons entre baies et entre centres</td></tr>
<tr><td>Industrie et énergie</td><td>réseaux d'usine, sous-stations électriques, insensibilité aux perturbations</td></tr>
<tr><td>Logement</td><td>FTTH, et FTTR : une fibre par pièce pour un Wi-Fi performant</td></tr>
<tr><td>Capteurs</td><td>mesure de température et de vibrations le long d'une fibre</td></tr></table>
<h3>${int} La fibre et la 5G</h3>
<p>Un site 5G a besoin de beaucoup de débit et d'une faible latence : il est raccordé en fibre (backhaul). Dans une architecture où les unités de bande de base sont regroupées (C-RAN), le <b>fronthaul</b> relie ces unités aux têtes radio, avec une contrainte de latence de l'ordre de 100 µs, soit une vingtaine de km de fibre.</p>
<h3>${int} Les capteurs à fibre optique</h3>
<ul><li><b>DTS</b> (mesure répartie de température) : surveillance de câbles électriques, tunnels, puits.</li>
<li><b>DAS</b> (mesure répartie acoustique) : détection d'intrusions, de travaux près d'un câble, surveillance de voies ferrées ou de pipelines.</li></ul>
${ex('surveiller un câble enterré', `<p>Une fibre libre d'un câble de télécommunications, reliée à un interrogateur DAS, détecte une pelleteuse qui creuse à proximité, à quelques mètres près, sur des dizaines de km. L'exploitant peut intervenir avant la coupure.</p>`)}
<h3>${exp} Les évolutions de la fibre elle-même</h3>
<ul><li><b>Fibres à cœur creux</b> : la lumière se propage dans l'air (environ 1,5 fois plus vite que dans la silice) ; latence réduite, utile pour la finance et certains liens de datacenters.</li>
<li><b>Fibres multicœurs</b> et à quelques modes : multiplication de la capacité d'un câble (multiplexage spatial).</li>
<li><b>Câbles à très haute densité</b> (milliers de fibres, microcâbles soufflés) pour les datacenters et les réseaux urbains.</li>
<li><b>Automatisation</b> : supervision des fibres, intelligence artificielle pour la maintenance prédictive.</li></ul>
${retenir(['La fibre raccorde les antennes, les entreprises, les datacenters, les usines et les logements.', 'La 5G repose sur la fibre (backhaul, fronthaul à faible latence).', 'Une fibre peut aussi servir de capteur (DTS, DAS).'])}
${test([['Pourquoi un site 5G est-il raccordé en fibre ?', 'Pour son débit élevé et sa faible latence, que le cuivre ou la radio ne peuvent pas garantir sur la durée.'], ['Quel avantage offre une fibre à cœur creux ?', 'La lumière y va plus vite (dans l\'air) : la latence diminue d\'environ un tiers.']])}
${tp('TP 13 (site mobile), TP 14 (datacenter), exemple « Usine », fiche « Autres usages ».')}
` }
  ];

  global.OptiCours = { DOCS, GROUPES: [G1, G2, G3, G4] };
})(typeof window !== 'undefined' ? window : globalThis);
