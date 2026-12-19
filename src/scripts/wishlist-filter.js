(function () {
        var chips = document.querySelectorAll(".chip[data-cat]");
        var hideBtn = document.getElementById("hide-claimed");
        var tiers = document.querySelectorAll("[data-tier]");
        var shown = document.getElementById("shown");
        var cat = "all";
        var hideClaimed = false;
        function apply() {
          var n = 0;
          document.querySelectorAll(".card").forEach(function (c) {
            var on = cat === "all" || c.getAttribute("data-cat") === cat;
            if (hideClaimed && c.classList.contains("is-claimed")) on = false;
            c.hidden = !on;
            if (on) n++;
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
            cat = b.getAttribute("data-cat");
            apply();
          });
          b.setAttribute("aria-pressed", b.classList.contains("on") ? "true" : "false");
        });
        if (hideBtn) {
          hideBtn.addEventListener("click", function () {
            hideClaimed = !hideClaimed;
            hideBtn.classList.toggle("on", hideClaimed);
            hideBtn.setAttribute("aria-pressed", hideClaimed ? "true" : "false");
            apply();
          });
        }
        document.addEventListener("wishlist:claims", apply);
        document.addEventListener("wishlist:items", apply);
      })();
