/*
 * Marcos David Alves Garcia — Portfólio Acadêmico
 * Scripts leves: menu mobile + filtros da página de conquistas.
 *
 * Importante para SEO: os filtros abaixo apenas ocultam visualmente
 * cartões com [hidden] — todo o conteúdo continua presente no HTML
 * publicado e pode ser lido por mecanismos de busca mesmo sem JS.
 */

(function () {
  "use strict";

  // ---------- Menu mobile ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // ---------- Aviso rápido (toast) ----------
  // Camada visual: fica oculta para leitores de tela (aria-hidden) para
  // não duplicar as leituras já feitas pelas live regions existentes
  // (por exemplo, #filter-status na página de conquistas).
  var toastEl = null;
  var toastTimer = 0;

  function showToast(texto) {
    if (!texto) return;
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "obs-toast";
      toastEl.setAttribute("aria-hidden", "true");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = texto;
    window.clearTimeout(toastTimer);
    // Dois quadros de animação: garante que a transição de entrada
    // comece do estado invisível mesmo quando o aviso já estava na tela.
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (toastEl) toastEl.classList.add("is-visible");
      });
    });
    toastTimer = window.setTimeout(function () {
      if (toastEl) toastEl.classList.remove("is-visible");
    }, 3400);
  }

  // ---------- Cabeçalho: fundo sólido ao rolar ----------
  var siteHeader = document.querySelector(".site-header");
  if (siteHeader) {
    var syncHeaderState = function () {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
    };
    window.addEventListener("scroll", syncHeaderState, { passive: true });
    syncHeaderState();
  }

  // ---------- Filtros da página de conquistas ----------
  var filterButtons = document.querySelectorAll(".filter-btn");
  var achievements = document.querySelectorAll(".achievement");
  var filterStatus = document.getElementById("filter-status");

  if (filterButtons.length && achievements.length) {
    var state = { ano: "todos", area: "todas" };

    function applyFilters() {
      var visibleCount = 0;
      achievements.forEach(function (item) {
        var matchesAno = state.ano === "todos" || item.dataset.ano === state.ano;
        var matchesArea = state.area === "todas" || item.dataset.area === state.area;

        if (matchesAno && matchesArea) {
          visibleCount += 1;
          item.removeAttribute("hidden");
        } else {
          item.setAttribute("hidden", "");
        }
      });

      // Oculta o título do ano quando nenhum item daquele ano está visível
      document.querySelectorAll(".year-group").forEach(function (group) {
        var visible = group.querySelectorAll(".achievement:not([hidden])");
        group.style.display = visible.length ? "" : "none";
      });

      if (filterStatus) {
        if (visibleCount === 0) {
          filterStatus.textContent = "Nenhum registro encontrado com essa combinação de filtros.";
        } else if (visibleCount === achievements.length) {
          filterStatus.textContent = "Mostrando todos os " + visibleCount + " registros.";
        } else {
          filterStatus.textContent = "Mostrando " + visibleCount + " de " + achievements.length + " registros.";
        }
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.dataset.filterGroup;
        var value = btn.dataset.filterValue;

        state[group] = value;

        document
          .querySelectorAll('.filter-btn[data-filter-group="' + group + '"]')
          .forEach(function (b) {
            b.setAttribute("aria-pressed", b === btn ? "true" : "false");
          });

        applyFilters();

        // Confirmação visual do filtro. A leitura acessível continua
        // sendo feita por #filter-status, que já é uma live region.
        if (filterStatus) {
          showToast(filterStatus.textContent);
        }
      });
    });

    applyFilters();
  }

  // ---------- Galeria "Um céu de conquistas" ----------
  // Painel de detalhes: cada medalha tem um <template> com o conteúdo real
  // (já publicado em /conquistas/); o diálogo nativo <dialog> cuida de foco,
  // Esc para fechar e leitura por teclado sem bibliotecas externas.
  var skyGallery = document.querySelector(".sky-gallery");
  var medalButtons = document.querySelectorAll(".medal-star, .trajectory-card");
  var medalDialog = document.getElementById("medal-dialog");
  var medalDialogContent = medalDialog ? medalDialog.querySelector(".medal-dialog-content") : null;

  // Sem JS, o quadro do céu permanece com o atributo inert (ver
  // index.html). Com o JS em execução, devolvemos a interatividade às
  // 11 estrelas antes de qualquer outra coisa.
  var skyFrame = document.querySelector(".sky-frame");
  if (skyFrame) {
    skyFrame.removeAttribute("inert");
  }

  if (medalButtons.length && medalDialog && medalDialogContent) {
    // Rolagem da página travada enquanto o painel está aberto, com a
    // largura da barra de rolagem compensada para não deslocar o layout.
    var pageScrollLocked = false;

    function setPageScrollLock(lock) {
      if (lock === pageScrollLocked) return;
      pageScrollLocked = lock;
      var html = document.documentElement;
      if (lock) {
        var barWidth = window.innerWidth - html.clientWidth;
        html.style.overflow = "hidden";
        if (barWidth > 0) html.style.paddingRight = barWidth + "px";
      } else {
        html.style.overflow = "";
        html.style.paddingRight = "";
      }
    }

    medalDialog.addEventListener("close", function () {
      setPageScrollLock(false);
    });

    // Fecha ao clicar fora do conteúdo, no fundo do próprio dialog.
    // O mousedown registra de onde partiu o clique: arrastar a seleção
    // de texto para fora do painel não fecha o diálogo por acidente.
    var pressStartedOnBackdrop = false;
    medalDialog.addEventListener("mousedown", function (event) {
      pressStartedOnBackdrop = event.target === medalDialog;
    });
    medalDialog.addEventListener("click", function (event) {
      if (event.target !== medalDialog || !pressStartedOnBackdrop) return;
      if (typeof medalDialog.close === "function") {
        medalDialog.close();
      } else {
        medalDialog.removeAttribute("open");
        setPageScrollLock(false);
      }
    });

    medalButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tpl = document.getElementById(btn.getAttribute("data-template"));
        if (!tpl) {
          return;
        }
        medalDialogContent.innerHTML = "";
        medalDialogContent.appendChild(tpl.content.cloneNode(true));
        if (typeof medalDialog.showModal === "function") {
          medalDialog.showModal();
        } else {
          medalDialog.setAttribute("open", "");
        }
        setPageScrollLock(true);
      });
    });
  }

  // Entrada suave das medalhas quando a seção aparece na tela (uma única vez)
  if (skyGallery) {
    if ("IntersectionObserver" in window) {
      var skyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              skyGallery.classList.add("is-visible");
              skyObserver.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      skyObserver.observe(skyGallery);
    } else {
      skyGallery.classList.add("is-visible");
    }
  }

  // ---------- Surpresa discreta: estrela cadente ----------
  // Digite "estrela" (ou "star") fora de campos de texto: uma estrela
  // atravessa o céu e o aviso rápido confirma. Nunca aparece no
  // caminho do visitante e respeita Modo Lite e movimento reduzido.
  var eggBuffer = "";
  var eggStarFlying = false;

  window.addEventListener("keydown", function (event) {
    var target = event.target;
    if (target && /^(input|textarea|select)$/i.test(target.tagName)) return;
    if (target && target.isContentEditable) return;
    if (!event.key || event.key.length !== 1) return;

    eggBuffer = (eggBuffer + event.key.toLowerCase()).slice(-7);
    if (!/(estrela|star)$/.test(eggBuffer)) return;
    eggBuffer = "";

    showToast("Estrela cadente registrada.");

    var liteMode = document.documentElement.classList.contains("site-lite");
    var reduced = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (liteMode || reduced || eggStarFlying) return;

    var star = document.createElement("div");
    star.className = "obs-shooting-star";
    star.style.setProperty("--star-top", (8 + Math.random() * 30).toFixed(1) + "vh");
    document.body.appendChild(star);

    if (typeof star.animate !== "function") {
      star.remove();
      return;
    }

    eggStarFlying = true;
    var fly = star.animate([
      { transform: "translate(0, 0) rotate(7deg)", opacity: 0 },
      { transform: "translate(14vw, 18px) rotate(7deg)", opacity: 1, offset: 0.14 },
      {
        transform: "translate(" + (window.innerWidth + 140) + "px, 54px) rotate(7deg)",
        opacity: 0
      }
    ], { duration: 1500, easing: "cubic-bezier(0.32, 0.08, 0.44, 1)" });

    var flyEnded = function () {
      star.remove();
      eggStarFlying = false;
    };
    fly.addEventListener("finish", flyEnded);
    fly.addEventListener("cancel", flyEnded);
  });
})();

