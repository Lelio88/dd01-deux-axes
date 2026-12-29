# DD01, sur deux axes

Site de révision pour le final de DD01 : développement durable, RSE, double matérialité, reporting et soutenabilité.

## À quoi ça sert

L'accueil place les 14 chapitres dans une matrice : ce qui reste à savoir, ce qui reste à rédiger. Un chapitre est à réviser dès qu'il atteint le seuil sur l'un au moins des deux axes, comme un enjeu dans la double matérialité.

## Démarrage rapide

Ouvrir `index.html` dans un navigateur. Il n'y a rien à installer. La progression reste dans le navigateur.

## Utilisation

- **Campagne** : « Les Papeteries du Val », 31 missions scénarisées et doublées. Des épreuves de cours, et des décisions qui pèsent sur l'impact et les finances jusqu'à l'une des trois fins
- **Cours** : 14 chapitres
- **Questions** : 156 questions fermées, avec répétition espacée
- **Rédiger** : 28 questions de cours et 7 cas, avec grille et réponse modèle
- **Exercices** : 14 séries courtes
- **Sujet blanc** : trois formats, tous hypothétiques, car celui du final n'est pas annoncé
- **Repères** : auteurs, dates, sigles et listes, imprimables

## Modifier l'histoire

Les répliques sont doublées. Après avoir modifié l'histoire (`js/data/campagne.js`), relancer le doublage : il ne refait que les répliques changées. Il faut `edge-tts` (`pip install edge-tts`, le texte des répliques est envoyé au service vocal de Microsoft) et `ffmpeg`.

```bash
node tools/gen-voix.mjs
```

Un mot mal prononcé se corrige dans `_lexique` (`tools/voix.json`) : la graphie part à la synthèse, le texte affiché ne change pas.

## Tests

```sh
node --test tests/*.test.js
```
