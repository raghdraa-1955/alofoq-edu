(function () {
  "use strict";

  if (typeof SITE_DATA === "undefined") return;
  var data = SITE_DATA;

  /* ---------- نصوص عامة (textContent فقط) ---------- */
  document.title = data.institute.name;
  document.querySelectorAll("[data-field]").forEach(function (el) {
    var value = data.institute[el.getAttribute("data-field")];
    if (typeof value === "string") el.textContent = value;
  });

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- روابط واتساب ---------- */
  var number = String(data.whatsappNumber || "").replace(/\D/g, "");
  var waUrl =
    "https://wa.me/" + number + "?text=" + encodeURIComponent(data.whatsappMessage || "");
  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });

  /* ---------- مساعد إنشاء العناصر ---------- */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---------- بطاقات الدورات ---------- */
  var coursesList = document.getElementById("courses-list");
  (data.courses || []).forEach(function (course, i) {
    var card = el("article", "card course-card reveal");
    card.style.setProperty("--delay", i * 90 + "ms");

    card.appendChild(el("span", "course-index", String(i + 1).padStart(2, "0")));
    card.appendChild(el("h3", "card-title", course.name));
    card.appendChild(el("p", "card-text", course.description));

    var meta = el("dl", "course-meta");
    [["المدة", course.duration], ["السعر", course.price]].forEach(function (pair) {
      var row = el("div", "meta-row");
      row.appendChild(el("dt", "", pair[0]));
      row.appendChild(el("dd", "", pair[1]));
      meta.appendChild(row);
    });
    card.appendChild(meta);

    var cta = el("a", "btn btn-outline btn-block", "سجّل الآن");
    cta.href =
      "https://wa.me/" + number + "?text=" +
      encodeURIComponent("السلام عليكم، أرغب بالتسجيل في دورة: " + course.name);
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    card.appendChild(cta);

    coursesList.appendChild(card);
  });

  /* ---------- آراء المتدربين ---------- */
  var testimonialsList = document.getElementById("testimonials-list");
  (data.testimonials || []).forEach(function (t, i) {
    var fig = el("figure", "card testimonial reveal");
    fig.style.setProperty("--delay", i * 90 + "ms");
    var quote = el("blockquote", "testimonial-quote");
    quote.appendChild(el("p", "", t.quote));
    fig.appendChild(quote);
    var cap = el("figcaption", "testimonial-author");
    cap.appendChild(el("span", "author-name", t.name));
    cap.appendChild(el("span", "author-role", t.role));
    fig.appendChild(cap);
    testimonialsList.appendChild(fig);
  });

  /* ---------- ظهور ناعم عند التمرير (مرة واحدة) ---------- */
  var items = document.querySelectorAll(".reveal");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (n) { n.classList.add("is-visible"); });
    return;
  }

  document.documentElement.classList.add("js-reveal");
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach(function (n) { observer.observe(n); });
})();
