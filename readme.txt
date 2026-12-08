# Générateur de mots de passe

## Nom et description du projet

**Nom du projet :** Générateur de mots de passe

**Description :** Application web qui génère un mot de passe aléatoire selon les critères choisis par l'utilisateur : longueur et types de caractères (majuscules, minuscules, chiffres, symboles). Le mot de passe peut être affiché ou masqué, puis copié en un clic.

Projet 5 du cours Développement Web, Projet Front-End (AU 2026/2027).
Réalisé par : Ben Abdelhafidh Hazem

## Fonctionnalités principales

- Choix de la longueur du mot de passe avec un curseur (de 4 à 30 caractères)
- Choix des types de caractères : majuscules, minuscules, chiffres et symboles
- Génération aléatoire avec le bouton **Générer**
- Affichage ou masquage du mot de passe avec le bouton **Afficher / Masquer**
- Copie dans le presse-papiers avec le bouton **Copier**
- Messages de confirmation et d'erreur (par exemple, aucune option cochée)
- Animations CSS sur les boutons et les messages de retour
- Fond photo avec effet de flou
- Interface responsive, adaptée aux petits écrans

## Lien vers la page GitHub Pages (rendu final)

https://github.com/HazemBenAbdelhafidh/G-n-rateur-de-mots-de-passe.git

## Nouveautés explorées

- **Manipulation du DOM** : lire les valeurs des champs, modifier le texte et les styles, afficher ou masquer le mot de passe.
- **Génération aléatoire** avec `Math.random()` et `Math.floor()`, pour choisir un caractère à chaque tour de boucle.
- **Événements** avec `addEventListener` pour les clics sur les boutons et les changements du curseur.
- **Presse-papiers** avec `navigator.clipboard.writeText()`.
- **Animations CSS** avec `@keyframes`, et la technique du reflow (`offsetWidth`) pour rejouer une animation.
- **Arrière-plan flou** avec `filter: blur()` sur un pseudo-élément `::before`, placé derrière le contenu.
- **Typographie** : police Google Fonts (Lora), et unités `rem` pour adapter la taille du texte.

## Difficultés rencontrées

- **Les boutons ne réagissaient pas.** Le script était chargé dans le `<head>`, avant la création des éléments de la page, donc `getElementById` renvoyait `null`.
- **Un message de succès apparaissait dès l'ouverture.** La fonction de génération était appelée automatiquement au chargement.
- **Des identifiants ne correspondaient pas** entre le HTML et le JavaScript, ce qui cassait certaines fonctions.
- **Le texte et la carte restaient trop petits**, car les tailles n'étaient pas définies.
- **Les animations ne se rejouaient pas** : ajouter une classe déjà présente ne relançait pas l'animation.

## Solutions apportées

- Déplacer la balise `<script>` à la fin du `<body>`, pour que les éléments existent avant l'exécution du code.
- Supprimer l'appel initial de la fonction de génération, pour que le champ reste vide jusqu'au clic sur **Générer**.
- Vérifier les identifiants un par un dans la console du navigateur (F12) et les comparer entre HTML et JavaScript.
- Augmenter `max-width` de la carte et utiliser des tailles en `rem` pour les textes et les boutons.
- Retirer puis rajouter la classe d'animation, avec `element.offsetWidth` entre les deux, pour forcer le navigateur à relancer l'animation.
- Tester le projet dans le navigateur après chaque modification, et faire un commit à chaque étape.

## Structure du projet

```
.
├── index.html   # Structure de la page
├── style.css    # Styles, animations et fond d'écran
├── script.js    # Logique de génération, copie et affichage
├── 02.jpg       # Image de fond
└── README.md    # Documentation du projet
```

## Lancer le projet en local

Ouvrir le fichier `index.html` dans un navigateur. Aucune installation n'est nécessaire.

## Limites connues

`Math.random()` n'est pas cryptographiquement sûr. Pour un usage réel, il faudrait utiliser `crypto.getRandomValues()`.