/* =====================================================================
   Camada de movimento global — céu, rolagem, cartões e navegação
   ===================================================================== */
(function () {
  "use strict";

  var body = document.body;
  if (!body) return;
  if (document.documentElement.classList.contains("site-lite")) return;

  var reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Fundo estrelado: pontos independentes sobre a pintura original. */
  var cosmos = document.createElement("div");
  cosmos.className = "ambient-cosmos";
  cosmos.setAttribute("aria-hidden", "true");

  var starCount = reducedMotion ? 34 : 58;
  for (var i = 0; i < starCount; i += 1) {
    var star = document.createElement("span");
    star.className = "cosmic-star";
    star.style.setProperty("--star-x", (Math.random() * 100).toFixed(2) + "%");
    star.style.setProperty("--star-y", (Math.random() * 100).toFixed(2) + "%");
    star.style.setProperty("--star-size", (Math.random() * 2.2 + 1).toFixed(2) + "px");
    star.style.setProperty("--star-delay", (-Math.random() * 12).toFixed(2) + "s");
    star.style.setProperty("--star-duration", (8 + Math.random() * 13).toFixed(2) + "s");
    star.style.setProperty("--glimmer-duration", (3.4 + Math.random() * 4.8).toFixed(2) + "s");
    star.style.setProperty("--drift-x", ((Math.random() - .5) * 34).toFixed(1) + "px");
    star.style.setProperty("--drift-y", ((Math.random() - .5) * 42).toFixed(1) + "px");
    cosmos.appendChild(star);
  }
  body.insertBefore(cosmos, body.firstChild);

  /* Indicador de leitura no topo da janela. */
  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  body.appendChild(progress);

  var scrollFrame = 0;
  function updateScrollDecorations() {
    var maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    var ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    if (!reducedMotion) {
      cosmos.style.transform = "translate3d(0," + (-window.scrollY * .035).toFixed(1) + "px,0)";
    }
    scrollFrame = 0;
  }

  function requestScrollUpdate() {
    if (!scrollFrame) {
      scrollFrame = window.requestAnimationFrame(updateScrollDecorations);
    }
  }

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", requestScrollUpdate);
  updateScrollDecorations();

  /* Aura que acompanha o cursor sem interferir na interação. */
  if (!reducedMotion) {
    window.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      cosmos.style.setProperty("--aura-x", event.clientX + "px");
      cosmos.style.setProperty("--aura-y", event.clientY + "px");
    }, { passive: true });
  }

  /* Scroll reveal com atraso em cascata: os seletores correspondem às
     classes realmente usadas nas páginas do repositório. */
  if (!reducedMotion && "IntersectionObserver" in window) {
    var revealTargets = document.querySelectorAll(
      ".highlight-card, .achievement-card, .area-list li, .source-list li, " +
      ".about-section h2, .about-section p, .about-section .callout, " +
      ".project-note, .journey-heading, .journey-closing"
    );

    revealTargets.forEach(function (element, index) {
      element.classList.add("reveal-item");
      element.style.setProperty("--reveal-delay", ((index % 5) * 85) + "ms");
    });

    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -7% 0px"
    });

    revealTargets.forEach(function (element) {
      revealObserver.observe(element);
    });
  }

  /* Inclinação 3D dos cartões em mouse/trackpad. */
  if (!reducedMotion) {
    var tiltCards = document.querySelectorAll(
      ".highlight-card, .achievement-card, .journey-card.trajectory-card"
    );

    tiltCards.forEach(function (card) {
      card.classList.add("interactive-tilt");

      card.addEventListener("pointermove", function (event) {
        if (event.pointerType === "touch") return;
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        var rotateY = ((x - .5) * 10).toFixed(2);
        var rotateX = ((.5 - y) * 8).toFixed(2);

        card.style.setProperty("--tilt-x", rotateY + "deg");
        card.style.setProperty("--tilt-y", rotateX + "deg");
      });

      card.addEventListener("pointerleave", function () {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      });
    });
  }

  /* Pequena onda de luz ao clicar em botões e filtros. */
  document.querySelectorAll(".btn, .filter-btn, .nav-toggle, .medal-dialog-close")
    .forEach(function (control) {
      control.addEventListener("click", function (event) {
        if (reducedMotion) return;

        var rect = control.getBoundingClientRect();
        var ripple = document.createElement("span");
        var diameter = Math.max(rect.width, rect.height) * 1.55;
        ripple.className = "interaction-ripple";
        ripple.style.width = diameter + "px";
        ripple.style.height = diameter + "px";
        ripple.style.left = (
          event.clientX ? event.clientX - rect.left : rect.width / 2
        ) + "px";
        ripple.style.top = (
          event.clientY ? event.clientY - rect.top : rect.height / 2
        ) + "px";

        control.appendChild(ripple);
        ripple.addEventListener("animationend", function () {
          ripple.remove();
        }, { once: true });
      });
    });

  /* Transição de saída somente para páginas do próprio portfólio.
     Links externos, downloads, âncoras e novas abas mantêm seu comportamento. */
  if (!reducedMotion) {
    var leaving = false;

    document.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        if (
          leaving ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target === "_blank" ||
          link.hasAttribute("download")
        ) {
          return;
        }

        var href = link.getAttribute("href");
        if (!href || href.charAt(0) === "#") return;

        var destination;
        try {
          destination = new URL(link.href, window.location.href);
        } catch (error) {
          return;
        }

        if (destination.origin !== window.location.origin) return;

        var samePath = destination.pathname === window.location.pathname &&
          destination.search === window.location.search;
        if (samePath) return;

        event.preventDefault();
        leaving = true;
        body.classList.add("page-leaving");

        window.setTimeout(function () {
          window.location.assign(destination.href);
        }, 250);
      });
    });
  }
})();


