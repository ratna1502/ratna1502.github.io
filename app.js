/* Interactive behavior for Ratna Singh's portfolio
 * Zero external dependencies · Accessible modal, filters, dark mode & currency toggle
 */

(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var currentCurrency = "INR";
  var currentFilter = "all";
  var lastFocusedEl = null;

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* -------------------- Theme Toggle (Light Default) -------------------- */
  var themeToggle = document.getElementById("theme-toggle");
  var metaTheme = document.getElementById("meta-theme-color");

  function applyTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#0B0F19" : "#FFFFFF");
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        next === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    try {
      localStorage.setItem("rs-theme", next);
    } catch (e) {}
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var active = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(active === "dark" ? "light" : "dark");
    });
  }

  /* -------------------- Mobile Navigation -------------------- */
  var menuBtn = document.getElementById("mobile-menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuBtn.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  /* -------------------- Render Skills -------------------- */
  var skillsGrid = document.getElementById("skills-grid");
  if (skillsGrid) {
    skillsGrid.innerHTML = data.skills
      .map(function (group) {
        var tags = group.items
          .map(function (item) {
            return '<span class="tag">' + escapeHtml(item) + "</span>";
          })
          .join("");
        return (
          '<div class="skill-group">' +
          "<h3>" + escapeHtml(group.title) + "</h3>" +
          '<div class="tag-list">' + tags + "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  /* -------------------- Render Experience -------------------- */
  var expList = document.getElementById("experience-list");
  if (expList) {
    expList.innerHTML = data.experience
      .map(function (exp) {
        var bullets = exp.bullets
          .map(function (b) {
            return "<li>" + escapeHtml(b) + "</li>";
          })
          .join("");
        return (
          '<article class="exp-card">' +
          '<div class="exp-meta">' +
          '<span class="exp-period">' + escapeHtml(exp.period) + "</span>" +
          '<span class="exp-company">' + escapeHtml(exp.company) + "</span>" +
          '<span class="exp-type">' + escapeHtml(exp.type) + "</span>" +
          "</div>" +
          '<div class="exp-body">' +
          "<h3>" + escapeHtml(exp.role) + "</h3>" +
          "<ul>" + bullets + "</ul>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* -------------------- Render Projects -------------------- */
  var projectsGrid = document.getElementById("projects-grid");

  function renderProjects(filter) {
    if (!projectsGrid) return;
    var items =
      filter === "all"
        ? data.projects
        : data.projects.filter(function (p) {
            return p.category === filter;
          });

    projectsGrid.innerHTML = items
      .map(function (p) {
        var badgeClass = p.isPublic ? "visibility-badge public" : "visibility-badge";
        var tagsHtml = p.tags
          .map(function (t) {
            return '<span class="tag">' + escapeHtml(t) + "</span>";
          })
          .join("");

        var links = [];
        if (p.github) {
          links.push(
            '<a class="text-link" href="' + escapeHtml(p.github) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>'
          );
        }
        if (p.demo) {
          links.push(
            '<a class="text-link" href="' + escapeHtml(p.demo) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>'
          );
        }
        if (p.secondaryLink) {
          links.push(
            '<a class="text-link" href="' + escapeHtml(p.secondaryLink.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(p.secondaryLink.label) + " ↗</a>"
          );
        }
        if (!links.length) {
          links.push('<span class="text-link-muted">Summary on request</span>');
        }

        return (
          '<article class="project-card">' +
          '<div class="project-top">' +
          '<span class="mono-tag">' + escapeHtml(p.categoryLabel) + "</span>" +
          '<span class="' + badgeClass + '">' + escapeHtml(p.visibility) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(p.title) + "</h3>" +
          '<p class="project-summary">' + escapeHtml(p.summary) + "</p>" +
          '<div class="project-tags">' + tagsHtml + "</div>" +
          '<div class="project-footer">' +
          '<div class="project-links">' + links.join("") + "</div>" +
          '<button type="button" class="details-btn" data-project-id="' + escapeHtml(p.id) + '">Details</button>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  renderProjects(currentFilter);

  var filterBar = document.getElementById("project-filters");
  if (filterBar) {
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-chip");
      if (!btn) return;
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterBar.querySelectorAll(".filter-chip").forEach(function (chip) {
        var active = chip === btn;
        chip.classList.toggle("active", active);
        chip.setAttribute("aria-selected", String(active));
      });
      renderProjects(currentFilter);
    });
  }

  /* -------------------- Render Research -------------------- */
  var researchGrid = document.getElementById("research-grid");
  if (researchGrid) {
    researchGrid.innerHTML = data.researchInterests
      .map(function (r) {
        return (
          '<article class="research-card">' +
          '<span class="mono-tag">' + escapeHtml(r.index) + "</span>" +
          "<h3>" + escapeHtml(r.title) + "</h3>" +
          "<p>" + escapeHtml(r.description) + "</p>" +
          "</article>"
        );
      })
      .join("");
  }

  /* -------------------- Render Consulting -------------------- */
  var consultingGrid = document.getElementById("consulting-grid");
  if (consultingGrid) {
    consultingGrid.innerHTML = data.consulting
      .map(function (c) {
        var deliv = c.deliverables
          .map(function (d) {
            return "<li>" + escapeHtml(d) + "</li>";
          })
          .join("");
        return (
          '<article class="consulting-card">' +
          '<span class="mono-tag">' + escapeHtml(c.tag) + "</span>" +
          "<h3>" + escapeHtml(c.title) + "</h3>" +
          "<p>" + escapeHtml(c.description) + "</p>" +
          '<ul class="consulting-deliverables">' + deliv + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  /* -------------------- Render Freelance Services -------------------- */
  var servicesGrid = document.getElementById("services-grid");

  function renderServices(currency) {
    if (!servicesGrid) return;
    servicesGrid.innerHTML = data.services
      .map(function (s) {
        var price = currency === "USD" ? s.priceUSD : s.priceINR;
        var bullets = s.bullets
          .map(function (b) {
            return "<li>" + escapeHtml(b) + "</li>";
          })
          .join("");
        var mailto = "mailto:ratnas.0215@gmail.com?subject=" + encodeURIComponent(s.subject);
        return (
          '<article class="service-card">' +
          '<div class="service-header">' +
          "<h3>" + escapeHtml(s.title) + "</h3>" +
          '<span class="service-price">' + escapeHtml(price) + "</span>" +
          "</div>" +
          '<p class="service-desc">' + escapeHtml(s.description) + "</p>" +
          '<ul class="service-list">' + bullets + "</ul>" +
          '<div class="service-footer">' +
          '<span class="mono-tag">Typical delivery: ' + escapeHtml(s.timeline) + "</span>" +
          '<a class="text-link" href="' + mailto + '">Request Scope →</a>' +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  renderServices(currentCurrency);

  document.querySelectorAll(".currency-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentCurrency = btn.getAttribute("data-currency") || "INR";
      document.querySelectorAll(".currency-btn").forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderServices(currentCurrency);
    });
  });

  /* -------------------- Project Modal -------------------- */
  var modal = document.getElementById("project-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalCategory = document.getElementById("modal-category");
  var modalBody = document.getElementById("modal-body");
  var modalFooter = document.getElementById("modal-footer");
  var modalClose = document.getElementById("modal-close");

  function openModal(projectId) {
    var p = data.projects.find(function (item) {
      return item.id === projectId;
    });
    if (!p || !modal) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = p.categoryLabel + " · " + p.visibility;
    modalTitle.textContent = p.title;

    var highlights = p.highlights
      .map(function (h) {
        return "<li>" + escapeHtml(h) + "</li>";
      })
      .join("");

    var tags = p.tags
      .map(function (t) {
        return '<span class="tag">' + escapeHtml(t) + "</span>";
      })
      .join("");

    modalBody.innerHTML =
      "<p>" + escapeHtml(p.summary) + "</p>" +
      "<h4>Key Highlights</h4>" +
      "<ul>" + highlights + "</ul>" +
      "<h4>Technologies</h4>" +
      '<div class="tag-list" style="margin-bottom:1rem;">' + tags + "</div>" +
      (p.note ? '<p class="modal-note">' + escapeHtml(p.note) + "</p>" : "");

    var buttons = [];
    if (p.github) {
      buttons.push(
        '<a class="btn btn-primary" href="' + escapeHtml(p.github) + '" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>'
      );
    }
    if (p.demo) {
      buttons.push(
        '<a class="btn btn-outline" href="' + escapeHtml(p.demo) + '" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>'
      );
    }
    if (p.secondaryLink) {
      buttons.push(
        '<a class="btn btn-outline" href="' + escapeHtml(p.secondaryLink.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(p.secondaryLink.label) + " ↗</a>"
      );
    }
    if (!p.github && !p.demo) {
      buttons.push(
        '<a class="btn btn-primary" href="mailto:ratnas.0215@gmail.com?subject=' + encodeURIComponent("Walkthrough Request: " + p.title) + '">Request Walkthrough</a>'
      );
    }
    modalFooter.innerHTML = buttons.join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", function (e) {
      var btn = e.target.closest(".details-btn");
      if (!btn) return;
      openModal(btn.getAttribute("data-project-id"));
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* -------------------- Copy Email -------------------- */
  var copyBtn = document.getElementById("copy-email-btn");
  var copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn && copyFeedback) {
    copyBtn.addEventListener("click", function () {
      var email = copyBtn.getAttribute("data-email") || "ratnas.0215@gmail.com";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            copyFeedback.textContent = "Copied " + email + " to clipboard.";
          })
          .catch(function () {
            copyFeedback.textContent = "Email: " + email;
          });
      } else {
        copyFeedback.textContent = "Email: " + email;
      }
      setTimeout(function () {
        copyFeedback.textContent = "";
      }, 3200);
    });
  }

  /* -------------------- Active Nav Highlight on Scroll -------------------- */
  var navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  var sections = navLinks
    .map(function (a) {
      var id = a.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var targetId = "#" + entry.target.id;
            navLinks.forEach(function (a) {
              a.classList.toggle("active", a.getAttribute("href") === targetId);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  /* -------------------- Footer Year -------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
