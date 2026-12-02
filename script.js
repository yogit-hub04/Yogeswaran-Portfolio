(function () {
  "use strict";

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var themeButton = document.getElementById("tg");
  var roleElement = document.getElementById("rl");
  var marquee = document.getElementById("mq");
  var runButton = document.getElementById("go");
  var testList = document.getElementById("tl");
  var summary = document.getElementById("sm");
  var progressBar = document.getElementById("pb");
  var counterElements = document.querySelectorAll("[data-n]");
  var topbar = document.querySelector(".topbar");
  var yearElement = document.getElementById("year");

  // Theme toggle
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var current = root.getAttribute("data-theme");
      var next = current === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      themeButton.setAttribute("aria-pressed", String(next === "light"));
    });
  }

  // Typing phrase
  var phrases = [
    "reliable test automation.",
    "scalable API suites.",
    "faster release cycles.",
    "smarter QA with AI."
  ];
  var phraseIndex = 0, charIndex = 0, deleting = false, typingTimer;
  function typeText() {
    if (!roleElement) return;
    if (reducedMotion) {
      roleElement.textContent = phrases[0];
      return;
    }
    var phrase = phrases[phraseIndex];
    charIndex += deleting ? -1 : 1;
    roleElement.textContent = phrase.slice(0, charIndex);
    var delay = deleting ? 28 : 55;
    if (!deleting && charIndex >= phrase.length) {
      deleting = true;
      delay = 1500;
    } else if (deleting && charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 250;
    }
    typingTimer = window.setTimeout(typeText, delay);
  }
  typeText();

  // Repeating skill marquee; duplicate for seamless loop
  var skills = ["Python", "Selenium", "Playwright", "Pytest", "RestAssured", "Postman", "JMeter", "Grafana", "AWS", "Git", "OpenSearch", "Locust", "GitHub Actions", "Allure", "JIRA"];
  if (marquee) {
    var repeatedSkills = skills.concat(skills);
    marquee.innerHTML = repeatedSkills.map(function (skill) {
      return "<span>" + skill + "</span>";
    }).join("");
  }

  // Illustrative regression simulation — no real tests are executed.
  var tests = [
    ["test_workflow_exceptions", "pass"],
    ["test_conditional_logic_boundary_validation", "pass"],
    ["test_cde_invoice_ocr_extraction_validation", "pass"],
    ["test_cde_claim_tiff_ocr_extraction_validation", "pass"],
    ["test_cde_template_09_ocr_extraction_validation", "defect"],
    ["test_ccr_api_authentication_authorization_validation", "pass"],
    ["test_ccr_api_response_schema_validation", "pass"],
    ["test_api_negative_input_validation", "pass"],
    ["test_application_cross_browser_smoke_validation", "pass"]
  ];
  function renderTests() {
    if (!testList) return;
    testList.innerHTML = tests.map(function (test, index) {
      return '<div class="test-row" data-test-index="' + index + '">' +
        '<span>' + test[0] + '</span>' +
        '<span class="test-status">QUEUED</span>' +
      '</div>';
    }).join("");
  }
  renderTests();

  if (runButton) {
    runButton.addEventListener("click", function () {
      renderTests();
      runButton.disabled = true;
      runButton.textContent = "Running simulation…";
      if (summary) summary.textContent = "Running illustrative regression simulation…";
      if (progressBar) progressBar.style.width = "0%";
      var rows = testList ? Array.prototype.slice.call(testList.children) : [];
      var index = 0;
      function nextTest() {
        if (index >= tests.length) {
          if (progressBar) progressBar.style.width = "100%";
          var defectCount = tests.filter(function (t) { return t[1] === "defect"; }).length;
          var passCount = tests.length - defectCount;
          if (summary) summary.textContent = passCount + " passed · " + defectCount + " illustrative defect flagged · Demo only; no real tests executed.";
          runButton.disabled = false;
          runButton.textContent = "Run again ↗";
          return;
        }
        var row = rows[index];
        var status = row.querySelector(".test-status");
        row.classList.add("active");
        var hasDefect = tests[index][1] === "defect";
        status.textContent = hasDefect ? "DEFECT" : "PASSED";
        row.classList.add(hasDefect ? "defect" : "passed");
        index += 1;
        if (progressBar) progressBar.style.width = (index / tests.length * 100) + "%";
        window.setTimeout(nextTest, reducedMotion ? 20 : 320);
      }
      nextTest();
    });
  }

  // Animate counters only once when they enter view
  function animateCounter(element) {
    var target = Number(element.getAttribute("data-n")) || 0;
    var suffix = element.getAttribute("data-s") || "";
    if (reducedMotion || !("requestAnimationFrame" in window)) {
      element.textContent = target + suffix;
      return;
    }
    var start = null;
    function update(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / 1100, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) window.requestAnimationFrame(update);
    }
    window.requestAnimationFrame(update);
  }
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    counterElements.forEach(function (counter) { observer.observe(counter); });
  } else {
    counterElements.forEach(animateCounter);
  }

  // Small sticky-header refinement
  function updateHeader() {
    if (topbar) topbar.classList.toggle("scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  if (yearElement) yearElement.textContent = new Date().getFullYear();

  // Avoid browser restoring a stale position after reload.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("load", function () {
    if (window.location.hash) return;
    if (reducedMotion) window.scrollTo(0, 0);
    else window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  });
})();
