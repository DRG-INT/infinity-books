# ∞ Books o'for Hftstra.ts ( 1st gen. )?

[Magyar](README.md) · **English** · [Français](README.fr.md)

![A bookshelf in the shape of the infinity sign with fifty labelled books, and a compass in the middle.](oldal/kep/elonezet.jpg)

This repository holds the free chapter of the series and the small program that goes with it. It shows where a faulty order slips through a trading program, and how you stop it.

We do not promise profit. The book is education, not investment advice. HFT is short for high-frequency trading. Here it is the name of every module that does one part of the trading job.

## Try it

You need [Node.js](https://nodejs.org) version 22.18 or newer. [gate.ts](fejezet/gate.ts) cannot send orders, it only prints the answers of the two gates.

```sh
git clone https://github.com/DRG-INT/infinity-books.git
cd infinity-books/fejezet
node gate.ts
```

```text
                      lenient       strict
in order              ✓             ✓
too large             ✗ position    ✗ position
wide market           ✗ spread      ✗ spread
no ask price          ✓             ✗ spread
no size               ✓             ✗ malformed
```

The lenient gate lets a missing price and a missing size through. The [free chapter](fejezet/free-chapter.md) explains why, and how to fix it.

## Which way will you go?

| Direction | Where are you? | Start here |
| --- | --- | --- |
| ↑ | **I am just getting to know it.** Read the free chapter. It is about the gate: the few lines that stop a faulty order. You can also try it out, without signing up. | [Free chapter](fejezet/free-chapter.md) |
| → | **I would like to choose an HFT.** Start with the question you have no answer to: when, how much, is it allowed? Seven questions, seven shelves, fifty codenames. | [The seven shelves](#seven-questions-seven-shelves) |
| ↓ | **I want to build.** The program of the book is a single file and runs on your own computer. You put the HFT in its place, run an acceptance test, then measure whether it can do anything. | [What is in a book](#what-is-in-a-book) |
| ← | **I would like to pay and keep my taxes in order.** You can pay in BTC too. In Hungary such a payment counts as a sale for tax purposes; the book guides you through it. | [Payment and tax](#payment-and-tax) |

## Seven questions, seven shelves

Each shelf answers one question. The mark beside a codename shows how finished the HFT is:

- ● Real computation, 24 of them
- ◆ Data connection, 4 of them
- ◐ Simulation, 14 of them
- ○ Concept, 8 of them

| Question | Shelf | Codenames |
| --- | --- | --- |
| What is happening? | Scout | SIROCCO ◆, LUGGER ◐, CUTTER ○, MIRACH ○, BRIGANTINE ◆, FOMALHAUT ●, DROMON ◐, SLOOP ● |
| When is it worth acting? | Signal | TRAMONTANA ◐, OSTRO ○, SOLANO ◐, CANOPUS ◐, GREGALE ◐, GALLEON ●, ALGOL ◆, FRIGATE ◐ |
| How much? | Capital | PROCYON ●, REGULUS ●, ZEPHYR ●, VEGA ◐, ARCTURUS ●, ETESIAN ● |
| Is it allowed? | Shield | BORA ◐, SPICA ◐, XEBEC ●, MELTEMI ●, ANTARES ◐, KETCH ●, LIBECCIO ○, FELUCCA ● |
| What should change? | Evolution | PINNACE ○, PAMPERO ●, CARAVEL ○, MISTRAL ○, CAPELLA ◐, HARMATTAN ● |
| What holds it together? | Backbone | SCHOONER ●, MIZAR ●, BELLATRIX ●, RIGEL ◆, ALTAIR ◐, KHAMSIN ●, ALDEBARAN ●, SHAMAL ●, CHINOOK ● |
| How is it made clear? | Vision and memory | GALLEY ●, LEVANTE ○, TARTANE ●, CORVETTE ◐, DENEB ● |

## Why infinite?

The first 50 books are about one HFT each. Then come pairs and triples: fifty of them give 20,825, so the first generation has 20,875 books. The next generation continues the same ones on new practice days, so there is no last book.

From book 51 on, the groups are generated plans: their members exist, and you build the connection with the help of the book.

## What is in a book?

Every HFT has a free book. Step by step it shows how to build a strategy with it on paper, and how to handle tax on the development.

1. **You start it.** You run a made-up day on your own computer. No exchange account is needed.
2. **You understand it.** The program has seven sockets, and each answers one question. We go through it piece by piece.
3. **You put the HFT in.** A small adapter file joins it to its place, even if it is a closed program.
4. **You accept it.** The acceptance test checks that it keeps the limits, and that the day stops if it breaks.
5. **You measure it.** A hundred days on a market where there is something to find, and a hundred where there is not. On the second one it has to lose.
6. **You pay your tax.** The program also does the yearly crypto calculation under the Hungarian rule, and the book tells you what to keep.

A single HTML file in Hungarian, English or French, readable without a network. The program inside is 550 lines of TypeScript and installs no packages. The first 50 books are [free to download from GitHub](https://github.com/DRG-INT/hftstra-konyvek/tree/main/KONYVEK/EN): save the file and open it in your browser.

## Payment and tax

- **The book is free.** You pay only for the HFT.
- **Offer first, payment after.** Write to us, and you will receive the price, the contents, the way of delivery and the terms of withdrawal in writing. Do not send money before that.
- **BTC is fine too.** You receive the address only in the written offer. We never ask for recovery words or private keys.
- **Tax, if you pay in BTC.** [Crypto and tax in five sentences](fejezet/free-chapter.md#crypto-and-tax-in-five-sentences)

Write to us at [facebook.com/Milstrat](https://www.facebook.com/Milstrat): which HFT interests you, and how you would pay.

## Library

Books by Milstrat that are free to read, each in its own repository. Most of them are in Hungarian:

- [The Doctrine of Weighted Attention](https://github.com/DRG-INT/weighted-attention-doctrine): in English, Hungarian and French
- [Az OSINT könyve](https://github.com/DRG-INT/az-osint-konyve): how public data becomes verifiable knowledge
- [A maják könyve](https://github.com/DRG-INT/a-majak-konyve): three thousand years of Maya history, thought and daily life
- [Az indiánok könyve](https://github.com/DRG-INT/az-indianok-konyve): the past, thought and present of North America’s first peoples
- [Üveg és rozsda](https://github.com/DRG-INT/uveg-es-rozsda): a book about Tauri v2
- [Reflexív](https://github.com/DRG-INT/reflexiv): a book about Reflex, the Python framework
- [Vándorsólyom](https://github.com/DRG-INT/vandorsolyom): a book about Phalcon, the PHP framework born in C
- [A mohó nyelv](https://github.com/DRG-INT/a-moho-nyelv): a book about the Julia language
- [Kulcsra zárva](https://github.com/DRG-INT/kulcsra-zarva): a book about the Lean language and machine-checked proofs

## Rights

© 2026 Milstrat. The contents of the `fejezet` folder may be passed on freely. All other text and images are protected by copyright. The fonts (`oldal/betuk`) may be used under the SIL Open Font License 1.1.

The `oldal` folder holds the source of the landing page. The books are in the [hftstra-konyvek](https://github.com/DRG-INT/hftstra-konyvek) repository. They are free to read, but may be passed on or republished only with the written permission of Milstrat.
