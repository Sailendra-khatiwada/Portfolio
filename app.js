(() => {
    "use strict";

    // ================= REPOSITORY DATA (100% OF OLD PORTFOLIO CONTENT + TEXTUTILS) =================
    const REPOSITORIES = [
        {
            id: "ecommerce-platform",
            name: "E-commerce-Platform",
            title: "E-commerce Platform",
            description: "Full-stack e-commerce & inventory platform with Stripe checkout, product catalog, and REST APIs.",
            language: "Django",
            langColor: "#3572A5",
            tags: ["Django", "Stripe", "JS"],
            stars: 42,
            forks: 11,
            updated: "Updated 3 days ago",
            image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Modular Django backend with inventory tracking, cart session persistence, and order lifecycle workflows.",
                "Secure Stripe payment integration with webhook verification and invoice generation.",
                "Responsive JavaScript storefront engineered for fast checkout conversion."
            ]
        },
        {
            id: "abhilekh",
            name: "AbhiLekh",
            title: "AbhiLekh",
            description: "Structured digital record & documentation management platform built with PHP, Laravel, and MySQL.",
            language: "PHP",
            langColor: "#4F5D95",
            tags: ["PHP", "Laravel", "MySQL"],
            stars: 34,
            forks: 9,
            updated: "Updated 1 week ago",
            image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Role-based access control and indexed MySQL records for rapid document lookup.",
                "Clean Laravel MVC architecture with audit trails and exportable summaries.",
                "Designed for reliability, clarity, and structured archival workflows."
            ]
        },
        {
            id: "music-player",
            name: "Music-Player",
            title: "Music Player",
            description: "Interactive audio player and real-time frequency visualizer powered by Web Audio API and CSS.",
            language: "Web Audio",
            langColor: "#f1e05a",
            tags: ["Web Audio", "CSS"],
            stars: 29,
            forks: 7,
            updated: "Updated 2 weeks ago",
            image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Real-time AnalyserNode FFT audio visualization with zero external audio libraries.",
                "Custom playlist controls, scrubbable timeline, and smooth CSS reactive animations.",
                "Low-latency Web Audio pipeline crafted for desktop and mobile browsers."
            ]
        },
        {
            id: "analytics-dashboard",
            name: "Analytics",
            title: "Analytics",
            description: "Data systems & KPI analytics dashboard prototyped in Figma and engineered with Chart.js and React.",
            language: "React",
            langColor: "#3178c6",
            tags: ["Figma", "Chart.js", "React"],
            stars: 37,
            forks: 8,
            updated: "Updated 2 weeks ago",
            image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "High-contrast interactive visualizations built with Chart.js and modular React components.",
                "Design-first workflow translated directly from Figma prototypes to production UI.",
                "Real-time filtering for revenue, retention, and operational metrics."
            ]
        },
        {
            id: "personal-blog",
            name: "Personal-Blog",
            title: "Personal Blog",
            description: "Fast, developer-focused personal publishing engine built with Django and Markdown.",
            language: "Django",
            langColor: "#3572A5",
            tags: ["Django", "Markdown"],
            stars: 24,
            forks: 5,
            updated: "Updated 1 month ago",
            image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Native Markdown rendering with syntax highlighting, category tags, and SEO metadata.",
                "Lightweight Django admin publishing workflow with clean reading typography.",
                "Fast server-rendered pages optimized for search engine indexing."
            ]
        },
        {
            id: "mindcare",
            name: "MindCare",
            title: "MindCare",
            description: "Mental wellness web application designed for guided self-care using PHP and Tailwind CSS.",
            language: "PHP",
            langColor: "#4F5D95",
            tags: ["PHP", "Tailwind"],
            stars: 31,
            forks: 6,
            updated: "Updated 1 month ago",
            image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Calming, accessible UI crafted with Tailwind CSS for frictionless daily check-ins.",
                "PHP backend supporting user journaling, mood tracking, and wellness resources.",
                "Built with empathy, privacy-first structure, and mobile responsiveness."
            ]
        },
        {
            id: "textutils",
            name: "TextUtils",
            title: "TextUtils",
            description: "Utility suite for instant text transformation, formatting, character analysis, and cleanup built with Django.",
            language: "Django",
            langColor: "#3572A5",
            tags: ["Django", "Python", "HTML5"],
            stars: 19,
            forks: 4,
            updated: "Updated 2 months ago",
            image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80",
            highlights: [
                "Fast text processing utilities: case conversion, punctuation removal, whitespace cleanup, and word counting.",
                "Clean Django request pipeline with instant feedback and zero clutter.",
                "Built for writers, students, and developers needing quick text operations."
            ]
        }
    ];

    // ================= AVATAR FALLBACK =================
    const FALLBACK_SVG =
        "data:image/svg+xml," +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 296 296">
                <defs>
                    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#161b22"/>
                        <stop offset="100%" stop-color="#0d1117"/>
                    </linearGradient>
                </defs>
                <rect width="296" height="296" fill="url(#g)"/>
                <circle cx="148" cy="112" r="46" fill="#21262d" stroke="#30363d" stroke-width="3"/>
                <path d="M68 258c8-48 40-76 80-76s72 28 80 76" fill="#21262d" stroke="#30363d" stroke-width="3"/>
                <text x="148" y="126" font-family="ui-monospace,Menlo,monospace" font-size="36" font-weight="700" text-anchor="middle" fill="#58a6ff">SK</text>
            </svg>`
        );

    document.querySelectorAll("[data-avatar-img]").forEach((img) => {
        let stage = 0;
        img.addEventListener("error", () => {
            if (stage === 0) {
                stage = 1;
                img.src = "https://github.com/Sailendra-khatiwada.png?size=300";
            } else if (stage === 1) {
                stage = 2;
                img.src = FALLBACK_SVG;
            }
        });
    });

    // ================= TOAST HELPER =================
    const toastEl = document.getElementById("gh-toast");
    let toastTimer = null;
    function showToast(message) {
        if (!toastEl) return;
        toastEl.textContent = message;
        toastEl.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
            toastEl.hidden = true;
        }, 2400);
    }

    // ================= THEME TOGGLE =================
    const rootEl = document.documentElement;
    const themeToggleBtn = document.getElementById("theme-toggle");
    const sunIcon = document.getElementById("theme-icon-sun");
    const moonIcon = document.getElementById("theme-icon-moon");

    function applyTheme(mode) {
        rootEl.setAttribute("data-color-mode", mode);
        if (mode === "dark") {
            rootEl.setAttribute("data-dark-theme", "dark");
            if (sunIcon) sunIcon.hidden = false;
            if (moonIcon) moonIcon.hidden = true;
        } else {
            rootEl.removeAttribute("data-dark-theme");
            if (sunIcon) sunIcon.hidden = true;
            if (moonIcon) moonIcon.hidden = false;
        }
        try {
            localStorage.setItem("sk-gh-theme", mode);
        } catch (_) {}
    }

    try {
        const savedTheme = localStorage.getItem("sk-gh-theme");
        if (savedTheme === "light" || savedTheme === "dark") {
            applyTheme(savedTheme);
        }
    } catch (_) {}

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const current = rootEl.getAttribute("data-color-mode") === "light" ? "light" : "dark";
            const next = current === "dark" ? "light" : "dark";
            applyTheme(next);
            showToast(`Switched to GitHub ${next === "dark" ? "Dark" : "Light"} theme`);
        });
    }

    // ================= TYPEWRITER =================
    const typewriterEl = document.getElementById("typewriter");
    const roles = [
        "Creative Developer",
        "Backend Architect",
        "UI/UX Designer",
        "Full-Stack Developer",
        "Dream Builder"
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    function runTypewriter() {
        if (!typewriterEl) return;
        const word = roles[roleIdx];
        if (deleting) {
            charIdx--;
            typewriterEl.textContent = word.slice(0, charIdx);
        } else {
            charIdx++;
            typewriterEl.textContent = word.slice(0, charIdx);
        }

        let delay = deleting ? 40 : 75;
        if (!deleting && charIdx === word.length) {
            deleting = true;
            delay = 2000;
        } else if (deleting && charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            delay = 350;
        }
        setTimeout(runTypewriter, delay);
    }
    setTimeout(runTypewriter, 1600);

    // ================= TAB ROUTING & BREADCRUMB =================
    const TAB_LABELS = {
        overview: "",
        repositories: "Repositories",
        expertise: "Projects & Expertise",
        packages: "Tech Stack",
        contact: "Contact"
    };

    const tabButtons = document.querySelectorAll(".gh-tab[data-tab]");
    const tabPanels = document.querySelectorAll(".gh-panel");
    const breadcrumbSep = document.getElementById("breadcrumb-sep");
    const breadcrumbCurrent = document.getElementById("breadcrumb-current");
    const mobileDrawer = document.getElementById("mobile-drawer");
    const mobileMenuBtn = document.getElementById("mobile-menu-btn");

    function switchTab(tabName, updateHash = true) {
        const validTab = Object.prototype.hasOwnProperty.call(TAB_LABELS, tabName) ? tabName : "overview";

        tabButtons.forEach((btn) => {
            const isActive = btn.dataset.tab === validTab;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-selected", String(isActive));
            if (isActive && btn.scrollIntoView) {
                btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
            }
        });

        tabPanels.forEach((panel) => {
            const isTarget = panel.id === `panel-${validTab}`;
            panel.hidden = !isTarget;
            panel.classList.toggle("active", isTarget);
        });

        if (breadcrumbSep && breadcrumbCurrent) {
            const label = TAB_LABELS[validTab];
            if (label) {
                breadcrumbSep.hidden = false;
                breadcrumbCurrent.hidden = false;
                breadcrumbCurrent.textContent = label;
            } else {
                breadcrumbSep.hidden = true;
                breadcrumbCurrent.hidden = true;
                breadcrumbCurrent.textContent = "";
            }
        }

        if (updateHash) {
            try {
                history.replaceState(null, "", `#${validTab}`);
            } catch (_) {
                window.location.hash = validTab;
            }
        }

        closeMobileDrawer();
    }

    tabButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            switchTab(btn.dataset.tab);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    document.querySelectorAll("[data-tab-link]").forEach((el) => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            switchTab(el.dataset.tabLink);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    function resolveInitialRoute() {
        const params = new URLSearchParams(window.location.search);
        const searchQ = params.get("q");
        if (searchQ) {
            switchTab("repositories", false);
            const repoSearch = document.getElementById("repo-search-input");
            if (repoSearch) {
                repoSearch.value = searchQ;
                renderRepositories();
            }
            return;
        }

        const hash = window.location.hash.replace("#", "").toLowerCase();
        if (hash === "work") {
            switchTab("repositories", false);
        } else if (hash === "about") {
            switchTab("overview", false);
        } else if (Object.prototype.hasOwnProperty.call(TAB_LABELS, hash)) {
            switchTab(hash, false);
        }
    }

    window.addEventListener("hashchange", resolveInitialRoute);

    // ================= MOBILE DRAWER =================
    function closeMobileDrawer() {
        if (mobileDrawer) mobileDrawer.hidden = true;
        if (mobileMenuBtn) mobileMenuBtn.setAttribute("aria-expanded", "false");
    }

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener("click", () => {
            const open = mobileDrawer.hidden;
            mobileDrawer.hidden = !open;
            mobileMenuBtn.setAttribute("aria-expanded", String(open));
        });

        const closeDrawerBtn = document.getElementById("close-drawer-btn");
        if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMobileDrawer);
        mobileDrawer.addEventListener("click", (e) => {
            if (e.target === mobileDrawer) closeMobileDrawer();
        });
    }

    // ================= README RENDERED / RAW TOGGLE =================
    const readmeRendered = document.getElementById("readme-rendered");
    const readmeRaw = document.getElementById("readme-raw");
    document.querySelectorAll("[data-readme-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.dataset.readmeMode;
            document.querySelectorAll("[data-readme-mode]").forEach((b) => b.classList.toggle("active", b === btn));
            if (readmeRendered && readmeRaw) {
                readmeRendered.hidden = mode !== "rendered";
                readmeRaw.hidden = mode !== "raw";
            }
        });
    });

    // ================= FOLLOW BUTTON =================
    const followBtn = document.getElementById("follow-btn");
    const followText = document.getElementById("follow-btn-text");
    if (followBtn && followText) {
        let following = false;
        try {
            following = localStorage.getItem("sk-gh-following") === "true";
        } catch (_) {}

        const syncFollow = () => {
            followBtn.setAttribute("aria-pressed", String(following));
            followText.textContent = following ? "Following" : "Follow";
        };
        syncFollow();

        followBtn.addEventListener("click", () => {
            following = !following;
            syncFollow();
            try {
                localStorage.setItem("sk-gh-following", String(following));
            } catch (_) {}
            showToast(following ? "Following @Sailendra-khatiwada" : "Unfollowed @Sailendra-khatiwada");
        });
    }

    // ================= STATUS BADGE =================
    const statusBtn = document.getElementById("status-badge-btn");
    if (statusBtn) {
        statusBtn.addEventListener("click", () => {
            switchTab("contact");
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // ================= STARRED STATE & REPOSITORY LIST =================
    function getStarredSet() {
        try {
            const raw = localStorage.getItem("sk-gh-starred");
            return new Set(raw ? JSON.parse(raw) : []);
        } catch (_) {
            return new Set();
        }
    }

    function saveStarredSet(set) {
        try {
            localStorage.setItem("sk-gh-starred", JSON.stringify([...set]));
        } catch (_) {}
    }

    const repoListEl = document.getElementById("repo-list");
    const repoSearchInput = document.getElementById("repo-search-input");
    const repoLangFilter = document.getElementById("repo-lang-filter");
    const repoSortSelect = document.getElementById("repo-sort-select");

    function renderRepositories() {
        if (!repoListEl) return;
        const query = (repoSearchInput ? repoSearchInput.value : "").trim().toLowerCase();
        const lang = repoLangFilter ? repoLangFilter.value : "all";
        const sort = repoSortSelect ? repoSortSelect.value : "featured";
        const starredSet = getStarredSet();

        let filtered = REPOSITORIES.filter((repo) => {
            const matchesQuery =
                !query ||
                repo.name.toLowerCase().includes(query) ||
                repo.title.toLowerCase().includes(query) ||
                repo.description.toLowerCase().includes(query) ||
                repo.tags.some((t) => t.toLowerCase().includes(query));
            const matchesLang = lang === "all" || repo.language === lang || repo.tags.includes(lang);
            return matchesQuery && matchesLang;
        });

        if (sort === "stars") {
            filtered = [...filtered].sort((a, b) => b.stars - a.stars);
        } else if (sort === "name") {
            filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        }

        if (filtered.length === 0) {
            repoListEl.innerHTML = `<div class="gh-repo-row"><p class="gh-muted-note">Sailendra-khatiwada doesn’t have any repositories that match "${escapeHtml(query)}".</p></div>`;
            return;
        }

        repoListEl.innerHTML = filtered
            .map((repo) => {
                const isStarred = starredSet.has(repo.id);
                const starCount = repo.stars + (isStarred ? 1 : 0);
                return `
                    <article class="gh-repo-row">
                        <div class="gh-repo-row-main">
                            <div class="gh-repo-row-title">
                                <button type="button" class="gh-repo-link" data-open-repo="${repo.id}">${repo.name}</button>
                                <span class="gh-visibility-pill">Public</span>
                            </div>
                            <p class="gh-repo-row-desc">${escapeHtml(repo.description)}</p>
                            <div class="gh-repo-row-meta">
                                <span class="gh-lang"><span class="gh-lang-dot" style="--dot:${repo.langColor}"></span>${escapeHtml(repo.language)}</span>
                                ${repo.tags.map((t) => `<span class="gh-mini-tag">${escapeHtml(t)}</span>`).join("")}
                                <span>★ ${starCount}</span>
                                <span>⑂ ${repo.forks}</span>
                                <span>${repo.updated}</span>
                            </div>
                        </div>
                        <button type="button" class="gh-star-btn ${isStarred ? "starred" : ""}" data-star-repo="${repo.id}" aria-pressed="${isStarred}">
                            <span>${isStarred ? "★ Starred" : "☆ Star"}</span>
                            <span class="gh-counter">${starCount}</span>
                        </button>
                    </article>
                `;
            })
            .join("");
    }

    if (repoSearchInput) repoSearchInput.addEventListener("input", renderRepositories);
    if (repoLangFilter) repoLangFilter.addEventListener("change", renderRepositories);
    if (repoSortSelect) repoSortSelect.addEventListener("change", renderRepositories);

    document.addEventListener("click", (e) => {
        const starBtn = e.target.closest("[data-star-repo]");
        if (starBtn) {
            const id = starBtn.dataset.starRepo;
            const set = getStarredSet();
            if (set.has(id)) {
                set.delete(id);
                showToast(`Unstarred ${id}`);
            } else {
                set.add(id);
                showToast(`Starred ${id}`);
            }
            saveStarredSet(set);
            renderRepositories();
            return;
        }

        const openRepoBtn = e.target.closest("[data-open-repo]");
        if (openRepoBtn) {
            openRepoModal(openRepoBtn.dataset.openRepo);
        }
    });

    // ================= REPOSITORY DETAIL MODAL =================
    const repoModal = document.getElementById("repo-modal");
    const repoModalTitle = document.getElementById("repo-modal-title");
    const repoModalBody = document.getElementById("repo-modal-body");
    const closeRepoModalBtn = document.getElementById("close-repo-modal");

    function openRepoModal(repoId) {
        const repo = REPOSITORIES.find((r) => r.id === repoId);
        if (!repo || !repoModal || !repoModalTitle || !repoModalBody) return;

        repoModalTitle.textContent = repo.name;
        repoModalBody.innerHTML = `
            <img src="${repo.image}" alt="${escapeHtml(repo.title)} by Sailendra Khatiwada" class="gh-modal-cover">
            <h3 class="gh-md-h1">${escapeHtml(repo.title)}</h3>
            <p class="gh-md-lead" style="margin-bottom:14px;">${escapeHtml(repo.description)}</p>
            <div class="gh-md-topics" style="margin-bottom:16px;">
                ${repo.tags.map((t) => `<span class="gh-topic-tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <h4 class="gh-md-h2">Architecture &amp; Highlights</h4>
            <ul style="padding-left:20px;margin-bottom:18px;color:var(--fg-default);">
                ${repo.highlights.map((h) => `<li style="margin-bottom:6px;">${escapeHtml(h)}</li>`).join("")}
            </ul>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="https://github.com/Sailendra-khatiwada" target="_blank" rel="noopener noreferrer" class="gh-btn gh-btn-primary">View on GitHub ↗</a>
                <button type="button" class="gh-btn gh-btn-secondary" id="modal-inquire-btn">Inquire about similar project</button>
            </div>
        `;

        const inquireBtn = document.getElementById("modal-inquire-btn");
        if (inquireBtn) {
            inquireBtn.addEventListener("click", () => {
                closeRepoModal();
                switchTab("contact");
                const subj = document.getElementById("issue-subject");
                if (subj) subj.value = `Inquiry regarding ${repo.title}`;
                window.scrollTo({ top: 0, behavior: "smooth" });
            });
        }

        repoModal.hidden = false;
    }

    function closeRepoModal() {
        if (repoModal) repoModal.hidden = true;
    }

    if (closeRepoModalBtn) closeRepoModalBtn.addEventListener("click", closeRepoModal);
    if (repoModal) {
        repoModal.addEventListener("click", (e) => {
            if (e.target === repoModal) closeRepoModal();
        });
    }

    // ================= CONTRIBUTION GRAPH =================
    const contribGrid = document.getElementById("contrib-grid");
    const contribTotal = document.getElementById("contrib-total");
    const contribYearLabel = document.getElementById("contrib-year-label");
    const tooltipEl = document.getElementById("contrib-tooltip");

    const YEAR_TOTALS = {
        2026: 1248,
        2025: 986,
        2024: 742
    };

    function renderContribGraph(year) {
        if (!contribGrid) return;
        const seedBase = Number(year) * 97;
        const startDate = new Date(Number(year), 0, 1);
        const cells = [];

        for (let i = 0; i < 364; i++) {
            const d = new Date(startDate);
            d.setDate(startDate.getDate() + i);
            const pseudo = Math.abs(Math.sin(seedBase + i * 12.9898) * 43758.5453) % 1;
            let level = 0;
            let count = 0;
            if (pseudo > 0.86) {
                level = 4;
                count = 7 + Math.floor((pseudo * 10) % 5);
            } else if (pseudo > 0.68) {
                level = 3;
                count = 4 + Math.floor((pseudo * 10) % 3);
            } else if (pseudo > 0.45) {
                level = 2;
                count = 2 + Math.floor((pseudo * 10) % 2);
            } else if (pseudo > 0.25) {
                level = 1;
                count = 1;
            }
            const dateLabel = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
            cells.push(`<span class="gh-cell l${level}" data-contrib="${count} contribution${count === 1 ? "" : "s"} on ${dateLabel}"></span>`);
        }

        contribGrid.innerHTML = cells.join("");
        if (contribTotal) contribTotal.textContent = (YEAR_TOTALS[year] || 1000).toLocaleString();
        if (contribYearLabel) contribYearLabel.textContent = String(year);
    }

    if (contribGrid && tooltipEl) {
        contribGrid.addEventListener("mousemove", (e) => {
            const cell = e.target.closest(".gh-cell");
            if (!cell) {
                tooltipEl.hidden = true;
                return;
            }
            tooltipEl.textContent = cell.dataset.contrib;
            tooltipEl.hidden = false;
            const maxLeft = Math.max(8, window.innerWidth - tooltipEl.offsetWidth - 12);
            const left = Math.min(maxLeft, Math.max(8, e.clientX + 12));
            const top = Math.max(8, e.clientY - 32);
            tooltipEl.style.left = `${left}px`;
            tooltipEl.style.top = `${top}px`;
        });
        contribGrid.addEventListener("click", (e) => {
            const cell = e.target.closest(".gh-cell");
            if (cell && cell.dataset.contrib) {
                showToast(cell.dataset.contrib);
            }
        });
        contribGrid.addEventListener("mouseleave", () => {
            tooltipEl.hidden = true;
        });
    }

    document.querySelectorAll(".gh-year-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".gh-year-btn").forEach((b) => b.classList.toggle("active", b === btn));
            renderContribGraph(btn.dataset.year);
        });
    });

    // ================= COMMAND PALETTE (/ or Ctrl+K) =================
    const commandModal = document.getElementById("command-modal");
    const commandInput = document.getElementById("command-input");
    const commandResults = document.getElementById("command-results");
    const commandBtn = document.getElementById("command-palette-btn");

    const COMMAND_ITEMS = [
        { label: "Go to Overview", meta: "Tab", action: () => switchTab("overview") },
        { label: "Go to Repositories (7)", meta: "Tab", action: () => switchTab("repositories") },
        { label: "Go to Projects & Expertise", meta: "Tab", action: () => switchTab("expertise") },
        { label: "Go to Tech Stack", meta: "Tab", action: () => switchTab("packages") },
        { label: "Go to Contact", meta: "Tab", action: () => switchTab("contact") },
        { label: "Copy Email (khatiwadask931@gmail.com)", meta: "Action", action: () => copyText("khatiwadask931@gmail.com") },
        { label: "Toggle Dark / Light Theme", meta: "Theme", action: () => themeToggleBtn && themeToggleBtn.click() },
        ...REPOSITORIES.map((r) => ({
            label: `Open ${r.name} (${r.tags.join(", ")})`,
            meta: "Repository",
            action: () => openRepoModal(r.id)
        }))
    ];

    function renderCommandResults(filter = "") {
        if (!commandResults) return;
        const q = filter.trim().toLowerCase();
        const matches = COMMAND_ITEMS.filter((item) => !q || item.label.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q));
        commandResults.innerHTML = matches
            .map(
                (item, idx) => `
                <button type="button" class="gh-cmd-item" data-cmd-idx="${idx}">
                    <span>${escapeHtml(item.label)}</span>
                    <small>${escapeHtml(item.meta)}</small>
                </button>`
            )
            .join("");

        commandResults.querySelectorAll("[data-cmd-idx]").forEach((btn, i) => {
            btn.addEventListener("click", () => {
                closeCommandModal();
                matches[i].action();
            });
        });
    }

    function openCommandModal() {
        if (!commandModal || !commandInput) return;
        commandModal.hidden = false;
        commandInput.value = "";
        renderCommandResults("");
        commandInput.focus();
    }

    function closeCommandModal() {
        if (commandModal) commandModal.hidden = true;
    }

    if (commandBtn) commandBtn.addEventListener("click", openCommandModal);
    if (commandInput) commandInput.addEventListener("input", () => renderCommandResults(commandInput.value));
    if (commandModal) {
        commandModal.addEventListener("click", (e) => {
            if (e.target === commandModal) closeCommandModal();
        });
    }

    document.addEventListener("keydown", (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : "";
        const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

        if ((e.key === "/" && !inInput) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
            e.preventDefault();
            openCommandModal();
        } else if (e.key === "Escape") {
            closeCommandModal();
            closeRepoModal();
            closeMobileDrawer();
        }
    });

    // ================= COPY BUTTONS & CONTACT FORM =================
    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
                () => showToast(`Copied: ${text}`),
                () => showToast(text)
            );
        } else {
            showToast(text);
        }
    }

    document.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => copyText(btn.dataset.copy));
    });

    const issueForm = document.getElementById("contact-issue-form");
    if (issueForm) {
        issueForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const subject = (document.getElementById("issue-subject")?.value || "Portfolio Inquiry").trim();
            const body = (document.getElementById("issue-body")?.value || "").trim();
            const mailto = `mailto:khatiwadask931@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            window.location.href = mailto;
            showToast("Opening your email client...");
        });
    }

    // ================= STAT COUNTER ANIMATION =================
    document.querySelectorAll(".stat-number").forEach((el) => {
        const target = parseInt(el.dataset.target || "0", 10);
        const suffix = el.dataset.suffix || "+";
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));
        const tick = () => {
            current += step;
            if (current < target) {
                el.textContent = `${current}${suffix}`;
                requestAnimationFrame(tick);
            } else {
                el.textContent = `${target}${suffix}`;
            }
        };
        tick();
    });

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    // ================= INITIALIZE =================
    renderRepositories();
    renderContribGraph(2026);
    resolveInitialRoute();
})();
