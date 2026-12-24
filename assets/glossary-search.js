/* The search box on the Glossary page. */
(function () {
  "use strict";
  function glossarySearch() {
    const q = document.getElementById("gloss-q");
    if (!q) return;
    const plain = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/²/g, "2");
    const items = [...document.querySelectorAll(".gloss-item")].map(n => {
      const names = [n.querySelector("dt").textContent, ...(n.querySelector(".gloss-also")?.textContent.replace(/^Also: /, "").split(", ") || [])].map(plain);
      return { n, names, all: plain(n.textContent) };
    });
    const sections = [...document.querySelectorAll("section.gloss-letter")], count = document.getElementById("gloss-count");
    const results = Object.assign(document.createElement("dl"), { className: "gloss" });
    q.closest(".gloss-tools").after(results);
    const run = () => {
      const t = plain(q.value.trim()), exact = t.length < 3;
      // one or two letters match whole names only, so "p" finds the p-value and not every word with a p
      const starts = new RegExp(`(^|[^\\p{L}\\p{N}])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "u");
      const rank = i => i.names.some(x => x === t) ? 0 : i.names.some(x => x.startsWith(t)) ? 1 : i.names.some(x => starts.test(x)) ? 2 : 3;
      const hits = !t ? [] : items.filter(i => exact ? i.names.some(x => x === t || x.startsWith(t + "-") || x.startsWith(t + " ")) : starts.test(i.all)).sort((a, b) => rank(a) - rank(b));
      const shown = hits.length;
      results.replaceChildren(...hits.map(i => { const c = i.n.cloneNode(true); c.removeAttribute("id"); return c; }));
      for (const s of sections) s.hidden = !!t;
      document.getElementById("gloss-az").hidden = !!t;
      count.textContent = !t ? "" : shown ? `${shown} ${shown === 1 ? "term" : "terms"} found` : "No match. Try a shorter word.";
    };
    q.addEventListener("input", run);
    run();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", glossarySearch); else glossarySearch();
})();
