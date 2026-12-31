"use strict";
{
  const A = JSON.parse(document.querySelector("#adat").textContent);
  const [meret, vetel, eladas] = ["#meret", "#vetel", "#eladas"].map((s) => document.querySelector(s));
  const korlat = { position: 10, spread: 4 };
  const esetek = [
    [5, 9_999, 10_001],
    [50, 9_999, 10_001],
    [5, 9_999, 10_009],
    [5, 9_999, NaN],
    [NaN, 9_999, 10_001],
  ];
  const engedekeny = (size, bid, ask) => {
    if (size > korlat.position) return "position";
    if (ask - bid > korlat.spread) return "spread";
    return null;
  };
  const szigoru = (size, bid, ask) => {
    if (!(size > 0)) return "malformed";
    if (!(size <= korlat.position)) return "position";
    if (!(ask - bid <= korlat.spread)) return "spread";
    return null;
  };
  const kiir = (e, ok) => {
    e.textContent = ok === null ? A.mehet : A.nem[ok];
    e.dataset.mehet = ok === null ? "1" : "0";
  };
  const szam = (x) => (Number.isNaN(x) ? A.hianyzik : x.toLocaleString(document.documentElement.lang));
  const gombok = [...document.querySelectorAll(".valaszto button")];
  const valaszt = (i) => {
    const eset = esetek[i];
    gombok.forEach((g, j) => g.setAttribute("aria-pressed", String(i === j)));
    [meret, vetel, eladas].forEach((e, j) => (e.textContent = szam(eset[j])));
    kiir(document.querySelector("#engedekeny"), engedekeny(...eset));
    kiir(document.querySelector("#szigoru"), szigoru(...eset));
  };
  gombok.forEach((g, i) => g.addEventListener("click", () => valaszt(i)));
  valaszt(3);
}
