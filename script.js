(function () {
  "use strict";

  // ---------- charts ----------
  function buildColChart(el) {
    var data = JSON.parse(el.dataset.chart);
    var max = parseFloat(el.dataset.max);
    var unit = el.dataset.unit || "";
    var labels = document.createElement("div");
    labels.className = "col-labels";
    data.forEach(function (d) {
      var col = document.createElement("div");
      col.className = "col";
      var val = document.createElement("span");
      val.className = "val";
      val.textContent = d[1].toFixed(unit ? 1 : 2) + unit;
      var bar = document.createElement("div");
      bar.className = "bar" + (d[2] ? " " + d[2] : "");
      bar.dataset.h = ((d[1] / max) * 100).toFixed(1) + "%";
      bar.title = d[0] + ": " + d[1];
      col.appendChild(val);
      col.appendChild(bar);
      el.appendChild(col);
      var lab = document.createElement("span");
      lab.textContent = d[0];
      labels.appendChild(lab);
    });
    el.parentNode.insertBefore(labels, el.nextSibling);
  }

  function buildBarChart(el) {
    var data = JSON.parse(el.dataset.chart);
    var max = parseFloat(el.dataset.max);
    data.forEach(function (d) {
      var row = document.createElement("div");
      row.className = "row";
      var w = ((d[1] / max) * 100).toFixed(1) + "%";
      row.innerHTML =
        '<span class="label"></span><div class="track"><div class="fill' +
        (d[2] ? " " + d[2] : "") + '" data-w="' + w + '"></div><b style="position:absolute;top:2px;left:calc(' +
        w + ' + 6px);font-size:.8rem">' + d[1].toFixed(1) + "</b></div>";
      row.querySelector(".label").textContent = d[0];
      el.appendChild(row);
    });
  }

  document.querySelectorAll(".col-chart").forEach(buildColChart);
  document.querySelectorAll(".bar-chart").forEach(buildBarChart);

  function animateChart(fig) {
    fig.querySelectorAll(".bar[data-h]").forEach(function (b) { b.style.height = b.dataset.h; });
    fig.querySelectorAll(".fill[data-w]").forEach(function (f) { f.style.width = f.dataset.w; });
  }

  // ---------- reveal on scroll ----------
  var targets = document.querySelectorAll(".reveal, .chart");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          if (e.target.classList.contains("chart")) animateChart(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add("in"); if (t.classList.contains("chart")) animateChart(t); });
  }
  window.addEventListener("beforeprint", function () {
    document.querySelectorAll(".chart").forEach(animateChart);
    document.querySelectorAll(".reveal").forEach(function (t) { t.classList.add("in"); });
  });

  // ---------- nav ----------
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  toggle.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
  });

  var navAnchors = Array.prototype.slice.call(links.querySelectorAll("a"));
  var sections = navAnchors.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY + 120;
    var idx = -1;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) idx = i; });
    navAnchors.forEach(function (a, i) { a.classList.toggle("active", i === idx); });
    toTop.classList.toggle("show", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
})();
