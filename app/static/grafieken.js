(function () {
  // Herkenbare statuswaarden krijgen een vaste kleur (stoplicht).
  // Per groep meerdere tinten, zodat bijv. "Deels" en "Gepland" niet dezelfde kleur krijgen.
  const STATUS = [
    { tinten: ["#39870C", "#6BAA3F", "#275937"], woorden: ["gereed", "voldoet", "groen", "ok", "afgerond", "compliant", "laag", "geïmplementeerd", "geimplementeerd", "done", "actief", "opgelost", "gemeld"] },
    { tinten: ["#FFB612", "#F9D35A", "#D99400", "#FFCB4D"], woorden: ["deels", "gedeeltelijk", "in uitvoering", "oranje", "bezig", "midden", "middel", "gemiddeld", "partial", "in progress", "gepland", "in behandeling", "risico geaccepteerd", "genegeerd"] },
    { tinten: ["#D52B1E", "#E7766D", "#A31F15"], woorden: ["open", "niet", "rood", "hoog", "kritiek", "non-compliant", "ontbreekt", "te laat", "achterstand", "geklikt"] },
  ];
  // Rijkshuisstijl-kleuren, zonder blauw
  const PALET = ["#E17000", "#42145F", "#A90061", "#94710A", "#275937", "#673327", "#CA005D", "#777C00", "#F092CD", "#76D2B6"];

  const VAST = { kritiek: "#8B1A12", critical: "#8B1A12" };

  function isStatus(label) {
    const l = String(label).toLowerCase().trim();
    return !!VAST[l] || STATUS.some((g) => g.woorden.some((w) => l === w || l.startsWith(w + " ") || l.startsWith(w + "-") || l.startsWith(w + " (")));
  }

  function kleurenVoor(labels) {
    const gebruikt = STATUS.map(() => 0);
    return labels.map((label, i) => {
      const l = String(label).toLowerCase().trim();
      if (VAST[l]) return VAST[l];
      const s = STATUS.findIndex((g) => g.woorden.some((w) => l === w || l.startsWith(w + " ") || l.startsWith(w + "-") || l.startsWith(w + " (")));
      if (s === -1) return PALET[i % PALET.length];
      const t = STATUS[s].tinten;
      return t[gebruikt[s]++ % t.length];
    });
  }

  const donker = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const tekstKleur = donker ? "#d6cfc8" : "#333333";
  const rasterKleur = donker ? "rgba(255,255,255,.08)" : "rgba(0,0,0,.06)";

  document.querySelectorAll("canvas[data-grafiek]").forEach((canvas) => {
    const cfg = JSON.parse(canvas.dataset.grafiek);
    // Tijdreeksen (datum per maand) in één kleur; anders status- of paletkleuren
    // Balken zonder statuswaarden (systemen, afdelingen, maanden) in één kleur
    const eenKleur = cfg.tijd || (cfg.type === "bar" && !cfg.labels.some(isStatus));
    const kleuren = eenKleur ? cfg.labels.map(() => "#E17000") : kleurenVoor(cfg.labels);
    const filterUrl = canvas.dataset.filterUrl;
    // Lange labels: horizontale balken zijn beter leesbaar
    const horizontaal = cfg.type === "bar" && !cfg.tijd && cfg.labels.some((l) => String(l).length > 14);
    if (horizontaal) canvas.parentElement.style.height = Math.max(220, cfg.labels.length * 26 + 40) + "px";
    new Chart(canvas, {
      type: cfg.type,
      data: { labels: cfg.labels, datasets: [{ data: cfg.waarden, backgroundColor: kleuren, borderWidth: cfg.type === "doughnut" ? 2 : 0, borderColor: donker ? "#1d1a17" : "#fff", borderRadius: 0 }] },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: cfg.type === "doughnut" ? "62%" : undefined,
        plugins: {
          legend: { display: cfg.type === "doughnut" && !cfg.mini, position: "right", labels: { color: tekstKleur, boxWidth: 12 } },
          tooltip: { enabled: true },
        },
        indexAxis: horizontaal ? "y" : "x",
        scales: cfg.type === "bar" ? (horizontaal ? {
          y: { ticks: { color: tekstKleur, autoSkip: false,
                        callback: (v, i) => { const t = String(cfg.labels[i]); return t.length > 20 ? t.slice(0, 19) + "…" : t; } },
               grid: { display: false } },
          x: { beginAtZero: true, ticks: { color: tekstKleur, precision: 0 }, grid: { color: rasterKleur } },
        } : {
          x: { ticks: { color: tekstKleur }, grid: { display: false } },
          y: { beginAtZero: true, ticks: { color: tekstKleur, precision: 0 }, grid: { color: rasterKleur } },
        }) : undefined,
        onClick: filterUrl ? (evt, items) => {
          if (!items.length) return;
          const label = (cfg.sleutels || cfg.labels)[items[0].index];
          window.location = filterUrl + "&f_waarde=" + encodeURIComponent(label);
        } : undefined,
        onHover: filterUrl ? (evt, items) => { evt.native.target.style.cursor = items.length ? "pointer" : "default"; } : undefined,
      },
    });
  });

  // Kleurbolletjes in de mini-legenda gelijk aan de grafiekkleuren
  document.querySelectorAll("[data-legenda]").forEach((el) => {
    const kleuren = kleurenVoor(JSON.parse(el.dataset.legenda));
    el.querySelectorAll("i").forEach((i, n) => { i.style.background = kleuren[n]; });
  });

  // Eenvoudig zoeken in de gegevenstabel
  const zoek = document.getElementById("zoek");
  const tabel = document.getElementById("gegevens");
  if (zoek && tabel) {
    zoek.addEventListener("input", () => {
      const q = zoek.value.toLowerCase();
      tabel.querySelectorAll("tbody tr").forEach((tr) => {
        tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
      });
    });
    // Sorteren door op kolomkop te klikken
    tabel.querySelectorAll("th").forEach((th) => {
      th.addEventListener("click", () => {
        const idx = Number(th.dataset.kolom);
        const asc = th.dataset.sort !== "asc";
        tabel.querySelectorAll("th").forEach((t) => delete t.dataset.sort);
        th.dataset.sort = asc ? "asc" : "desc";
        const rijen = Array.from(tabel.tBodies[0].rows);
        rijen.sort((a, b) => {
          const x = a.cells[idx].textContent.trim(), y = b.cells[idx].textContent.trim();
          const nx = parseFloat(x.replace(",", ".")), ny = parseFloat(y.replace(",", "."));
          const r = !isNaN(nx) && !isNaN(ny) ? nx - ny : x.localeCompare(y, "nl");
          return asc ? r : -r;
        });
        rijen.forEach((r) => tabel.tBodies[0].appendChild(r));
      });
    });
  }
})();
