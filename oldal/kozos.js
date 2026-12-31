"use strict";
{
  // másolás és mentés; a szöveg a gomb melletti kód vagy a megadott mező
  const szoveg = (g) => {
    const e = document.getElementById(g.dataset.honnan);
    return e.value ?? e.textContent;
  };
  const masol = async (t) => {
    try {
      await navigator.clipboard.writeText(t);
    } catch {
      const m = document.createElement("textarea");
      m.value = t;
      document.body.append(m);
      m.select();
      document.execCommand("copy");
      m.remove();
    }
  };
  for (const g of document.querySelectorAll("button[data-masolva]")) {
    const eredeti = g.textContent;
    g.addEventListener("click", async () => {
      await masol(szoveg(g));
      g.textContent = g.dataset.masolva;
      setTimeout(() => (g.textContent = eredeti), 1600);
    });
  }
  for (const g of document.querySelectorAll("button[data-fajlnev]"))
    g.addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([szoveg(g)], { type: "application/octet-stream" }));
      a.download = g.dataset.fajlnev;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    });

  // a száz nap ábrán a mutató alatti nap értéke
  for (const abra of document.querySelectorAll(".napok")) {
    const ki = abra.querySelector("output");
    for (const piac of abra.querySelectorAll(".piac")) {
      const napok = piac.dataset.napok.split(" ");
      const svg = piac.querySelector("svg");
      svg.addEventListener("pointermove", (e) => {
        const r = svg.getBoundingClientRect();
        const i = Math.max(0, Math.min(99, Math.floor(((e.clientX - r.left) / r.width) * 100)));
        ki.textContent = `${piac.querySelector("b").textContent} · ${abra.dataset.minta.replace("{i}", i + 1).replace("{x}", napok[i])}`;
      });
      svg.addEventListener("pointerleave", () => (ki.textContent = ""));
    }
  }
}
