document.querySelectorAll("[data-stack]").forEach((card: Element) => {
    const list = (card.querySelector("[data-stack-list]") as HTMLElement | null);
    const items = card.querySelectorAll("[data-stack-item]") as NodeListOf<HTMLElement>;
    const counter = (card.querySelector("[data-stack-count]") as HTMLElement | null);
    const up = (card.querySelector("[data-stack-up]") as HTMLButtonElement | null);
    const down = (card.querySelector("[data-stack-down]") as HTMLButtonElement | null);
    if (!list || !counter || !up || !down || items.length < 2) return;

    const pitch = () => items[1].offsetTop - items[0].offsetTop;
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

    up.addEventListener("click", () => go(-1));
    down.addEventListener("click", () => go(1));
    list.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", () => {
      pad();
      update();
    });
    pad();
    update();
  });
