"use strict";
{
  const mind = (s, e = document) => [...e.querySelectorAll(s)];
  const egy = (s) => document.querySelector(s);
  const A = JSON.parse(egy("#adat").textContent);
  const nyelv = document.documentElement.lang;

  // A végtelen könyvsor: ugyanaz a sorrend, mint a katalógusban.
  const csoport = [];
  for (let i = 1; i <= 50; i++) for (let j = i + 1; j <= 50; j++) csoport.push([i, j]);
  for (let i = 1; i <= 50; i++)
    for (let j = i + 1; j <= 50; j++) for (let k = j + 1; k <= 50; k++) csoport.push([i, j, k]);
  const M = BigInt(csoport.length);
  const [LEPES, TOLAS, VISSZA] = [7919n, 1009n, BigInt(A.vissza)];
  const rend = (no) => A.lanc.indexOf(A.hft[no - 1][1]) * 100 + no;
  const sorba = (nok) => [...nok].sort((a, b) => rend(a) - rend(b));
  const konyv = (n) => {
    if (n <= 50n) return { n, g: 1n, nok: [Number(n)] };
    const k = n - 51n;
    const g = k / M + 1n;
    return { n, g, nok: sorba(csoport[Number(((k % M) * LEPES + g * TOLAS) % M)]) };
  };
  const sorszam = (nok) => {
    if (nok.length === 1) return BigInt(nok[0]);
    const s = [...nok].sort((a, b) => a - b).join();
    const r = BigInt(csoport.findIndex((c) => c.join() === s));
    return (((((r - TOLAS) * VISSZA) % M) + M) % M) + 51n;
  };
  const nemzedek = (g) => {
    const [t, e] = [g % 100n, g % 10n];
    const veg = t > 10n && t < 14n ? "th" : ({ 1: "st", 2: "nd", 3: "rd" }[e] ?? "th");
    return `${g}${veg} gen.`;
  };
  const szam = (n) => n.toLocaleString(nyelv);
  const nevek = (nok) => nok.map((no) => A.hft[no - 1][0]).join(" + ");
  const tolt = (t, m) => t.replace(/\{(\w+)\}/g, (_, k) => m[k]);
  const kicsi = (t) => t[0].toLocaleLowerCase(nyelv) + t.slice(1);
  const cimke = (n) => tolt(A.eredmeny, { n: szam(n), g: nemzedek(konyv(n).g) });

  // üzenet
  let kert = null;
  const level = egy("#level");
  const ir = () => {
    const m = {
      mit: kert === null ? "" : `${nevek(konyv(kert).nok)} (${kicsi(cimke(kert))})`,
      nyelv: egy("#nyelv").selectedOptions[0].textContent,
      fiz: kicsi(egy("#fiz").selectedOptions[0].textContent),
    };
    level.value = tolt(kert === null ? A.levelnem : A.level, m);
    egy("#mit").textContent = kert === null ? A.minden : m.mit;
  };
  const kerem = (n) => {
    kert = n;
    ir();
  };
  for (const s of mind("#nyelv, #fiz")) s.addEventListener("change", ir);

  // polcok: egy, két vagy három kódnév
  const kijelolt = new Set();
  const sav = egy(".valasztott");
  const frissit = () => {
    for (const g of mind(".polc .gerinc")) g.setAttribute("aria-pressed", String(kijelolt.has(Number(g.value))));
    sav.hidden = !kijelolt.size;
    const n = kijelolt.size ? sorszam([...kijelolt]) : null;
    if (n !== null) egy("#savszoveg").textContent = `${nevek(konyv(n).nok)}: ${cimke(n)}`;
    kerem(n);
  };
  for (const g of mind(".polc .gerinc"))
    g.addEventListener("click", () => {
      const no = Number(g.value);
      if (!kijelolt.delete(no)) {
        if (kijelolt.size === 3) kijelolt.delete([...kijelolt][0]);
        kijelolt.add(no);
      }
      frissit();
    });
  egy("#torol").addEventListener("click", () => {
    kijelolt.clear();
    frissit();
  });

  // bármelyik sorszám
  const mezo = egy("#sorszam");
  const ki = egy("#talalat");
  let talalt = null;
  const mutat = () => {
    const t = mezo.value.replace(/[\s.,]/g, "");
    talalt = /^[1-9]\d{0,60}$/.test(t) ? BigInt(t) : null;
    egy("#kerem").disabled = talalt === null;
    if (talalt === null) {
      ki.textContent = A.hibas;
      return;
    }
    const cim = document.createElement("p");
    cim.textContent = cimke(talalt);
    const konyvek = konyv(talalt).nok.map((no) => {
      const [nev, csalad] = A.hft[no - 1];
      const d = document.createElement("div");
      d.className = "gerinc";
      d.dataset.csalad = csalad;
      const [i, b, s] = ["i", "b", "span"].map((x) => document.createElement(x));
      i.textContent = csalad;
      b.textContent = nev;
      s.textContent = no;
      i.ariaHidden = "true";
      d.append(i, " ", b, " ", s);
      return d;
    });
    ki.replaceChildren(cim, ...konyvek);
  };
  mezo.addEventListener("input", mutat);
  egy("#masik").addEventListener("click", () => {
    mezo.value = String(51 + Math.floor(Math.random() * 20_825 * 3));
    mutat();
  });
  egy("#kerem").addEventListener("click", () => {
    kijelolt.clear();
    frissit();
    kerem(talalt);
    egy("#irj").scrollIntoView();
  });
  mutat();
  ir();
}