/* ---------- Apresentação narrativa: Minha Trajetória ---------- */
(function () {
  "use strict";

  var presentation = document.querySelector(".story-presentation");
  if (!presentation) return;

  var scenes = Array.prototype.slice.call(presentation.querySelectorAll("[data-scene]"));
  var links = Array.prototype.slice.call(presentation.querySelectorAll(".story-rail-link"));
  var currentNumber = presentation.querySelector(".story-current-number");
  var progressFill = presentation.querySelector(".story-progress-fill");
  var activeIndex = 0;
  var frameRequested = false;
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!scenes.length) return;
  presentation.classList.add("js-ready");

  function activateScene(scene) {
    var index = scenes.indexOf(scene);
    if (index < 0 || index === activeIndex && scene.classList.contains("is-active")) return;
    activeIndex = index;

    scenes.forEach(function (item, itemIndex) {
      item.classList.toggle("is-active", itemIndex === index);
      if (itemIndex <= index) item.classList.add("is-seen");
    });

    links.forEach(function (link, linkIndex) {
      var current = linkIndex === index;
      link.classList.toggle("is-active", current);
      if (current) {
        link.setAttribute("aria-current", "step");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (currentNumber) {
      currentNumber.textContent = String(index + 1).padStart(2, "0");
    }
  }

  function updateProgress() {
    var rect = presentation.getBoundingClientRect();
    var total = Math.max(presentation.offsetHeight - window.innerHeight, 1);
    var travelled = Math.min(total, Math.max(0, -rect.top));
    var percent = Math.max(0, Math.min(100, travelled / total * 100));
    if (progressFill) progressFill.style.width = percent.toFixed(2) + "%";
    frameRequested = false;
  }

  function requestProgressUpdate() {
    if (frameRequested) return;
    frameRequested = true;
    window.requestAnimationFrame(updateProgress);
  }

  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-seen");
        activateScene(entry.target);
      });
    }, {
      root: null,
      rootMargin: "-34% 0px -42% 0px",
      threshold: 0
    });

    scenes.forEach(function (scene) { observer.observe(scene); });
  } else {
    scenes.forEach(function (scene) { scene.classList.add("is-seen"); });
    activateScene(scenes[0]);
  }

  scenes[0].classList.add("is-seen", "is-active");
  links.forEach(function (link, index) {
    if (index === 0) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  if (currentNumber) currentNumber.textContent = "01";

  window.addEventListener("scroll", requestProgressUpdate, { passive: true });
  window.addEventListener("resize", requestProgressUpdate);
  window.addEventListener("load", updateProgress);
  updateProgress();
})();
