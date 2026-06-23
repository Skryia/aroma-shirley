/* Aroma Shirley — site script (jQuery)
   Lightweight: sticky nav, mobile menu, scroll reveal, lightbox, contact form stub.
*/
(function ($) {
  "use strict";

  $(function () {
    // Footer year
    $("#year").text(new Date().getFullYear());

    // Sticky nav
    var $nav = $("#nav");
    function onScroll() {
      if ($(window).scrollTop() > 30) $nav.addClass("scrolled");
      else $nav.removeClass("scrolled");
    }
    $(window).on("scroll", onScroll);
    onScroll();

    // Mobile menu toggle
    var $toggle = $("#navToggle");
    var $list = $("#navList");
    $toggle.on("click", function () {
      var open = $list.toggleClass("open").hasClass("open");
      $toggle.attr("aria-expanded", open ? "true" : "false");
    });
    $list.on("click", "a", function () {
      $list.removeClass("open");
      $toggle.attr("aria-expanded", "false");
    });

    // Smooth scroll w/ offset for in-page links
    $('a[href^="#"]').on("click", function (e) {
      var href = $(this).attr("href");
      if (href.length < 2) return;
      var $target = $(href);
      if (!$target.length) return;
      e.preventDefault();
      $("html, body").animate({ scrollTop: $target.offset().top - 70 }, 500);
    });

    // Scroll reveal via IntersectionObserver
    var els = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add("in"); });
    }

    // Lightbox
    var $items = $(".gallery-item");
    var $lb = $("#lightbox");
    var $lbImg = $("#lightboxImg");
    var idx = 0;
    var sources = $items.map(function () {
      return { src: this.href, alt: this.querySelector("img").alt };
    }).get();

    function show(i) {
      idx = (i + sources.length) % sources.length;
      $lbImg.attr("src", sources[idx].src).attr("alt", sources[idx].alt);
      $lb.prop("hidden", false).addClass("open").attr("aria-hidden", "false");
      $("body").css("overflow", "hidden");
    }
    function hide() {
      $lb.removeClass("open").attr("aria-hidden", "true");
      $("body").css("overflow", "");
      setTimeout(function () { $lb.prop("hidden", true); }, 200);
    }

    $items.on("click", function (e) {
      e.preventDefault();
      show($items.index(this));
    });
    $("#lightboxClose").on("click", hide);
    $("#lightboxPrev").on("click", function () { show(idx - 1); });
    $("#lightboxNext").on("click", function () { show(idx + 1); });
    $lb.on("click", function (e) { if (e.target === this) hide(); });
    $(document).on("keydown", function (e) {
      if ($lb.prop("hidden")) return;
      if (e.key === "Escape") hide();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });

    // Contact form — client-only stub.
    // TO CONNECT FORMSPREE: set <form action="https://formspree.io/f/XXXX">,
    // and the AJAX submit below will post JSON to that endpoint.
    // TO CONNECT EMAILJS: include their SDK and replace the body below.
    $("#contactForm").on("submit", function (e) {
      e.preventDefault();
      var $form = $(this);
      var $status = $("#formStatus");
      var action = $form.attr("action");
      var data = {};
      $form.serializeArray().forEach(function (f) { data[f.name] = f.value; });

      if (!data.name || !data.email || !data.message) {
        $status.text("Please fill in your name, email and message.");
        return;
      }

      if (!action || action === "#") {
        // No backend connected yet — placeholder behaviour.
        $status.text("Thanks " + data.name + " — your message would now be sent (connect Formspree or EmailJS to enable).");
        this.reset();
        return;
      }

      $status.text("Sending…");
      $.ajax({
        url: action,
        method: "POST",
        data: JSON.stringify(data),
        contentType: "application/json",
        dataType: "json",
        headers: { Accept: "application/json" }
      })
        .done(function () {
          $status.text("Thanks! We'll be in touch shortly.");
          $form[0].reset();
        })
        .fail(function () {
          $status.text("Sorry, something went wrong. Please call us on 023 8178 2500.");
        });
    });
  });
})(jQuery);