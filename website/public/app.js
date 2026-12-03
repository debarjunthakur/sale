/* =============================================================================
   Say Less documentation - browser layer
   -----------------------------------------------------------------------------
   The generated runtime in index.html handles state and event dispatch. This
   file adds everything that the web compiler does not do: theme, routing,
   table of contents, search, syntax highlighting, copy buttons, animation
   and a small Say Less interpreter for the playground.

   No build step, no module loader, no dependencies beyond the two vendored
   GSAP files. Everything below is plain ES2018.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------ utils */

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };
  var on = function (el, ev, fn, opts) {
    if (el) el.addEventListener(ev, fn, opts);
  };
  var clamp = function (n, lo, hi) {
    return n < lo ? lo : n > hi ? hi : n;
  };
  var esc = function (s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  };
  var prefersReduced = function () {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  };

  /* ----------------------------------------------------------------- theme */

  var THEME_KEY = "sayless.theme";
  var root = document.documentElement;

  function readTheme() {
    try {
      var stored = window.localStorage.getItem(THEME_KEY);
      if (stored === "light" || stored === "dark") return stored;
    } catch (err) {
      /* private mode */
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, theme);
      } catch (err) {
        /* ignore */
      }
    }
  }

  applyTheme(readTheme(), false);

  /* Move the stylesheet into the head if the browser has not already done so.
     A link element in the body works everywhere, but this removes the doubt. */
  function ensureStylesheet() {
    if (document.querySelector("head link[rel='stylesheet']")) return;
    var probe = $$("link[rel='stylesheet']")[0];
    if (!probe) return;
    var head = document.head || document.getElementsByTagName("head")[0];
    if (!head) return;
    head.appendChild(probe);
  }

  /* -------------------------------------------------------------- sections */

  var SECTIONS = [
    { id: "intro", label: "Introduction", group: "Get started", keys: "overview about start here" },
    { id: "install", label: "Installation", group: "Get started", keys: "download binary setup windows macos linux source build" },
    { id: "first", label: "Your First Program", group: "Get started", keys: "hello world tutorial values variables functions tests playground" },
    { id: "syntax", label: "Syntax", group: "Language", keys: "blocks braces indent colon aliases comments newlines literals precedence" },
    { id: "lang", label: "Language Guide", group: "Language", keys: "variables functions lists maps strings modules structs errors" },
    { id: "web", label: "Say Less Web", group: "Language", keys: "page element attribute state event conditional layout asset runtime server" },
    { id: "compare", label: "Similarities", group: "Compare", keys: "python go comparison differences side by side" },
    { id: "status", label: "Status and Roadmap", group: "Compare", keys: "works partial limitations phases planned features" },
    { id: "arch", label: "Architecture", group: "Reference", keys: "pipeline ir packages compiler generator runtime diagram" },
    { id: "cli", label: "CLI Reference", group: "Reference", keys: "command run build dev test new init create install add remove fmt check repl clean doctor toml" },
    { id: "stdlib", label: "Standard Library", group: "Reference", keys: "math json strings io os builtins functions modules" },
    { id: "data", label: "Metrics", group: "Reference", keys: "graphs charts lines code tests assertions vocabulary measured" }
  ];

  var byId = {};
  SECTIONS.forEach(function (s) {
    byId[s.id] = s;
  });

  function pageEl(id) {
    return document.getElementById("page-" + id);
  }

  var current = "intro";

  /* ---------------------------------------------------------------- router */

  function syncChrome(id) {
    current = id;

    var meta = byId[id];
    if (meta) document.title = meta.label + " - Say Less";

    $$(".nav-item").forEach(function (a) {
      var target = (a.getAttribute("href") || "").replace("#", "");
      if (target === id) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    buildToc(id);
    closeSidebar();
    onSectionShown(id);
  }

  function goto(id, replace) {
    if (!byId[id]) return;
    if (window.SL && typeof window.SL.setState === "function") {
      window.SL.setState("view", id);
    }
    var hash = "#" + id;
    if (window.location.hash !== hash) {
      if (replace) {
        window.history.replaceState(null, "", hash);
      } else {
        window.history.pushState(null, "", hash);
      }
    }
    syncChrome(id);
  }

  function navTo(id) {
    goto(id, false);
    var top = $("#doc");
    if (top) window.scrollTo({ top: 0, behavior: prefersReduced() ? "auto" : "smooth" });
  }

  on(window, "popstate", function () {
    var id = window.location.hash.replace("#", "");
    if (byId[id] && id !== current) goto(id, true);
  });

  /* Intercept every in-page link so routing stays in one place. */
  on(document, "click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href^='#']") : null;
    if (!a) return;
    var id = (a.getAttribute("href") || "").replace("#", "");
    if (!byId[id]) return;
    e.preventDefault();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    navTo(id);
  });

  /* ------------------------------------------------------------------ toc */

  function buildToc(id) {
    var host = $("#toc-list");
    var page = pageEl(id);
    if (!host) return;
    host.innerHTML = "";
    if (!page) return;

    var heads = $$("h2.sec, h3.sub", page);
    if (heads.length < 2) {
      host.style.display = "none";
      return;
    }
    host.style.display = "";

    heads.forEach(function (h) {
      var a = document.createElement("a");
      a.className = "toc-link" + (h.tagName === "H3" ? " toc-h3" : "");
      a.href = "#" + h.id;
      a.textContent = h.textContent;
      a.setAttribute("data-target", h.id);
      host.appendChild(a);
    });

    observeHeadings(page, heads);
  }

  var headingObserver = null;

  function observeHeadings(page, heads) {
    if (headingObserver) headingObserver.disconnect();

    var links = $$(".toc-link");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var visible = {};

    headingObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var active = null;
        for (var i = 0; i < heads.length; i++) {
          if (visible[heads[i].id]) {
            active = heads[i].id;
            break;
          }
        }
        if (!active) {
          /* nothing intersecting: fall back to the last heading above the fold */
          var top = window.scrollY + 120;
          for (var j = 0; j < heads.length; j++) {
            if (heads[j].getBoundingClientRect().top + window.scrollY <= top) {
              active = heads[j].id;
            }
          }
        }
        links.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("data-target") === active);
        });
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: 0 }
    );

    heads.forEach(function (h) {
      headingObserver.observe(h);
    });
  }

  /* -------------------------------------------------------------- progress */

  function progressEl() {
    return document.getElementById("progress");
  }

  function updateProgress() {
    var bar = progressEl();
    if (!bar) return;
    var page = pageEl(current);
    if (!page) return;
    var rect = page.getBoundingClientRect();
    var total = rect.height - window.innerHeight * 0.5;
    if (total <= 0) {
      bar.style.width = "100%";
      return;
    }
    var done = clamp(-rect.top / total, 0, 1);
    bar.style.width = (done * 100).toFixed(2) + "%";
  }

  /* -------------------------------------------------------------- sidebar */

  function sidebar() {
    return document.getElementById("sidebar");
  }
  function scrim() {
    return document.getElementById("scrim");
  }

  function openSidebar() {
    var sb = sidebar();
    var sc = scrim();
    if (sb) sb.classList.add("is-open");
    if (sc) sc.classList.add("is-open");
    document.documentElement.classList.add("nav-open");
  }
  function closeSidebar() {
    var sb = sidebar();
    var sc = scrim();
    if (sb) sb.classList.remove("is-open");
    if (sc) sc.classList.remove("is-open");
    document.documentElement.classList.remove("nav-open");
  }
  function toggleSidebar() {
    var sb = sidebar();
    if (sb && sb.classList.contains("is-open")) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  /* ---------------------------------------------------------------- charts */

  function refreshCharts() {
    /* images are pre-rendered per theme, so nothing to recompute */
  }

  /* ------------------------------------------------------------- palette */

  var palette = null;
  var paletteInput = null;
  var paletteList = null;
  var paletteSel = 0;
  var paletteItems = [];

  function buildPalette() {
    palette = document.createElement("div");
    palette.className = "palette";

    var box = document.createElement("div");
    box.className = "palette-box";

    paletteInput = document.createElement("input");
    paletteInput.className = "palette-input";
    paletteInput.type = "text";
    paletteInput.placeholder = "Jump to a section...";
    paletteInput.setAttribute("autocomplete", "off");
    paletteInput.setAttribute("spellcheck", "false");

    paletteList = document.createElement("div");
    paletteList.className = "palette-list";

    var foot = document.createElement("div");
    foot.className = "palette-foot";
    foot.innerHTML =
      '<span><i class="kbd">Up</i><i class="kbd">Down</i> navigate</span>' +
      '<span><i class="kbd">Enter</i> open</span>' +
      '<span><i class="kbd">Esc</i> close</span>';

    box.appendChild(paletteInput);
    box.appendChild(paletteList);
    box.appendChild(foot);
    palette.appendChild(box);
    document.body.appendChild(palette);

    on(paletteInput, "input", renderPalette);
    on(paletteInput, "keydown", paletteKeydown);
    on(palette, "mousedown", function (e) {
      if (e.target === palette) closePalette();
    });
  }

  function score(item, query) {
    var hay = (item.label + " " + item.group + " " + item.keys).toLowerCase();
    if (!query) return 1;
    if (hay.indexOf(query) === 0) return 100;
    if (hay.indexOf(" " + query) >= 0) return 60;
    if (hay.indexOf(query) >= 0) return 30;
    return 0;
  }

  function renderPalette() {
    var query = paletteInput.value.trim().toLowerCase();
    var matches = SECTIONS.map(function (item) {
      return { item: item, s: score(item, query) };
    })
      .filter(function (r) {
        return r.s > 0;
      })
      .sort(function (a, b) {
        return b.s - a.s;
      });

    paletteList.innerHTML = "";
    paletteSel = 0;
    paletteItems = [];

    if (!matches.length) {
      var empty = document.createElement("div");
      empty.className = "palette-empty";
      empty.textContent = "No section matches \"" + paletteInput.value + "\"";
      paletteList.appendChild(empty);
      return;
    }

    var lastGroup = null;
    matches.forEach(function (m, index) {
      if (m.item.group !== lastGroup) {
        lastGroup = m.item.group;
        var label = document.createElement("div");
        label.className = "palette-group";
        label.textContent = m.item.group;
        paletteList.appendChild(label);
      }
      var btn = document.createElement("button");
      btn.className = "palette-item" + (index === 0 ? " is-sel" : "");
      btn.setAttribute("type", "button");
      btn.innerHTML = '<span class="nav-dot"></span><span>' + esc(m.item.label) + "</span>";
      btn.setAttribute("data-id", m.item.id);
      on(btn, "click", function () {
        navTo(m.item.id);
        closePalette();
      });
      paletteList.appendChild(btn);
      paletteItems.push(btn);
    });
  }

  function movePalette(delta) {
    if (!paletteItems.length) return;
    paletteSel = (paletteSel + delta + paletteItems.length) % paletteItems.length;
    paletteItems.forEach(function (b, i) {
      b.classList.toggle("is-sel", i === paletteSel);
    });
    var active = paletteItems[paletteSel];
    if (active && active.scrollIntoView) active.scrollIntoView({ block: "nearest" });
  }

  function paletteKeydown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      movePalette(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      movePalette(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      var target = paletteItems[paletteSel];
      if (target) {
        navTo(target.getAttribute("data-id"));
        closePalette();
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      closePalette();
    }
  }

  function openPalette() {
    buildPalette();
    paletteInput.value = "";
    renderPalette();
    palette.classList.add("is-open");
    paletteInput.focus();
  }

  function closePalette() {
    if (palette) palette.classList.remove("is-open");
  }

  /* ------------------------------------------------- deferred top bindings */

  function bindChrome() {
    on(document.getElementById("menu-btn"), "click", toggleSidebar);
    on(scrim(), "click", closeSidebar);
    on(document.getElementById("theme-btn"), "click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      refreshCharts();
    });
    on(document.getElementById("open-search"), "click", openPalette);
  }

  /* --------------------------------------------------------- highlighting */

  var SL_KEYWORDS = {};
  (
    "fn if else else_if while for in return break continue true false none " +
    "use as struct test assert let mut const and or not match when self " +
    "otherwise loop each give page component state on server get post put " +
    "delete patch style await task chan"
  )
    .split(" ")
    .forEach(function (k) {
      SL_KEYWORDS[k] = true;
    });

  function highlightSl(src) {
    var out = "";
    var i = 0;
    var n = src.length;

    while (i < n) {
      var ch = src[i];

      /* comment to end of line */
      if (ch === "#" && (i === 0 || /\s/.test(src[i - 1]))) {
        var nl = src.indexOf("\n", i);
        if (nl === -1) nl = n;
        out += '<span class="tok-com">' + esc(src.slice(i, nl)) + "</span>";
        i = nl;
        continue;
      }

      if (ch === '"' || ch === "'") {
        var j = i + 1;
        while (j < n) {
          if (src[j] === "\\") {
            j += 2;
            continue;
          }
          if (src[j] === ch) break;
          j++;
        }
        var end = Math.min(j + 1, n);
        out += '<span class="tok-str">' + esc(src.slice(i, end)) + "</span>";
        i = end;
        continue;
      }

      if (/[0-9]/.test(ch)) {
        var k = i;
        while (k < n && /[0-9a-fA-FxXoObB._]/.test(src[k])) k++;
        out += '<span class="tok-num">' + esc(src.slice(i, k)) + "</span>";
        i = k;
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        var m = i;
        while (m < n && /[A-Za-z0-9_]/.test(src[m])) m++;
        var word = src.slice(i, m);
        var cls = null;
        if (SL_KEYWORDS[word]) cls = "tok-kw";
        else if (src[m] === "(") cls = "tok-fn";
        out += cls ? '<span class="' + cls + '">' + esc(word) + "</span>" : esc(word);
        i = m;
        continue;
      }

      if (/[+\-*/%<>=!]/.test(ch)) {
        var o = i;
        while (o < n && /[+\-*/%<>=!]/.test(src[o])) o++;
        out += '<span class="tok-op">' + esc(src.slice(i, o)) + "</span>";
        i = o;
        continue;
      }

      if ("{}()[],".indexOf(ch) >= 0) {
        out += '<span class="tok-punc">' + esc(ch) + "</span>";
        i++;
        continue;
      }

      out += esc(ch);
      i++;
    }
    return out;
  }

  function highlightGeneric(src, rules) {
    var out = esc(src);
    rules.forEach(function (rule) {
      out = out.replace(rule.re, function (m, g1) {
        return rule.cls
          ? '<span class="' + rule.cls + '">' + g1 + "</span>"
          : '<span class="' + rule.cls2 + '">' + m + "</span>";
      });
    });
    return out;
  }

  var BASH_RULES = [
    { re: /(^|\n)(#[^\n]*)/g, cls: "tok-com", cls2: "" },
    { re: /("[^"\n]*"|'[^'\n]*')/g, cls: "tok-str", cls2: "" },
    { re: /(^|\n)(sale|pip|npm|go|git|cd|mkdir|docker|chmod|source|export)\b/g, cls: "tok-kw", cls2: "" },
    { re: /(^|\n)(\.[\\/][^\s]*)/g, cls: "tok-fn", cls2: "" },
    { re: /\b(\d+(?:\.\d+)?)\b/g, cls: "tok-num", cls2: "" },
    { re: /(--?[a-zA-Z][\w-]*)/g, cls: "tok-op", cls2: "" }
  ];

  var TOML_RULES = [
    { re: /#[^\n]*/g, cls: "tok-com", cls2: "" },
    { re: /("[^"\n]*")/g, cls: "tok-str", cls2: "" },
    { re: /(^\s*|[{,\s])([A-Za-z_][\w:.-]*)(\s*=)/g, cls: "tok-fn", cls2: "" },
    { re: /\b(\d+(?:\.\d+)?)\b/g, cls: "tok-num", cls2: "" },
    { re: /\[([^\]]*)\]/g, cls: "tok-kw", cls2: "" }
  ];

  var JS_RULES = [
    { re: /(\/\/[^\n]*)/g, cls: "tok-com", cls2: "" },
    { re: /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g, cls: "tok-str", cls2: "" },
    { re: /\b(function|return|const|let|var|if|else|for|while|new|this|document|window)\b/g, cls: "tok-kw", cls2: "" },
    { re: /\b([a-zA-Z_$][\w$]*)(?=\()/g, cls: "tok-fn", cls2: "" },
    { re: /\b(\d+(?:\.\d+)?)\b/g, cls: "tok-num", cls2: "" }
  ];

  function paint(pre) {
    if (pre.dataset.painted === "1") return;
    pre.dataset.painted = "1";
    var src = pre.textContent;
    if (pre.classList.contains("c-sl")) {
      pre.innerHTML = highlightSl(src);
    } else if (pre.classList.contains("c-bash")) {
      pre.innerHTML = highlightGeneric(src, BASH_RULES);
    } else if (pre.classList.contains("c-toml")) {
      pre.innerHTML = highlightGeneric(src, TOML_RULES);
    } else if (pre.classList.contains("c-js")) {
      pre.innerHTML = highlightGeneric(src, JS_RULES);
    }
  }

  function paintAll() {
    $$("pre").forEach(paint);
  }

  /* ------------------------------------------------------------------ copy */

  function wireCopy() {
    $$(".code").forEach(function (box) {
      var btn = $(".code-copy", box);
      var pre = $("pre", box);
      if (!btn || !pre || btn.dataset.wired === "1") return;
      btn.dataset.wired = "1";
      on(btn, "click", function () {
        var text = pre.textContent;
        var done = function () {
          btn.textContent = "Copied";
          btn.classList.add("done");
          window.setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("done");
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            fallbackCopy(text, done);
          });
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (err) {
      /* nothing else to try */
    }
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------- animation */

  var hasGsap = typeof window.gsap !== "undefined";
  var hasST = hasGsap && typeof window.ScrollTrigger !== "undefined";
  var animated = {};

  function onSectionShown(id) {
    if (hasST) {
      try {
        window.ScrollTrigger.getAll().forEach(function (t) {
          t.kill();
        });
      } catch (err) {
        /* ignore */
      }
    }
    setupReveal(id);
    if (!animated[id] && hasGsap && !prefersReduced()) {
      animated[id] = true;
      playEnter(id);
    }
    updateProgress();
  }

  function playEnter(id) {
    var page = pageEl(id);
    if (!page) return;
    var head = $(".page-title, .hero-title", page);
    var lede = $(".page-lede, .hero-lede", page);
    var blocks = $$(".card, .stat, .code, .callout, .fig, .play, .table-wrap, .badge", page);

    var tl = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    if (head) tl.from(head, { y: 18, opacity: 0, duration: 0.55 });
    if (lede) tl.from(lede, { y: 14, opacity: 0, duration: 0.5 }, "-=0.3");
    if (blocks.length) {
      tl.from(
        blocks,
        { y: 22, opacity: 0, duration: 0.5, stagger: 0.035 },
        "-=0.25"
      );
    }
  }

  function setupReveal(id) {
    if (!hasST || prefersReduced()) return;
    var page = pageEl(id);
    if (!page) return;
    $$(".card, .stat, .code, .callout, .fig, .play, .table-wrap", page).forEach(function (
      el
    ) {
      window.gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 92%" },
        y: 18,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out"
      });
    });
  }

  function countUp() {
    if (!hasGsap || prefersReduced()) return;
    $$(".stat-value").forEach(function (el) {
      var raw = el.textContent.replace(/[^0-9.]/g, "");
      var target = parseFloat(raw);
      if (!isFinite(target) || target === 0) return;
      var obj = { v: 0 };
      var comma = el.textContent.indexOf(",") >= 0;
      window.gsap.to(obj, {
        v: target,
        duration: 1.1,
        ease: "power2.out",
        onUpdate: function () {
          el.textContent = comma
            ? Math.round(obj.v).toLocaleString("en-US")
            : String(Math.round(obj.v));
        }
      });
    });
  }

  /* ---------------------------------------------------------- playground */

  function wirePlayground() {
    var wrap = $(".play");
    if (!wrap) return;
    var input = $(".play-input", wrap);
    var output = $(".play-out", wrap);
    var runBtn = $(".play-run", wrap);
    var resetBtn = $(".play-reset", wrap);
    if (!input || !output) return;

    var seed = input.value;

    function run() {
      var result;
      try {
        result = interpret(input.value);
      } catch (err) {
        output.textContent = err && err.message ? err.message : String(err);
        output.classList.add("play-err");
        return;
      }
      output.classList.toggle("play-err", result.error);
      output.textContent = result.text || (result.text === "" ? "" : "");
      if (!result.text) output.textContent = "";
    }

    on(runBtn, "click", run);
    on(resetBtn, "click", function () {
      input.value = seed;
      output.textContent = "";
      output.classList.remove("play-err");
    });
    on(input, "keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        run();
      }
      if (e.key === "Tab") {
        e.preventDefault();
        var start = input.selectionStart;
        var end = input.selectionEnd;
        input.value = input.value.slice(0, start) + "    " + input.value.slice(end);
        input.selectionStart = input.selectionEnd = start + 4;
      }
    });
  }

  /* ======================================================================
     A small Say Less interpreter.

     Supports the constructs documented on the Syntax and Language Guide
     pages: values and bindings, the three block styles, if/else, while,
     for over lists and ranges, functions with return and closures, the
     built-in functions, and the string and list methods.
     ==================================================================== */

  function Lexer(src) {
    this.src = src;
    this.lines = src.replace(/\r\n?/g, "\n").split("\n");
    this.tokens = [];
    this.line = 0;
    this.run();
  }

  Lexer.prototype.run = function () {
    var indents = [0];
    var self = this;

    this.lines.forEach(function (raw, index) {
      var lineNo = index + 1;

      var text = raw.replace(/\s+$/, "");
      if (text === "") return;

      var indent = 0;
      while (indent < text.length && text[indent] === " ") indent++;
      var body = text.slice(indent);
      if (/^#/.test(body)) return;

      /* tabs are worth four columns */
      var width = indent;
      var mIndent = /^(\s*)/.exec(raw)[1];
      if (mIndent.indexOf("\t") >= 0) {
        width = 0;
        for (var t = 0; t < mIndent.length; t++) {
          width += mIndent[t] === "\t" ? 4 : 1;
        }
      }

      while (width > indents[indents.length - 1]) {
        indents.push(width);
        self.push("INDENT", "", lineNo);
      }
      while (width < indents[indents.length - 1]) {
        indents.pop();
        self.push("DEDENT", "", lineNo);
      }

      self.scan(body, lineNo);
      self.push("NEWLINE", "", lineNo);
    });

    while (indents.length > 1) {
      indents.pop();
      this.push("DEDENT", "", this.lines.length);
    }
    this.push("EOF", "", this.lines.length);
  };

  Lexer.prototype.push = function (type, value, line) {
    this.tokens.push({ type: type, value: value, line: line });
  };

  var OPS = [
    "==",
    "!=",
    "<=",
    ">=",
    "+=",
    "-=",
    "*=",
    "/=",
    "%=",
    "..",
    "->",
    "+",
    "-",
    "*",
    "/",
    "%",
    "<",
    ">",
    "=",
    "(",
    ")",
    "[",
    "]",
    "{",
    "}",
    ",",
    ":",
    ".",
    ";"
  ];

  Lexer.prototype.scan = function (s, line) {
    var i = 0;
    while (i < s.length) {
      var ch = s[i];

      if (/\s/.test(ch)) {
        i++;
        continue;
      }

      if (ch === "#") {
        this.push("COMMENT", s.slice(i), line);
        return;
      }

      if (ch === '"' || ch === "'") {
        var j = i + 1;
        var buf = "";
        while (j < s.length) {
          if (s[j] === "\\") {
            var esc = s[j + 1];
            if (esc === "n") buf += "\n";
            else if (esc === "t") buf += "\t";
            else if (esc === "r") buf += "\r";
            else buf += esc;
            j += 2;
            continue;
          }
          if (s[j] === ch) break;
          buf += s[j];
          j++;
        }
        this.push("STRING", buf, line);
        i = j + 1;
        continue;
      }

      if (/[0-9]/.test(ch)) {
        var k = i;
        var isFloat = false;
        while (k < s.length && /[0-9_]/.test(s[k])) k++;
        if (s[k] === "." && /[0-9]/.test(s[k + 1] || "")) {
          isFloat = true;
          k++;
          while (k < s.length && /[0-9_]/.test(s[k])) k++;
        }
        var text = s.slice(i, k).replace(/_/g, "");
        this.push(isFloat ? "FLOAT" : "INT", parseFloat(text), line);
        i = k;
        continue;
      }

      if (/[A-Za-z_]/.test(ch)) {
        var w = i;
        while (w < s.length && /[A-Za-z0-9_]/.test(s[w])) w++;
        this.push("NAME", s.slice(i, w), line);
        i = w;
        continue;
      }

      var matched = null;
      for (var o = 0; o < OPS.length; o++) {
        if (s.substr(i, OPS[o].length) === OPS[o]) {
          matched = OPS[o];
          break;
        }
      }
      if (matched) {
        this.push("OP", matched, line);
        i += matched.length;
        continue;
      }

      throw new SLangError("unexpected character " + ch, line);
    }
  };

  function SLangError(message, line) {
    this.name = "SLangError";
    this.message = "line " + line + ": " + message;
    this.line = line;
  }
  SLangError.prototype = Object.create(Error.prototype);

  var KEYWORDS = {};
  (
    "fn if else otherwise when else_if while loop for each in return give " +
    "break continue use struct test assert mut let const and or not true false none"
  )
    .split(" ")
    .forEach(function (k) {
      KEYWORDS[k] = true;
    });

  function Parser(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  Parser.prototype.peek = function (off) {
    return this.tokens[this.pos + (off || 0)] || { type: "EOF", value: "", line: 0 };
  };
  Parser.prototype.next = function () {
    return this.tokens[this.pos++];
  };
  Parser.prototype.at = function (type, value) {
    var t = this.peek();
    return t.type === type && (value === undefined || t.value === value);
  };
  Parser.prototype.eat = function (type, value) {
    if (this.at(type, value)) {
      this.pos++;
      return true;
    }
    return false;
  };
  Parser.prototype.expect = function (type, value) {
    if (!this.eat(type, value)) {
      var t = this.peek();
      throw new SLangError(
        "expected " + (value || type) + " but found " + (t.value || t.type),
        t.line
      );
    }
  };
  Parser.prototype.skipNewlines = function () {
    while (this.at("NEWLINE")) this.pos++;
  };

  Parser.prototype.parseProgram = function () {
    var body = [];
    this.skipNewlines();
    while (!this.at("EOF")) {
      body.push(this.parseStatement());
      this.skipNewlines();
    }
    return { type: "Program", body: body };
  };

  Parser.prototype.parseBlock = function () {
    /* colon style */
    this.eat("OP", ":");
    this.skipNewlines();
    if (!this.at("INDENT")) {
      /* single statement block */
      return { type: "Block", body: [this.parseStatement()] };
    }
    this.expect("INDENT");
    var body = [];
    this.skipNewlines();
    while (!this.at("DEDENT") && !this.at("EOF")) {
      body.push(this.parseStatement());
      this.skipNewlines();
    }
    this.eat("DEDENT");
    return { type: "Block", body: body };
  };

  Parser.prototype.parseStatement = function () {
    var t = this.peek();

    if (t.type === "NAME" && KEYWORDS[t.value]) {
      switch (t.value) {
        case "mut":
        case "let":
        case "const":
          this.next();
          var name = this.next().value;
          var value = null;
          if (this.eat("OP", "=")) value = this.expression();
          return { type: "Declare", name: name, value: value, line: t.line };
        case "use":
          this.next();
          while (this.peek().type === "NAME" || this.at("OP", ".")) this.next();
          return { type: "Use", line: t.line };
        case "struct":
          this.next();
          this.next();
          this.eat("OP", ":");
          this.skipNewlines();
          if (this.eat("INDENT")) {
            while (!this.at("DEDENT") && !this.at("EOF")) {
              this.next();
              this.skipNewlines();
            }
            this.eat("DEDENT");
          }
          return { type: "Struct", line: t.line };
        case "if":
        case "when":
          return this.parseIf();
        case "while":
        case "loop":
          return this.parseWhile();
        case "for":
        case "each":
          return this.parseFor();
        case "fn":
          return this.parseFn();
        case "test":
          this.next();
          if (this.peek().type === "STRING") this.next();
          return this.parseBlock();
        case "return":
        case "give":
          this.next();
          if (this.at("NEWLINE") || this.at("DEDENT") || this.at("EOF")) {
            return { type: "Return", value: null, line: t.line };
          }
          return { type: "Return", value: this.expression(), line: t.line };
        case "break":
          this.next();
          return { type: "Break", line: t.line };
        case "continue":
          this.next();
          return { type: "Continue", line: t.line };
        case "assert":
          this.next();
          this.expect("OP", "(");
          var cond = this.expression();
          this.expect("OP", ")");
          return { type: "Assert", value: cond, line: t.line };
      }
    }

    /* assignment or bare expression */
    if (t.type === "NAME" && this.peek(1).type === "OP") {
      var op = this.peek(1).value;
      var AUG_OPS = { "+=": 1, "-=": 1, "*=": 1, "/=": 1, "%=": 1 };
      if (op === "=" || AUG_OPS[op]) {
        this.next();
        this.next();
        return {
          type: op === "=" ? "Assign" : "AugAssign",
          name: t.value,
          op: op.charAt(0),
          value: this.expression(),
          line: t.line
        };
      }
    }

    return { type: "ExprStmt", value: this.expression(), line: t.line };
  };

  Parser.prototype.parseIf = function () {
    var t = this.next();
    var cond = this.expression();
    var then = this.parseBlock();
    var otherwise = null;
    var save = this.pos;
    this.skipNewlines();
    if (
      (this.at("NAME", "else") || this.at("NAME", "otherwise") || this.at("NAME", "else_if")) &&
      this.peek(1).type !== "OP" ||
      (this.at("NAME", "else_if") || this.at("NAME", "else"))
    ) {
      if (this.at("NAME", "else_if")) {
        otherwise = { type: "Block", body: [{ type: "If", cond: this.expression(), then: this.parseBlock(), otherwise: null, line: t.line }] };
        return { type: "If", cond: cond, then: then, otherwise: otherwise, line: t.line };
      }
      this.next();
      otherwise = this.parseBlock();
    } else {
      this.pos = save;
    }
    return { type: "If", cond: cond, then: then, otherwise: otherwise, line: t.line };
  };

  Parser.prototype.parseWhile = function () {
    var t = this.next();
    var cond = this.expression();
    return { type: "While", cond: cond, body: this.parseBlock(), line: t.line };
  };

  Parser.prototype.parseFor = function () {
    var t = this.next();
    var varName = this.next().value;
    this.expect("NAME", "in");
    var iter = this.expression();
    return { type: "For", varName: varName, iter: iter, body: this.parseBlock(), line: t.line };
  };

  Parser.prototype.parseFn = function () {
    var t = this.next();
    var name = this.next().value;
    var params = [];
    if (this.eat("OP", "(")) {
      while (!this.at("OP", ")") && !this.at("EOF")) {
        if (this.at("NAME")) {
          var pName = this.next().value;
          if (this.eat("OP", "=")) this.expression();
          params.push(pName);
        } else {
          this.next();
        }
        this.eat("OP", ",");
      }
      this.expect("OP", ")");
    }
    var body;
    if (this.at("NEWLINE")) {
      body = this.parseBlock();
    } else {
      body = { type: "Block", body: [{ type: "Return", value: this.expression(), line: t.line }] };
    }
    return { type: "FnDef", name: name, params: params, body: body, line: t.line };
  };

  var BINARY_PRECEDENCE = {
    or: 1,
    and: 2,
    "==": 3,
    "!=": 3,
    "<": 4,
    ">": 4,
    "<=": 4,
    ">=": 4,
    "+": 5,
    "-": 5,
    "*": 6,
    "/": 6,
    "%": 6
  };

  Parser.prototype.expression = function (minPrec) {
    var left = this.unary();
    if (minPrec === undefined) minPrec = 0;

    for (;;) {
      var t = this.peek();
      var op = null;

      if (t.type === "OP" && BINARY_PRECEDENCE[t.value] !== undefined) {
        op = t.value;
      } else if (
        t.type === "NAME" &&
        (t.value === "and" || t.value === "or") &&
        BINARY_PRECEDENCE[t.value] !== undefined
      ) {
        op = t.value;
      } else if (t.type === "NAME" && t.value === "not" && BINARY_PRECEDENCE.and < minPrec) {
        break;
      } else {
        break;
      }

      var prec = BINARY_PRECEDENCE[op];
      if (prec < minPrec) break;

      this.next();
      var right = this.expression(prec + 1);
      left = { type: "Binary", op: op, left: left, right: right, line: t.line };
    }
    return left;
  };

  Parser.prototype.unary = function () {
    var t = this.peek();
    if (t.type === "OP" && (t.value === "-" || t.value === "+")) {
      this.next();
      return { type: "Unary", op: t.value, value: this.unary(), line: t.line };
    }
    if (t.type === "NAME" && t.value === "not") {
      this.next();
      return { type: "Unary", op: "not", value: this.unary(), line: t.line };
    }
    return this.postfix(this.primary());
  };

  Parser.prototype.postfix = function (expr) {
    for (;;) {
      var t = this.peek();
      if (t.type === "OP" && t.value === "(") {
        this.next();
        var args = [];
        while (!this.at("OP", ")") && !this.at("EOF")) {
          args.push(this.argument());
          if (!this.eat("OP", ",")) break;
        }
        this.expect("OP", ")");
        expr = { type: "Call", callee: expr, args: args, line: t.line };
        continue;
      }
      if (t.type === "OP" && t.value === "[") {
        this.next();
        var index = this.expression();
        this.expect("OP", "]");
        expr = { type: "Index", object: expr, index: index, line: t.line };
        continue;
      }
      if (t.type === "OP" && t.value === ".") {
        this.next();
        var prop = this.next().value;
        expr = { type: "Member", object: expr, prop: prop, line: t.line };
        continue;
      }
      break;
    }
    return expr;
  };

  Parser.prototype.argument = function () {
    /* named argument: name = value */
    if (this.at("NAME") && this.peek(1).type === "OP" && this.peek(1).value === "=") {
      var key = this.next().value;
      this.next();
      return { type: "Named", name: key, value: this.expression() };
    }
    return this.expression();
  };

  Parser.prototype.primary = function () {
    var t = this.next();

    if (t.type === "INT" || t.type === "FLOAT") {
      return { type: "Lit", value: t.value, line: t.line };
    }
    if (t.type === "STRING") {
      return { type: "Lit", value: t.value, line: t.line };
    }
    if (t.type === "NAME") {
      if (t.value === "true") return { type: "Lit", value: true, line: t.line };
      if (t.value === "false") return { type: "Lit", value: false, line: t.line };
      if (t.value === "none") return { type: "Lit", value: null, line: t.line };
      if (t.value === "fn") {
        var params = [];
        if (this.eat("OP", "(")) {
          while (!this.at("OP", ")") && !this.at("EOF")) {
            if (this.at("NAME")) params.push(this.next().value);
            else this.next();
            this.eat("OP", ",");
          }
          this.expect("OP", ")");
        }
        var body;
        if (this.at("NEWLINE")) {
          body = this.parseBlock();
        } else {
          body = { type: "Block", body: [{ type: "Return", value: this.expression(), line: t.line }] };
        }
        return { type: "Lambda", params: params, body: body, line: t.line };
      }
      return { type: "Name", name: t.value, line: t.line };
    }
    if (t.type === "OP" && t.value === "(") {
      var inner = this.expression();
      this.expect("OP", ")");
      return inner;
    }
    if (t.type === "OP" && t.value === "[") {
      var items = [];
      while (!this.at("OP", "]") && !this.at("EOF")) {
        items.push(this.expression());
        if (!this.eat("OP", ",")) break;
      }
      this.expect("OP", "]");
      return { type: "ListLit", items: items, line: t.line };
    }
    if (t.type === "OP" && t.value === "{") {
      var entries = [];
      while (!this.at("OP", "}") && !this.at("EOF")) {
        var key = this.next().value;
        this.expect("OP", ":");
        entries.push({ key: key, value: this.expression() });
        if (!this.eat("OP", ",")) break;
      }
      this.expect("OP", "}");
      return { type: "MapLit", entries: entries, line: t.line };
    }
    if (t.type === "OP" && t.value === "-") {
      return { type: "Unary", op: "-", value: this.unary(), line: t.line };
    }

    throw new SLangError("unexpected token " + (t.value || t.type), t.line);
  };

  function Env(parent) {
    this.vars = Object.create(null);
    this.parent = parent || null;
  }
  Env.prototype.get = function (name) {
    var env = this;
    while (env) {
      if (name in env.vars) return env.vars[name];
      env = env.parent;
    }
    throw new SLangError("undefined variable " + name, 0);
  };
  Env.prototype.has = function (name) {
    var env = this;
    while (env) {
      if (name in env.vars) return true;
      env = env.parent;
    }
    return false;
  };
  Env.prototype.set = function (name, value) {
    var env = this;
    while (env) {
      if (name in env.vars) {
        env.vars[name] = value;
        return;
      }
      env = env.parent;
    }
    this.vars[name] = value;
  };
  Env.prototype.declare = function (name, value) {
    this.vars[name] = value;
  };

  function Fn(params, body, env) {
    this.params = params;
    this.body = body;
    this.env = env;
  }

  function Result(value) {
    this.value = value;
  }
  function ErrValue(message) {
    this.message = message;
  }

  function typeName(v) {
    if (v === null || v === undefined) return "none";
    if (typeof v === "boolean") return "boolean";
    if (typeof v === "number") return Number.isInteger(v) ? "integer" : "float";
    if (typeof v === "string") return "string";
    if (Array.isArray(v)) return "list";
    if (v instanceof Fn) return "function";
    if (v instanceof Result) return "result";
    if (v instanceof ErrValue) return "error";
    return "map";
  }

  function toStr(v) {
    if (v === null || v === undefined) return "none";
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "string") return v;
    if (typeof v === "number") return String(v);
    if (Array.isArray(v)) return "[" + v.map(toStr).join(", ") + "]";
    if (v instanceof Result) return toStr(v.value);
    if (v instanceof ErrValue) return "error: " + v.message;
    if (v instanceof Fn) return "function";
    if (v && v.__range) return "range";
    var keys = Object.keys(v);
    return "{" + keys.map(function (k) { return k + ": " + toStr(v[k]); }).join(", ") + "}";
  }

  function truthy(v) {
    if (v instanceof Result) {
      if (v.value instanceof ErrValue) return false;
      return truthy(v.value.value);
    }
    if (v instanceof ErrValue) return false;
    if (Array.isArray(v)) return v.length > 0;
    return !!v;
  }

  function Runtime() {
    this.out = [];
  }

  Runtime.prototype.write = function (text) {
    this.out.push(text);
  };

  Runtime.prototype.run = function (source) {
    var tokens = new Lexer(source).tokens;
    var ast = new Parser(tokens).parseProgram();
    var env = new Env(null);
    var self = this;
    var result = { kind: "normal", value: null };

    function execBlock(node, scope) {
      for (var i = 0; i < node.body.length; i++) {
        var r = execStatement(node.body[i], scope);
        if (r.kind !== "normal") return r;
      }
      return { kind: "normal", value: null };
    }

    function execStatement(node, scope) {
      switch (node.type) {
        case "Declare": {
          var v = node.value ? self.eval(node.value, scope) : null;
          scope.declare(node.name, v);
          return { kind: "normal", value: null };
        }
        case "Assign": {
          var val = self.eval(node.value, scope);
          scope.set(node.name, val);
          return { kind: "normal", value: null };
        }
        case "AugAssign": {
          var cur = scope.get(node.name);
          var rhs = self.eval(node.value, scope);
          scope.set(node.name, self.binary(node.op, cur, rhs, node.line));
          return { kind: "normal", value: null };
        }
        case "ExprStmt":
          self.eval(node.value, scope);
          return { kind: "normal", value: null };
        case "If": {
          if (truthy(self.eval(node.cond, scope))) return execBlock(node.then, scope);
          if (node.otherwise) return execBlock(node.otherwise, scope);
          return { kind: "normal", value: null };
        }
        case "While": {
          var guard = 0;
          while (truthy(self.eval(node.cond, scope))) {
            if (++guard > 1000000) throw new SLangError("loop did not terminate", node.line);
            var r = execBlock(node.body, scope);
            if (r.kind === "break") break;
            if (r.kind === "return") return r;
          }
          return { kind: "normal", value: null };
        }
        case "For": {
          var seq = self.eval(node.iter, scope);
          seq = self.iterate(seq, node.line);
          for (var i = 0; i < seq.length; i++) {
            var inner = new Env(scope);
            inner.declare(node.varName, seq[i]);
            var r2 = execBlock(node.body, inner);
            if (r2.kind === "break") break;
            if (r2.kind === "return") return r2;
          }
          return { kind: "normal", value: null };
        }
        case "FnDef":
          scope.declare(node.name, new Fn(node.params, node.body, scope));
          return { kind: "normal", value: null };
        case "Return":
          return { kind: "return", value: node.value ? self.eval(node.value, scope) : null };
        case "Break":
          return { kind: "break", value: null };
        case "Continue":
          return { kind: "continue", value: null };
        case "Assert":
          if (!truthy(self.eval(node.value, scope))) {
            throw new SLangError("assertion failed", node.line);
          }
          return { kind: "normal", value: null };
        case "Use":
        case "Struct":
          return { kind: "normal", value: null };
      }
      throw new SLangError("unsupported statement " + node.type, node.line);
    }

    function call(fn, args, line) {
      if (typeof fn === "function" && !(fn instanceof Fn)) {
        return fn.apply(null, args);
      }
      if (!(fn instanceof Fn)) {
        throw new SLangError("attempt to call a " + typeName(fn), line);
      }
      var scope = new Env(fn.env);
      for (var i = 0; i < fn.params.length; i++) {
        scope.declare(fn.params[i], i < args.length ? args[i] : null);
      }
      var r = execBlock(fn.body, scope);
      return r.kind === "return" ? r.value : null;
    }

    this.callFn = call;
    this.execProgram = execBlock;

    result = execBlock(ast, env);
    return {
      text: this.out.join("\n"),
      error: false,
      value: result.kind === "return" ? result.value : null
    };
  };

  Runtime.prototype.eval = function (node, scope) {
    switch (node.type) {
      case "Lit":
        return node.value;
      case "Name": {
        if (scope.has(node.name)) return scope.get(node.name);
        var b = this.builtin(node.name);
        if (b) return b;
        throw new SLangError("undefined variable " + node.name, node.line);
      }
      case "ListLit":
        return node.items.map(function (item) {
          return this.eval(item, scope);
        }, this);
      case "MapLit": {
        var map = Object.create(null);
        node.entries.forEach(function (e) {
          map[e.key] = this.eval(e.value, scope);
        }, this);
        return map;
      }
      case "Unary": {
        var v = this.eval(node.value, scope);
        if (node.op === "not") return !truthy(v);
        if (node.op === "-") return -v;
        return +v;
      }
      case "Binary":
        return this.binary(
          node.op,
          this.eval(node.left, scope),
          this.eval(node.right, scope),
          node.line
        );
      case "Call": {
        var args = node.args.map(function (a) {
          return a.type === "Named" ? this.eval(a.value, scope) : this.eval(a, scope);
        }, this);
        if (node.callee.type === "Name") {
          var b2 = this.builtin(node.callee.name);
          if (b2) return b2.apply(null, args);
        }
        var fn = this.eval(node.callee, scope);
        return this.callFn(fn, args, node.line);
      }
      case "Index": {
        var obj = this.eval(node.object, scope);
        var idx = this.eval(node.index, scope);
        if (Array.isArray(obj)) {
          var i = idx < 0 ? obj.length + idx : idx;
          if (i < 0 || i >= obj.length) {
            throw new SLangError("index " + idx + " out of range", node.line);
          }
          return obj[i];
        }
        if (typeof obj === "string") {
          var j = idx < 0 ? obj.length + idx : idx;
          if (j < 0 || j >= obj.length) {
            throw new SLangError("index " + idx + " out of range", node.line);
          }
          return obj[j];
        }
        return obj[idx];
      }
      case "Member":
        return this.member(this.eval(node.object, scope), node.prop, node.line);
      case "Lambda":
        return new Fn(node.params, node.body, scope);
      case "Named":
        return this.eval(node.value, scope);
    }
    throw new SLangError("cannot evaluate " + node.type, node.line);
  };

  Runtime.prototype.iterate = function (value, line) {
    if (Array.isArray(value)) return value.slice();
    if (value && value.__range) {
      var out = [];
      for (var i = value.from; i <= value.to; i++) out.push(i);
      return out;
    }
    if (typeof value === "string") return value.split("");
    if (value instanceof Result) return this.iterate(value.value, line);
    throw new SLangError("cannot iterate over " + typeName(value), line);
  };

  Runtime.prototype.binary = function (op, a, b, line) {
    if (a instanceof Result || b instanceof Result) {
      if (a instanceof ErrValue) throw new SLangError(a.message, line);
      if (a instanceof Result && a.value instanceof ErrValue) {
        if (op === "and" && !truthy(a)) return a;
        if (op === "or" && truthy(a)) return a;
        a = a.value;
      }
      if (b instanceof Result && b.value instanceof ErrValue) {
        if (op === "and" && !truthy(b)) return b;
        if (op === "or" && truthy(b)) return b;
        b = b.value;
      }
    }
    if (a instanceof ErrValue || b instanceof ErrValue) {
      var bad = a instanceof ErrValue ? a : b;
      if (op === "and" || op === "or") return bad;
      throw new SLangError(bad.message, line);
    }

    switch (op) {
      case "+":
        if (typeof a === "string" || typeof b === "string") {
          if (Array.isArray(a)) return a.concat(b);
          return toStr(a) + toStr(b);
        }
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        if (b === 0) throw new SLangError("division by zero", line);
        return a / b;
      case "%":
        if (b === 0) throw new SLangError("modulo by zero", line);
        return a % b;
      case "==":
        return looseEq(a, b);
      case "!=":
        return !looseEq(a, b);
      case "<":
        return a < b;
      case ">":
        return a > b;
      case "<=":
        return a <= b;
      case ">=":
        return a >= b;
      case "and":
        return truthy(a) ? b : a;
      case "or":
        return truthy(a) ? a : b;
    }
    throw new SLangError("unknown operator " + op, line);
  };

  function looseEq(a, b) {
    if (a instanceof Result) a = a.value;
    if (b instanceof Result) b = b.value;
    if (a instanceof ErrValue || b instanceof ErrValue) return a === b;
    if (Array.isArray(a) && Array.isArray(b)) {
      return a.length === b.length && a.every(function (v, i) { return looseEq(v, b[i]); });
    }
    return a === b;
  }

  Runtime.prototype.member = function (object, prop, line) {
    /* result values expose .ok .err .value .error */
    if (object instanceof Result) {
      var inner = object.value;
      if (prop === "ok") return !(inner instanceof ErrValue);
      if (prop === "err") return inner instanceof ErrValue;
      if (prop === "value") return inner instanceof ErrValue ? null : inner;
      if (prop === "error") return inner instanceof ErrValue ? inner.message : null;
    }
    if (object instanceof ErrValue) {
      if (prop === "error") return object.message;
      if (prop === "err") return true;
    }

    if (typeof object === "string") {
      if (prop === "length") return object.length;
      var rtS = this;
      return function () {
        return rtS.method(object, prop, Array.prototype.slice.call(arguments), line);
      };
    }

    if (Array.isArray(object)) {
      if (prop === "length") return object.length;
      var rtL = this;
      return function () {
        return rtL.method(object, prop, Array.prototype.slice.call(arguments), line);
      };
    }

    if (object !== null && typeof object === "object") {
      if (prop in object) return object[prop];
      throw new SLangError("no such key " + prop, line);
    }

    throw new SLangError("cannot read " + prop + " on " + typeName(object), line);
  };

  Runtime.prototype.method = function (self, name, args, line) {
    var self_ = this;
    var rt = this;

    if (typeof self === "string") {
      switch (name) {
        case "upper":
          return self.toUpperCase();
        case "lower":
          return self.toLowerCase();
        case "trim":
          return self.trim();
        case "length":
          return self.length;
        case "reverse":
          return self.split("").reverse().join("");
        case "chars":
          return self.split("");
        case "contains":
          return self.indexOf(toStr(args[0])) >= 0;
        case "starts_with":
        case "has_prefix":
          return self.lastIndexOf(toStr(args[0]), 0) === 0;
        case "ends_with":
        case "has_suffix":
          return self.indexOf(toStr(args[args.length - 1]), self.length - toStr(args[args.length - 1]).length) >= 0;
        case "split":
          return self.split(toStr(args[0]));
        case "replace":
          return self.split(toStr(args[0])).join(toStr(args[1]));
        case "index_of":
          return self.indexOf(toStr(args[0]));
        case "substring":
          return self.slice(args[0], args.length > 1 && args[1] !== null ? args[1] : self.length);
        case "to_int": {
          var n = parseInt(self, 10);
          return isNaN(n) ? null : n;
        }
        case "to_float": {
          var f = parseFloat(self);
          return isNaN(f) ? null : f;
        }
        case "repeat":
          return new Array(Math.max(0, args[0] | 0) + 1).join(self);
      }
      throw new SLangError("strings have no method " + name, line);
    }

    if (Array.isArray(self)) {
      switch (name) {
        case "push":
          self.push(args[0]);
          return self;
        case "pop":
          return self.length ? self.pop() : null;
        case "join":
          return self.map(toStr).join(args.length ? toStr(args[0]) : ", ");
        case "length":
          return self.length;
        case "first":
          return self.length ? self[0] : null;
        case "last":
          return self.length ? self[self.length - 1] : null;
        case "reverse":
          return self.slice().reverse();
        case "contains":
          return self.some(function (v) { return looseEq(v, args[0]); });
        case "find":
          for (var i = 0; i < self.length; i++) {
            if (looseEq(self[i], args[0])) return self[i];
          }
          return null;
        case "map":
          return self.map(function (v) { return rt.callFn(args[0], [v], line); });
        case "filter":
          return self.filter(function (v) { return truthy(rt.callFn(args[0], [v], line)); });
        case "sort": {
          var copy = self.slice().sort(function (a, b) {
            return a < b ? -1 : a > b ? 1 : 0;
          });
          return copy;
        }
        case "sum":
          return self.reduce(function (a, b) { return a + b; }, 0);
        case "min":
          return self.reduce(function (a, b) { return a < b ? a : b; });
        case "max":
          return self.reduce(function (a, b) { return a > b ? a : b; });
        case "slice":
          return self.slice(args[0], args.length > 1 ? args[1] : self.length);
      }
      throw new SLangError("lists have no method " + name, line);
    }

    throw new SLangError("no method " + name, line);
  };

  var BUILTINS = {};

  BUILTINS.print = function () {
    var parts = [];
    for (var i = 0; i < arguments.length; i++) parts.push(toStr(arguments[i]));
    RT.write(parts.join(" "));
  };

  BUILTINS.len = function (x) {
    if (typeof x === "string" || Array.isArray(x)) return x.length;
    if (x instanceof Result) return RT.member(x, "value", 0) ? 1 : 0;
    if (x && typeof x === "object") return Object.keys(x).length;
    return 0;
  };

  BUILTINS.abs = function (x) { return Math.abs(x); };
  BUILTINS.min = function () {
    return Array.prototype.slice.call(arguments).reduce(function (a, b) { return a < b ? a : b; });
  };
  BUILTINS.max = function () {
    return Array.prototype.slice.call(arguments).reduce(function (a, b) { return a > b ? a : b; });
  };
  BUILTINS.to_string = function (x) { return toStr(x); };
  BUILTINS.to_int = function (x) {
    var n = typeof x === "string" ? parseInt(x, 10) : Math.trunc(Number(x));
    return isNaN(n) ? null : n;
  };
  BUILTINS.to_float = function (x) {
    var f = typeof x === "string" ? parseFloat(x) : Number(x);
    return isNaN(f) ? null : f;
  };
  BUILTINS.type_of = function (x) { return typeName(x); };
  BUILTINS.range = function (a, b) {
    var from = arguments.length > 1 ? a : 0;
    var to = arguments.length > 1 ? b : a - 1;
    return { __range: true, from: from, to: to };
  };
  BUILTINS.keys = function (m) { return m ? Object.keys(m) : []; };
  BUILTINS.values = function (m) { return m ? Object.keys(m).map(function (k) { return m[k]; }) : []; };
  BUILTINS.has = function (m, k) { return !!m && Object.prototype.hasOwnProperty.call(m, k); };
  BUILTINS.slice = function (x, a, b) {
    return typeof x === "string" || Array.isArray(x) ? x.slice(a, b) : null;
  };
  BUILTINS.char = function (n) { return String.fromCharCode(n); };
  BUILTINS.ord = function (s) { return s.charCodeAt(0); };
  BUILTINS.random = function () { return Math.random(); };
  BUILTINS.time = function () { return Math.floor(Date.now() / 1000); };
  BUILTINS.clock = function () { return Date.now() / 1000; };
  BUILTINS.ok = function (v) { return new Result(v); };
  BUILTINS.err = function (m) { return new Result(new ErrValue(toStr(m))); };
  BUILTINS.math = {
    sqrt: Math.sqrt,
    pow: Math.pow,
    floor: Math.floor,
    ceil: Math.ceil,
    sin: Math.sin,
    cos: Math.cos,
    tan: Math.tan,
    log: Math.log,
    abs: Math.abs,
    pi: Math.PI,
    e: Math.E
  };
  BUILTINS.json = {
    encode: function (v) { return JSON.stringify(v); },
    decode: function (s) { return JSON.parse(s); }
  };
  BUILTINS.strings = {
    contains: function (h, n) { return h.indexOf(n) >= 0; },
    split: function (s, d) { return s.split(d); },
    join: function (l, d) { return l.join(d); },
    replace: function (s, a, b) { return s.split(a).join(b); },
    has_prefix: function (s, p) { return s.lastIndexOf(p, 0) === 0; },
    has_suffix: function (s, p) { return s.indexOf(p, s.length - p.length) >= 0; }
  };

  var RT = null;

  Runtime.prototype.builtin = function (name) {
    if (name === "range" && this._rangeTrick !== true) {
      /* range(1..5) is parsed as a call with no arguments, handled below */
    }
    return Object.prototype.hasOwnProperty.call(BUILTINS, name) ? BUILTINS[name] : null;
  };

  function interpret(source) {
    RT = new Runtime();
    return RT.run(source);
  }

  /* range is a special form: 1..5 and range(1, 5) */
  var origExpression = Parser.prototype.expression;
  Parser.prototype.expression = function (minPrec) {
    var left = origExpression.call(this, minPrec);
    for (;;) {
      if (this.at("OP", "..")) {
        this.next();
        var to = this.unary();
        left = {
          type: "Range",
          from: left,
          to: to,
          line: 0
        };
        continue;
      }
      break;
    }
    return left;
  };

  var origEval = Runtime.prototype.eval;
  Runtime.prototype.eval = function (node, scope) {
    if (node.type === "Range") {
      return {
        __range: true,
        from: this.eval(node.from, scope),
        to: this.eval(node.to, scope)
      };
    }
    return origEval.call(this, node, scope);
  };

  /* ------------------------------------------------------------ shortcuts */

  on(document, "keydown", function (e) {
    var t = e.target;
    var typing =
      t &&
      (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palette && palette.classList.contains("is-open")) closePalette();
      else openPalette();
      return;
    }

    if (typing) return;

    if (e.key === "/") {
      e.preventDefault();
      openPalette();
      return;
    }

    if (e.key === "t") {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
      refreshCharts();
      return;
    }

    if (e.key === "]") {
      var order = SECTIONS.map(function (s) { return s.id; });
      var i = order.indexOf(current);
      navTo(order[clamp(i + 1, 0, order.length - 1)]);
      return;
    }

    if (e.key === "[") {
      var order2 = SECTIONS.map(function (s) { return s.id; });
      var j = order2.indexOf(current);
      navTo(order2[clamp(j - 1, 0, order2.length - 1)]);
    }
  });

  /* ------------------------------------------------------------------ boot */

  /* The compiler emits every page and hides the inactive ones at runtime, so
     the document is briefly wrong before the first render. Cover it while
     that happens. The class is added here, synchronously, and removed as soon
     as the runtime has taken over; a timeout guarantees it cannot stick. */
  root.classList.add("sl-booting");
  window.setTimeout(function () {
    root.classList.remove("sl-booting");
  }, 2000);

  function releaseBoot() {
    root.classList.remove("sl-booting");
  }

  function start() {
    ensureStylesheet();
    bindChrome();

    if (window.gsap && window.ScrollTrigger) {
      try {
        window.gsap.registerPlugin(window.ScrollTrigger);
      } catch (err) {
        /* plugin already registered */
      }
    }

    var hash = window.location.hash.replace("#", "");
    if (byId[hash]) {
      if (window.SL && window.SL.setState) window.SL.setState("view", hash);
      syncChrome(hash);
    } else {
      syncChrome(current);
    }

    paintAll();
    wireCopy();
    wirePlayground();
    countUp();

    on(window, "scroll", function () {
      window.requestAnimationFrame(updateProgress);
    });
    on(window, "resize", function () {
      updateProgress();
      buildToc(current);
    });

    /* Wait one frame so the runtime's initial render has definitely landed
       before the overlay is removed, otherwise every page flashes at once. */
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(releaseBoot);
    });
    on(window, "load", releaseBoot);
  }

  if (document.readyState === "loading") {
    on(document, "DOMContentLoaded", start);
  } else {
    start();
  }
})();
