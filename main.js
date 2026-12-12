// Sri Srinivasa Hospital – site behaviour
(function () {
  "use strict";
  var WA = "918818220889"; // clinic WhatsApp number (country code + number)

  // Mobile menu
  var btn = document.querySelector(".menu"), nav = document.getElementById("nav");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); }
  });

  document.getElementById("yr").textContent = new Date().getFullYear();

  // Open/closed status, always computed in Indian time
  function fmt(h) { return (h % 12 || 12) + (h < 12 ? " AM" : " PM"); }
  function status() {
    var p = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
    var get = function (t) { return p.filter(function (x) { return x.type === t; })[0].value; };
    var day = get("weekday"), t = parseInt(get("hour"), 10) + parseInt(get("minute"), 10) / 60;
    var el = document.getElementById("status"), txt = document.getElementById("statusText");
    var set = function (cls, msg) { el.className = "status " + cls; txt.textContent = msg; };
    if (day === "Sun") return set("", "Sunday: call to confirm morning hours");
    if (t >= 9 && t < 12) return set("open", "Open now until 12 PM");
    if (t >= 18 && t < 20) return set("open", "Open now until 8 PM");
    if (t < 9) return set("closed", "Closed. Opens at 9 AM");
    if (t < 18) return set("closed", "Closed. Reopens at 6 PM");
    set("closed", day === "Sat" ? "Closed. Opens Sunday morning (call to confirm)" : "Closed. Opens at 9 AM tomorrow");
  }
  status(); setInterval(status, 60000);

  // Appointment form: validate, then hand over to WhatsApp
  var form = document.getElementById("apptForm");
  function err(id, msg) { form.querySelector('[data-for="' + id + '"]').textContent = msg; return !msg; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim(), phone = form.phone.value.replace(/[\s-]/g, "").replace(/^(\+91|0)/, "");
    var ok = err("name", name.length < 2 ? "Enter your name." : "");
    ok = err("phone", /^[6-9]\d{9}$/.test(phone) ? "" : "Enter a valid 10-digit mobile number.") && ok;
    if (!ok) return;
    var msg = "Appointment request\nName: " + name + "\nMobile: " + phone +
      "\nPreferred time: " + form.slot.value +
      (form.reason.value.trim() ? "\nReason: " + form.reason.value.trim() : "");
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
  });
  // Hero slideshow: changes photo every 4.5 seconds in a loop.
  // Pauses on hover/keyboard focus; stays still if the visitor prefers reduced motion.
  var show = document.querySelector(".slideshow");
  if (show) {
    var slides = show.querySelectorAll(".slide"), dotsBox = show.querySelector(".dots"), cur = 0, timer = null, dots = [];
    var go = function (n) {
      cur = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === cur); });
      dots.forEach(function (d, i) { d.setAttribute("aria-current", i === cur ? "true" : "false"); });
    };
    slides.forEach(function (s, i) {
      var d = document.createElement("button");
      d.type = "button"; d.setAttribute("aria-label", "Show photo " + (i + 1));
      d.addEventListener("click", function () { go(i); });
      dotsBox.appendChild(d); dots.push(d);
    });
    var stop = function () { clearInterval(timer); timer = null; };
    var start = function () {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || timer) return;
      timer = setInterval(function () { go(cur + 1); }, 4500);
    };
    show.addEventListener("mouseenter", stop); show.addEventListener("mouseleave", start);
    show.addEventListener("focusin", stop); show.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
    go(0); start();
  }
})();
