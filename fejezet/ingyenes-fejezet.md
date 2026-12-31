# Ami hiányzik, azt elutasítjuk

**Magyar** · [English](free-chapter.md) · [Français](chapitre-gratuit.md)

[Ingyenes fejezet az ∞ Books sorozatból](../README.md)

Egy kereskedőprogram legfontosabb része az, amelyik nemet tud mondani. Itt kipróbálhatod, hol csúszik át rajta egy hibás megbízás.

## Két kapu, ugyanaz a megbízás

A megbízásnak két feltételt kell teljesítenie: a pozíció legfeljebb 10 egység lehet, és a vételi és az eladási ár között legfeljebb 4 pont.

### Engedékeny kapu

```ts
if (size > 10) return "position";
if (ask - bid > 4) return "spread";
return null;
```

### Szigorú kapu

```ts
if (!(size > 0)) return "malformed";
if (!(size <= 10)) return "position";
if (!(ask - bid <= 4)) return "spread";
return null;
```

Öt eset, és amit a két kapu felel rá:

| Eset | Engedékeny kapu | Szigorú kapu |
| --- | --- | --- |
| Minden rendben | ✓ Átengedi | ✓ Átengedi |
| Túl nagy | ✗ Megállítja: pozíciókorlát | ✗ Megállítja: pozíciókorlát |
| Széles piac | ✗ Megállítja: árrés | ✗ Megállítja: árrés |
| Hiányzik az eladási ár | ✓ Átengedi | ✗ Megállítja: árrés |
| Hiányzik a méret | ✓ Átengedi | ✗ Megállítja: hibás megbízás |

## Miért csúszott át?

A hiányzó adatból a programban gyakran `NaN` lesz, vagyis „nem szám”. Akár azt kérdezed, nagyobb-e valaminél, akár azt, hogy kisebb-e, a válasz mindkétszer nem. Az engedékeny kapu azt kérdezi: nagyobb-e a korlátnál? Nem. Ezért átengedi.

A szigorú kapu fordítva kérdez: biztosan belefér-e a korlátba? Ha nem tudja, az sem igen, ezért megállítja. A különbség egyetlen felkiáltójel és egy megfordított jel: `a > b` helyett `!(a <= b)`.

Kiszállni viszont akkor is szabad, amikor beszállni nem. Az a kapu, amelyik a zárást is megtagadja, bezár a veszteségbe.

## Futtasd a saját gépeden

A [Node.js](https://nodejs.org) 22.18-as vagy újabb változata kell hozzá. A [kapu.ts](kapu.ts) megbízást nem tud küldeni, csak kiírja a két kapu válaszát.

```sh
node kapu.ts
```

```text
                      engedékeny    szigorú
rendben               ✓             ✓
túl nagy              ✗ position    ✗ position
széles piac           ✗ spread      ✗ spread
nincs eladási ár      ✓             ✗ spread
nincs méret           ✓             ✗ malformed
```

## A másik csapda: az üres piac

Ha egy program egy jó napon nyer, az még semmit nem bizonyít. Próbáld ki olyan kitalált piacon is, amelyben biztosan nincs semmi, amit meg lehetne találni.

Az ábra két részből áll. Fent száz nap egy olyan piacon, amelybe mintát rejtettünk. Lent ugyanaz a program, ugyanazokkal a díjakkal, minta nélkül: ott veszítenie kell. Ha a te programod az üres piacon is nyer, ne örülj, hanem keresd a hibát. Vagy a jövőbe lát, vagy rosszul számol.

![Beépített mintával, középérték: 1072 · nulla fölött: 85 / 100. Üres piac, középérték: −407 · nulla fölött: 1 / 100](szaz-nap-hu.svg)

Valódi futás kitalált piacon: száz nap a legrosszabbtól a legjobbig. Valódi pénzről semmit nem mond.

## Kriptó és adó, öt mondatban

1. Magyarországon a kriptoeszközök éves nyeresége után 15% személyi jövedelemadó jár.
2. Akkor kell számolni vele, amikor kriptoeszközért valami mást kapsz: pénzt, árut vagy szolgáltatást. Ezért a vele fizetés is számít.
3. Kis összeggel nem kell számolnod: 2027-ben ilyen a legfeljebb 34 700 Ft-os ügylet, ha aznap nem volt másik, és az ilyenek egész évben legfeljebb 347 000 Ft-ot tesznek ki.
4. A veszteséget is írd be annak az évnek a bevallásába, amikor keletkezett, különben később nem használhatod fel.
5. A Magyar Nemzeti Bank szerint csak akkora összeget kockáztass, amelynek az elvesztését megengedheted magadnak.

Forrás: [Szja tv. 67/C. §](https://net.jogtar.hu/jogszabaly?docid=99500117.tv) és a [Magyar Nemzeti Bank kérdései és válaszai](https://www.mnb.hu/letoltes/24-05-07-kriptoeszkozok-es-szolgaltatok-kerdesek-valaszok-final.pdf). Állapot: 2027. január 1. Ez oktatás, nem befektetési és nem személyre szabott adótanács.

Ez a fejezet szabadon továbbadható.
