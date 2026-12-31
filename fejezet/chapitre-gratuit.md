# Ce qui manque est refusé

[Magyar](ingyenes-fejezet.md) · [English](free-chapter.md) · **Français**

[Un chapitre gratuit de la série ∞ Books](../README.fr.md)

La partie la plus importante d’un programme de trading est celle qui sait dire non. Essayez ici, et voyez où un ordre défectueux se faufile.

## Deux portes, le même ordre

L’ordre doit remplir deux conditions : une position d’au plus 10 unités, et au plus 4 points entre le prix d’achat et le prix de vente.

### Porte indulgente

```ts
if (size > 10) return "position";
if (ask - bid > 4) return "spread";
return null;
```

### Porte stricte

```ts
if (!(size > 0)) return "malformed";
if (!(size <= 10)) return "position";
if (!(ask - bid <= 4)) return "spread";
return null;
```

Cinq cas, et la réponse des deux portes :

| Cas | Porte indulgente | Porte stricte |
| --- | --- | --- |
| Tout est en ordre | ✓ Laisse passer | ✓ Laisse passer |
| Trop gros | ✗ Arrête : limite de position | ✗ Arrête : limite de position |
| Marché large | ✗ Arrête : écart de prix | ✗ Arrête : écart de prix |
| Le prix de vente manque | ✓ Laisse passer | ✗ Arrête : écart de prix |
| La taille manque | ✓ Laisse passer | ✗ Arrête : ordre mal formé |

## Pourquoi est-il passé ?

Dans le programme, une donnée manquante devient souvent `NaN`, « pas un nombre ». Demandez si elle est plus grande ou plus petite qu’une valeur : la réponse est non les deux fois. La porte indulgente demande : est-ce plus grand que la limite ? Non. Elle laisse donc passer.

La porte stricte pose la question à l’envers : est-ce que cela tient sûrement dans la limite ? Si elle ne le sait pas, ce n’est pas un oui, et elle arrête l’ordre. La différence tient à un point d’exclamation et à un signe retourné : `!(a <= b)` au lieu de `a > b`.

Sortir, en revanche, est permis même quand entrer ne l’est pas. Une porte qui refuse même la sortie vous enferme dans la perte.

## Lancez-le sur votre ordinateur

Il vous faut [Node.js](https://nodejs.org) en version 22.18 ou plus récente. [porte.ts](porte.ts) ne peut envoyer aucun ordre : il affiche seulement les réponses des deux portes.

```sh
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

## L’autre piège : le marché vide

Qu’un programme gagne une bonne journée ne prouve encore rien. Essayez-le aussi sur un marché inventé où il n’y a, à coup sûr, rien à trouver.

Le graphique a deux parties. En haut, cent journées sur un marché où nous avons caché un motif. En bas, le même programme avec les mêmes frais, sans motif : là, il doit perdre. Si votre programme gagne aussi sur le marché vide, ne vous réjouissez pas, cherchez l’erreur. Soit il voit l’avenir, soit il compte mal.

![Avec le motif, médiane : 1 072 · au-dessus de zéro : 85 / 100. Marché vide, médiane : −407 · au-dessus de zéro : 1 / 100](szaz-nap-fr.svg)

Exécution réelle sur un marché inventé : cent journées, de la pire à la meilleure. Elle ne dit rien de l’argent réel.

## Crypto et impôt en cinq phrases

1. En Hongrie, le gain annuel sur les crypto-actifs est imposé à 15 % au titre de l’impôt sur le revenu.
2. Il compte quand vous recevez autre chose contre un crypto-actif : de l’argent, un bien ou un service. Payer avec compte donc aussi.
3. Les petites sommes ne se comptent pas : en 2027, une transaction d’au plus 34 700 HUF, si elle est seule ce jour-là, et si leur total annuel ne dépasse pas 347 000 HUF.
4. Inscrivez aussi une perte dans la déclaration de l’année où elle est née, sinon vous ne pourrez pas l’utiliser plus tard.
5. Selon la banque centrale de Hongrie, ne risquez qu’une somme que vous pouvez vous permettre de perdre.

Source : [loi Szja, § 67/C](https://net.jogtar.hu/jogszabaly?docid=99500117.tv) et les [questions et réponses de la banque centrale de Hongrie](https://www.mnb.hu/letoltes/24-05-07-kriptoeszkozok-es-szolgaltatok-kerdesek-valaszok-final.pdf), en hongrois. État au 1er janvier 2027. Si vous payez vos impôts ailleurs, la règle locale s’applique. Ceci est un cours : ce n’est ni un conseil en investissement, ni un conseil fiscal personnel.

Ce chapitre peut être transmis librement.
