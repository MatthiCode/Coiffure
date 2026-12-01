/* Types de cheveux, structure, propriétés et diagnostic. */
window.CHEVEUX = {
  textures: [
    { id: '1', name: 'Type 1 — Raides', variants: [
      { code: '1A', desc: 'Très raides, fins, souvent brillants, peu de volume.', wave: { amp: 0, freq: 0 } },
      { code: '1B', desc: 'Raides avec un peu de corps, légère courbe aux pointes.', wave: { amp: 2, freq: 1 } },
      { code: '1C', desc: 'Raides mais épais, tendance à gonfler ou à faire une légère onde.', wave: { amp: 4, freq: 1.5 } }
    ], conseils: 'Les lignes nettes (carré, coupe droite) se voient parfaitement. Les cheveux fins manquent souvent de volume : privilégier les lignes pleines plutôt qu’un fort dégradé. Les cheveux raides graissent plus vite (le sébum descend facilement).' },
    { id: '2', name: 'Type 2 — Ondulés', variants: [
      { code: '2A', desc: 'Ondulations légères en S, fines, faciles à lisser.', wave: { amp: 8, freq: 2 } },
      { code: '2B', desc: 'Ondulations en S marquées, tendance aux frisottis.', wave: { amp: 12, freq: 2.5 } },
      { code: '2C', desc: 'Ondes profondes, presque boucles, épais, frisottis fréquents.', wave: { amp: 16, freq: 3 } }
    ], conseils: 'Les couches (90°, couches longues) libèrent le mouvement. Éviter une ligne pleine trop lourde qui écrase le haut et gonfle le bas (« effet triangle »). Éviter les shampooings trop décapants.' },
    { id: '3', name: 'Type 3 — Bouclés', variants: [
      { code: '3A', desc: 'Grandes boucles souples (diamètre d’une craie de tableau).', wave: { amp: 14, freq: 4, coil: true } },
      { code: '3B', desc: 'Boucles ressort, diamètre d’un marqueur.', wave: { amp: 11, freq: 5, coil: true } },
      { code: '3C', desc: 'Boucles serrées en tire-bouchon (diamètre d’un crayon), denses.', wave: { amp: 8, freq: 6.5, coil: true } }
    ], conseils: 'Couper à sec, boucle par boucle, sans tension. Pas d’effilage ni de rasoir. Prévoir le rétrécissement : souvent 30 à 50 % de la longueur étirée. Cheveux naturellement plus secs : soins hydratants.' },
    { id: '4', name: 'Type 4 — Crépus', variants: [
      { code: '4A', desc: 'Petites boucles très serrées en S visibles (diamètre d’une aiguille à tricoter).', wave: { amp: 6, freq: 8, coil: true } },
      { code: '4B', desc: 'Motif en Z, angles marqués, boucles moins définies.', wave: { amp: 6, freq: 9, zigzag: true } },
      { code: '4C', desc: 'Motif très serré, peu défini, fort rétrécissement (jusqu’à 70 % et plus).', wave: { amp: 4, freq: 12, zigzag: true } }
    ], conseils: 'Cheveux fragiles car chaque courbe est un point de faiblesse : démêler sur cheveux humides et nourris, à partir des pointes. Coupe à sec ou sur cheveux étirés selon la forme recherchée. Éviter la chaleur excessive.' }
  ],
  structure: [
    { name: 'Cuticule', desc: 'Couche externe faite d’écailles qui se chevauchent comme des tuiles. Fermée, elle reflète la lumière (brillance) et protège. Ouverte (alcalinité, chaleur, agressions), elle laisse entrer les produits et sortir l’eau.' },
    { name: 'Cortex', desc: 'Partie centrale, la plus épaisse (environ 80 % du cheveu). Faite de fibres de kératine. Contient la mélanine (eumélanine = brun/noir, phéomélanine = roux/jaune) qui donne la couleur. C’est là qu’agissent colorations et permanentes.' },
    { name: 'Médulla (moelle)', desc: 'Canal central, parfois absent sur les cheveux fins. Rôle mineur.' },
    { name: 'Bulbe et papille', desc: 'Sous la peau : la papille nourrit le bulbe où se fabrique le cheveu. La glande sébacée, accolée au follicule, produit le sébum.' }
  ],
  cycle: [
    { name: 'Anagène (croissance)', desc: '2 à 7 ans. Environ 85 % des cheveux. Pousse d’environ 1 cm par mois.' },
    { name: 'Catagène (transition)', desc: '2 à 3 semaines. Le bulbe se détache de la papille.' },
    { name: 'Télogène (repos / chute)', desc: '2 à 4 mois. Le cheveu tombe, remplacé par un nouveau. Perdre 50 à 100 cheveux par jour est normal.' }
  ],
  proprietes: [
    { name: 'Diamètre (épaisseur)', how: 'Rouler un cheveu entre les doigts, ou le comparer à un fil à coudre.', values: 'Fin (on le sent à peine) · Moyen · Épais (on le sent nettement, plus large qu’un fil).' },
    { name: 'Densité', how: 'Nombre de cheveux par cm². Observer le cuir chevelu au niveau de la raie et du sommet.', values: 'Faible (cuir chevelu très visible) · Moyenne · Forte (on voit à peine la peau).' },
    { name: 'Porosité', how: 'Capacité à absorber l’eau. Faire glisser les doigts des pointes vers la racine : rugueux = cuticule ouverte. Observer la vitesse de séchage et d’absorption des produits.', values: 'Faible (l’eau perle, sèche lentement, couleur difficile à faire prendre) · Moyenne · Forte (absorbe et sèche très vite, couleur qui prend fort et dégorge vite).' },
    { name: 'Élasticité', how: 'Étirer doucement un cheveu mouillé : un cheveu sain s’allonge de 30 % puis revient.', values: 'Bonne (revient) · Faible (casse vite ou reste étiré = cheveu abîmé, souvent après décoloration).' },
    { name: 'Cuir chevelu', how: 'Observer racines et peau après 1 à 2 jours sans shampooing.', values: 'Normal · Gras (racines brillantes) · Sec (tiraillements, petites pellicules fines) · Sensible ou irrité (rougeurs : pas de technique chimique).' }
  ],
  implantation: [
    'Épi : touffe de cheveux qui pousse dans une direction opposée (frontal, sommet, nuque). Il faut le repérer avant de couper court.',
    'Tourbillon (vertex) : spirale au sommet, parfois double. Il influence la raie et le volume.',
    'Ligne frontale : peut présenter un « bec de veuve » ou des golfes (tempes dégarnies) qui guident le choix de la frange.',
    'Ligne de nuque : droite, en V ou avec épis latéraux. Elle détermine la longueur minimale d’une nuque courte.'
  ],
  diagnostic: [
    { id: 'forme', q: 'Forme naturelle (sur cheveux secs, sans coiffage)', options: [
      ['raides', 'Raides (type 1)'], ['ondules', 'Ondulés (type 2)'], ['boucles', 'Bouclés (type 3)'], ['crepus', 'Crépus (type 4)']
    ] },
    { id: 'diametre', q: 'Diamètre du cheveu (test du fil à coudre)', options: [
      ['fin', 'Fin'], ['moyen', 'Moyen'], ['epais', 'Épais']
    ] },
    { id: 'densite', q: 'Densité (cuir chevelu visible au niveau de la raie ?)', options: [
      ['faible', 'Faible — très visible'], ['moyenne', 'Moyenne'], ['forte', 'Forte — à peine visible']
    ] },
    { id: 'porosite', q: 'Porosité (toucher pointes → racines, vitesse de séchage)', options: [
      ['faible', 'Faible — lisse, sèche lentement'], ['moyenne', 'Moyenne'], ['forte', 'Forte — rugueux, sèche très vite']
    ] },
    { id: 'cuir', q: 'Cuir chevelu', options: [
      ['normal', 'Normal'], ['gras', 'Gras'], ['sec', 'Sec'], ['sensible', 'Sensible / irrité']
    ] }
  ],
  quiz: [
    { q: 'Quelle couche du cheveu contient la mélanine ?', options: ['La cuticule', 'Le cortex', 'La médulla', 'Le bulbe uniquement'], answer: 1, explain: 'La mélanine se trouve dans le cortex, où agissent les colorations.' },
    { q: 'Un cheveu de porosité forte…', options: ['Repousse l’eau', 'Absorbe vite l’eau et les produits, sèche vite', 'Est toujours épais', 'Ne peut pas être coloré'], answer: 1, explain: 'Sa cuticule est ouverte : il absorbe et relâche vite.' },
    { q: 'Les cheveux de type 3C sont…', options: ['Raides et épais', 'Ondulés en S légers', 'Des boucles serrées en tire-bouchon', 'Crépus en Z'], answer: 2, explain: 'Le 3C est la boucle la plus serrée du type 3.' },
    { q: 'Combien de cheveux perd-on normalement par jour ?', options: ['5 à 10', '50 à 100', '300 à 500', 'Aucun'], answer: 1, explain: 'Entre 50 et 100 cheveux par jour, c’est le renouvellement normal (phase télogène).' },
    { q: 'Qu’est-ce que la densité ?', options: ['L’épaisseur d’un cheveu', 'Le nombre de cheveux par cm²', 'La vitesse de pousse', 'La quantité de sébum'], answer: 1, explain: 'À ne pas confondre avec le diamètre (épaisseur d’un seul cheveu).' },
    { q: 'Que faire si le cuir chevelu est irrité ?', options: ['Une décoloration douce', 'Aucune technique chimique, conseiller un avis médical si besoin', 'Une permanente', 'Un 40 volumes'], answer: 1, explain: 'On ne pratique pas de technique chimique sur un cuir chevelu irrité ou lésé.' },
    { q: 'À quelle vitesse pousse un cheveu en moyenne ?', options: ['1 mm par mois', '1 cm par mois', '5 cm par mois', '1 cm par an'], answer: 1, explain: 'Environ 1 cm par mois, soit 12 cm par an.' }
  ]
};
