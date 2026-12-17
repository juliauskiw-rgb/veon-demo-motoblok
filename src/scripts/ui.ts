// Tabs for the tasks block and the sticky call bar. Without JS all task panels stay visible.
const tabs = document.querySelector<HTMLElement>("[data-tabs]");
if (tabs) {
  const list = tabs.querySelector<HTMLElement>("[role=tablist]")!;
  const btns = Array.from(list.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const panels = Array.from(tabs.querySelectorAll<HTMLElement>("[role=tabpanel]"));
  list.hidden = false;
  tabs.classList.add("is-tabs");
  const select = (i: number, focus = false) => {
    btns.forEach((b, k) => { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    panels.forEach((p, k) => {
      const on = k === i;
      p.hidden = !on;
      if (on) { p.classList.remove("is-in"); void p.offsetWidth; p.classList.add("is-in"); }
    });
    if (focus) btns[i].focus();
  };
  btns.forEach((b, i) => {
    b.addEventListener("click", () => select(i));
    b.addEventListener("keydown", (e) => {
      const n = btns.length; let j = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % n;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + n) % n;
      else if (e.key === "Home") j = 0; else if (e.key === "End") j = n - 1;
      if (j >= 0) { e.preventDefault(); select(j, true); }
    });
  });
  select(0);
}
const bar = document.querySelector<HTMLElement>("[data-sticky]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting)).observe(hero);
}
const header = document.querySelector<HTMLElement>("[data-header]");
if (header) {
  const f = () => header.classList.toggle("is-scrolled", window.scrollY > 4);
  f(); addEventListener("scroll", f, { passive: true });
}
