# ∞ Books o'for Hftstra.ts ( 1st gen. )?

**Magyar** · [English](README.en.md) · [Français](README.fr.md)

![Végtelen jel alakú könyvespolc ötven feliratos könyvvel, a közepén iránytűvel.](oldal/kep/elonezet.jpg)

Ebben a repóban a sorozat ingyenes fejezete van, és a hozzá tartozó kis program. Megmutatja, hol csúszik át egy hibás megbízás egy kereskedőprogramon, és hogyan állítod meg.

Nyereséget nem ígérünk. A könyv oktatás, nem befektetési tanács. HFT: a magasfrekvenciás kereskedés rövidítése. Nálunk így hívunk minden modult, amely a kereskedés egy részfeladatát végzi.

## Próbáld ki

A [Node.js](https://nodejs.org) 22.18-as vagy újabb változata kell hozzá. A [kapu.ts](fejezet/kapu.ts) megbízást nem tud küldeni, csak kiírja a két kapu válaszát.

```sh
git clone https://github.com/DRG-INT/infinity-books.git
cd infinity-books/fejezet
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

Az engedékeny kapu a hiányzó árat és a hiányzó méretet is átengedi. Hogy miért, és mi a javítás, azt az [ingyenes fejezet](fejezet/ingyenes-fejezet.md) írja le.

## Merre indulsz?

| Irány | Hol tartasz? | Itt kezdd |
| --- | --- | --- |
| ↑ | **Most ismerkedem vele.** Olvasd el az ingyenes fejezetet. A kapuról szól: arról a néhány sorról, amely megállítja a hibás megbízást. Ki is próbálhatod, regisztráció nélkül. | [Ingyenes fejezet](fejezet/ingyenes-fejezet.md) |
| → | **HFT-t választanék.** Kezdd azzal a kérdéssel, amelyre nincs válaszod: mikor, mennyit, szabad-e? Hét kérdés, hét polc, ötven kódnév. | [A hét polc](#hét-kérdés-hét-polc) |
| ↓ | **Építenék.** A könyv programja egyetlen fájl, és a saját gépeden fut. Beteszed a HFT-t a helyére, átvételi próbát futtatsz, aztán megméred, hogy tud-e valamit. | [Mi van egy könyvben](#mi-van-egy-könyvben) |
| ← | **Fizetnék, és rendben adóznék.** BTC-vel is fizethetsz. Az ilyen fizetés Magyarországon adózási szempontból eladásnak számít; a könyv végigvezet rajta. | [Fizetés és adó](#fizetés-és-adó) |

## Hét kérdés, hét polc

Minden polc egy kérdésre felel. A kódnév melletti jel azt mutatja, mennyire kész a HFT:

- ● Valódi számítás, 24 darab
- ◆ Adatkapcsolat, 4 darab
- ◐ Szimuláció, 14 darab
- ○ Terv, 8 darab

| Kérdés | Polc | Kódnevek |
| --- | --- | --- |
| Mi történik? | Fürkész | SIROCCO ◆, LUGGER ◐, CUTTER ○, MIRACH ○, BRIGANTINE ◆, FOMALHAUT ●, DROMON ◐, SLOOP ● |
| Mikor érdemes lépni? | Jel | TRAMONTANA ◐, OSTRO ○, SOLANO ◐, CANOPUS ◐, GREGALE ◐, GALLEON ●, ALGOL ◆, FRIGATE ◐ |
| Mennyit? | Tőke | PROCYON ●, REGULUS ●, ZEPHYR ●, VEGA ◐, ARCTURUS ●, ETESIAN ● |
| Szabad-e? | Pajzs | BORA ◐, SPICA ◐, XEBEC ●, MELTEMI ●, ANTARES ◐, KETCH ●, LIBECCIO ○, FELUCCA ● |
| Min változtassunk? | Evolúció | PINNACE ○, PAMPERO ●, CARAVEL ○, MISTRAL ○, CAPELLA ◐, HARMATTAN ● |
| Mi tartja egyben? | Gerinc | SCHOONER ●, MIZAR ●, BELLATRIX ●, RIGEL ◆, ALTAIR ◐, KHAMSIN ●, ALDEBARAN ●, SHAMAL ●, CHINOOK ● |
| Hogyan lesz érthető? | Látvány és emlékezet | GALLEY ●, LEVANTE ○, TARTANE ●, CORVETTE ◐, DENEB ● |

## Miért végtelen?

Az első 50 könyv egy-egy HFT-ről szól. Utána párok és hármasok jönnek: ötvenből 20 825 képezhető, így az első nemzedék 20 875 könyv. A következő nemzedék ugyanezeket új gyakorlónapokon folytatja, ezért utolsó könyv nincs.

Az 51. könyvtől a csoportok generált tervek: a tagjaik megvannak, az összekötést te építed meg a könyv alapján.

## Mi van egy könyvben?

Minden HFT-hez tartozik egy ingyenes könyv. Lépésről lépésre megmutatja, hogyan építesz vele stratégiát papíron, és hogyan adózol a fejlesztés után.

1. **Elindítod.** Egy kitalált napot futtatsz a saját gépeden. Tőzsdei számla nem kell hozzá.
2. **Megérted.** A program hét foglalatból áll, és mindegyik egy kérdésre felel. Darabonként végigmegyünk rajta.
3. **Beteszed a HFT-t.** Egy kis illesztőfájl köti a helyére, akkor is, ha zárt program.
4. **Átveszed.** Az átvételi próba megnézi, betartja-e a korlátokat, és megáll-e a nap, ha elromlik.
5. **Megméred.** Száz nap olyan piacon, ahol van mit találni, és száz olyanon, ahol nincs. Az utóbbin veszítenie kell.
6. **Adózol.** A program az éves kriptós számítást is elvégzi a magyar szabály szerint, a könyv pedig leírja, mit őrizz meg.

Egyetlen HTML-fájl magyarul, angolul vagy franciául, hálózat nélkül is olvasható. A benne lévő program 550 sor TypeScript, és semmilyen csomagot nem telepít. Az első 50 könyv [ingyen letölthető a GitHubról](https://github.com/DRG-INT/hftstra-konyvek/tree/main/KONYVEK/HU): töltsd le a fájlt, és nyisd meg a böngésződben.

## Fizetés és adó

- **A könyv ingyenes.** Fizetni csak a HFT-ért kell.
- **Előbb ajánlat, utána fizetés.** Írj nekünk, és írásban kapod meg az árat, a tartalmat, az átadás módját és az elállás feltételeit. Addig ne küldj pénzt.
- **BTC-vel is lehet.** A címet csak az írásos ajánlatban kapod meg. Helyreállító szavakat vagy privát kulcsot soha nem kérünk.
- **Adó, ha BTC-vel fizetsz.** [Kriptó és adó, öt mondatban](fejezet/ingyenes-fejezet.md#kriptó-és-adó-öt-mondatban)

Írd meg a [facebook.com/Milstrat](https://www.facebook.com/Milstrat) oldalon, melyik HFT érdekel, és mivel fizetnél.

## Könyvtár

A Milstrat szabadon olvasható könyvei, mindegyik külön repóban:

- [A súlyozott figyelem doktrínája](https://github.com/DRG-INT/weighted-attention-doctrine): magyarul, angolul és franciául is
- [Az OSINT könyve](https://github.com/DRG-INT/az-osint-konyve): hogyan lesz nyilvános adatból igazolható tudás
- [A maják könyve](https://github.com/DRG-INT/a-majak-konyve): háromezer év története, gondolkodása és hétköznapjai
- [Az indiánok könyve](https://github.com/DRG-INT/az-indianok-konyve): Észak-Amerika első népeinek múltja, gondolkodása és jelene
- [Üveg és rozsda](https://github.com/DRG-INT/uveg-es-rozsda): könyv a Tauri v2-ről
- [Reflexív](https://github.com/DRG-INT/reflexiv): könyv a Reflexről, a Python-keretrendszerről
- [Vándorsólyom](https://github.com/DRG-INT/vandorsolyom): könyv a Phalconról, a C-ben született PHP-keretrendszerről
- [A mohó nyelv](https://github.com/DRG-INT/a-moho-nyelv): könyv a Julia programnyelvről
- [Kulcsra zárva](https://github.com/DRG-INT/kulcsra-zarva): könyv a Lean nyelvről és a gépi bizonyításról

## Jogok

© 2026 Milstrat. A `fejezet` mappa tartalma szabadon továbbadható. Minden más szöveg és kép jogvédett. A betűk (`oldal/betuk`) a SIL Open Font License 1.1 szerint használhatók.

Az `oldal` mappában a nyitólap forrása van. A könyvek a [hftstra-konyvek](https://github.com/DRG-INT/hftstra-konyvek) repóban vannak. Ingyen olvashatók, de továbbadni vagy újra közzétenni csak a Milstrat írásos engedélyével szabad őket.
