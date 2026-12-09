{
  /* Renders the architecture network from the JSON in #net, draws edges, and lights a node's neighbours. */
  const data = JSON.parse(document.getElementById("net").textContent);
  const box = document.getElementById("netw"), cols = box.querySelector(".cols"), svg = box.querySelector("svg");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  cols.innerHTML = data.layers.map(L => `<div class="cl">${L.map(n =>
    `<div class="nd ${n.k || "h"}" tabindex="0" data-id="${esc(n.id)}"><span>${esc(n.t)}${n.s ? `<small>${esc(n.s)}</small>` : ""}</span></div>`).join("")}</div>`).join("");
  const el = id => cols.querySelector(`[data-id="${id}"]`);
  function draw() {
    const m = box.getBoundingClientRect();
    svg.innerHTML = data.edges.map(([a, b]) => {
      const A = el(a).getBoundingClientRect(), B = el(b).getBoundingClientRect();
      const ax = A.left - m.left, ay = A.top - m.top, bx = B.left - m.left, by = B.top - m.top;
      let d;
      if (B.left >= A.right - 2) {
        const x1 = ax + A.width, y1 = ay + A.height / 2, x2 = bx, y2 = by + B.height / 2, c = (x2 - x1) / 2;
        d = `M${x1} ${y1}C${x1 + c} ${y1} ${x2 - c} ${y2} ${x2} ${y2}`;
      } else if (B.top >= A.bottom - 2) {
        const x1 = ax + A.width / 2, y1 = ay + A.height, x2 = bx + B.width / 2, y2 = by, c = (y2 - y1) / 2;
        d = `M${x1} ${y1}C${x1} ${y1 + c} ${x2} ${y2 - c} ${x2} ${y2}`;
      } else {
        // feedback edge: loop back underneath the network
        const x1 = ax + A.width / 2, y1 = ay + A.height, x2 = bx + B.width / 2, y2 = by + B.height, low = m.height - 8;
        d = `M${x1} ${y1}C${x1} ${low} ${x2} ${low} ${x2} ${y2}`;
      }
      return `<path class="ed${data.live && data.live.includes(a + ">" + b) ? " live" : ""}" data-a="${esc(a)}" data-b="${esc(b)}" d="${d}"/>`;
    }).join("");
  }
  function focus(id) {
    const s = new Set([id]);
    data.edges.forEach(([a, b]) => { if (a === id) s.add(b); if (b === id) s.add(a); });
    box.classList.add("focus");
    cols.querySelectorAll(".nd").forEach(n => n.classList.toggle("on", s.has(n.dataset.id)));
    svg.querySelectorAll(".ed").forEach(p => p.classList.toggle("on", p.dataset.a === id || p.dataset.b === id));
  }
  function clear() { box.classList.remove("focus"); }
  cols.addEventListener("pointerover", e => { const n = e.target.closest(".nd"); if (n) focus(n.dataset.id); });
  cols.addEventListener("pointerleave", clear);
  cols.addEventListener("focusin", e => { const n = e.target.closest(".nd"); if (n) focus(n.dataset.id); });
  cols.addEventListener("focusout", clear);
  cols.addEventListener("click", e => { const n = e.target.closest(".nd"); if (n) focus(n.dataset.id); });
  const ro = new ResizeObserver(draw); ro.observe(box);
  draw();

  /* Highlight the current section in the contents list. */
  const links = [...document.querySelectorAll(".toc a")];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("cur", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll(".sec").forEach(s => io.observe(s));
}
