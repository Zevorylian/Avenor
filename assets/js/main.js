/* Avenor site — small, dependency-free behaviours.
   1. sticky nav state
   2. mobile menu (a11y: aria-expanded, Esc, focus return)
   3. copy buttons on code blocks
   4. command explorer (search + filter)
   5. docs TOC scroll-spy
   6. reveal-on-scroll (respects prefers-reduced-motion)
*/
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Sticky nav ---------------------------------------------- */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 2. Mobile menu --------------------------------------------- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      links.classList.toggle("is-open", open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) setMenu(false);
    });
  }

  /* ---------- 3. Copy buttons -------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sel = btn.getAttribute("data-copy");
      var target = document.querySelector(sel);
      if (!target) return;
      var text = target.innerText.replace(/^\s*[\$>]\s*/gm, "");
      var done = function () {
        var old = btn.textContent;
        btn.textContent = "Copied";
        btn.classList.add("is-done");
        window.setTimeout(function () {
          btn.textContent = old;
          btn.classList.remove("is-done");
        }, 1600);
      };
      var legacyCopy = function () {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.top = "-1000px";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
        document.body.removeChild(ta);
        if (ok) done();
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, legacyCopy);
      } else {
        legacyCopy();
      }
    });
  });

  /* ---------- 4. Command explorer ---------------------------------------- */
  var explorer = document.querySelector("[data-explorer]");
  if (explorer) {
    var input = explorer.querySelector("[data-search]");
    var chips = Array.prototype.slice.call(explorer.querySelectorAll("[data-filter]"));
    var rows = Array.prototype.slice.call(explorer.querySelectorAll(".cmd"));
    var empty = explorer.querySelector("[data-empty]");
    var active = "all";

    var apply = function () {
      var q = (input ? input.value : "").trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var cat = row.getAttribute("data-cat") || "";
        var text = row.textContent.toLowerCase();
        var okCat = active === "all" || cat === active;
        var okQ = !q || text.indexOf(q) !== -1;
        var show = okCat && okQ;
        row.classList.toggle("cmd--hidden", !show);
        if (show) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    };

    if (input) input.addEventListener("input", apply);
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        active = chip.getAttribute("data-filter");
        chips.forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });
        apply();
      });
    });
    apply();
  }

  /* ---------- 5. Docs TOC scroll-spy ------------------------------------ */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".toc a[href^='#']"));
  if (tocLinks.length && "IntersectionObserver" in window) {
    var targets = tocLinks
      .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
      .filter(Boolean);

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        tocLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-20% 0px -70% 0px", threshold: 0 });

    targets.forEach(function (t) { spy.observe(t); });
  }

  /* ---------- 6. Reveal -------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (reveals.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach(function (el) { el.classList.add("is-in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- 7. Build stamp --------------------------------------------- */
  var stamp = document.querySelector("[data-build]");
  if (stamp && !stamp.textContent.trim()) {
    stamp.textContent = "build " + (stamp.getAttribute("data-build") || "dev");
  }
})();

/* ==========================================================================
   v2 behaviours — tabs, hero typing, sticky CTA, .env builder
   ========================================================================== */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Sample dialogue tabs --------------------------------------- */
  var tablists = document.querySelectorAll("[data-tabs]");
  tablists.forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll("[role='tab']"));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });

    var select = function (index) {
      tabs.forEach(function (t, i) {
        var on = i === index;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.setAttribute("tabindex", on ? "0" : "-1");
        if (panels[i]) panels[i].hidden = !on;
      });
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i); });
      tab.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        e.preventDefault();
        var next = (i + dir + tabs.length) % tabs.length;
        tabs[next].focus();
        select(next);
      });
    });
    select(0);
  });

  /* ---------- Hero mock: messages arrive one by one ---------------------- */
  var mock = document.querySelector(".mock--animate");
  if (mock) {
    if (reduce) {
      mock.classList.add("is-animated");
    } else if ("IntersectionObserver" in window) {
      var mo = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          mock.classList.add("is-animated");
          mo.unobserve(entry.target);
        });
      }, { threshold: 0.25 });
      mo.observe(mock);
    } else {
      mock.classList.add("is-animated");
    }
  }

  /* ---------- Sticky mobile CTA ----------------------------------------- */
  var sticky = document.querySelector(".sticky-cta");
  if (sticky) {
    var hero = document.querySelector(".hero");
    var onScroll2 = function () {
      var past = hero ? window.scrollY > hero.offsetHeight * 0.6 : window.scrollY > 400;
      sticky.classList.toggle("is-shown", past);
    };
    onScroll2();
    window.addEventListener("scroll", onScroll2, { passive: true });
  }

  /* ---------- .env builder ---------------------------------------------- */
  var builder = document.querySelector("[data-builder]");
  if (builder) {
    var out = builder.querySelector("[data-output]");
    var fields = Array.prototype.slice.call(builder.querySelectorAll("input[type='checkbox']"));
    var extra = Array.prototype.slice.call(builder.querySelectorAll("input[type='text']"));

    var render = function () {
      var lines = [];
      lines.push("# Avenor — minimal .env");
      lines.push("# 3 required values, everything else has a working default.");
      lines.push("");
      lines.push("BOT_TOKEN=PASTE_YOUR_BOTFATHER_TOKEN");
      lines.push("GEMINI_API_KEY=PASTE_YOUR_GOOGLE_AI_STUDIO_KEY");
      lines.push("OWNER_IDS=PASTE_YOUR_TELEGRAM_ID_FROM_/id");

      fields.forEach(function (f) {
        if (!f.checked) return;
        var block = f.getAttribute("data-block");
        if (block) { lines.push(""); lines.push("# " + f.getAttribute("data-note")); lines.push(block); }
      });

      var discord = builder.querySelector("#opt-discord");
      if (discord && discord.checked) {
        var vc = builder.querySelector("#opt-discord-voice");
        if (vc && vc.checked) {
          lines.push("");
          lines.push("# Discord voice needs libopus + PyNaCl + discord-ext-voice-recv");
          lines.push("DISCORD_VC=true");
        }
      }

      var groups = builder.querySelector("#opt-groupmode");
      if (groups && groups.value === "mention") {
        lines.push("");
        lines.push("# answer only when mentioned or replied to");
        lines.push("GROUP_MODE=mention");
      }

      extra.forEach(function (e) {
        if (!e.value.trim()) return;
        lines.push(e.getAttribute("data-env") + "=" + e.value.trim());
      });

      out.textContent = lines.join("\n");
    };

    fields.forEach(function (f) { f.addEventListener("change", render); });
    extra.forEach(function (e) { e.addEventListener("input", render); });
    var sel = builder.querySelector("#opt-groupmode");
    if (sel) sel.addEventListener("change", render);
    render();
  }
})();
