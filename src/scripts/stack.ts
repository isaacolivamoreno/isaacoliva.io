function initStack(card: HTMLElement) {
  if (card.dataset.stackReady === "true") return;
  const list = card.querySelector("[data-stack-list]") as HTMLElement | null;
  const items = card.querySelectorAll("[data-stack-item]") as NodeListOf<HTMLElement>;
  const counter = card.querySelector("[data-stack-count]") as HTMLElement | null;
  const up = card.querySelector("[data-stack-up]") as HTMLButtonElement | null;
  const down = card.querySelector("[data-stack-down]") as HTMLButtonElement | null;
  if (!list || !counter || !up || !down || items.length < 2) return;
  card.dataset.stackReady = "true";

  const pitch = () => items[1].offsetTop - items[0].offsetTop || 1;
  const current = () => {
    const max = list.scrollHeight - list.clientHeight;
    if (max > 0 && list.scrollTop >= max - 2) return items.length - 1;
    return Math.min(items.length - 1, Math.max(0, Math.round(list.scrollTop / pitch())));
  };
  const pad = () => {
    list.style.paddingBottom = Math.max(0, list.clientHeight - items[0].offsetHeight) + "px";
  };
  const update = () => {
    const i = current();
    counter.textContent = String(i + 1) + " / " + items.length;
    up.disabled = i === 0;
    down.disabled = i === items.length - 1;
  };
  const go = (step: number) => {
    const target = Math.min(items.length - 1, Math.max(0, current() + step));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ top: items[target].offsetTop - items[0].offsetTop, behavior: reduce ? "auto" : "smooth" });
  };
  const refresh = () => {
    pad();
    update();
  };

  up.addEventListener("click", () => go(-1));
  down.addEventListener("click", () => go(1));
  list.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", refresh);
  // Fonts and images settle after first paint and can change the viewport size.
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(refresh).observe(list);
  // Back/forward cache restores the page without re-running scripts.
  window.addEventListener("pageshow", refresh);
  refresh();
}

function initStacks() {
  document.querySelectorAll<HTMLElement>("[data-stack]").forEach(initStack);
}

// Module scripts can run before or after DOMContentLoaded, so check readyState.
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initStacks, { once: true });
} else {
  initStacks();
}
