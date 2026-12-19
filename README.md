# Portfolio bilingue de Makhary Fall

## Mettre en ligne sur GitHub Pages
1. Créer ou ouvrir un dépôt dédié (par exemple `portfolio`). Pour GitHub Pages avec GitHub Free, le dépôt doit être public. Avant l’envoi, vérifier que les deux portraits et le texte sont bien ceux à rendre publics.
2. Décompresser l’archive puis mettre **son contenu** à la racine du dépôt : `index.html`, `portfolio.js`, `content.json`, `portrait.png`, `portrait-soutenance.jpg`, `schema-recherche.svg`, `README.md` et `.nojekyll`. Ne pas téléverser le dossier enveloppe lui-même.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**, puis **main → /(root) → Save**. Ouvrir l’URL affichée par GitHub et l’essayer dans une fenêtre privée (FR, EN et les trois fiches).
4. Ajouter à LinkedIn uniquement l’URL publique testée. Pas de connexion sur le portfolio : l’administration se fait dans le dépôt GitHub.

## Modifier les textes
Dans l’onglet **Code**, ouvrir `content.json`, cliquer sur le crayon puis **Commit changes…**. Rechercher le passage à modifier, changer les valeurs `fr` et `en`, et conserver le nom du champ à gauche. Notamment :
- `textes` : titres, présentation, cartes, parcours et textes de navigation visibles sur la page.
- `projets` : détails des trois fiches (`research`, `wifi`, `swim`).
- `liens` : profil et publication LinkedIn.
- `projetsSupplementaires` : projets supplémentaires. Pour en ajouter un, remplacer le tableau vide par un tableau comme celui-ci (ajouter une virgule entre les projets) :

```json
[
  {
    "fr": {"titre": "Nouveau projet", "description": "Ce que j’ai réalisé."},
    "en": {"titre": "New project", "description": "What I built."}
  }
]
```

Une propriété `url` HTTPS est facultative. Pour remplacer une photo, remplacer le fichier correspondant à la racine en gardant son nom et son format. Ne jamais déposer l’inventaire Wi-Fi, le fichier HTML opérationnel, ni des rapports ou photos internes dans le dépôt public. La figure de réseau fournie est un schéma fictif, pas la topologie GÉANT.

Pour tester localement sans publier : lancer `python -m http.server 8000` dans ce dossier et ouvrir `http://localhost:8000` (le double-clic sur `index.html` ne garantit pas le chargement du fichier JSON).
