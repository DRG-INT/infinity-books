# ∞ Books o'for Hftstra.ts ( 1st gen. )?

[Magyar](README.md) · [English](README.en.md) · **Français**

![Une bibliothèque en forme de signe infini avec cinquante livres étiquetés, et une boussole au milieu.](oldal/kep/elonezet.jpg)

Ce dépôt contient le chapitre gratuit de la série et le petit programme qui l’accompagne. Il montre où un ordre défectueux se faufile dans un programme de trading, et comment l’arrêter.

Nous ne promettons aucun gain. Le livre est un cours, pas un conseil en investissement. HFT est l’abréviation de trading à haute fréquence. Ici, c’est le nom de tout module qui accomplit une partie du travail de trading.

## Essayez

Il vous faut [Node.js](https://nodejs.org) en version 22.18 ou plus récente. [porte.ts](fejezet/porte.ts) ne peut envoyer aucun ordre : il affiche seulement les réponses des deux portes.

```sh
git clone https://github.com/DRG-INT/infinity-books.git
cd infinity-books/fejezet
node porte.ts
```

```text
                      indulgente    stricte
en ordre              ✓             ✓
trop gros             ✗ position    ✗ position
marché large          ✗ spread      ✗ spread
sans prix de vente    ✓             ✗ spread
sans taille           ✓             ✗ malformed
```

La porte indulgente laisse passer un prix manquant et une taille manquante. Le [chapitre gratuit](fejezet/chapitre-gratuit.md) explique pourquoi, et comment corriger.

## Quelle direction prendre ?

| Direction | Où en êtes-vous ? | Commencez ici |
| --- | --- | --- |
| ↑ | **Je découvre.** Lisez le chapitre gratuit. Il parle de la porte : les quelques lignes qui arrêtent un ordre défectueux. Vous pouvez aussi l’essayer, sans inscription. | [Chapitre gratuit](fejezet/chapitre-gratuit.md) |
| → | **Je voudrais choisir un HFT.** Commencez par la question à laquelle vous n’avez pas de réponse : quand, combien, est-ce permis ? Sept questions, sept étagères, cinquante noms de code. | [Les sept étagères](#sept-questions-sept-étagères) |
| ↓ | **Je veux construire.** Le programme du livre tient en un seul fichier et tourne sur votre ordinateur. Vous mettez le HFT à sa place, vous lancez un essai de réception, puis vous mesurez s’il sait faire quelque chose. | [Le contenu d’un livre](#que-contient-un-livre) |
| ← | **Je voudrais payer et rester en règle.** Vous pouvez aussi payer en BTC. En Hongrie, un tel paiement compte comme une vente pour l’impôt ; le livre vous guide. | [Paiement et impôt](#paiement-et-impôt) |

## Sept questions, sept étagères

Chaque étagère répond à une question. Le signe à côté d’un nom de code montre à quel point le HFT est abouti :

- ● Calcul réel, 24 au total
- ◆ Connexion aux données, 4 au total
- ◐ Simulation, 14 au total
- ○ Concept, 8 au total

| Question | Étagère | Noms de code |
| --- | --- | --- |
| Que se passe-t-il ? | Éclaireur | SIROCCO ◆, LUGGER ◐, CUTTER ○, MIRACH ○, BRIGANTINE ◆, FOMALHAUT ●, DROMON ◐, SLOOP ● |
| Quand faut-il agir ? | Signal | TRAMONTANA ◐, OSTRO ○, SOLANO ◐, CANOPUS ◐, GREGALE ◐, GALLEON ●, ALGOL ◆, FRIGATE ◐ |
| Combien ? | Capital | PROCYON ●, REGULUS ●, ZEPHYR ●, VEGA ◐, ARCTURUS ●, ETESIAN ● |
| Est-ce permis ? | Bouclier | BORA ◐, SPICA ◐, XEBEC ●, MELTEMI ●, ANTARES ◐, KETCH ●, LIBECCIO ○, FELUCCA ● |
| Que faut-il changer ? | Évolution | PINNACE ○, PAMPERO ●, CARAVEL ○, MISTRAL ○, CAPELLA ◐, HARMATTAN ● |
| Qu’est-ce qui tient l’ensemble ? | Ossature | SCHOONER ●, MIZAR ●, BELLATRIX ●, RIGEL ◆, ALTAIR ◐, KHAMSIN ●, ALDEBARAN ●, SHAMAL ●, CHINOOK ● |
| Comment le rendre clair ? | Image et mémoire | GALLEY ●, LEVANTE ○, TARTANE ●, CORVETTE ◐, DENEB ● |

## Pourquoi infini ?

Les 50 premiers livres portent chacun sur un HFT. Viennent ensuite les paires et les triplets : cinquante en donnent 20 825, la première génération compte donc 20 875 livres. La génération suivante reprend les mêmes sur de nouvelles journées d’essai : il n’y a donc pas de dernier livre.

À partir du livre 51, les groupes sont des plans générés : leurs membres existent, et vous construisez la liaison à l’aide du livre.

## Que contient un livre ?

Chaque HFT a son livre gratuit. Pas à pas, il montre comment bâtir une stratégie avec lui sur papier, et comment payer l’impôt sur le développement.

1. **Vous le lancez.** Vous exécutez une journée inventée sur votre ordinateur. Aucun compte en bourse n’est nécessaire.
2. **Vous le comprenez.** Le programme a sept emplacements, et chacun répond à une question. Nous le parcourons pièce par pièce.
3. **Vous branchez le HFT.** Un petit fichier adaptateur le relie à sa place, même si c’est un programme fermé.
4. **Vous le réceptionnez.** L’essai de réception vérifie qu’il respecte les limites, et que la journée s’arrête s’il tombe en panne.
5. **Vous le mesurez.** Cent journées sur un marché où il y a quelque chose à trouver, et cent où il n’y a rien. Sur le second, il doit perdre.
6. **Vous payez l’impôt.** Le programme fait aussi le calcul annuel des crypto-actifs selon la règle hongroise, et le livre dit ce qu’il faut garder.

Un seul fichier HTML en hongrois, en anglais ou en français, lisible sans réseau. Le programme qu’il contient compte 550 lignes de TypeScript et n’installe aucun paquet. Les 50 premiers livres se [téléchargent gratuitement sur GitHub](https://github.com/DRG-INT/hftstra-konyvek/tree/main/KONYVEK/FR) : enregistrez le fichier et ouvrez-le dans votre navigateur.

## Paiement et impôt

- **Le livre est gratuit.** Vous ne payez que le HFT.
- **L’offre d’abord, le paiement ensuite.** Écrivez-nous : vous recevrez par écrit le prix, le contenu, le mode de livraison et les conditions de rétractation. N’envoyez pas d’argent avant.
- **En BTC aussi.** Vous ne recevez l’adresse que dans l’offre écrite. Nous ne demandons jamais de mots de récupération ni de clé privée.
- **L’impôt, si vous payez en BTC.** [Crypto et impôt en cinq phrases](fejezet/chapitre-gratuit.md#crypto-et-impôt-en-cinq-phrases)

Écrivez-nous sur [facebook.com/Milstrat](https://www.facebook.com/Milstrat) : quel HFT vous intéresse et comment vous paieriez.

## Bibliothèque

Les livres de Milstrat en lecture libre, chacun dans son propre dépôt. La plupart sont en hongrois :

- [La doctrine de l’attention pondérée](https://github.com/DRG-INT/weighted-attention-doctrine): en français, en anglais et en hongrois
- [Az OSINT könyve](https://github.com/DRG-INT/az-osint-konyve): comment des données publiques deviennent un savoir vérifiable
- [A maják könyve](https://github.com/DRG-INT/a-majak-konyve): trois mille ans d’histoire, de pensée et de quotidien mayas
- [Az indiánok könyve](https://github.com/DRG-INT/az-indianok-konyve): le passé, la pensée et le présent des premiers peuples d’Amérique du Nord
- [Üveg és rozsda](https://github.com/DRG-INT/uveg-es-rozsda): un livre sur Tauri v2
- [Reflexív](https://github.com/DRG-INT/reflexiv): un livre sur Reflex, le cadre Python
- [Vándorsólyom](https://github.com/DRG-INT/vandorsolyom): un livre sur Phalcon, le cadre PHP né en C
- [A mohó nyelv](https://github.com/DRG-INT/a-moho-nyelv): un livre sur le langage Julia
- [Kulcsra zárva](https://github.com/DRG-INT/kulcsra-zarva): un livre sur le langage Lean et la preuve par machine

## Droits

© 2026 Milstrat. Le contenu du dossier `fejezet` peut être transmis librement. Tous les autres textes et images sont protégés par le droit d’auteur. Les polices (`oldal/betuk`) s’utilisent selon la SIL Open Font License 1.1.

Le dossier `oldal` contient le code source de la page d’accueil. Les livres se trouvent dans le dépôt [hftstra-konyvek](https://github.com/DRG-INT/hftstra-konyvek). Leur lecture est gratuite, mais ils ne peuvent être transmis ou republiés qu’avec l’accord écrit de Milstrat.
