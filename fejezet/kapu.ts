// kapu.ts · ingyenes fejezet az ∞ Books sorozatból
// node kapu.ts
type Quote = { t: number; bid: number; ask: number; bidSize: number; askSize: number };
type Order = { side: number; size: number };
type Context = { quote: Quote; position: number };
const LIMIT = { position: 10, spread: 4, pause: 1_000 };
type Limit = typeof LIMIT;

// Kiszállni akkor is szabad, amikor beszállni nem. Csak a szünet vonatkozik mindkettőre.
const isExit = (o: Order, position: number) =>
  o.side * position < 0 && o.size <= Math.abs(position);

function badOrder(o: Order, c: Context, since: number, limit: Limit = LIMIT): string | null {
  if (!(o.size > 0) || !Number.isInteger(o.size) || Math.abs(o.side) !== 1) return "malformed";
  if (!(since >= limit.pause)) return "pause";
  if (isExit(o, c.position)) return null;
  if (!(Math.abs(c.position + o.side * o.size) <= limit.position)) return "position";
  if (!(c.quote.ask - c.quote.bid <= limit.spread)) return "spread";
  return null;
}

// A hanyag változat: fordítva hasonlít.
function careless(o: Order, c: Context, limit: Limit = LIMIT): string | null {
  if (Math.abs(c.position + o.side * o.size) > limit.position) return "position";
  if (c.quote.ask - c.quote.bid > limit.spread) return "spread";
  return null;
}

const quote: Quote = { t: 0, bid: 9_999, ask: 10_001, bidSize: 100, askSize: 100 };
const cases: [string, Order, Quote][] = [
  ["rendben", { side: 1, size: 5 }, quote],
  ["túl nagy", { side: 1, size: 50 }, quote],
  ["széles piac", { side: 1, size: 5 }, { ...quote, ask: 10_009 }],
  ["nincs eladási ár", { side: 1, size: 5 }, { ...quote, ask: NaN }],
  ["nincs méret", { side: 1, size: NaN }, quote],
];
const answer = (why: string | null) => (why === null ? "✓" : `✗ ${why}`);
console.log(`${"".padEnd(22)}${"engedékeny".padEnd(14)}szigorú`);
for (const [name, order, q] of cases) {
  const c = { quote: q, position: 0 };
  const strict = answer(badOrder(order, c, Infinity));
  console.log(`${name.padEnd(22)}${answer(careless(order, c)).padEnd(14)}${strict}`);
}
