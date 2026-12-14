(function () {
        var chips = document.querySelectorAll(".chip");
        var cards = document.querySelectorAll(".card");
        var tiers = document.querySelectorAll("[data-tier]");
        var shown = document.getElementById("shown");
        function apply(cat) {
          var n = 0;
          cards.forEach(function (c) {
            var on = cat === "all" || c.getAttribute("data-cat") === cat;
            c.hidden = !on;
            if (on && !c.classList.contains("idea")) n++;
          });
          tiers.forEach(function (t) {
            t.hidden = !t.querySelector(".card:not([hidden])");
          });
          shown.textContent = String(n);
        }
        chips.forEach(function (b) {
          b.addEventListener("click", function () {
            chips.forEach(function (x) { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
            b.classList.add("on");
            b.setAttribute("aria-pressed", "true");
            apply(b.getAttribute("data-cat"));
          });
          b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false");
        });
      })();
