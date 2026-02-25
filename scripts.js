const routes = {
  "/dashboard": {
    title: "Dashboard",
    subtitle: "This section will be built in the next step.",
  },
  "/saved": {
    title: "Saved",
    subtitle: "This section will be built in the next step.",
  },
  "/digest": {
    title: "Digest",
    subtitle: "This section will be built in the next step.",
  },
  "/settings": {
    title: "Settings",
    subtitle: "This section will be built in the next step.",
  },
  "/proof": {
    title: "Proof",
    subtitle: "This section will be built in the next step.",
  },
};

const notFoundRoute = {
  title: "Page Not Found",
  subtitle: "The page you are looking for does not exist.",
};

function getInitialPath() {
  const path = window.location.pathname;
  if (routes[path]) {
    return path;
  }
  return "/dashboard";
}

function renderRoute(path, options) {
  const effectivePath = routes[path] ? path : "__404__";
  const route =
    effectivePath === "__404__" ? notFoundRoute : routes[effectivePath];

  const titleEl = document.querySelector("[data-route-title]");
  const subtitleEl = document.querySelector("[data-route-subtitle]");
  const contentEl = document.querySelector("[data-route-content] .ds-body-text");

  if (titleEl) {
    titleEl.textContent = route.title;
  }
  if (subtitleEl) {
    subtitleEl.textContent = route.subtitle;
  }
  if (contentEl) {
    if (effectivePath === "__404__") {
      contentEl.textContent =
        "Use the primary navigation to move back to a valid section of the job notification app.";
    } else {
      contentEl.textContent = "This placeholder confirms that the route shell is wired. Detailed content will be added in a later step.";
    }
  }

  updateActiveNav(path, { allow404: effectivePath === "__404__" });

  if (!options || !options.skipHistory) {
    const targetPath = effectivePath === "__404__" ? path : effectivePath;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ path: targetPath }, "", targetPath);
    }
  }
}

function updateActiveNav(path, { allow404 } = {}) {
  const links = document.querySelectorAll('[data-route]');
  links.forEach((link) => {
    const linkPath = link.getAttribute("data-route");
    if (!allow404 && !routes[path]) {
      link.classList.remove("nav-shell__link--active");
      return;
    }
    if (linkPath === (routes[path] ? path : "/dashboard")) {
      link.classList.add("nav-shell__link--active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("nav-shell__link--active");
      link.removeAttribute("aria-current");
    }
  });
}

function handleNavClick(event) {
  const anchor = event.target.closest("a[data-route]");
  if (!anchor) return;

  const path = anchor.getAttribute("data-route");

  if (window.location.pathname === path) {
    event.preventDefault();
    return;
  }

  event.preventDefault();
  closeMobileNav();
  renderRoute(path);
}

function setupNav() {
  document.addEventListener("click", handleNavClick);

  const toggle = document.querySelector(".nav-shell__toggle");
  const panel = document.querySelector("[data-nav-panel]");

  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const isOpen = panel.classList.toggle("nav-shell__panel--open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }
}

function closeMobileNav() {
  const toggle = document.querySelector(".nav-shell__toggle");
  const panel = document.querySelector("[data-nav-panel]");
  if (toggle && panel && panel.classList.contains("nav-shell__panel--open")) {
    panel.classList.remove("nav-shell__panel--open");
    toggle.setAttribute("aria-expanded", "false");
  }
}

window.addEventListener("popstate", (event) => {
  const path = (event.state && event.state.path) || window.location.pathname;
  renderRoute(path, { skipHistory: true });
});

window.addEventListener("DOMContentLoaded", () => {
  setupNav();
  const initialPath = getInitialPath();
  renderRoute(initialPath, { skipHistory: true });
});

