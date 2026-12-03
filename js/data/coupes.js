/* Modules de coupe. Chaque module : fiche technique, étapes, points clés, erreurs fréquentes et quiz. */
window.COUPES = [
  {
    id: 'fondamentaux',
    title: 'Les fondamentaux de la coupe',
    icon: '📐',
    level: 'Débutant',
    duration: '25 min',
    silhouette: 'base',
    elevation: null,
    summary: 'Sections, élévation, guide, projection, angle des doigts : le vocabulaire et les gestes qui servent à toutes les coupes.',
    intro: 'Toute coupe, même la plus créative, repose sur quelques paramètres que l’on combine : comment on sépare les cheveux (sectionnement), à quel angle on les soulève (élévation), vers où on les tire (projection), par rapport à quelle mèche on coupe (guide) et comment on tient les doigts (angle de coupe). Maîtriser ces cinq notions, c’est pouvoir lire et reproduire n’importe quelle fiche technique.',
    tech: [
      ['Sectionnement', 'Division de la chevelure en zones : nuque, occipital, pariétaux (côtés), sommet (dessus), frange. Les séparations peuvent être horizontales, verticales, diagonales avant ou arrière, ou en pivot (rayonnantes).'],
      ['Élévation', 'Angle auquel on soulève la mèche par rapport à la courbe de la tête : 0° (à plat, tombé naturel), 45° (graduation), 90° (couches uniformes), 180° (couches progressives).'],
      ['Guide', 'Guide fixe : on ramène toutes les mèches vers un même point → la longueur augmente en s’éloignant. Guide mobile (ou voyageur) : on prend un peu de la mèche précédente à chaque passage → la forme suit la tête.'],
      ['Projection', 'Direction dans laquelle on tire la mèche : perpendiculaire à la séparation (forme régulière) ou décalée vers l’avant/l’arrière (sur-direction) pour créer de la longueur.'],
      ['Angle des doigts', 'Parallèle à la séparation = ligne nette ; non parallèle = ligne qui s’allonge ou se raccourcit progressivement.'],
      ['Tension', 'Tension forte = ligne précise mais attention aux cheveux qui « remontent » au séchage (épis, cheveux bouclés). Tension légère sur nuque, oreilles et cheveux frisés.']
    ],
    steps: [
      ['Diagnostic', 'Observer la nature du cheveu, la densité, les épis, la morphologie du visage et écouter la demande. Toujours avant de mouiller.'],
      ['Préparation', 'Shampooing, démêlage, peignage dans le sens de la pousse. Préparer pinces, peigne, ciseaux, vaporisateur.'],
      ['Sectionnement propre', 'Raies nettes avec la queue du peigne. Des sections fines (1 à 2 cm) garantissent la précision.'],
      ['Position du corps', 'Se placer face à la section travaillée, épaules et hanches alignées. On déplace le client (tête) ou soi-même, jamais on ne « tord » le poignet.'],
      ['Prise de mèche', 'Peigner la mèche, la pincer entre index et majeur, puis faire glisser les doigts jusqu’à la longueur à couper.'],
      ['Coupe', 'Couper sous les doigts (ou au-dessus selon la visibilité), en bougeant seulement le pouce. Couper par petites bouchées de la pointe des lames.'],
      ['Contrôle croisé', 'Vérifier la coupe en prenant les mèches dans le sens opposé de celui de la coupe (ex. verticales si on a coupé à l’horizontale).'],
      ['Finitions', 'Contours (nuque, oreilles), séchage, puis rectifications à sec si besoin.']
    ],
    keys: [
      'Plus l’élévation augmente, plus on crée de couches et de légèreté.',
      'Une ligne à 0° accumule le poids sur la ligne de coupe (effet « plein »).',
      'Toujours garder la même tension et la même élévation sur une même zone.',
      'Le contrôle croisé est obligatoire avant de passer à la suite.'
    ],
    mistakes: [
      'Sections trop épaisses : on ne voit plus le guide, la ligne devient irrégulière.',
      'Changer d’élévation sans s’en rendre compte en se baissant ou en se déplaçant.',
      'Tirer fort sur les cheveux au-dessus des oreilles : ils seront trop courts une fois secs.',
      'Oublier les épis : une mèche peut se relever et créer un trou.'
    ],
    quiz: [
      { q: 'Quelle élévation donne une ligne pleine, avec le poids concentré sur le bas ?', options: ['0°', '45°', '90°', '180°'], answer: 0, explain: 'À 0°, toutes les longueurs tombent au même point : c’est la base du carré.' },
      { q: 'Une coupe en couches uniformes (même longueur partout) se fait à…', options: ['0° avec guide fixe', '90° perpendiculaire à la tête avec guide mobile', '45° en sur-direction', '180° avec guide fixe au sommet'], answer: 1, explain: 'À 90° de la courbe de la tête, avec un guide mobile, chaque mèche a la même longueur.' },
      { q: 'Qu’est-ce qu’un guide fixe ?', options: ['Une mèche de référence vers laquelle on ramène toutes les autres', 'Une mèche qui se déplace à chaque section', 'Une pince qui maintient la section', 'Le premier coup de ciseau dans la nuque'], answer: 0, explain: 'Toutes les mèches sont ramenées vers le même point : la longueur augmente en s’éloignant du guide.' },
      { q: 'Pourquoi faire un contrôle croisé ?', options: ['Pour gagner du temps', 'Pour vérifier la coupe dans le sens opposé et repérer les irrégularités', 'Pour désépaissir', 'Pour sécher plus vite'], answer: 1, explain: 'En reprenant les mèches dans l’autre sens, les défauts de ligne deviennent visibles.' },
      { q: 'Sur des cheveux qui remontent au séchage (bouclés, épis), il faut…', options: ['Augmenter la tension', 'Réduire la tension et garder de la longueur', 'Couper à 180°', 'Utiliser uniquement le rasoir'], answer: 1, explain: 'Une tension forte étire le cheveu : une fois sec il remonte et paraît plus court.' }
    ]
  },
  {
    id: 'carre-droit',
    title: 'Le carré droit',
    icon: '▭',
    level: 'Débutant',
    duration: '20 min',
    silhouette: 'carre',
    elevation: 0,
    summary: 'Ligne pleine à 0°, la coupe de référence pour apprendre la précision et l’équilibre.',
    intro: 'Le carré droit (ou carré « one length ») est coupé sans élévation : toutes les longueurs tombent sur une même ligne horizontale. C’est l’exercice idéal pour apprendre la précision de la ligne, la symétrie et la tenue des ciseaux. Il convient particulièrement aux cheveux fins à moyens et raides, car il donne une impression de densité.',
    tools: ['Ciseaux droits 5,5" à 6"', 'Peigne de coupe', 'Pinces à sectionner', 'Vaporisateur'],
    tech: [
      ['Sectionnement', 'Raie médiane arrière, puis sections horizontales de 1 à 2 cm en partant de la nuque.'],
      ['Élévation', '0° — les cheveux sont peignés à plat, sans les soulever.'],
      ['Guide', 'Guide fixe : la ligne de nuque sert de référence pour toutes les sections suivantes.'],
      ['Projection', 'Naturelle, vers le bas.'],
      ['Angle des doigts', 'Parallèle à la ligne souhaitée (horizontale).'],
      ['Tension', 'Légère, surtout derrière les oreilles.']
    ],
    steps: [
      ['Positionner la tête', 'Tête droite, légèrement inclinée vers l’avant pour la nuque. Le menton ne doit pas toucher la poitrine (la ligne remonterait).'],
      ['Créer le guide de nuque', 'Première section horizontale de 1 cm. Peigner à plat, couper la ligne de référence au centre puis vers chaque côté.'],
      ['Monter section par section', 'Descendre une nouvelle section de 1 à 2 cm et la couper exactement sur le guide visible en dessous.'],
      ['Passer derrière les oreilles', 'Tension légère : l’oreille crée une bosse. Ne pas tirer la mèche par-dessus l’oreille.'],
      ['Raccorder les côtés', 'Sections horizontales des côtés, toujours à 0°. Prendre une mèche de l’arrière comme guide.'],
      ['Vérifier la symétrie', 'Face au miroir, tirer simultanément deux mèches symétriques sous le menton pour comparer.'],
      ['Sécher et rectifier', 'Sécher brossé lisse, puis rectifier la ligne à sec en coupant de pointe, par petites bouchées.']
    ],
    keys: [
      'Toutes les sections sont peignées à plat sur la peau, sans élévation.',
      'Le menton du client reste parallèle au sol pour les côtés.',
      'Couper la ligne en petites bouchées avec la pointe des lames.'
    ],
    mistakes: [
      'Laisser le client baisser la tête : la ligne remonte devant (effet plongeant involontaire).',
      'Soulever légèrement les mèches : on crée une graduation non voulue.',
      'Bouger la lame fixe (annulaire) en coupant : la ligne devient en escalier.'
    ],
    quiz: [
      { q: 'Quelle est l’élévation d’un carré droit ?', options: ['0°', '45°', '90°', '180°'], answer: 0, explain: 'Le carré droit se coupe à plat, sans élévation.' },
      { q: 'Où commence-t-on le carré droit ?', options: ['À la frange', 'Au sommet', 'À la nuque', 'Aux tempes'], answer: 2, explain: 'On crée la ligne guide dans la nuque puis on monte.' },
      { q: 'Pourquoi réduire la tension derrière les oreilles ?', options: ['Parce que l’oreille soulève les cheveux et la mèche serait trop courte', 'Pour aller plus vite', 'Parce que les cheveux y sont plus épais', 'Ce n’est pas nécessaire'], answer: 0, explain: 'Le relief de l’oreille fausse la longueur si l’on tire dessus.' }
    ]
  },
  {
    id: 'carre-plongeant',
    title: 'Le carré plongeant',
    icon: '◺',
    level: 'Débutant',
    duration: '20 min',
    silhouette: 'plongeant',
    elevation: 0,
    summary: 'Ligne plus courte derrière, qui plonge vers l’avant. Dynamique et structurant pour le visage.',
    intro: 'Le carré plongeant reprend la technique du carré droit, mais la ligne de coupe est diagonale : courte dans la nuque, elle s’allonge vers le visage. On utilise des sections diagonales avant et une sur-direction vers l’arrière pour créer progressivement de la longueur devant.',
    tools: ['Ciseaux droits', 'Peigne de coupe', 'Pinces', 'Tondeuse de finition (option pour la nuque)'],
    tech: [
      ['Sectionnement', 'Sections diagonales avant (parallèles à la ligne de coupe souhaitée).'],
      ['Élévation', '0° (une légère élévation de 10–15° dans la nuque peut donner du volume).'],
      ['Guide', 'Guide fixe dans la nuque, puis guide mobile le long de la diagonale.'],
      ['Projection', 'Naturelle ; légère sur-direction vers l’arrière sur les côtés pour plus de longueur devant.'],
      ['Angle des doigts', 'Parallèle à la diagonale des sections.'],
      ['Tension', 'Moyenne dans la nuque, légère sur les côtés.']
    ],
    steps: [
      ['Définir la longueur nuque et devant', 'Se mettre d’accord avec le client sur la longueur la plus courte (nuque) et la plus longue (devant, souvent au niveau du menton ou plus bas).'],
      ['Sections diagonales avant', 'Depuis la raie médiane arrière, tracer des séparations qui descendent vers l’avant.'],
      ['Couper le guide de nuque', 'Couper la première section en suivant la diagonale, symétrique des deux côtés.'],
      ['Monter en suivant le guide', 'Chaque nouvelle section est coupée sur le guide, doigts parallèles à la séparation.'],
      ['Côtés', 'Ramener la mèche à 0° et couper dans le prolongement de la diagonale. La sur-direction vers l’arrière ajoute de la longueur devant.'],
      ['Contrôle de symétrie', 'Comparer les deux côtés face au miroir, puis vérifier de profil que la ligne est continue.'],
      ['Finitions', 'Nettoyer la nuque (ciseaux ou tondeuse) et rectifier à sec.']
    ],
    keys: [
      'L’angle de la diagonale détermine l’effet : plus il est marqué, plus le plongeant est visible.',
      'La ligne doit être continue de profil, sans cassure au niveau de l’oreille.',
      'Toujours couper les deux côtés avec la même sur-direction.'
    ],
    mistakes: [
      'Une cassure au niveau de l’oreille, souvent due à un changement de tension.',
      'Une asymétrie : un côté plus plongeant que l’autre.',
      'Une nuque trop courte qui laisse apparaître les épis.'
    ],
    quiz: [
      { q: 'Quel type de sections utilise-t-on pour un carré plongeant ?', options: ['Horizontales', 'Diagonales avant', 'Verticales', 'Rayonnantes depuis le sommet'], answer: 1, explain: 'Les sections suivent la ligne de coupe : diagonales qui descendent vers l’avant.' },
      { q: 'Comment créer plus de longueur sur le devant ?', options: ['En sur-dirigeant les mèches vers l’arrière', 'En augmentant l’élévation à 90°', 'En coupant au rasoir', 'En mouillant davantage'], answer: 0, explain: 'Ramener les mèches vers l’arrière avant de couper laisse plus de longueur devant.' },
      { q: 'Une cassure au niveau de l’oreille vient souvent…', options: ['D’un changement de tension ou de projection', 'D’un shampooing mal rincé', 'D’un peigne trop large', 'D’une raie sur le côté'], answer: 0, explain: 'La tension et la projection doivent rester constantes tout le long de la ligne.' }
    ]
  },
  {
    id: 'carre-gradue',
    title: 'Le carré gradué (dégradé 45°)',
    icon: '◢',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'gradue',
    elevation: 45,
    summary: 'Graduation à 45° : du volume et une nuque arrondie, sans perdre le poids de la ligne.',
    intro: 'La graduation consiste à soulever les mèches à environ 45° pour créer un « empilement » des longueurs : les cheveux du dessous sont plus courts que ceux du dessus, ce qui donne un volume arrondi dans la nuque et la zone occipitale. On parle aussi de carré « bombé » ou « à la nuque dégradée ».',
    tools: ['Ciseaux droits', 'Peigne de coupe', 'Pinces', 'Ciseaux sculpteurs (option)'],
    tech: [
      ['Sectionnement', 'Sections horizontales ou diagonales arrière dans la nuque, puis diagonales avant sur les côtés.'],
      ['Élévation', '45° dans la nuque et l’occipital ; on revient progressivement vers 0° sur les côtés pour garder du poids.'],
      ['Guide', 'Guide mobile dans la zone graduée.'],
      ['Projection', 'Perpendiculaire à la séparation.'],
      ['Angle des doigts', 'Non parallèle à la tête : la pointe des doigts s’éloigne de la tête vers le haut.'],
      ['Tension', 'Moyenne.']
    ],
    steps: [
      ['Sectionner la nuque', 'Isoler la nuque (sous l’os occipital) avec une raie horizontale.'],
      ['Guide de longueur', 'Couper la ligne extérieure de nuque à 0° pour fixer la longueur la plus courte.'],
      ['Élever à 45°', 'Section suivante : soulever à 45°, doigts inclinés, couper en suivant le guide.'],
      ['Monter jusqu’à l’occipital', 'Garder 45° jusqu’à l’os occipital, là où l’on veut le maximum de volume.'],
      ['Diminuer l’élévation', 'Au-dessus de l’occipital, réduire à 20–0° pour conserver du poids et une ligne.'],
      ['Côtés', 'Sections diagonales avant, raccord avec l’arrière en gardant la même logique.'],
      ['Contrôle croisé', 'Vérifier en sections verticales : la graduation doit être régulière.'],
      ['Séchage et texture', 'Sécher en donnant du volume ; éventuellement pointcut pour adoucir la ligne.']
    ],
    keys: [
      'La graduation crée du volume là où les longueurs s’empilent.',
      'L’élévation définit la hauteur du volume : 45° est l’angle de référence.',
      'Le raccord avec les côtés doit être fluide, sans « marche ».'
    ],
    mistakes: [
      'Monter trop haut avec la graduation : la coupe devient un dégradé court non voulu.',
      'Élever à 90° par erreur : on perd le poids et l’effet arrondi.',
      'Nuque trop courte sur des épis marqués.'
    ],
    quiz: [
      { q: 'Quelle élévation produit une graduation classique ?', options: ['0°', '45°', '90°', '180°'], answer: 1, explain: '45° crée l’empilement des longueurs typique de la graduation.' },
      { q: 'Où la graduation crée-t-elle le plus de volume ?', options: ['Là où les longueurs s’empilent, souvent à l’occipital', 'Sur la frange', 'Uniquement sur les pointes', 'Au sommet de la tête'], answer: 0, explain: 'Le volume se forme à l’endroit où la graduation s’arrête et où les longueurs s’accumulent.' },
      { q: 'Au-dessus de l’occipital, pour garder du poids, on…', options: ['Augmente à 90°', 'Diminue l’élévation vers 0°', 'Coupe au rasoir', 'Passe à la tondeuse'], answer: 1, explain: 'Réduire l’élévation conserve la ligne et le poids du carré.' }
    ]
  },
  {
    id: 'couches-uniformes',
    title: 'Les couches uniformes (90°)',
    icon: '◯',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'uniforme',
    elevation: 90,
    summary: 'Toutes les mèches à la même longueur : une forme ronde qui suit la tête, idéale pour la texture.',
    intro: 'Dans une coupe en couches uniformes, chaque mèche est coupée à la même longueur par rapport au cuir chevelu. On élève à 90° par rapport à la courbe de la tête (et non par rapport au sol) avec un guide mobile. La forme obtenue épouse le crâne : légère, texturée, elle met en valeur les cheveux ondulés et bouclés.',
    tools: ['Ciseaux droits', 'Peigne de coupe', 'Pinces'],
    tech: [
      ['Sectionnement', 'Sections verticales (ou rayonnantes) autour de la tête.'],
      ['Élévation', '90° par rapport à la courbe de la tête, partout.'],
      ['Guide', 'Guide mobile : on garde une fine partie de la mèche précédente.'],
      ['Projection', 'Perpendiculaire à la tête, à l’endroit exact de la section.'],
      ['Angle des doigts', 'Parallèle à la courbe de la tête.'],
      ['Tension', 'Moyenne et régulière.']
    ],
    steps: [
      ['Définir la longueur', 'Choisir une longueur unique (ex. 8 cm) et créer un guide au sommet.'],
      ['Guide de profil', 'Couper une bande centrale du front à la nuque, à 90°, en suivant la courbe de la tête.'],
      ['Sections verticales', 'Prendre des sections verticales et les tirer perpendiculaires à la tête.'],
      ['Couper avec le guide mobile', 'Chaque mèche inclut un peu de la précédente. Doigts parallèles au crâne.'],
      ['Tourner autour de la tête', 'Se déplacer autour du client pour toujours être face à la section.'],
      ['Contour', 'Définir le contour (nuque, oreilles, frange) à 0° selon la forme voulue.'],
      ['Contrôle croisé', 'Vérifier en sections horizontales.']
    ],
    keys: [
      'Le 90° se mesure par rapport à la tête, pas par rapport au sol.',
      'Se déplacer : rester face à la section évite de modifier la projection.',
      'Une forme régulière qui suit l’ossature de la tête.'
    ],
    mistakes: [
      'Tirer toutes les mèches vers le haut (180°) au lieu de 90° : on crée des longueurs progressives.',
      'Rester immobile et tordre le poignet : l’angle varie autour de la tête.',
      'Oublier de garder un peu du guide : on perd la référence.'
    ],
    quiz: [
      { q: 'Le 90° d’une coupe en couches uniformes se mesure par rapport…', options: ['Au sol', 'À la courbe de la tête', 'À la frange', 'Au miroir'], answer: 1, explain: 'Chaque mèche est perpendiculaire au cuir chevelu à l’endroit où elle pousse.' },
      { q: 'Quel guide utilise-t-on ?', options: ['Guide fixe', 'Guide mobile', 'Aucun guide', 'Le contour'], answer: 1, explain: 'Le guide mobile permet de garder la même longueur partout.' },
      { q: 'Pour quel type de cheveux cette coupe est-elle particulièrement adaptée ?', options: ['Très fins et raides', 'Ondulés et bouclés', 'Uniquement crépus', 'Uniquement décolorés'], answer: 1, explain: 'La forme légère et régulière met en valeur le mouvement naturel.' }
    ]
  },
  {
    id: 'couches-longues',
    title: 'Les couches longues (180°)',
    icon: '≋',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'longues',
    elevation: 180,
    summary: 'Des couches plus courtes en haut qui gardent la longueur : mouvement et légèreté sur cheveux longs.',
    intro: 'Les couches longues (ou « dégradé long », « layers ») s’obtiennent en élevant les mèches à 180°, au-dessus de la tête, et en les coupant vers un guide fixe placé au sommet. Les cheveux du dessus deviennent plus courts que ceux du dessous : la longueur est préservée tout en apportant du mouvement.',
    tools: ['Ciseaux droits', 'Ciseaux sculpteurs', 'Peigne', 'Pinces'],
    tech: [
      ['Sectionnement', 'Sections horizontales ou en pivot depuis le sommet.'],
      ['Élévation', '180° : les mèches sont tirées tout droit vers le plafond.'],
      ['Guide', 'Guide fixe au sommet : toutes les mèches sont ramenées au même point.'],
      ['Projection', 'Verticale, vers le haut.'],
      ['Angle des doigts', 'Horizontal (parallèle au sol) ou légèrement incliné pour arrondir.'],
      ['Tension', 'Moyenne.']
    ],
    steps: [
      ['Couper le contour', 'Définir d’abord la longueur extérieure à 0° (ligne droite ou en U).'],
      ['Créer le guide au sommet', 'Isoler une mèche au sommet et décider de la longueur de la couche la plus courte.'],
      ['Ramener à 180°', 'Peigner chaque section vers le haut jusqu’au guide fixe.'],
      ['Couper horizontalement', 'Couper ce qui dépasse du guide, doigts parallèles au sol.'],
      ['Côtés et devant', 'Ramener aussi les mèches des côtés au guide : les couches encadrent le visage.'],
      ['Vérifier le contour', 'S’assurer que la ligne extérieure n’a pas été raccourcie.'],
      ['Texturer', 'Pointcut ou slicing pour fondre les couches si nécessaire.']
    ],
    keys: [
      'Guide fixe au sommet + 180° = longueurs progressives.',
      'Plus le guide est court, plus les couches sont marquées.',
      'Le contour se coupe en premier pour sécuriser la longueur.'
    ],
    mistakes: [
      'Guide trop court : on perd trop d’épaisseur sur les pointes.',
      'Laisser glisser le guide : couches irrégulières.',
      'Ne pas prévenir le client que le volume sera plus léger.'
    ],
    quiz: [
      { q: 'Pour des couches longues, on élève les mèches à…', options: ['0°', '45°', '90°', '180°'], answer: 3, explain: 'À 180° vers un guide fixe, les couches du dessus sont plus courtes.' },
      { q: 'Le guide est…', options: ['Mobile dans la nuque', 'Fixe au sommet', 'Fixe dans la nuque', 'Inexistant'], answer: 1, explain: 'Toutes les mèches sont ramenées vers le guide du sommet.' },
      { q: 'Que coupe-t-on en premier ?', options: ['Les couches', 'La frange', 'Le contour (longueur)', 'La nuque à la tondeuse'], answer: 2, explain: 'On sécurise la longueur extérieure avant de travailler les couches.' }
    ]
  },
  {
    id: 'frange',
    title: 'Les franges',
    icon: '⌒',
    level: 'Débutant',
    duration: '15 min',
    silhouette: 'frange',
    elevation: 0,
    summary: 'Frange droite, effilée, rideau : choisir selon le visage et couper sans mauvaise surprise.',
    intro: 'La frange est la zone la plus visible d’une coupe : une erreur s’y voit immédiatement. Elle se découpe en triangle à partir du sommet du front et se coupe avec une tension minimale, car elle remonte en séchant. Les épis frontaux doivent être repérés avant de commencer.',
    tools: ['Ciseaux droits', 'Peigne fin', 'Pinces', 'Ciseaux sculpteurs (frange effilée)'],
    tech: [
      ['Sectionnement', 'Triangle : sommet à environ 5 cm de la ligne frontale, côtés jusqu’aux coins externes des sourcils.'],
      ['Élévation', '0° pour une frange droite ; légère élévation et sur-direction pour une frange rideau.'],
      ['Guide', 'Guide au centre (frange droite) ou guide fixe au centre pour une frange rideau qui s’allonge vers les côtés.'],
      ['Projection', 'Naturelle, vers le bas.'],
      ['Angle des doigts', 'Horizontal (droite) ou en V inversé (rideau).'],
      ['Tension', 'Aucune ou très faible. Couper plus long que voulu.']
    ],
    steps: [
      ['Repérer les épis', 'Peigner la frange dans plusieurs directions à sec ou humide pour voir comment elle tombe.'],
      ['Sectionner le triangle', 'Isoler la frange, pincer le reste.'],
      ['Couper une première longueur', 'Couper 1 cm plus long que la longueur finale, au centre.'],
      ['Étendre vers les côtés', 'Suivre le guide central, sans tension, en petites bouchées.'],
      ['Sécher', 'Sécher la frange en la plaquant pour voir sa vraie longueur.'],
      ['Ajuster à sec', 'Pointcut vertical pour adoucir et ajuster la longueur finale.']
    ],
    keys: [
      'Toujours couper plus long : on peut raccourcir, jamais rallonger.',
      'Pas de tension : la frange remonte en séchant (jusqu’à 1 cm et plus sur cheveux ondulés).',
      'Frange rideau : longueur minimale au centre, au niveau des pommettes sur les côtés.'
    ],
    mistakes: [
      'Couper la frange mouillée et tendue : trop courte une fois sèche.',
      'Ne pas tenir compte d’un épi frontal.',
      'Triangle trop profond : frange trop épaisse et lourde.'
    ],
    quiz: [
      { q: 'Pourquoi couper une frange sans tension ?', options: ['Parce qu’elle remonte en séchant', 'Pour aller plus vite', 'Pour éviter les fourches', 'Ce n’est pas important'], answer: 0, explain: 'Avec de la tension, la frange sera plus courte une fois sèche.' },
      { q: 'Quelle forme a la section d’une frange classique ?', options: ['Un carré', 'Un triangle', 'Un cercle', 'Une bande horizontale sur toute la tête'], answer: 1, explain: 'Le triangle part du sommet du front vers les coins des sourcils.' },
      { q: 'Dans une frange rideau, où se trouve la longueur la plus courte ?', options: ['Sur les côtés', 'Au centre', 'Partout pareil', 'Derrière les oreilles'], answer: 1, explain: 'Elle est courte au centre et s’allonge vers les tempes.' }
    ]
  },
  {
    id: 'pixie',
    title: 'La coupe courte féminine (pixie)',
    icon: '✦',
    level: 'Avancé',
    duration: '35 min',
    silhouette: 'pixie',
    elevation: 90,
    summary: 'Contours courts, dessus texturé : une coupe qui combine plusieurs élévations et techniques.',
    intro: 'La coupe pixie combine des contours très courts (nuque et oreilles), un dessus plus long et texturé, et souvent une frange déstructurée. Elle demande de maîtriser le travail ciseaux sur peigne, les couches à 90° et la texturisation. Elle met en valeur les traits du visage et la nuque.',
    tools: ['Ciseaux droits', 'Ciseaux sculpteurs', 'Peigne de coupe', 'Tondeuse avec sabots (option)', 'Rasoir (option)'],
    tech: [
      ['Sectionnement', 'Séparer le dessus (zone du sommet) des contours (côtés et nuque).'],
      ['Élévation', '90° sur le dessus, graduation forte (45–90°) sur la nuque, ciseaux sur peigne au contour.'],
      ['Guide', 'Guide mobile ; raccord entre les zones par contrôle croisé.'],
      ['Projection', 'Perpendiculaire ; sur-direction vers l’avant sur la frange.'],
      ['Angle des doigts', 'Suivant la courbe de la tête.'],
      ['Tension', 'Légère sur le contour d’oreilles et la nuque.']
    ],
    steps: [
      ['Contours d’abord', 'Dessiner le contour d’oreilles et la nuque (ciseaux sur peigne ou tondeuse).'],
      ['Graduer la nuque', 'Remonter avec une graduation serrée jusqu’à l’occipital.'],
      ['Dessus à 90°', 'Guide au sommet, couches uniformes sur le dessus.'],
      ['Raccorder', 'Fondre la zone graduée et le dessus par sections verticales.'],
      ['Frange', 'Ramener vers l’avant, couper en pointcut pour un effet déstructuré.'],
      ['Texturer', 'Slicing ou pointcut profond pour enlever du poids et donner du mouvement.'],
      ['Finitions à sec', 'Contrôler les contours, nettoyer la nuque.']
    ],
    keys: [
      'L’équilibre entre contours courts et dessus texturé fait la réussite de la coupe.',
      'Travailler à sec pour les finitions : la texture se voit mieux.',
      'Respecter les épis de nuque.'
    ],
    mistakes: [
      'Un raccord marqué entre la nuque et le dessus (« marche »).',
      'Trop désépaissir sur cheveux fins : effet clairsemé.',
      'Contour d’oreille asymétrique.'
    ],
    quiz: [
      { q: 'Par quoi commence-t-on souvent une coupe pixie ?', options: ['Les contours', 'La frange', 'La couleur', 'Le séchage'], answer: 0, explain: 'Les contours définissent le cadre de la coupe.' },
      { q: 'Quelle technique permet de couper très court au contour sans tondeuse ?', options: ['Ciseaux sur peigne', 'Coupe à 180°', 'Coupe à plat 0°', 'Mise en plis'], answer: 0, explain: 'Le peigne sert de guide et les ciseaux coupent ce qui dépasse.' },
      { q: 'Le principal risque sur cheveux fins est…', options: ['Trop désépaissir', 'Pas assez de volume en nuque', 'Couper trop long', 'Une frange trop épaisse'], answer: 0, explain: 'Les cheveux fins ont peu de densité : la texturisation doit être légère.' }
    ]
  },
  {
    id: 'degrade-homme',
    title: 'Le dégradé homme (fade)',
    icon: '▤',
    level: 'Intermédiaire',
    duration: '35 min',
    silhouette: 'fade',
    elevation: 90,
    summary: 'Transition progressive de la peau (ou très court) vers le long à la tondeuse et aux ciseaux.',
    intro: 'Le dégradé (fade) crée une transition très progressive entre une zone très courte sur le bas des côtés et de la nuque, et une longueur plus importante sur le dessus. Il se travaille à la tondeuse avec plusieurs sabots, en effaçant chaque ligne de démarcation, puis se raccorde au dessus aux ciseaux. On distingue le low fade (bas), le mid fade (milieu) et le high fade (haut).',
    tools: ['Tondeuse avec sabots (0,5 à 4)', 'Tondeuse de finition', 'Ciseaux', 'Peigne de coupe', 'Brosse à cou'],
    tech: [
      ['Sectionnement', 'Délimiter le dessus (au niveau de l’angle de la tête, « parietal ridge ») et les côtés.'],
      ['Élévation', 'Tondeuse : on travaille en remontant avec un mouvement de bascule (« flick ») du poignet. Dessus : 90°.'],
      ['Guide', 'Lignes de référence pour chaque sabot.'],
      ['Projection', 'Dessus : perpendiculaire, sur-direction vers l’arrière.'],
      ['Angle des doigts', 'Ciseaux sur peigne pour le raccord.'],
      ['Tension', '—']
    ],
    steps: [
      ['Choisir le type de dégradé', 'Déterminer la hauteur (low, mid, high) et la longueur la plus courte.'],
      ['Ligne de base', 'Avec le sabot le plus long des côtés, tondre tout le côté et la nuque.'],
      ['Première ligne', 'Avec un sabot plus court, tracer la ligne de dégradé à la hauteur choisie.'],
      ['Effacer les lignes', 'Avec le sabot intermédiaire (ou le levier mi-ouvert), effacer la démarcation par un mouvement de bascule.'],
      ['Descendre progressivement', 'Répéter avec des sabots de plus en plus courts, chaque fois un peu plus bas.'],
      ['Dessus aux ciseaux', 'Couper le dessus à 90° puis raccorder en ciseaux sur peigne.'],
      ['Contours', 'Contour d’oreille, pattes et nuque à la tondeuse de finition.']
    ],
    keys: [
      'Chaque zone doit être plus courte que celle du dessus, sans ligne visible.',
      'Le mouvement de bascule (on écarte la tondeuse de la tête en remontant) crée la transition.',
      'Vérifier sous plusieurs éclairages : les lignes se voient mieux en lumière rasante.'
    ],
    mistakes: [
      'Monter trop haut avec le sabot court : on ne peut plus rattraper.',
      'Garder la tondeuse à plat en remontant : ligne dure au lieu d’un fondu.',
      'Raccord dessus/côtés en « marche ».'
    ],
    quiz: [
      { q: 'Que signifie « high fade » ?', options: ['Un dégradé qui monte haut sur les côtés', 'Une coupe longue', 'Un dégradé au rasoir uniquement', 'Une frange haute'], answer: 0, explain: 'La zone la plus courte monte haut, près de l’angle de la tête.' },
      { q: 'Comment efface-t-on une ligne de démarcation ?', options: ['Avec un sabot intermédiaire et un mouvement de bascule', 'Avec des ciseaux sculpteurs', 'En mouillant les cheveux', 'Avec un sabot plus long à plat'], answer: 0, explain: 'Le mouvement de bascule fond progressivement les longueurs.' },
      { q: 'Avec quoi raccorde-t-on le dessus aux côtés ?', options: ['Ciseaux sur peigne', 'Rasoir à 180°', 'Tondeuse sans sabot', 'Fer à lisser'], answer: 0, explain: 'Le ciseaux sur peigne permet un raccord progressif.' }
    ]
  },
  {
    id: 'taper',
    title: 'Le taper',
    icon: '◣',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'taper',
    elevation: null,
    summary: 'Un dégradé discret limité aux pattes et à la nuque : propre, naturel, et qui repousse bien.',
    intro: 'Le taper raccourcit progressivement les cheveux uniquement sur les contours : les pattes (tempes) et la nuque. Le reste des côtés garde sa longueur. C’est la grande différence avec le fade, qui fait remonter le dégradé sur tout le tour de la tête. Le résultat est net mais naturel, et la coupe repousse sans « ligne » visible. On parle de low taper quand il reste très bas, de mid taper quand il monte un peu plus haut. Le taper se combine avec presque tous les dessus : middle part, frange courte, frange longue, coiffé en arrière.',
    tools: ['Tondeuse avec sabots (0,5 à 3)', 'Tondeuse de finition', 'Ciseaux', 'Peigne de coupe', 'Brosse à cou'],
    tech: [
      ['Zones', 'Uniquement les pattes et la nuque, sur 2 à 4 cm de hauteur. Le reste des côtés n’est pas touché par le dégradé.'],
      ['Différence avec le fade', 'Fade : le dégradé fait le tour complet de la tête, au-dessus des oreilles compris. Taper : seulement les contours, ce qui laisse plus de densité.'],
      ['Longueurs', 'Exemple : côtés au sabot 3, puis 2, 1 et 0,5 tout en bas des pattes et de la nuque. Avec un skin taper, on termine à la peau.'],
      ['Geste', 'Mouvement de bascule du poignet en remontant (on écarte la tondeuse de la tête) pour fondre chaque longueur dans la suivante.'],
      ['Contours', 'Ligne de nuque naturelle (non carrée) et contour d’oreille propre. Le taper doit sembler « fait sans effort ».'],
      ['Tension', '—']
    ],
    steps: [
      ['Choisir la hauteur', 'Low taper (juste au-dessus du contour) ou mid taper (un peu plus haut). La hauteur maximale reste sous la ligne de l’oreille.'],
      ['Côtés à la longueur de base', 'Couper les côtés au sabot le plus long choisi (par exemple le 3), ou aux ciseaux sur peigne pour un rendu plus doux.'],
      ['Première transition', 'Sabot inférieur sur les pattes et la nuque uniquement, sur 3 à 4 cm, avec un mouvement de bascule.'],
      ['Descendre progressivement', 'Sabot suivant, un peu plus bas à chaque fois. Ne jamais monter plus haut que la transition précédente.'],
      ['Fondre les lignes', 'Effacer chaque démarcation avec le levier de la tondeuse mi-ouvert ou le sabot intermédiaire.'],
      ['Contours', 'Tondeuse de finition : pattes, tour d’oreille, nuque. Garder une forme naturelle.'],
      ['Raccord avec le dessus', 'Ciseaux sur peigne entre les côtés et le dessus, puis coupe du dessus selon le style choisi.']
    ],
    keys: [
      'Le taper concerne seulement les pattes et la nuque.',
      'Chaque transition est plus basse que la précédente.',
      'Un bon taper ne laisse aucune ligne visible, même en lumière rasante.',
      'Il repousse de manière très naturelle : c’est un argument pour les clients qui ne reviennent pas souvent.'
    ],
    mistakes: [
      'Monter le sabot court trop haut : on obtient un fade involontaire.',
      'Une transition dure par manque de bascule.',
      'Pattes asymétriques : comparer face au miroir.',
      'Nuque carrée trop marquée qui casse l’effet naturel.'
    ],
    quiz: [
      { q: 'Où se situe le dégradé dans un taper ?', options: ['Sur tout le tour de la tête', 'Uniquement aux pattes et à la nuque', 'Sur le dessus', 'Sur la frange'], answer: 1, explain: 'Le taper ne touche que les contours, contrairement au fade.' },
      { q: 'Quelle est la principale différence avec un fade ?', options: ['Le fade est fait aux ciseaux', 'Le fade remonte sur tout le pourtour, le taper reste sur les contours', 'Le taper se fait au rasoir', 'Il n’y a aucune différence'], answer: 1, explain: 'Le fade fait le tour complet, le taper se limite aux pattes et à la nuque.' },
      { q: 'Comment fond-on les transitions ?', options: ['Mouvement de bascule et levier mi-ouvert', 'En appuyant fort la tondeuse', 'Avec des ciseaux à effiler à la racine', 'En mouillant beaucoup'], answer: 0, explain: 'La bascule et le levier créent une transition progressive.' }
    ]
  },
  {
    id: 'homme-ciseaux',
    title: 'La coupe homme classique aux ciseaux',
    icon: '▥',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'homme',
    elevation: 90,
    summary: 'Couches courtes, ciseaux sur peigne, contours nets : la base du barbier.',
    intro: 'La coupe homme classique se réalise entièrement aux ciseaux : couches à 90° sur le dessus, graduation sur les côtés et la nuque, et ciseaux sur peigne pour les zones très courtes. Elle développe la précision et la vitesse du geste du pouce.',
    tools: ['Ciseaux droits 6" ou plus', 'Peigne de barbier (dents fines et larges)', 'Tondeuse de finition'],
    tech: [
      ['Sectionnement', 'Dessus / côtés / nuque.'],
      ['Élévation', '90° dessus, 45–90° côtés, ciseaux sur peigne en contour.'],
      ['Guide', 'Guide mobile.'],
      ['Projection', 'Perpendiculaire.'],
      ['Angle des doigts', 'Parallèle à la tête sur le dessus, incliné sur les côtés.'],
      ['Tension', 'Moyenne.']
    ],
    steps: [
      ['Guide de dessus', 'Bande centrale du front au sommet, longueur souhaitée, à 90°.'],
      ['Dessus', 'Sections horizontales ou verticales en suivant le guide mobile.'],
      ['Côtés', 'Sections verticales, graduation en réduisant la longueur vers le bas.'],
      ['Nuque', 'Ciseaux sur peigne : le peigne remonte, les ciseaux coupent ce qui dépasse, lame fixe parallèle au peigne.'],
      ['Raccord', 'Contrôle croisé entre les côtés et le dessus.'],
      ['Contours', 'Pattes, oreilles, nuque (carrée, arrondie ou dégradée).']
    ],
    keys: [
      'En ciseaux sur peigne, la lame fixe reste parallèle au peigne : seul le pouce bouge.',
      'Garder un rythme régulier, sans « mâcher » les cheveux.',
      'Toujours vérifier la symétrie des pattes face au miroir.'
    ],
    mistakes: [
      'Ciseaux et peigne qui ne remontent pas ensemble : trous dans la nuque.',
      'Lame fixe qui bouge : ligne irrégulière.',
      'Pattes à des hauteurs différentes.'
    ],
    quiz: [
      { q: 'En ciseaux sur peigne, la lame fixe doit être…', options: ['Parallèle au peigne', 'Perpendiculaire au peigne', 'Posée sur la peau', 'Hors du peigne'], answer: 0, explain: 'Elle suit le peigne pour couper exactement ce qui dépasse.' },
      { q: 'Quel doigt actionne les ciseaux ?', options: ['L’annulaire', 'Le pouce', 'L’index', 'Le majeur'], answer: 1, explain: 'Seul le pouce bouge : la lame fixe reste stable.' },
      { q: 'Comment vérifier les pattes ?', options: ['Face au miroir, en comparant les deux côtés', 'De dos', 'Au toucher seulement', 'Ce n’est pas utile'], answer: 0, explain: 'Le miroir permet de comparer simultanément les deux côtés.' }
    ]
  },
  {
    id: 'middle-part',
    title: 'La middle part (raie au milieu)',
    icon: '⋀',
    level: 'Intermédiaire',
    duration: '35 min',
    silhouette: 'middlepart',
    elevation: 90,
    summary: 'Raie centrale et longueurs qui tombent en rideau de chaque côté du visage : la coupe « curtains ».',
    intro: 'La middle part (ou coupe « curtains ») se porte avec une raie au milieu. Les longueurs du dessus s’ouvrent en rideau de chaque côté du front et tombent environ au niveau des pommettes ou des sourcils. Les côtés sont plus courts, souvent avec un taper. Tout repose sur le diagnostic de l’épi frontal (la raie doit pouvoir tomber au centre) et sur une sur-direction vers l’arrière qui garde de la longueur devant.',
    tools: ['Ciseaux droits', 'Ciseaux sculpteurs', 'Peigne de coupe', 'Pinces', 'Tondeuse (côtés)'],
    tech: [
      ['Sectionnement', 'Raie médiane du front au sommet. Le dessus est séparé des côtés au niveau de l’angle de la tête.'],
      ['Élévation', '90° sur le dessus pour des couches qui bougent ; 0° pour définir la longueur des rideaux devant.'],
      ['Guide', 'Guide de longueur devant (pommettes ou sourcils), puis guide mobile vers l’arrière.'],
      ['Projection', 'Sur-direction vers l’arrière : les mèches avant gardent plus de longueur et s’ouvrent en rideau.'],
      ['Angle des doigts', 'En diagonale, du court (arrière) vers le long (avant) de chaque côté de la raie.'],
      ['Tension', 'Légère devant : le rideau remonte un peu en séchant.']
    ],
    steps: [
      ['Diagnostic des épis', 'Vérifier l’épi frontal et le tourbillon : la raie doit pouvoir tomber au centre. Si un épi la repousse, le prévoir au séchage (brushing) ou adapter la raie.'],
      ['Tracer la raie médiane', 'Du milieu du front au sommet. Pincer chaque moitié.'],
      ['Côtés', 'Ciseaux sur peigne ou sabots longs, avec un taper léger sur les contours. Garder assez de longueur pour soutenir le rideau.'],
      ['Définir la longueur du rideau', 'Ramener les mèches avant à plat (0°) de chaque côté et couper au niveau des pommettes ou des sourcils, en diagonale.'],
      ['Couches du dessus', 'Sections verticales à 90° avec sur-direction vers l’arrière : la longueur augmente vers l’avant.'],
      ['Raccorder', 'Contrôle croisé entre le dessus et les côtés, symétrie des deux rideaux face au miroir.'],
      ['Texturiser', 'Pointcut sur les pointes du rideau et légère texture sur le dessus pour que les mèches s’ouvrent.'],
      ['Séchage', 'Sécher les racines de part et d’autre de la raie en les dirigeant vers l’extérieur, puis vers l’arrière.']
    ],
    keys: [
      'La raie doit tomber au centre : l’épi frontal décide.',
      'La sur-direction vers l’arrière crée le rideau.',
      'Les deux rideaux doivent être parfaitement symétriques.',
      'Le séchage des racines fait la moitié de la coupe.'
    ],
    mistakes: [
      'Couper le rideau tendu et mouillé : trop court une fois sec.',
      'Côtés trop courts qui ne soutiennent plus les longueurs.',
      'Ignorer un épi frontal : la raie ne tient pas au milieu.',
      'Asymétrie entre le rideau gauche et le droit.'
    ],
    quiz: [
      { q: 'Comment garder de la longueur devant dans une middle part ?', options: ['Sur-diriger les mèches vers l’arrière avant de couper', 'Couper à 180° vers le sommet', 'Raser les côtés', 'Couper mouillé avec tension'], answer: 0, explain: 'La sur-direction vers l’arrière laisse les mèches avant plus longues.' },
      { q: 'Que faut-il vérifier avant tout ?', options: ['La porosité', 'L’épi frontal et le tourbillon', 'La couleur', 'La longueur de la nuque'], answer: 1, explain: 'La raie doit pouvoir tomber naturellement au centre.' },
      { q: 'Jusqu’où descend généralement le rideau ?', options: ['Au menton', 'Aux pommettes ou aux sourcils', 'Aux épaules', 'Au sommet du front'], answer: 1, explain: 'Le rideau encadre le visage entre les sourcils et les pommettes.' }
    ]
  },
  {
    id: 'short-fringe',
    title: 'La short fringe (frange courte)',
    icon: '▔',
    level: 'Intermédiaire',
    duration: '30 min',
    silhouette: 'shortfringe',
    elevation: 90,
    summary: 'Dessus court et texturé ramené vers l’avant, frange haute sur le front : la base du crop.',
    intro: 'La short fringe (frange courte, aussi appelée crop ou French crop) ramène le dessus vers l’avant, avec une frange courte qui s’arrête haut sur le front, à 2 ou 3 cm au-dessus des sourcils. Les côtés sont généralement en fade ou en taper. La frange peut être droite et nette, ou déstructurée par un pointcut profond (crop texturé). C’est une coupe très graphique : la ligne de frange doit être parfaitement maîtrisée.',
    tools: ['Tondeuse avec sabots', 'Ciseaux droits', 'Ciseaux sculpteurs', 'Peigne de coupe'],
    tech: [
      ['Sectionnement', 'Dessus séparé des côtés au niveau de l’angle de la tête. La frange correspond au triangle avant.'],
      ['Élévation', '90° sur le dessus ; 0° pour la ligne de frange.'],
      ['Guide', 'Guide au sommet (3 à 5 cm), puis guide mobile vers l’avant.'],
      ['Projection', 'Sur-direction vers l’avant : tout le dessus converge vers la frange.'],
      ['Angle des doigts', 'Parallèle à la tête sur le dessus ; horizontal pour la frange droite.'],
      ['Tension', 'Très légère sur la frange.']
    ],
    steps: [
      ['Repérer l’épi frontal', 'Un épi marqué fait relever la frange : il faut alors laisser un peu plus de longueur.'],
      ['Côtés', 'Fade ou taper selon la demande (voir les modules correspondants).'],
      ['Guide du dessus', 'Couper une bande centrale du sommet vers l’avant, à 90°, à la longueur choisie.'],
      ['Couches vers l’avant', 'Sections verticales, sur-direction vers l’avant, guide mobile.'],
      ['Ligne de frange', 'Peigner la frange à plat vers l’avant, sans tension, et couper la ligne (droite ou légèrement arrondie).'],
      ['Texture', 'Pointcut profond sur la frange et le dessus pour un crop texturé, ou ligne nette pour un French crop classique.'],
      ['Raccord et finitions', 'Raccorder le dessus aux côtés aux ciseaux sur peigne. Contrôler la ligne de frange face au miroir.'],
      ['Coiffage', 'Sécher vers l’avant, cire ou pâte mate pour séparer les mèches.']
    ],
    keys: [
      'Tout le dessus converge vers l’avant.',
      'La frange s’arrête haut sur le front, 2 à 3 cm au-dessus des sourcils.',
      'La texture se fait au pointcut, pas en effilant à la racine.',
      'Le raccord avec les côtés doit rester invisible.'
    ],
    mistakes: [
      'Frange coupée tendue : elle remonte trop une fois sèche.',
      'Épi frontal ignoré : la frange se dresse.',
      'Trop effiler le dessus : effet clairsemé.',
      'Ligne de frange de travers.'
    ],
    quiz: [
      { q: 'Dans quelle direction sur-dirige-t-on le dessus d’une short fringe ?', options: ['Vers l’arrière', 'Vers l’avant', 'Vers les côtés', 'Vers le haut à 180°'], answer: 1, explain: 'Tout le dessus converge vers la frange, donc vers l’avant.' },
      { q: 'Comment créer un crop texturé ?', options: ['Pointcut profond sur la frange et le dessus', 'Effilage à la racine', 'Coupe à 0° partout', 'Rasoir sur cheveux secs'], answer: 0, explain: 'Le pointcut profond casse la ligne et crée de la texture.' },
      { q: 'Où s’arrête généralement une frange courte ?', options: ['Sur les sourcils', 'Haut sur le front, quelques centimètres au-dessus des sourcils', 'Sous les yeux', 'Au sommet de la tête'], answer: 1, explain: 'C’est ce qui la distingue de la frange longue.' }
    ]
  },
  {
    id: 'long-fringe',
    title: 'La long fringe (frange longue)',
    icon: '▼',
    level: 'Intermédiaire',
    duration: '35 min',
    silhouette: 'longfringe',
    elevation: 90,
    summary: 'Dessus long ramené vers l’avant, frange texturée qui couvre le front jusqu’aux sourcils.',
    intro: 'La long fringe (frange longue texturée) garde de la longueur sur le dessus, ramenée vers l’avant, avec une frange qui tombe sur le front jusqu’aux sourcils, voire plus bas. La frange s’allonge souvent vers les tempes pour se fondre dans les côtés. Les côtés peuvent être en taper ou plus longs. Le mouvement vient des couches du dessus et d’une texturisation légère des pointes.',
    tools: ['Ciseaux droits', 'Ciseaux sculpteurs', 'Peigne de coupe', 'Pinces', 'Tondeuse (contours)'],
    tech: [
      ['Sectionnement', 'Dessus séparé des côtés au niveau de l’angle de la tête ; frange en triangle large jusqu’aux tempes.'],
      ['Élévation', '90° sur le dessus ; 0° pour la longueur de frange.'],
      ['Guide', 'Longueur de frange d’abord (centre, aux sourcils), puis guide mobile vers le sommet.'],
      ['Projection', 'Sur-direction vers l’avant pour garder de la longueur sur la frange.'],
      ['Angle des doigts', 'Légèrement arrondi : la frange est plus courte au centre et plus longue vers les tempes.'],
      ['Tension', 'Aucune sur la frange : couper plus long que voulu et ajuster à sec.']
    ],
    steps: [
      ['Diagnostic', 'Forme du front, épi frontal, densité. Une frange longue alourdit le visage : adapter la longueur.'],
      ['Côtés', 'Taper sur les contours ; garder de la longueur au-dessus des oreilles pour soutenir le volume.'],
      ['Longueur de frange', 'Peigner la frange à plat vers l’avant, couper au centre au niveau des sourcils (1 cm plus long si cheveux mouillés).'],
      ['Arrondir vers les tempes', 'Prolonger la ligne en l’allongeant vers les tempes pour fondre la frange dans les côtés.'],
      ['Couches du dessus', 'Sections verticales à 90°, sur-direction vers l’avant, guide mobile jusqu’au sommet.'],
      ['Raccord', 'Contrôle croisé dessus/côtés aux ciseaux sur peigne.'],
      ['Texturiser', 'Pointcut vertical sur la frange et légère utilisation des sculpteurs à mi-longueur pour alléger.'],
      ['Ajuster à sec', 'Sécher vers l’avant, puis rectifier la longueur de frange au pointcut.']
    ],
    keys: [
      'La frange se coupe sans tension et se rectifie à sec.',
      'Elle est plus courte au centre et s’allonge vers les tempes.',
      'Le dessus est sur-dirigé vers l’avant pour garder la longueur.',
      'La texture rend la frange légère : elle ne doit pas faire « casque ».'
    ],
    mistakes: [
      'Frange trop épaisse : effet casque.',
      'Frange coupée mouillée et tendue : trop courte.',
      'Côtés trop courts qui déséquilibrent le volume du dessus.',
      'Effiler à la racine : les mèches courtes se dressent.'
    ],
    quiz: [
      { q: 'Jusqu’où tombe généralement une long fringe ?', options: ['Haut sur le front', 'Jusqu’aux sourcils ou plus bas', 'Aux épaules', 'Elle est coiffée en arrière'], answer: 1, explain: 'C’est ce qui la distingue de la short fringe.' },
      { q: 'Quelle forme donner à la ligne de frange ?', options: ['Plus courte au centre, plus longue vers les tempes', 'Parfaitement carrée', 'Plus longue au centre', 'En V très pointu'], answer: 0, explain: 'L’allongement vers les tempes la fond dans les côtés.' },
      { q: 'Comment éviter l’effet casque ?', options: ['Texturiser la frange (pointcut, sculpteurs à mi-longueur)', 'Couper à 0° partout', 'Ajouter de la tension', 'Couper plus court sur les côtés'], answer: 0, explain: 'La texture allège la frange et lui donne du mouvement.' }
    ]
  },
  {
    id: 'boucles',
    title: 'Couper les cheveux bouclés à sec',
    icon: '➰',
    level: 'Avancé',
    duration: '30 min',
    silhouette: 'boucles',
    elevation: null,
    summary: 'Couper boucle par boucle, à sec, en respectant le ressort naturel du cheveu.',
    intro: 'Les cheveux bouclés et crépus se rétractent en séchant (parfois de plus de la moitié de leur longueur étirée). La coupe à sec, boucle par boucle, permet de voir la forme réelle et de sculpter le volume. On travaille sur cheveux propres, secs, coiffés dans leur état naturel, sans tension.',
    tools: ['Ciseaux droits bien affûtés', 'Pinces', 'Diffuseur', 'Pas de rasoir ni de ciseaux à effiler'],
    tech: [
      ['Sectionnement', 'Pas de sections strictes : on travaille par groupes de boucles, en suivant leur chute naturelle.'],
      ['Élévation', 'Naturelle : la boucle est coupée là où elle tombe.'],
      ['Guide', 'Visuel : on sculpte la silhouette globale.'],
      ['Projection', 'Naturelle.'],
      ['Angle des doigts', 'On ne pince pas la boucle : on la tient délicatement ou pas du tout.'],
      ['Tension', 'Aucune.']
    ],
    steps: [
      ['Observer', 'Cheveux secs et définis : repérer les différents motifs de boucles (souvent plus serrés dans la nuque).'],
      ['Définir la silhouette', 'Choisir la forme globale (ronde, en triangle inversé, longue en couches…).'],
      ['Couper boucle par boucle', 'Isoler une boucle, couper au niveau de la courbe, jamais au milieu d’une ligne droite.'],
      ['Équilibrer', 'Reculer souvent pour voir la forme dans son ensemble, de face et de profil.'],
      ['Volume et racines', 'Couper des boucles plus courtes au sommet pour donner du volume si souhaité.'],
      ['Finir', 'Hydrater, définir les boucles, diffuser, puis ajuster.']
    ],
    keys: [
      'Couper sec et sans tension : ce que l’on voit est le résultat final.',
      'Respecter le rétrécissement (« shrinkage ») du cheveu.',
      'Éviter le rasoir et les ciseaux à effiler qui créent des frisottis.'
    ],
    mistakes: [
      'Couper mouillé et tendu : résultat beaucoup plus court que prévu.',
      'Effiler : les pointes se cassent et frisottent.',
      'Ne pas reculer pour regarder la silhouette.'
    ],
    quiz: [
      { q: 'Pourquoi couper les cheveux bouclés à sec ?', options: ['Pour voir la forme réelle et le rétrécissement', 'Parce que c’est plus rapide', 'Pour éviter le shampooing', 'Pour mieux utiliser le rasoir'], answer: 0, explain: 'Le cheveu bouclé se rétracte en séchant : à sec, on voit le résultat final.' },
      { q: 'Quel outil faut-il éviter sur les cheveux bouclés ?', options: ['Ciseaux droits', 'Pinces', 'Rasoir et ciseaux à effiler', 'Diffuseur'], answer: 2, explain: 'Ils abîment les pointes et créent des frisottis.' },
      { q: 'Où coupe-t-on une boucle ?', options: ['Au milieu d’une partie droite', 'Au niveau de la courbe de la boucle', 'À la racine', 'N’importe où'], answer: 1, explain: 'Couper sur la courbe préserve la forme du ressort.' }
    ]
  },
  {
    id: 'effilage',
    title: 'Effilage et texturisation',
    icon: '⋔',
    level: 'Intermédiaire',
    duration: '20 min',
    silhouette: 'effilage',
    elevation: null,
    summary: 'Pointcut, slicing, ciseaux sculpteurs : enlever du poids et créer du mouvement avec maîtrise.',
    intro: 'La texturisation enlève du volume ou adoucit une ligne sans changer la longueur globale. Elle se fait avec la pointe des ciseaux (pointcut), en glissant les lames entrouvertes (slicing), ou avec des ciseaux sculpteurs (à effiler). Elle se pratique avec parcimonie : on peut toujours en enlever plus, jamais en remettre.',
    tools: ['Ciseaux droits', 'Ciseaux sculpteurs (dentés)', 'Rasoir (selon la technique et la nature du cheveu)'],
    tech: [
      ['Pointcut', 'Couper la pointe de la mèche avec la pointe des ciseaux, à la verticale : adoucit une ligne.'],
      ['Point-to-point', 'Pointcut plus profond (1 à 3 cm) : retire du poids sur les pointes.'],
      ['Slicing', 'Lames entrouvertes qui glissent le long de la mèche : crée du mouvement. Ciseaux très affûtés et cheveux secs ou à peine humides.'],
      ['Ciseaux sculpteurs', 'Une ou deux coupes à mi-longueur : retire de la masse. Jamais à la racine sur cheveux qui gonflent.'],
      ['Twist cut', 'Torsader la mèche puis effiler : enlève du poids en douceur.'],
      ['Règle d’or', 'Peu, régulier, et toujours vérifier au fur et à mesure.']
    ],
    steps: [
      ['Analyser', 'Où est le poids ? Où veut-on du mouvement ? Le cheveu supporte-t-il l’effilage (pas les cheveux très fins ou bouclés) ?'],
      ['Choisir la technique', 'Ligne à adoucir → pointcut ; masse à retirer → sculpteurs ; mouvement → slicing.'],
      ['Travailler par sections', 'Sections régulières pour un résultat homogène.'],
      ['Doser', 'Une à deux coupes par mèche avec les sculpteurs, à distance de la racine.'],
      ['Vérifier', 'Secouer les cheveux, regarder le résultat, recommencer si nécessaire.']
    ],
    keys: [
      'La pointe des ciseaux est l’outil de précision : ouverture de lame minimale.',
      'Effiler loin de la racine sur cheveux épais pour éviter les mèches qui se dressent.',
      'Le slicing exige des ciseaux parfaitement affûtés.'
    ],
    mistakes: [
      'Effiler à la racine : cheveux courts qui gonflent et soulèvent la chevelure.',
      'Trop effiler des cheveux fins : pointes transparentes.',
      'Fermer complètement les ciseaux en slicing : on coupe la mèche.'
    ],
    quiz: [
      { q: 'Quelle technique adoucit une ligne de coupe ?', options: ['Pointcut', 'Coupe à 0°', 'Rasage', 'Ciseaux sur peigne'], answer: 0, explain: 'La pointe des ciseaux casse la ligne dure.' },
      { q: 'En slicing, les ciseaux…', options: ['Se ferment complètement à chaque passage', 'Restent entrouverts et glissent le long de la mèche', 'Coupent à la racine', 'Sont tenus à l’envers'], answer: 1, explain: 'Les lames entrouvertes glissent sans fermer.' },
      { q: 'Pourquoi éviter d’effiler à la racine sur cheveux épais ?', options: ['Les cheveux courts créés vont gonfler', 'Ça coupe la longueur', 'Ça abîme les ciseaux', 'Ça change la couleur'], answer: 0, explain: 'Les cheveux très courts soutiennent les autres et créent du volume indésirable.' }
    ]
  }
];
