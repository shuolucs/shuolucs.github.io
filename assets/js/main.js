(function () {
  "use strict";

  var S = window.SITE;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- small helpers ---------- */
  function icon(name) {
    return '<i class="fa-solid ' + name + '"></i>';
  }

  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }

  function socialIcon(url, iconCls, label) {
    return '<a class="social-icon" href="' + url + '" target="_blank" rel="noopener" aria-label="' + label + '" title="' + label + '">' +
      '<i class="' + iconCls + '"></i></a>';
  }

  /* ---------- profile ---------- */
  function renderProfile() {
    var p = S.profile;
    $("hero-name").textContent = p.name;
    $("hero-name-zh").textContent = p.nameZh;
    $("hero-role").textContent = p.title + " @ " + p.affiliationShort;
    $("hero-tagline").textContent = p.tagline;
    $("hero-location").textContent = p.location;

    var bio = p.bio.map(function (b) { return "<p>" + b + "</p>"; }).join("");
    $("hero-bio").innerHTML = bio;

    if (p.highlights.length) {
      $("hero-highlights").innerHTML = p.highlights.map(function (h) {
        return '<div class="highlight-pill">' + icon(h.icon) + "<span>" + h.text + "</span></div>";
      }).join("");
    } else {
      $("hero-highlights").style.display = "none";
    }

    $("hero-email").href = "mailto:" + p.email;
    $("hero-cv").href = p.cvUrl;
    $("hero-socials").innerHTML =
      socialIcon(p.scholar, "fa-solid fa-graduation-cap", "Google Scholar") +
      socialIcon(p.github, "fa-brands fa-github", "GitHub") +
      socialIcon(p.linkedin, "fa-brands fa-linkedin-in", "LinkedIn");
    $("contact-socials").innerHTML = $("hero-socials").innerHTML;
    $("contact-email").href = "mailto:" + p.email;
    $("contact-email").lastChild.textContent = " " + p.email;
    $("hero-avatar").src = p.avatar;
  }

  /* ---------- research ---------- */
  function renderResearch() {
    $("research-grid").innerHTML = S.research.map(function (r, i) {
      return '<article class="research-card reveal">' +
        '<span class="num">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<div class="ricon">' + icon(r.icon) + "</div>" +
        "<h3>" + r.title + "</h3>" +
        "<p>" + r.desc + "</p></article>";
    }).join("");
  }

  /* ---------- publications ---------- */
  var activeFilter = "all";
  var FILTERS = [
    { id: "all", label: "All" },
    { id: "first", label: "First / Co-first" },
    { id: "peer", label: "Peer-reviewed" },
    { id: "preprint", label: "Preprints" }
  ];

  function matchesFilter(pub) {
    if (activeFilter === "all") return true;
    if (activeFilter === "first") return /first/i.test(pub.role);
    if (activeFilter === "peer") return pub.type !== "preprint";
    if (activeFilter === "preprint") return pub.type === "preprint";
    return true;
  }

  function badgeClass(b) {
    var lower = b.toLowerCase();
    if (lower.indexOf("esi") !== -1 || lower.indexOf("ranked") !== -1) return "hot";
    if (lower.indexOf("featured") !== -1 || lower.indexOf("oral") !== -1 || lower.indexOf("spotlight") !== -1) return "gold";
    return "";
  }

  function pubThumb(pub) {
    var tag = pub.type === "journal" ? "Journal" : pub.type === "conference" ? "Conference" : "Preprint";
    var code = pub.type === "journal" ? "J" : pub.type === "conference" ? "C" : "P";
    return '<div class="pub-thumb"><span class="type-tag">' + tag + " · " + code + "</span>" +
      '<span class="venue-year">' + pub.venue + " " + pub.year + "</span></div>";
  }

  var PUB_AREAS = ["Agent Harness", "Model & Context", "World Model & Action"];

  function pubItemHTML(pub) {
    var badges = pub.badges.map(function (b) {
      return '<span class="pub-badge ' + badgeClass(b) + '">' + icon("fa-star") + b + "</span>";
    }).join("");
    var links = pub.links.map(function (l) {
      var i = l.label === "Paper" ? "fa-file-lines" : l.label === "Code" || l.label === "GitHub" ? "fa-code-branch" : "fa-arrow-up-right-from-square";
      return '<a class="pub-link" href="' + l.url + '" target="_blank" rel="noopener">' + icon(i) + l.label + "</a>";
    }).join("");
    return '<article class="pub-item reveal">' + pubThumb(pub) +
      '<div class="pub-main"><h3 class="pub-title">' + pub.title + "</h3>" +
      '<div class="pub-meta"><span class="pub-role">' + pub.role + "</span>" + badges + "</div>" +
      '<div class="pub-links">' + links + "</div></div></article>";
  }

  function renderPublications() {
    var html = "";
    PUB_AREAS.forEach(function (area) {
      var list = S.publications.filter(function (pub) {
        return pub.area === area && matchesFilter(pub);
      });
      if (!list.length) return;
      html += '<h3 class="pub-area-title">' + area + "</h3>";
      html += list.map(pubItemHTML).join("");
    });

    if (!html) {
      html = '<p style="color:var(--muted)">No publications match this filter.</p>';
    }
    $("pub-list").innerHTML = html;
  }

  function renderFilters() {
    $("pub-filters").innerHTML = FILTERS.map(function (f) {
      return '<button class="filter-chip' + (f.id === activeFilter ? " is-active" : "") + '" data-filter="' + f.id + '">' + f.label + "</button>";
    }).join("");
  }

  /* ---------- experience ---------- */
  function tlItemHTML(e) {
    var isEdu = e.type === "education";
    var isProject = e.type === "project";
    var cls = isEdu ? "edu" : isProject ? "project" : "work";
    var dot = isEdu ? "fa-graduation-cap" : isProject ? "fa-flask" : "fa-briefcase";
    var notes = e.notes.map(function (n) { return "<li>" + n + "</li>"; }).join("");
    var mentor = e.mentor ? '<p class="tl-mentor">' + e.mentor + "</p>" : "";
    var period = e.period ? '<span class="tl-period">' + e.period + "</span>" : "";
    var location = e.location ? " · " + e.location : "";
    return '<div class="tl-item ' + cls + ' reveal"><div class="tl-dot">' + icon(dot) + "</div>" +
      '<div class="tl-card"><div class="tl-head"><h3 class="tl-org">' + e.org + location + "</h3>" + period + "</div>" +
      '<p class="tl-role">' + e.role + "</p><ul class=\"tl-notes\">" + notes + "</ul>" + mentor + "</div></div>";
  }

  function renderExperience() {
    var edu = S.experience.filter(function (e) { return e.type === "education"; });
    var work = S.experience.filter(function (e) { return e.type !== "education"; });
    $("education-timeline").innerHTML = edu.map(tlItemHTML).join("");
    $("experience-timeline").innerHTML = work.map(tlItemHTML).join("");
  }

  /* ---------- honors ---------- */
  function renderHonors() {
    $("honor-grid").innerHTML = S.honors.map(function (h) {
      return '<div class="honor-card reveal"><span class="honor-year">' + h.year + "</span>" +
        '<span class="honor-title">' + h.title + "</span>" +
        (h.detail ? '<p class="honor-detail">' + h.detail + "</p>" : "") + "</div>";
    }).join("");
  }

  /* ---------- projects ---------- */
  function renderProjects() {
    $("project-grid").innerHTML = S.projects.map(function (p) {
      var tags = p.tags.map(function (t) { return '<span class="project-tag">' + t + "</span>"; }).join("");
      return '<article class="project-card reveal"><h3><a href="' + p.url + '" target="_blank" rel="noopener">' + p.name + " " + icon("fa-arrow-up-right-from-square") + "</a></h3>" +
        '<p class="project-desc">' + p.desc + "</p><div class=\"project-tags\">" + tags + "</div></article>";
    }).join("");
  }

  /* ---------- news ---------- */
  function renderNews() {
    $("news-list").innerHTML = S.news.map(function (n) {
      return '<div class="news-item reveal"><span class="news-date">' + n.date + "</span>" +
        '<span class="news-text">' + n.text + "</span></div>";
    }).join("");
  }

  /* ---------- interactions ---------- */
  function setupNav() {
    var toggle = $("nav-toggle");
    var nav = $("site-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupFilters() {
    $("pub-filters").addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-chip");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      renderFilters();
      renderPublications();
    });
  }

  function setupScrollspy() {
    var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var map = {};
    sections.forEach(function (sec) { map[sec.id] = sec; });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (sec) { observer.observe(sec); });
  }

  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(function (e) { obs.observe(e); });
  }

  function init() {
    renderProfile();
    renderResearch();
    renderFilters();
    renderPublications();
    renderExperience();
    renderHonors();
    renderProjects();
    renderNews();
    setupNav();
    setupFilters();
    setupScrollspy();
    setupReveal();
    $("year").textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
