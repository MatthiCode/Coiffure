/* Théorie de la tenue des ciseaux. */
window.CISEAUX = {
  parties: [
    ['Pointe', 'Extrémité des lames : sert aux coupes de précision (pointcut, contours).'],
    ['Lame fixe', 'Lame reliée à l’anneau de l’annulaire. Elle ne doit pas bouger pendant la coupe : c’est elle qui garantit une ligne droite.'],
    ['Lame mobile', 'Lame reliée à l’anneau du pouce. C’est la seule qui bouge.'],
    ['Tranchant', 'Partie coupante. Convexe (très coupant, pour le slicing) ou biseauté (plus robuste).'],
    ['Vis de réglage (pivot)', 'Règle la tension des lames. Test : ouvrir à 90°, lâcher la lame mobile : elle doit retomber d’environ un tiers.'],
    ['Anneaux', 'Anneau du pouce (lame mobile) et anneau de l’annulaire (lame fixe). Des bagues en caoutchouc permettent de les ajuster.'],
    ['Repose-doigt (ergot)', 'Petit appui fixé sous l’anneau de l’annulaire, sur lequel repose l’auriculaire.']
  ],
  grip: [
    ['Annulaire dans l’anneau fixe', 'Glissez l’annulaire dans l’anneau de la lame fixe, jusqu’à la deuxième phalange. Pas plus loin : le doigt doit pouvoir sortir facilement pour la tenue « en paume ».'],
    ['Auriculaire sur l’ergot', 'Posez le petit doigt sur le repose-doigt. Il stabilise le ciseau et décharge l’annulaire.'],
    ['Index et majeur en appui', 'Allongez l’index et le majeur le long de la branche de la lame fixe. Ils guident la direction de la coupe.'],
    ['Pouce juste à l’entrée', 'Placez seulement le bout du pouce (la pulpe, jusqu’à la 1re phalange) dans l’anneau de la lame mobile. Un pouce enfoncé bloque le geste et fatigue l’articulation.'],
    ['Seul le pouce travaille', 'Ouvrez et fermez en bougeant uniquement le pouce. L’annulaire, l’index, le majeur et l’auriculaire restent immobiles : la lame fixe ne bouge pas.'],
    ['Poignet et coude', 'Poignet dans l’axe de l’avant-bras, épaules détendues, coude pas trop haut. On déplace le corps plutôt que de casser le poignet.']
  ],
  paume: 'Tenue « en paume » : pendant le peignage, retirez le pouce de l’anneau, fermez le ciseau et gardez-le dans la paume avec l’annulaire, pointes vers le poignet. Le peigne est alors tenu entre le pouce et l’index. On évite ainsi de poser et reprendre les ciseaux à chaque mèche.',
  erreurs: [
    'Pouce enfoncé jusqu’à l’articulation : geste raide, tendinites.',
    'Couper en bougeant l’annulaire (les deux lames bougent) : la ligne devient irrégulière, en escalier.',
    'Serrer les ciseaux trop fort : crispation, fatigue de la main.',
    'Poignet cassé ou coude levé en permanence : douleurs aux épaules et au poignet (TMS).',
    'Mettre le majeur dans l’anneau au lieu de l’annulaire : moins de contrôle de la lame fixe (sauf apprentissage spécifique).',
    'Couper avec toute la longueur des lames sur une ligne de précision : mieux vaut de petites bouchées de la pointe.'
  ],
  exercices: [
    ['Ouverture-fermeture lente', '20 ouvertures-fermetures lentes devant un miroir en observant que la lame fixe reste parfaitement immobile.'],
    ['Le crayon', 'Posez la lame fixe contre un crayon tenu horizontalement : en coupant, la lame fixe ne doit pas quitter le crayon.'],
    ['Lignes sur papier', 'Tracez des lignes droites et des courbes sur une feuille, découpez-les en ne bougeant que le pouce.'],
    ['Paume / reprise', 'Alternez 10 fois : peigner (ciseau en paume) → reprendre la position de coupe → couper.'],
    ['Analyseur caméra', 'Utilisez l’analyseur ci-dessous pour vérifier objectivement que seul votre pouce bouge.']
  ],
  entretien: [
    'Essuyer les lames après chaque client (cheveux, produits) et désinfecter.',
    'Une goutte d’huile au niveau de la vis chaque jour, ciseaux ouverts, puis ouvrir-fermer et essuyer.',
    'Ne jamais laisser tomber les ciseaux, ne pas couper autre chose que des cheveux.',
    'Faire affûter par un professionnel (environ 1 à 2 fois par an selon l’usage).',
    'Ciseaux à soi : taille adaptée à sa main (5" à 6" pour débuter), ergonomie « offset » ou « crane » pour soulager le poignet.'
  ]
};
