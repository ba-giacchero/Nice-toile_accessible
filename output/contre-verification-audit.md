# Contre-vérification de l’audit flash

L’audit flash fourni par l’équipe contient 34 contrôles pour l’accueil officiel. Il compte 10 lignes validées, 7 invalidées, 9 non applicables et 8 non testées. La page contact figure dans l’échantillon, mais aucun onglet de résultats P02 n’est présent. Le calcul du contact renvoie une erreur `#REF!`.

| Critère RGAA | Constat sur l’accueil officiel examiné | Vérification du prototype |
|---|---|---|
| 3.1 · Information et couleur | Le composant concerné reste à identifier. | La page active est soulignée. Les erreurs sont écrites. Le bouton de contraste expose son état. |
| 3.2 · Contraste du texte | Le commentaire saisi ne permet pas de retrouver une paire texte et fond à mesurer. | Le texte du bouton principal atteint 8,14:1. Le rapport détaille les autres mesures effectuées. |
| 4.10 · Son automatique | Aucun déclenchement documenté dans la grille. Aucun élément audio ou vidéo constaté dans l’état examiné. | Non applicable aux deux pages du prototype. |
| 6.1 · Liens explicites | Plusieurs liens portent la mention « Tout voir ». Leur contexte doit être évalué pour chaque destination. | Les libellés nomment les destinations, par exemple « Voir la liste des boutiques ». |
| 6.2 · Intitulé des liens | Le défaut indiqué n’a pas été reproduit dans l’état examiné. | Aucun lien sans intitulé n’a été relevé lors des contrôles du prototype. |
| 8.5 · Titre d’onglet | Le titre « Centre commercial \| NICETOILE à Nice » est présent. La hiérarchie des titres du contenu relève du critère 9.1. | Chaque page a un titre d’onglet distinct et un titre principal textuel. |
| 12.7 · Lien d’évitement | Aucun lien d’accès direct au contenu principal n’a été retrouvé dans la version examinée. | Le premier appui sur Tab révèle le lien d’évitement. La touche Entrée déplace le focus au contenu sur les deux pages. |

Sur la page Contact du prototype, la vérification au clavier a couvert l’association des étiquettes, le passage du récapitulatif d’erreurs au champ à corriger et la conservation de la saisie lors de la relecture. Le formulaire prépare un brouillon à ouvrir dans la messagerie de l’utilisateur.

Les contrôles ont été effectués sous Edge. La restitution des titres, des champs, des erreurs et de l’aperçu avec VoiceOver et NVDA reste à vérifier.

- [Rapport complet du prototype](pdf/rapport-audit.html)
- [Accueil officiel de Nice Étoile](https://www.nicetoile.com/)
- [Critères et tests du RGAA 4.1.2](https://accessibilite.numerique.gouv.fr/methode/criteres-et-tests/)
