(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------
     Smooth scrolling for in-page links only (kept out of CSS so that
     programmatic scrolling stays instant)
     ------------------------------------------------------------------ */

  document.addEventListener("click", function (event) {
    var link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link")) return;
    var target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
  });

  /* ------------------------------------------------------------------
     Signup form: inline validation, success message, lead event
     ------------------------------------------------------------------ */

  var form = document.getElementById("signup-form");
  var success = document.getElementById("signup-success");
  var EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;

  var validators = {
    name: function (value) {
      return value.trim() === "" ? "Please enter your name." : "";
    },
    email: function (value) {
      var email = value.trim();
      if (email === "") return "Please enter your email address.";
      if (!EMAIL_PATTERN.test(email)) return "Please enter a valid email address, like you@yourstore.com.";
      return "";
    }
  };

  function showFieldState(input, message) {
    var error = document.getElementById(input.id + "-error");
    error.textContent = message;
    error.hidden = message === "";
    if (message) {
      input.setAttribute("aria-invalid", "true");
    } else {
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(input) {
    var message = validators[input.name](input.value);
    showFieldState(input, message);
    return message === "";
  }

  if (form && success) {
    var fields = [form.elements.name, form.elements.email];
    var attempted = false;
    var submitted = false;

    fields.forEach(function (input) {
      // After the first submit attempt, errors update while the user types.
      input.addEventListener("input", function () {
        if (attempted) validateField(input);
      });
      input.addEventListener("blur", function () {
        if (attempted || input.value.trim() !== "") validateField(input);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitted) return;
      attempted = true;

      var firstInvalid = null;
      fields.forEach(function (input) {
        if (!validateField(input) && !firstInvalid) firstInvalid = input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      submitted = true;
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event: "generate_lead", plan: "starter"});

      document.getElementById("success-title").textContent = "You're in, " + name.split(/\s+/)[0] + "!";
      document.getElementById("success-text").textContent =
        "We sent your install link to " + email + ". Your store can be selling in 30 languages by Friday.";

      form.hidden = true;
      success.hidden = false;
      success.classList.add("is-in");
      document.getElementById("success-title").focus();
    });
  }

  /* ------------------------------------------------------------------
     Hero preview: the same product page, cycling through languages
     ------------------------------------------------------------------ */

  var demo = document.querySelector(".demo");
  var copies = document.querySelectorAll(".demo-copy");
  var buttons = document.querySelectorAll(".demo-switch button");
  var langName = document.querySelector("[data-demo-lang-name]");

  if (demo && copies.length === buttons.length) {
    var current = 0;
    var timer = null;
    var visible = true;
    var userPicked = false;

    function show(index) {
      copies[current].classList.remove("is-active");
      buttons[current].setAttribute("aria-pressed", "false");
      current = index;
      copies[current].classList.add("is-active");
      buttons[current].setAttribute("aria-pressed", "true");
      langName.textContent = copies[current].getAttribute("data-name");
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function play() {
      if (reduceMotion || userPicked || timer || !visible || document.hidden) return;
      timer = setInterval(function () {
        show((current + 1) % copies.length);
      }, 2600);
    }

    buttons.forEach(function (button, index) {
      button.addEventListener("click", function () {
        userPicked = true;
        stop();
        show(index);
      });
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else play();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) play(); else stop();
      }).observe(demo);
    } else {
      play();
    }
  }
})();
