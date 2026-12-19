(() => {
  const MEMBER_GROUPS = [
    {
      title: "Faculty Coordinators",
      members: [
        {
          name: "Prof. Armaan Shaikh",
          photo: "./assets/members/armaan-shaikh.webp",
        },
        {
          name: "Prof. Rajesh Suresh Bulbule",
          photo: "./assets/members/rajesh-bulbule.webp",
        },
      ],
    },
    {
      title: "President & Vice-President",
      members: [
        {
          name: "Swikriti Ghosh",
          designation: "President",
          photo: "./assets/members/swikriti-ghosh.webp",
        },
        {
          name: "Pravin Rathod",
          designation: "Vice-President",
          photo: "./assets/members/pravin-rathod.webp",
        },
      ],
    },
    {
      title: "Treasurer & Mentor",
      members: [
        {
          name: "Gayatri Pawar",
          designation: "Treasurer",
          photo: "./assets/members/gayatri-pawar.webp",
        },
        {
          name: "Arth Waghmode",
          designation: "Mentor",
          photo: "./assets/members/arth-waghmode.webp",
        },
      ],
    },
    {
      title: "Secretaries",
      members: [
        {
          name: "Aditi Patil",
          designation: "Secretary",
          photo: "./assets/members/aditi-patil.webp",
        },
        {
          name: "Nayan Bhoyar",
          designation: "Secretary",
          photo: "./assets/members/nayan-bhoyar.webp",
        },
      ],
    },
    {
      title: "Technical Heads",
      members: [
        {
          name: "Shravani Mogarkar",
          designation: "Technical Head",
          photo: "./assets/members/shravani-mogarkar.webp",
        },
        {
          name: "Atharva Kausadikar",
          designation: "Technical Head",
          photo: "./assets/members/atharva-kausadikar.webp",
        },
      ],
    },
    {
      title: "Event Management",
      members: [
        {
          name: "Prem Nampalliwar",
          designation: "Event Management Head",
          photo: "./assets/members/prem-nampalliwar.webp",
        },
      ],
    },
  ];

  const VALID_SECTIONS = new Set(["events", "about", "members", "contact"]);

  const backdropImage = document.getElementById("backdropImage");
  const dockButtons = document.querySelectorAll(".glass-btn[data-section]");
  const windowOverlay = document.getElementById("sectionWindow");
  const windowBody = document.getElementById("windowBody");
  const windowClose = document.getElementById("windowClose");
  const windowHomeBtn = document.getElementById("windowHomeBtn");
  const windowTabs = document.querySelectorAll(".window-tab[data-tab]");
  const windowPanels = document.querySelectorAll(".window-panel[data-panel]");
  const membersGroupsContainer = document.getElementById("membersGroups");

  let lastTrigger = null;

  function renderMemberGroups(container, groups) {
    if (!container) return;
    const frag = document.createDocumentFragment();

    groups.forEach((group) => {
      const section = document.createElement("div");
      section.className = "members-section";

      const heading = document.createElement("h3");
      heading.className = "members-group-title";
      heading.textContent = group.title;
      section.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "members-grid";

      group.members.forEach((member) => {
        const card = document.createElement("article");
        card.className = "member-card";

        const media = document.createElement("div");
        media.className = "member-card__media";

        const img = document.createElement("img");
        img.className = "member-card__photo";
        img.src = member.photo;
        img.alt = member.name;
        img.loading = "lazy";
        media.appendChild(img);

        const info = document.createElement("div");
        info.className = "member-card__info";

        const name = document.createElement("h4");
        name.className = "member-card__name";
        name.textContent = member.name;
        info.appendChild(name);

        if (member.designation) {
          const role = document.createElement("p");
          role.className = "member-card__role";
          role.textContent = member.designation;
          info.appendChild(role);
        }

        card.append(media, info);
        grid.appendChild(card);
      });

      section.appendChild(grid);
      frag.appendChild(section);
    });

    container.appendChild(frag);
  }

  renderMemberGroups(membersGroupsContainer, MEMBER_GROUPS);

  // Subtle pointer parallax on the backdrop (desktop only, respects reduced motion)
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (backdropImage && !reducedMotion.matches) {
    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch" || document.body.classList.contains("window-open")) {
          return;
        }
        targetX = (event.clientX / window.innerWidth - 0.5) * -10;
        targetY = (event.clientY / window.innerHeight - 0.5) * -8;

        if (!rafId) {
          rafId = window.requestAnimationFrame(() => {
            backdropImage.style.setProperty("--parallax-x", `${targetX.toFixed(2)}px`);
            backdropImage.style.setProperty("--parallax-y", `${targetY.toFixed(2)}px`);
            rafId = null;
          });
        }
      },
      { passive: true }
    );
  }

  function setActiveSection(key) {
    if (!VALID_SECTIONS.has(key)) return;

    windowTabs.forEach((tab) => {
      const active = tab.dataset.tab === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-current", active ? "page" : "false");
    });

    windowPanels.forEach((panel) => {
      panel.hidden = panel.dataset.panel !== key;
    });

    if (windowBody) {
      windowBody.scrollTop = 0;
    }

    if (window.location.hash !== `#${key}`) {
      window.history.replaceState(null, "", `#${key}`);
    }
  }

  function openWindow(key, triggerEl = null) {
    if (!VALID_SECTIONS.has(key) || !windowOverlay) return;
    if (triggerEl) lastTrigger = triggerEl;

    setActiveSection(key);
    windowOverlay.hidden = false;
    document.body.classList.add("window-open");

    const activeTab = document.querySelector(`.window-tab[data-tab="${key}"]`);
    if (activeTab) activeTab.focus();
  }

  function closeWindow(restoreFocus = false) {
    if (!windowOverlay || windowOverlay.hidden) return;
    windowOverlay.hidden = true;
    document.body.classList.remove("window-open");

    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
  }

  dockButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      openWindow(btn.dataset.section, btn);
    });
  });

  windowTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveSection(tab.dataset.tab);
    });
  });

  if (windowClose) windowClose.addEventListener("click", () => closeWindow(false));
  if (windowHomeBtn) windowHomeBtn.addEventListener("click", () => closeWindow(false));

  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeWindow(true);
    }
  });

  // Open directly if a valid section hash is present on load
  const initialHash = window.location.hash.replace("#", "");
  if (VALID_SECTIONS.has(initialHash)) {
    openWindow(initialHash);
  }
})();
