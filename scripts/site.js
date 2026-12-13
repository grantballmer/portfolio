(function () {
  "use strict";

  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- Nav: solid once the hero has scrolled away ---------- */
  var nav = document.querySelector("[data-nav]");
  var hero = document.querySelector(".hero");
  if (nav && hero && "IntersectionObserver" in window) {
    new IntersectionObserver(
      function (entries) {
        nav.classList.toggle("is-solid", !entries[0].isIntersecting);
      },
      { rootMargin: "-80px 0px 0px 0px" }
    ).observe(hero);
  }

  /* ---------- Nav: mark the section in view ---------- */
  var navLinks = document.querySelectorAll(".nav__links a");
  if (navLinks.length && "IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.setAttribute(
              "aria-current",
              link.hash === "#" + entry.target.id ? "true" : "false"
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["work", "about", "experience", "contact"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector("[data-menu-toggle]");
  var menu = document.querySelector("[data-menu]");
  function setMenu(open) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
    menu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Portrait tilt follows the pointer ---------- */
  var tilt = document.querySelector("[data-tilt]");
  if (tilt && hero && finePointer && !reduceMotion) {
    var frame = null;
    hero.addEventListener("pointermove", function (e) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        var r = hero.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty("--ry", (x * 16).toFixed(2) + "deg");
        tilt.style.setProperty("--rx", (y * -12).toFixed(2) + "deg");
      });
    });
    hero.addEventListener("pointerleave", function () {
      tilt.style.setProperty("--ry", "0deg");
      tilt.style.setProperty("--rx", "0deg");
    });
  }

  /* ---------- Scroll reveal (content stays visible without JS / IO) ---------- */
  var reveals = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    reveals.forEach(function (el) {
      // only arm elements that start below the fold
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add("is-armed");
        revealObserver.observe(el);
      }
    });
  }

  /* ---------- Placeholder links: don't jump to top ---------- */
  document.querySelectorAll("[data-placeholder-link]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
    });
  });

  /* ---------- Contact form: async submit with honeypot ---------- */
  var form = document.querySelector("[data-form]");
  if (form && window.fetch) {
    var status = form.querySelector("[data-form-status]");
    var button = form.querySelector("button[type=submit]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var honeypot = form.querySelector(".extra");
      if (honeypot && honeypot.value) return;

      button.disabled = true;
      status.classList.remove("is-error");
      status.textContent = "Sending…";

      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      })
        .then(function (res) {
          if (!res.ok) throw new Error("Bad response");
          form.reset();
          status.textContent = "Thanks, your message is on its way. I'll reply soon.";
        })
        .catch(function () {
          status.classList.add("is-error");
          status.textContent =
            "That didn't send. Please try again, or email grant.a.ballmer@gmail.com directly.";
        })
        .finally(function () {
          button.disabled = false;
        });
    });
  }

  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();
})();
