/* Mohammed Jawher - Portfolio interactions */
(function () {
  "use strict";

  /* Year in footer */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header background on scroll */
  var header = document.getElementById("siteHeader");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 30);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Close mobile menu after clicking a link */
  var navMenu = document.getElementById("navMenu");
  if (navMenu && window.bootstrap) {
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (navMenu.classList.contains("show")) {
          window.bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
        }
      });
    });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* Rotating focus word in hero */
  var word = document.getElementById("rotatorWord");
  if (word) {
    var words = ["Meta Ads", "Google Ads", "Lead Generation", "Conversion Tracking", "Campaign Optimization"];
    var idx = 0;
    setInterval(function () {
      word.classList.add("out");
      setTimeout(function () {
        idx = (idx + 1) % words.length;
        word.textContent = words[idx];
        word.classList.remove("out");
      }, 350);
    }, 2200);
  }

  /* Floating icons: gentle mouse parallax (desktop only) */
  var icons = document.querySelectorAll(".float-icon");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (icons.length && canHover && !reduce) {
    var hero = document.getElementById("home");
    hero.addEventListener("mousemove", function (e) {
      var rect = hero.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width - 0.5;
      var y = (e.clientY - rect.top) / rect.height - 0.5;
      icons.forEach(function (icon) {
        var d = parseFloat(icon.getAttribute("data-depth")) || 20;
        icon.style.transform = "translate(" + (x * d) + "px," + (y * d) + "px)";
      });
    });
    hero.addEventListener("mouseleave", function () {
      icons.forEach(function (icon) { icon.style.transform = ""; });
    });
  }

  /* Certificate preview modal */
  var certModal = document.getElementById("certModal");
  if (certModal) {
    certModal.addEventListener("show.bs.modal", function (event) {
      var trigger = event.relatedTarget;
      if (!trigger) return;
      document.getElementById("certModalImg").src = trigger.getAttribute("data-cert-src");
      document.getElementById("certModalLabel").textContent = trigger.getAttribute("data-cert-title") || "Certificate";
    });
  }

  /* Contact form: sends a prefilled message to WhatsApp (no backend needed) */
  var WHATSAPP_NUMBER = "917593064059"; // country code + number, no + or spaces
  var form = document.getElementById("contactForm");
  var status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cName").value.trim();
      var email = document.getElementById("cEmail").value.trim();
      var subject = document.getElementById("cSubject").value.trim();
      var message = document.getElementById("cMessage").value.trim();
      if (!name || !message) {
        status.textContent = "Please enter your name and a message.";
        status.classList.add("error");
        return;
      }
      status.classList.remove("error");
      var lines = ["Hi Mohammed, I found your portfolio.", "", "Name: " + name];
      if (email) lines.push("Email: " + email);
      if (subject) lines.push("Subject: " + subject);
      lines.push("", message);
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      status.textContent = "Opening WhatsApp...";
      window.open(url, "_blank", "noopener");
      form.reset();
    });
  }
})();
