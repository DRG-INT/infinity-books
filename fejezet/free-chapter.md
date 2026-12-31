# What is missing is refused

[Magyar](ingyenes-fejezet.md) · **English** · [Français](chapitre-gratuit.md)

[A free chapter from the ∞ Books series](../README.en.md)

The most important part of a trading program is the one that can say no. Here you can try out where a faulty order slips through.

## Two gates, the same order

The order has to meet two conditions: the position can be at most 10 units, and there can be at most 4 points between the bid and the ask.

### Lenient gate

```ts
if (size > 10) return "position";
if (ask - bid > 4) return "spread";
return null;
```

### Strict gate

```ts
if (!(size > 0)) return "malformed";
if (!(size <= 10)) return "position";
if (!(ask - bid <= 4)) return "spread";
return null;
```

Five cases, and what the two gates answer:

| Case | Lenient gate | Strict gate |
| --- | --- | --- |
| All in order | ✓ Lets it through | ✓ Lets it through |
| Too large | ✗ Stops it: position limit | ✗ Stops it: position limit |
| Wide market | ✗ Stops it: spread | ✗ Stops it: spread |
| The ask is missing | ✓ Lets it through | ✗ Stops it: spread |
| The size is missing | ✓ Lets it through | ✗ Stops it: malformed order |

## Why did it slip through?

In the program, missing data often becomes `NaN`, “not a number”. Ask whether it is larger or smaller than something, and the answer is no both times. The lenient gate asks: is it larger than the limit? No. So it lets the order through.

The strict gate asks the other way round: does it surely fit within the limit? If it cannot tell, that is not a yes either, so it stops the order. The difference is one exclamation mark and one reversed sign: `!(a <= b)` instead of `a > b`.

Getting out, however, is allowed even when getting in is not. A gate that refuses even the exit locks you into the loss.

## Run it on your own computer

You need [Node.js](https://nodejs.org) version 22.18 or newer. [gate.ts](gate.ts) cannot send orders, it only prints the answers of the two gates.

```sh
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

## The other trap: the empty market

If a program wins on one good day, that proves nothing yet. Try it on a made-up market too, one that surely has nothing in it to be found.

The chart has two parts. Above: a hundred days on a market in which we have hidden a pattern. Below: the same program with the same fees and no pattern: there it has to lose. If your program wins on the empty market too, do not celebrate, look for the mistake. Either it sees the future, or it adds up wrongly.

![With the pattern, median: 1,072 · above zero: 85 / 100. Empty market, median: −407 · above zero: 1 / 100](szaz-nap-en.svg)

A real run on a made-up market: a hundred days from the worst to the best. It says nothing about real money.

## Crypto and tax in five sentences

1. In Hungary the yearly gain on crypto-assets is taxed at 15% personal income tax.
2. It counts when you receive something else for a crypto-asset: money, goods or a service. This is why paying with it counts too.
3. Small sums do not have to be counted: in 2027 that means a transaction of at most HUF 34,700, if there was no other that day, and such transactions add up to at most HUF 347,000 in the year.
4. Enter a loss as well in the tax return of the year in which it arose, or you cannot use it later.
5. According to the central bank of Hungary, you should only risk a sum you can afford to lose.

Source: [PIT Act, § 67/C](https://net.jogtar.hu/jogszabaly?docid=99500117.tv) and the [questions and answers of the central bank of Hungary](https://www.mnb.hu/letoltes/24-05-07-kriptoeszkozok-es-szolgaltatok-kerdesek-valaszok-final.pdf), both in Hungarian. As of 1 January 2027. If you pay tax elsewhere, the local rule applies. This is education, not investment advice and not personal tax advice.

This chapter may be passed on freely.
