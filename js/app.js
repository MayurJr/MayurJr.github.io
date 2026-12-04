(function () {
  "use strict";

  const ICONS = {
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>',
    mail:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    "file-text":
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    copy:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    layout:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    server:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>',
    cpu:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>',
    database:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>'
  };

  let loadedProjects = [];
  let activeEmail = "bhopemayur@gmail.com";
  let lastModalTrigger = null;
  let toastTimer = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function svgSpan(iconName) {
    const wrapper = document.createElement("span");
    wrapper.style.display = "inline-flex";
    wrapper.innerHTML = ICONS[iconName] || ICONS.external;
    return wrapper.firstElementChild;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const sun = document.getElementById("theme-icon-sun");
    const moon = document.getElementById("theme-icon-moon");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (sun && moon) {
        sun.style.display = theme === "dark" ? "block" : "none";
        moon.style.display = theme === "light" ? "block" : "none";
      }
      if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#F8FAFC" : "#0B0F17");
      }
      try {
        localStorage.setItem("portfolio-theme", theme);
      } catch (e) {}
    }

    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);

    if (btn) {
      btn.addEventListener("click", function () {
        const next =
          document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  function setupMobileNav() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    if (!menuBtn || !mobileNav) return;

    menuBtn.addEventListener("click", function () {
      const open = mobileNav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function copyEmailAddress(email) {
    const value = email || activeEmail;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(value)
        .then(function () {
          showToast("Copied " + value);
        })
        .catch(function () {
          fallbackCopy(value);
        });
    } else {
      fallbackCopy(value);
    }
  }

  function fallbackCopy(value) {
    const temp = document.createElement("textarea");
    temp.value = value;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      showToast("Copied " + value);
    } catch (e) {
      showToast("Email: " + value);
    }
    document.body.removeChild(temp);
  }

  function setupGlobalDelegation() {
    document.addEventListener("click", function (event) {
      const copyBtn = event.target.closest("[data-copy-email]");
      if (copyBtn) {
        copyEmailAddress(copyBtn.getAttribute("data-copy-email"));
        return;
      }

      const modalBtn = event.target.closest("[data-open-modal]");
      if (modalBtn) {
        lastModalTrigger = modalBtn;
        openProjectModal(modalBtn.getAttribute("data-open-modal"));
      }
    });
  }

  function setupProjectFilters() {
    const filterContainer = document.getElementById("project-filters");
    if (!filterContainer) return;

    filterContainer.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-filter]");
      if (!btn) return;

      const filter = btn.getAttribute("data-filter");
      filterContainer.querySelectorAll(".filter-btn").forEach(function (item) {
        item.classList.toggle("is-active", item === btn);
      });

      document.querySelectorAll("#projects-grid .project-card").forEach(function (card) {
        const tags = (card.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
        const visible = filter === "all" || tags.includes(filter);
        card.classList.toggle("is-hidden", !visible);
      });
    });
  }

  function createIconLink(url, iconKey, label, downloadName) {
    const link = el("a", "icon-btn");
    link.href = url;
    link.setAttribute("aria-label", label);
    link.title = label;
    if (downloadName) {
      link.setAttribute("download", downloadName);
    } else if (/^https?:/i.test(url)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.appendChild(svgSpan(iconKey));
    return link;
  }

  function renderProfile(data) {
    const p = data.profile;
    if (!p) return;

    activeEmail = p.email || activeEmail;
    const setText = function (id, text) {
      const target = document.getElementById(id);
      if (target && text) target.textContent = text;
    };

    setText("brand-monogram", p.monogram);
    setText("brand-name", p.name);
    setText("hero-availability", p.availability);
    setText("hero-name", p.name);
    setText("hero-role", p.role);
    setText("hero-summary", p.summary);
    setText("hero-location", p.location);

    const metricsGrid = document.getElementById("metrics-grid");
    if (metricsGrid && Array.isArray(p.highlights)) {
      metricsGrid.innerHTML = "";
      p.highlights.forEach(function (item) {
        const box = el("div", "metric-box");
        box.appendChild(el("span", "metric-value", item.value));
        box.appendChild(el("span", "metric-label", item.label));
        metricsGrid.appendChild(box);
      });
    }

    renderSocialSections(data.socialLinks || [], p.email);
  }

  function renderSocialSections(links, email) {
    const dock = document.getElementById("hero-icon-dock");
    if (dock && links.length) {
      dock.innerHTML = "";
      links.forEach(function (item) {
        if (item.id === "email") {
          const emailAnchor = el("a", "dock-item");
          emailAnchor.href = item.url;
          emailAnchor.setAttribute("aria-label", "Send email to " + email);
          emailAnchor.appendChild(svgSpan(item.icon));
          emailAnchor.appendChild(el("span", "", item.label));
          dock.appendChild(emailAnchor);

          const copyBtn = el("button", "dock-item");
          copyBtn.type = "button";
          copyBtn.setAttribute("data-copy-email", email);
          copyBtn.setAttribute("aria-label", "Copy email address");
          copyBtn.appendChild(svgSpan("copy"));
          copyBtn.appendChild(el("span", "", "Copy Email"));
          dock.appendChild(copyBtn);
          return;
        }

        const anchor = el("a", item.id === "resume" ? "dock-item is-primary" : "dock-item");
        anchor.href = item.url;
        anchor.setAttribute("aria-label", item.label);
        if (item.download) {
          anchor.setAttribute("download", item.download);
        } else if (item.external) {
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
        }
        anchor.appendChild(svgSpan(item.icon));
        anchor.appendChild(el("span", "", item.label));
        dock.appendChild(anchor);
      });
    }

    const contactTiles = document.getElementById("contact-tiles");
    if (contactTiles && links.length) {
      contactTiles.innerHTML = "";
      links.forEach(function (item) {
        const tile = el("a", "contact-tile");
        tile.href = item.url;
        if (item.download) {
          tile.setAttribute("download", item.download);
        } else if (item.external) {
          tile.target = "_blank";
          tile.rel = "noopener noreferrer";
        }
        const iconBox = el("div", "contact-tile-icon");
        iconBox.setAttribute("aria-hidden", "true");
        iconBox.appendChild(svgSpan(item.icon));
        const textBox = el("div", "contact-tile-text");
        textBox.appendChild(el("span", "contact-tile-label", item.label));
        textBox.appendChild(el("span", "contact-tile-value", item.handle));
        tile.appendChild(iconBox);
        tile.appendChild(textBox);
        contactTiles.appendChild(tile);
      });

      const copyTile = el(
        "button",
        links.length % 2 === 0 ? "contact-tile contact-tile-wide" : "contact-tile"
      );
      copyTile.type = "button";
      copyTile.style.textAlign = "left";
      copyTile.setAttribute("data-copy-email", email);
      const copyIcon = el("div", "contact-tile-icon");
      copyIcon.setAttribute("aria-hidden", "true");
      copyIcon.appendChild(svgSpan("copy"));
      const copyText = el("div", "contact-tile-text");
      copyText.appendChild(el("span", "contact-tile-label", "Clipboard"));
      copyText.appendChild(el("span", "contact-tile-value", "Copy Email Address"));
      copyTile.appendChild(copyIcon);
      copyTile.appendChild(copyText);
      contactTiles.appendChild(copyTile);
    }
  }

  function renderExperience(experienceList) {
    const container = document.getElementById("experience-list");
    if (!container || !Array.isArray(experienceList)) return;

    container.innerHTML = "";
    experienceList.forEach(function (job, idx) {
      const card = el("article", "exp-card");
      const top = el("div", "exp-top");

      const left = el("div");
      left.appendChild(el("h3", "exp-role", job.role));
      left.appendChild(el("p", "exp-company", job.company));

      const meta = el("div", "exp-meta");
      meta.appendChild(
        el("span", idx === 0 ? "badge-mono badge-accent" : "badge-mono", job.type)
      );
      meta.appendChild(el("span", "badge-mono", job.period));

      top.appendChild(left);
      top.appendChild(meta);
      card.appendChild(top);

      if (job.summary) {
        card.appendChild(el("p", "exp-summary", job.summary));
      }

      if (Array.isArray(job.bullets)) {
        const ul = el("ul", "bullet-list");
        job.bullets.forEach(function (bullet) {
          ul.appendChild(el("li", "", bullet));
        });
        card.appendChild(ul);
      }

      if (Array.isArray(job.stack)) {
        const tags = el("div", "tag-row");
        job.stack.forEach(function (tech) {
          tags.appendChild(el("span", "tag", tech));
        });
        card.appendChild(tags);
      }

      container.appendChild(card);
    });
  }

  function renderProjects(projects) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(projects)) return;

    loadedProjects = projects;
    grid.innerHTML = "";

    const filterAllBtn = document.querySelector('#project-filters [data-filter="all"]');
    if (filterAllBtn) {
      filterAllBtn.textContent = "All (" + projects.length + ")";
    }

    projects.forEach(function (proj) {
      const card = el("article", "project-card");
      card.setAttribute("data-project-id", proj.id);
      card.setAttribute("data-tags", (proj.tags || []).join(" "));

      const body = el("div");
      const top = el("div", "project-card-top");

      const heading = el("div");
      heading.appendChild(el("span", "badge-mono badge-accent", proj.category));
      heading.appendChild(el("h3", "project-title", proj.title));
      heading.appendChild(el("p", "project-subtitle", proj.subtitle));

      const actions = el("div", "project-icon-actions");
      if (proj.githubUrl) {
        actions.appendChild(
          createIconLink(proj.githubUrl, "github", "View " + proj.title + " on GitHub")
        );
      }
      if (proj.liveUrl) {
        actions.appendChild(
          createIconLink(proj.liveUrl, "external", "Open " + proj.title + " live demo")
        );
      }

      top.appendChild(heading);
      top.appendChild(actions);
      body.appendChild(top);

      if (proj.impact) {
        body.appendChild(el("div", "project-impact", proj.impact));
      }
      body.appendChild(el("p", "project-desc", proj.description));

      const tags = el("div", "tag-row");
      (proj.stack || []).forEach(function (tech) {
        tags.appendChild(el("span", "tag", tech));
      });
      body.appendChild(tags);
      card.appendChild(body);

      const footer = el("div", "project-footer");
      const detailBtn = el("button", "project-detail-btn");
      detailBtn.type = "button";
      detailBtn.setAttribute("data-open-modal", proj.id);
      detailBtn.appendChild(el("span", "", "Architecture & Highlights"));
      detailBtn.appendChild(svgSpan("arrowRight"));
      footer.appendChild(detailBtn);

      card.appendChild(footer);
      grid.appendChild(card);
    });
  }

  function renderSkills(skills) {
    const grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(skills)) return;

    grid.innerHTML = "";
    skills.forEach(function (group) {
      const card = el("div", "skill-card");
      const header = el("div", "skill-card-header");
      const iconBox = el("div", "skill-icon-box");
      iconBox.setAttribute("aria-hidden", "true");
      iconBox.appendChild(svgSpan(group.icon));
      header.appendChild(iconBox);
      header.appendChild(el("h3", "skill-card-title", group.category));
      card.appendChild(header);

      const tags = el("div", "tag-row");
      (group.items || []).forEach(function (item) {
        tags.appendChild(el("span", "tag", item));
      });
      card.appendChild(tags);
      grid.appendChild(card);
    });
  }

  function renderCredentials(data) {
    const eduList = document.getElementById("education-list");
    if (eduList && Array.isArray(data.education)) {
      eduList.innerHTML = "";
      data.education.forEach(function (edu) {
        const item = el("div", "edu-item");
        const left = el("div");
        left.appendChild(el("h4", "edu-degree", edu.degree));
        left.appendChild(el("p", "edu-school", edu.institution));

        const right = el("div", "edu-right");
        right.appendChild(el("span", "edu-score", edu.score));
        right.appendChild(el("span", "edu-year", edu.year));

        item.appendChild(left);
        item.appendChild(right);
        eduList.appendChild(item);
      });
    }

    const researchBox = document.getElementById("research-box");
    if (researchBox && data.research) {
      const r = data.research;
      researchBox.innerHTML = "";
      researchBox.appendChild(el("span", "research-label", "Peer-Reviewed Publication"));
      researchBox.appendChild(el("h4", "research-title", r.title));
      researchBox.appendChild(
        el("p", "research-meta", r.authors + " · " + r.venue + " (" + r.citation + ")")
      );
      researchBox.appendChild(el("p", "research-summary", r.summary));
      if (r.url) {
        const link = el("a", "project-detail-btn");
        link.href = r.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.style.marginTop = "0.55rem";
        link.appendChild(el("span", "", "Read Paper"));
        link.appendChild(svgSpan("external"));
        researchBox.appendChild(link);
      }
    }

    const certList = document.getElementById("cert-list");
    if (certList && Array.isArray(data.certifications)) {
      certList.innerHTML = "";
      data.certifications.forEach(function (cert) {
        const item = el("div", "cert-item");
        item.appendChild(el("span", "cert-name", cert.name));
        item.appendChild(el("span", "cert-issuer", cert.issuer));
        certList.appendChild(item);
      });
    }
  }

  function findProjectFromDom(projectId) {
    const card = document.querySelector('.project-card[data-project-id="' + projectId + '"]');
    if (!card) return null;
    const title = (card.querySelector(".project-title") || {}).textContent || "";
    const subtitle = (card.querySelector(".project-subtitle") || {}).textContent || "";
    const category = (card.querySelector(".badge-mono") || {}).textContent || "";
    const description = (card.querySelector(".project-desc") || {}).textContent || "";
    const impact = (card.querySelector(".project-impact") || {}).textContent || "";
    const githubAnchor = card.querySelector(".project-icon-actions a");
    const stack = Array.from(card.querySelectorAll(".tag")).map(function (t) {
      return t.textContent;
    });
    return {
      title: title,
      subtitle: subtitle,
      category: category,
      description: description,
      highlights: impact ? [impact] : [],
      architecture: stack.slice(0, 4),
      stack: stack,
      githubUrl: githubAnchor ? githubAnchor.href : "https://github.com/MayurJr"
    };
  }

  function openProjectModal(projectId) {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    const proj =
      loadedProjects.find(function (item) {
        return item.id === projectId;
      }) || findProjectFromDom(projectId);
    if (!proj) return;

    document.getElementById("modal-category").textContent = proj.category || "Project";
    document.getElementById("modal-title").textContent = proj.title || "";
    document.getElementById("modal-subtitle").textContent = proj.subtitle || "";
    document.getElementById("modal-description").textContent = proj.description || "";

    const archEl = document.getElementById("modal-architecture");
    archEl.innerHTML = "";
    (proj.architecture || []).forEach(function (step, idx, arr) {
      archEl.appendChild(el("span", "arch-node", step));
      if (idx < arr.length - 1) {
        archEl.appendChild(el("span", "arch-arrow", "→"));
      }
    });

    const highlightsEl = document.getElementById("modal-highlights");
    highlightsEl.innerHTML = "";
    (proj.highlights || []).forEach(function (h) {
      highlightsEl.appendChild(el("li", "", h));
    });

    const stackEl = document.getElementById("modal-stack");
    stackEl.innerHTML = "";
    (proj.stack || []).forEach(function (s) {
      stackEl.appendChild(el("span", "tag", s));
    });

    const linksEl = document.getElementById("modal-links");
    linksEl.innerHTML = "";
    if (proj.githubUrl) {
      const gh = el("a", "btn btn-primary btn-sm");
      gh.href = proj.githubUrl;
      gh.target = "_blank";
      gh.rel = "noopener noreferrer";
      gh.appendChild(svgSpan("github"));
      gh.appendChild(el("span", "", "GitHub Repositories"));
      linksEl.appendChild(gh);
    }
    if (proj.liveUrl) {
      const demo = el("a", "btn btn-secondary btn-sm");
      demo.href = proj.liveUrl;
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      demo.appendChild(svgSpan("external"));
      demo.appendChild(el("span", "", "Live Demo"));
      linksEl.appendChild(demo);
    }

    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function setupModal() {
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    if (!modal) return;

    function closeModal() {
      modal.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
        lastModalTrigger.focus();
      }
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }

    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  function setupMailtoForm() {
    const form = document.getElementById("recruiter-mailto-form");
    if (!form) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = (document.getElementById("recruiter-name").value || "").trim();
      const role = (document.getElementById("recruiter-role").value || "").trim();
      const msg = (document.getElementById("recruiter-msg").value || "").trim();

      const subject = role
        ? "Interview / Opportunity: " + role
        : "Engineering Opportunity — Mayur Bhope";
      const bodyParts = [
        name ? "Hi Mayur, this is " + name + "." : "Hi Mayur,",
        role ? "Role: " + role : "",
        msg || "I reviewed your portfolio and would love to connect regarding an engineering role."
      ].filter(Boolean);

      const mailtoUrl =
        "mailto:" +
        activeEmail +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(bodyParts.join("\n\n"));

      window.location.href = mailtoUrl;
    });
  }

  function loadPortfolioData() {
    if (window.location.protocol === "file:") {
      return;
    }

    fetch("./data/portfolio.json", { cache: "no-cache" })
      .then(function (response) {
        if (!response.ok) throw new Error("Failed to load portfolio.json");
        return response.json();
      })
      .then(function (data) {
        renderProfile(data);
        renderExperience(data.experience);
        renderProjects(data.projects);
        renderSkills(data.skills);
        renderCredentials(data);
      })
      .catch(function () {
        // Static HTML in index.html remains rendered as fallback.
      });
  }

  document.addEventListener("DOMContentLoaded", function () {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    setupThemeToggle();
    setupMobileNav();
    setupGlobalDelegation();
    setupProjectFilters();
    setupModal();
    setupMailtoForm();
    loadPortfolioData();
  });
})();
