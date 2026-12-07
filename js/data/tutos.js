/*
 * Tutos vidéo YouTube par module de coupe.
 * Chaque vidéo a été vérifiée (existe et autorise l’intégration) le 7 décembre 2026.
 * Si une vidéo disparaît plus tard, sa carte se masque toute seule (miniature absente).
 *  - lang : 'fr' ou 'en' (les vidéos en anglais sont signalées) ;
 *  - recherche : mots pour le lien « Plus de tutos sur YouTube ».
 */
window.TUTOS = {
  'fondamentaux': { recherche: 'coupe cheveux élévation sectionnement bases coiffure', videos: [
    { id: 'Ft0jnTfLYu0', titre: 'Foundations of Hair Cutting – Elevation', chaine: 'Sam Villa Hair Tutorials', lang: 'en' },
    { id: 'hcHMccZSk5U', titre: 'Sectioning: A Guide for Professional Hairstylists', chaine: 'myguiltycrown', lang: 'en' }
  ] },
  'carre-droit': { recherche: 'tuto coupe carré droit', videos: [
    { id: 'hsruQYOhwa4', titre: 'CAP Coiffure : le carré droit', chaine: 'Avenir Coiffure', lang: 'fr' },
    { id: 'p3cGM83ZyvI', titre: 'Coupe de cheveux le carré droit – forme massive', chaine: 'Estelle DAVID', lang: 'fr' }
  ] },
  'carre-plongeant': { recherche: 'tuto coupe carré plongeant', videos: [
    { id: 'ioBzbjIEKEg', titre: 'Tuto coupe carré plongeant facile', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' },
    { id: 'Ez5b-HrpeNk', titre: 'Tuto coupe cheveux carré plongeant', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' }
  ] },
  'carre-gradue': { recherche: 'tuto coupe carré gradué', videos: [
    { id: 'VwMZ8tdIbZc', titre: 'La coupe au carré gradué (graduation horizontale)', chaine: 'Estelle DAVID', lang: 'fr' },
    { id: 'oHCINSbdPEU', titre: 'Carré gradué sur cheveux bouclés', chaine: 'TAO Education', lang: 'fr' }
  ] },
  'couches-uniformes': { recherche: 'tuto coupe couches uniformes 90 degrés', videos: [
    { id: 'fTz6r0Mg7ew', titre: 'Coupe à 90° – couches uniformes', chaine: 'Estelle DAVID', lang: 'fr' },
    { id: 'GbeVYk4vyzo', titre: 'Coupe dégradé uniforme aux ciseaux', chaine: 'Exthand', lang: 'fr' }
  ] },
  'couches-longues': { recherche: 'tuto coupe longue dégradée', videos: [
    { id: 'zvOPJlziXLI', titre: 'Tuto coupe longue dégradée', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' },
    { id: 'sOsmhrQp8Z4', titre: 'Coupe longue dégradée en cascade (V)', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' }
  ] },
  'frange': { recherche: 'tuto coupe frange coiffeur', videos: [
    { id: 'wH8Sn13X1ng', titre: 'Coupe : réaliser une frange', chaine: 'École de Coiffure ISEC', lang: 'fr' },
    { id: 'vLuV7Dd_iLg', titre: 'Frange droite et frange effilée', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' }
  ] },
  'pixie': { recherche: 'tuto coupe pixie femme', videos: [
    { id: '0-6M6ZONDs4', titre: 'Coupe courte femme pixie', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' },
    { id: 'Rqc4qYCkXko', titre: 'Short Pixie Haircut Tutorial for Women', chaine: 'Love haircut', lang: 'en' }
  ] },
  'degrade-homme': { recherche: 'tuto dégradé homme fade barbier', videos: [
    { id: 'cho8PvMiuo0', titre: 'Comment faire un dégradé progressif (mid fade)', chaine: 'My Man Barber', lang: 'fr' },
    { id: 'KRzhAfTi0UM', titre: 'Comment faire un dégradé homme', chaine: 'Grain de Beauté', lang: 'fr' }
  ] },
  'taper': { recherche: 'tuto taper fade barbier', videos: [
    { id: 'KBty5ubh0-o', titre: 'Comment faire un taper fade', chaine: 'Norman Bats', lang: 'fr' },
    { id: 'tNprOpySk74', titre: 'How to Perfect a Taper Fade (full commentary)', chaine: 'GameChanger', lang: 'en' }
  ] },
  'homme-ciseaux': { recherche: 'tuto coupe homme ciseaux sur peigne', videos: [
    { id: 'BNC0C1d_1ik', titre: 'Coupe homme courte peigne / ciseaux', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' },
    { id: 'iTKLzQ02ftk', titre: 'Coupe de cheveux longue pour homme', chaine: 'Barber Paradise Officiel', lang: 'fr' }
  ] },
  'middle-part': { recherche: 'middle part curtains haircut tutorial', videos: [
    { id: 'mvoZttYG-OM', titre: 'How to Cut a Middle Part Curtains Haircut', chaine: 'TheSalonGuy', lang: 'en' },
    { id: 'ezR4Umpky8g', titre: 'Center Part Curtains Haircut Tutorial', chaine: 'TheSalonGuy', lang: 'en' }
  ] },
  'short-fringe': { recherche: 'textured fringe haircut tutorial', videos: [
    { id: '7cYipa3fU5g', titre: 'Textured Fringe Haircut with Low Taper Fade', chaine: 'Talento Studios', lang: 'en' },
    { id: 'x0pHrss5fxU', titre: 'Mid Taper Textured Fringe Tutorial', chaine: 'Zae Harrison', lang: 'en' }
  ] },
  'long-fringe': { recherche: 'long textured fringe haircut tutorial', videos: [
    { id: 'bJ_D4Nyquao', titre: 'Fluffy Long Textured Fringe Taper Fade', chaine: 'David Falla', lang: 'en' },
    { id: 'NawYkTyVYXU', titre: 'Textured Fringe on Men’s Hair', chaine: 'TheSalonGuy', lang: 'en' }
  ] },
  'boucles': { recherche: 'tuto coupe cheveux bouclés à sec', videos: [
    { id: 'jL_LPzZ4tdM', titre: 'Coupe cheveux longs et bouclés', chaine: 'TAO Education', lang: 'fr' },
    { id: 'dlqJHnjrhpk', titre: 'Couper des cheveux bouclés : méthode pas à pas', chaine: 'Juliette Dtr', lang: 'fr' }
  ] },
  'effilage': { recherche: 'tuto effilage ciseaux sculpteurs désépaissir', videos: [
    { id: '-sP8efcuGtk', titre: 'Comment utiliser des ciseaux sculpteurs', chaine: 'Tutos Coiffure – Françoise', lang: 'fr' },
    { id: 'b2uz6OpLoKE', titre: 'Point Cutting Tips For All Hair Types', chaine: 'Sam Villa Hair Tutorials', lang: 'en' }
  ] }
};
