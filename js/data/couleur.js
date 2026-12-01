/* Données de colorimétrie : hauteurs de ton, reflets, fonds d'éclaircissement, oxydants. */
window.COULEUR = {
  levels: [
    { n: 1, name: 'Noir', hex: '#1c1512', fond: 'Rouge très foncé', fondHex: '#4a1414' },
    { n: 2, name: 'Brun très foncé', hex: '#2a1c16', fond: 'Rouge foncé', fondHex: '#5e1a17' },
    { n: 3, name: 'Brun foncé', hex: '#3a2519', fond: 'Rouge', fondHex: '#7a2018' },
    { n: 4, name: 'Châtain', hex: '#4f3121', fond: 'Rouge-cuivré', fondHex: '#94301a' },
    { n: 5, name: 'Châtain clair', hex: '#6a4229', fond: 'Cuivre-rouge (orangé foncé)', fondHex: '#b2481c' },
    { n: 6, name: 'Blond foncé', hex: '#875832', fond: 'Orange', fondHex: '#d0661f' },
    { n: 7, name: 'Blond', hex: '#a6784a', fond: 'Orange-jaune (cuivré-doré)', fondHex: '#e08c2c' },
    { n: 8, name: 'Blond clair', hex: '#c49c66', fond: 'Jaune-orangé', fondHex: '#ebb03e' },
    { n: 9, name: 'Blond très clair', hex: '#dcbf8c', fond: 'Jaune', fondHex: '#f1cf58' },
    { n: 10, name: 'Blond très très clair', hex: '#ecdcb4', fond: 'Jaune pâle', fondHex: '#f6e6a0' }
  ],
  reflets: [
    { n: '.0', name: 'Naturel', color: '#8a6a4f', desc: 'Pas de reflet : couvre les cheveux blancs.' },
    { n: '.1', name: 'Cendré', color: '#6f7d8c', desc: 'Pigment bleu : neutralise l’orange.' },
    { n: '.2', name: 'Irisé (violine)', color: '#8a6a9a', desc: 'Pigment violet : neutralise le jaune.' },
    { n: '.3', name: 'Doré', color: '#c9a04a', desc: 'Pigment jaune : chaleur lumineuse.' },
    { n: '.4', name: 'Cuivré', color: '#c4652a', desc: 'Pigment orange : chaleur intense.' },
    { n: '.5', name: 'Acajou', color: '#8a3346', desc: 'Rouge-violet : brun profond rosé.' },
    { n: '.6', name: 'Rouge', color: '#b1282c', desc: 'Pigment rouge : éclat vif.' },
    { n: '.7', name: 'Marron / vert (mat)', color: '#6b7046', desc: 'Pigment vert : neutralise le rouge.' },
    { n: '.8 / .9', name: 'Selon les marques', color: '#9a8a7a', desc: 'Perlé, moka, cendré doux… vérifier le nuancier.' }
  ],
  /* Étoile d'Oswald simplifiée : 6 couleurs, la complémentaire est en face. */
  wheel: [
    { id: 'jaune', name: 'Jaune', hex: '#f2cf3a', opposite: 'violet', refletNeutre: '.2 (irisé)' },
    { id: 'orange', name: 'Orange', hex: '#ec8a2a', opposite: 'bleu', refletNeutre: '.1 (cendré)' },
    { id: 'rouge', name: 'Rouge', hex: '#d33a32', opposite: 'vert', refletNeutre: '.7 (vert / mat)' },
    { id: 'violet', name: 'Violet', hex: '#7d4ea0', opposite: 'jaune', refletNeutre: '.3 (doré)' },
    { id: 'bleu', name: 'Bleu', hex: '#3d6fb6', opposite: 'orange', refletNeutre: '.4 (cuivré)' },
    { id: 'vert', name: 'Vert', hex: '#4f9a52', opposite: 'rouge', refletNeutre: '.6 (rouge)' }
  ],
  oxydants: [
    { vol: '10 vol.', pct: '3 %', use: 'Ton sur ton, coloration pour foncer, dépôt de pigment sans éclaircir, pré-pigmentation.' },
    { vol: '20 vol.', pct: '6 %', use: 'Couverture des cheveux blancs, ton sur ton ou éclaircissement d’environ 1 ton. Le plus utilisé.' },
    { vol: '30 vol.', pct: '9 %', use: 'Éclaircissement de 2 à 3 tons.' },
    { vol: '40 vol.', pct: '12 %', use: 'Éclaircissement de 3 à 4 tons avec les séries « super éclaircissantes ». Jamais sur le cuir chevelu sensible ; respecter strictement la fiche technique.' }
  ],
  techniques: [
    { name: 'Coloration temporaire', desc: 'Pigments déposés à la surface (cuticule). Part au premier shampooing. Sans oxydant.' },
    { name: 'Semi-permanente (direct)', desc: 'Pigments directs qui pénètrent légèrement. Tient 6 à 8 shampooings. Ne s’éclaircit pas. Sans oxydant ou presque.' },
    { name: 'Ton sur ton', desc: 'Faible oxydation (oxydant faible volume). Ravive, apporte un reflet, couvre partiellement les cheveux blancs. Tient 20 à 28 shampooings.' },
    { name: 'Coloration d’oxydation (permanente)', desc: 'Mélange crème colorante + oxydant. Ouvre la cuticule, éclaircit le pigment naturel et dépose des pigments qui se développent dans le cortex. Permanente : il y aura une repousse.' },
    { name: 'Décoloration', desc: 'Poudre décolorante + oxydant. Détruit la mélanine pour éclaircir fortement (jusqu’à 7–8 tons). Fait apparaître les fonds d’éclaircissement : on patine ensuite.' },
    { name: 'Patine', desc: 'Ton sur ton ou coloration douce après décoloration pour neutraliser le fond (jaune, orange) et apporter le reflet final.' },
    { name: 'Décapage', desc: 'Élimination de pigments artificiels d’une ancienne coloration. Une coloration ne peut pas en éclaircir une autre.' }
  ],
  regles: [
    'Une coloration n’éclaircit pas une coloration : sur cheveux déjà colorés, il faut un décapage ou une décoloration pour éclaircir.',
    'On lit une nuance « 7.43 » : 7 = hauteur de ton (blond), 4 = reflet principal (cuivré), 3 = reflet secondaire (doré).',
    'Un double chiffre (7.44) signifie un reflet intensifié. Un « .0 » ou « .00 » signifie une base naturelle renforcée pour couvrir les cheveux blancs.',
    'Pour neutraliser un reflet indésirable, on utilise sa couleur complémentaire (en face sur l’étoile d’Oswald).',
    'Pour foncer de plus de 2–3 tons sur cheveux décolorés ou très poreux, on pré-pigmente (on remet le fond manquant) avant la coloration.',
    'Test d’allergie (« touche d’essai ») 48 h avant toute coloration d’oxydation, même pour une cliente habituée.',
    'Temps de pose, dosage et volume d’oxydant : toujours ceux de la fiche technique du fabricant.'
  ],
  quiz: [
    { q: 'Dans la nuance 6.34, que représente le 6 ?', options: ['La hauteur de ton (blond foncé)', 'Le reflet principal', 'Le volume d’oxydant', 'Le temps de pose'], answer: 0, explain: 'Le chiffre avant le point est la hauteur de ton.' },
    { q: 'Quel reflet neutralise un fond jaune indésirable ?', options: ['.1 cendré (bleu)', '.2 irisé (violet)', '.3 doré', '.4 cuivré'], answer: 1, explain: 'Le violet est complémentaire du jaune sur l’étoile d’Oswald.' },
    { q: 'Quel reflet neutralise l’orange ?', options: ['Le bleu (.1)', 'Le rouge (.6)', 'Le doré (.3)', 'Le vert (.7)'], answer: 0, explain: 'Bleu et orange sont complémentaires.' },
    { q: 'Quel est le fond d’éclaircissement d’une hauteur de ton 6 ?', options: ['Rouge', 'Orange', 'Jaune pâle', 'Vert'], answer: 1, explain: 'En éclaircissant un 6, le pigment résiduel visible est orange.' },
    { q: 'Une cliente a une coloration 5 et veut un 8. Que faut-il faire ?', options: ['Appliquer un 8 avec oxydant 40 vol.', 'Décaper ou décolorer puis patiner', 'Appliquer un 8 avec 20 vol.', 'Faire un ton sur ton 8'], answer: 1, explain: 'Une coloration n’éclaircit pas une autre coloration.' },
    { q: 'Quel volume d’oxydant pour couvrir des cheveux blancs dans la même hauteur ?', options: ['10 vol. (3 %)', '20 vol. (6 %)', '30 vol. (9 %)', '40 vol. (12 %)'], answer: 1, explain: 'Le 20 vol. est la référence pour la couverture des cheveux blancs.' },
    { q: 'Que doit-on faire 48 h avant une coloration d’oxydation ?', options: ['Un shampooing', 'Un test d’allergie (touche d’essai)', 'Une décoloration', 'Rien de particulier'], answer: 1, explain: 'La touche d’essai permet de détecter une allergie (notamment à la PPD).' },
    { q: 'On veut foncer de 4 tons un cheveu décoloré. Il faut d’abord…', options: ['Pré-pigmenter', 'Décaper', 'Décolorer encore', 'Faire un lissage'], answer: 0, explain: 'Le cheveu décoloré a perdu ses pigments chauds : on les remet pour éviter un résultat terne ou verdâtre.' }
  ]
};
