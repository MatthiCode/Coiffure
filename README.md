# Quemen’Hair Académie

Application web pour apprendre le métier de coiffeur·se. Elle fonctionne sur ordinateur, tablette et téléphone, et peut être installée comme une application (PWA).

Le design reprend la ligne artistique de Quemen'Hair : fond blanc, noir encre `#0a0a0a`, rose `#fcb1ff` et `#fbe4fd`, police Maven Pro (dans `vendor/fonts/`), angles droits, listes à filets noirs qui se remplissent de rose au survol et menu plein écran rose sur mobile. Les logos (`icons/`) sont ceux de Quemen'Hair.

Les transitions reprennent aussi celles du site Quemen'Hair : écran de chargement à la première visite, rideau rose avec le logo vert entre les pages, titres révélés ligne par ligne, apparition des blocs au défilement, défilement doux et curseur personnalisé. Elles utilisent GSAP (ScrollTrigger, SplitText) et Lenis, copiés dans `vendor/`. Elles sont désactivées quand le système demande de réduire les animations.

## Contenu

| Espace | Ce qu'on y trouve |
| --- | --- |
| **Coupes** | 16 modules : fondamentaux (avec un simulateur d'élévation 0°→180°), carré droit, carré plongeant, carré gradué, couches uniformes, couches longues, franges, pixie, dégradé homme (fade), taper, coupe homme aux ciseaux, middle part, short fringe, long fringe, cheveux bouclés à sec, effilage et texturisation. Chaque module contient une fiche technique, les étapes, les points clés, les erreurs fréquentes et un quiz. Les termes techniques (guide fixe, élévation, sur-direction, sabot…) ont un petit « i » qui ouvre leur définition. Chaque module propose aussi deux tutos vidéo YouTube choisis pour la coupe, et un lien vers d’autres tutos. |
| **Colorimétrie** | Les hauteurs de ton 1 à 10 avec leur fond d'éclaircissement, les reflets et un décodeur de nuance (ex. 7.43), une étoile d'Oswald interactive pour la neutralisation, les oxydants et les familles de coloration, un calculateur de démarche et un quiz. |
| **Types de cheveux** | Les textures 1A à 4C illustrées, la structure du cheveu, le cycle pilaire, les propriétés (diamètre, densité, porosité, élasticité), l'implantation, un outil de diagnostic et un quiz. |
| **Atelier ciseaux** | L'anatomie des ciseaux, la tenue correcte étape par étape, la tenue en paume, les erreurs, des exercices et un **analyseur caméra**. |

La progression (modules validés, scores des quiz, meilleur score aux ciseaux) est enregistrée sur l'appareil, dans le `localStorage`.

## Analyseur de tenue des ciseaux

L'analyseur utilise la caméra et le modèle [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker), qui détecte les 21 articulations de la main. Tout le calcul se fait **dans le navigateur** : aucune image n'est envoyée ni enregistrée.

Fonctionnement (`js/grip-analysis.js`) :

1. Chaque point de la main est exprimé dans un **repère lié à la paume** (poignet et bases des doigts). Les mouvements de la main entière ou de la caméra n'ont donc pas d'effet : il ne reste que le mouvement des doigts par rapport à la paume.
2. Sur une fenêtre glissante d'environ 1 s, l'analyseur mesure l'amplitude du mouvement de chaque bout de doigt. Il utilise une étendue robuste, qui ignore les points aberrants.
3. Le geste est **correct** quand le pouce bouge et que les autres doigts (qui tiennent la lame fixe) restent presque immobiles. Le critère est le rapport « mouvement du doigt le plus mobile / mouvement du pouce ». Trois niveaux d'exigence sont proposés.
4. Chaque ouverture-fermeture est détectée sur l'axe principal du mouvement du pouce. Une **série de 10 coupes** donne un pourcentage de coupes propres et indique le doigt qui bouge le plus souvent.
5. L'analyseur contrôle aussi que l'index est allongé le long de la branche.

Les doigts sont colorés en direct sur la vidéo : le pouce en rose, les autres doigts en vert s'ils sont stables, en orange ou en rouge s'ils bougent.

> L'analyseur est une aide à l'entraînement. Il ne remplace pas l'œil d'un·e formateur·rice. Les seuils ont été validés sur des mouvements simulés et devront peut-être être ajustés après des essais avec de vrais ciseaux.

## Lancer l'application

Aucune installation n'est nécessaire, il n'y a pas d'étape de build.

- **En local** : `python3 -m http.server 8000` dans ce dossier, puis ouvrir <http://localhost:8000>. On peut aussi ouvrir directement `index.html` : tout fonctionne, mais sans le mode hors ligne.
- **En ligne** : publier le dossier sur n'importe quel hébergement statique en **https**, par exemple GitHub Pages, Netlify ou Vercel. La caméra n'est accessible qu'en https ou sur localhost.

Au premier usage, l'analyseur télécharge le module MediaPipe depuis `cdn.jsdelivr.net` et le modèle depuis `storage.googleapis.com` (environ 8 Mo). Ils sont ensuite mis en cache. Pour les héberger vous-même, définissez `window.COIFFURE_CONFIG = { visionUrl, wasmUrl, modelUrl }` avant `js/analyzer.js`.

## Tests

```bash
node tests/grip-analysis.test.js
```

Ces tests génèrent des mains synthétiques en mouvement (rotation, translation, bruit de détection) et vérifient deux choses : qu'une coupe faite « au pouce seul » est validée, et qu'un annulaire qui bouge est détecté.

## Structure

```
index.html              Page unique
css/style.css           Styles (charte Quemen'Hair, mobile d'abord)
vendor/                 GSAP, ScrollTrigger, SplitText, Lenis
vendor/fonts/           Police Maven Pro
icons/                  Logos et icônes Quemen'Hair
js/app.js               Routeur (#/coupes, #/couleur…)
js/motion.js            Transitions et animations
js/data/*.js            Contenu pédagogique (coupes, couleur, cheveux, ciseaux)
js/views/*.js           Écrans
js/diagrams.js          Illustrations SVG générées en code
js/icons.js             Icônes Papicons (icons.papillon.bzh, licence MIT)
js/glossary.js          Petits « i » et bulles de définition
js/data/glossaire.js    Lexique des coupes (40 termes)
js/data/tutos.js        Tutos YouTube par coupe (2 par module)
js/grip-analysis.js     Analyse de la tenue (pure, testable sous Node)
js/analyzer.js          Caméra + MediaPipe + affichage
sw.js                   Service worker (hors ligne)
```

Le contenu pédagogique se modifie directement dans `js/data/`. Les tutos se changent dans `js/data/tutos.js` (l’identifiant est la partie après `v=` dans l’adresse YouTube). Une vidéo supprimée de YouTube disparaît toute seule de la page. Elle ne se charge depuis YouTube (en mode sans cookies, `youtube-nocookie.com`) que lorsqu’on appuie sur lecture.

Pour ajouter un terme au lexique, il suffit d’ajouter une entrée dans `js/data/glossaire.js` : il est repéré automatiquement dans tous les modules.

Après une modification, augmentez le numéro `?v=` des fichiers dans `index.html` : les navigateurs rechargeront alors des fichiers à jour au lieu de mélanger anciennes et nouvelles versions.
