/* Portfolio UI: theme, JSON-driven projects, filters and print. */
(() => {
  "use strict";
  const root = document.documentElement;
  const theme = document.getElementById("theme");
  const storageKey = "rs-theme-v2";
  function applyTheme(value) {
    const dark = value === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    theme.textContent = dark ? "☀" : "☾";
    theme.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#10151e" : "#f6f7f3";
  }
  let initial = "light";
  try { if (localStorage.getItem(storageKey) === "dark") initial = "dark"; } catch {}
  applyTheme(initial);
  theme.addEventListener("click", () => {
    const value = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(value);
    try { localStorage.setItem(storageKey, value); } catch {}
  });

  const list = document.getElementById("project-list");
  const count = document.getElementById("project-count");
  const filters = [...document.querySelectorAll("[data-filter]")];
  let activeFilter = "all";

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function safeLink(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : null;
    } catch { return null; }
  }

  function renderProject(project, index) {
    const article = node("article", "project");
    article.dataset.category = (project.categories || []).join(" ");
    const feature = node("div", "project-feature");
    feature.append(node("span", "diagram-label", project.diagramLabel || String(index + 1).padStart(2, "0") + " / PROJECT"));
    const diagram = document.getElementById("diagram-" + (project.diagram || ""));
    if (diagram instanceof HTMLTemplateElement) {
      feature.append(diagram.content.cloneNode(true));
    } else {
      feature.append(node("span", "diagram-fallback", project.title));
    }
    const body = node("div", "project-body");
    body.append(node("div", "project-meta", project.subtitle || ""), node("h3", "", project.title), node("p", "", project.description));
    const tags = node("div", "tags");
    (project.technologies || []).forEach(tech => tags.append(node("span", "tag", tech)));
    body.append(tags);
    if (project.highlights && project.highlights.length) {
      const details = node("details");
      details.append(node("summary", "", "Technical highlights"));
      const ul = node("ul");
      project.highlights.forEach(item => ul.append(node("li", "", item)));
      details.append(ul);
      body.append(details);
    }
    const links = node("div", "project-links");
    for (const [value, label] of [[project.github, "Source & documentation ↗"], [project.demo, "Live demo ↗"], [project.devpost, "Devpost ↗"]]) {
      const url = safeLink(value);
      if (!url) continue;
      const a = node("a", "text-link", label);
      a.href = url;
      links.append(a);
    }
    if (links.childElementCount) body.append(links);
    article.append(feature, body);
    return article;
  }

  function applyFilter() {
    let shown = 0;
    for (const card of list.querySelectorAll("[data-category]")) {
      card.hidden = activeFilter !== "all" && !card.dataset.category.split(" ").includes(activeFilter);
      if (!card.hidden) shown++;
    }
    count.textContent = shown + " projects shown";
    const previous = list.querySelector(".no-results");
    if (previous) previous.remove();
    if (!shown && list.querySelector("[data-category]")) {
      list.append(node("p", "project-status no-results", "No projects in this category yet."));
    }
  }

  filters.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    applyFilter();
  }));

  async function loadProjects() {
    try {
      const response = await fetch("./projects.json");
      if (!response.ok) throw new Error("Project data unavailable");
      const data = await response.json();
      if (!Array.isArray(data) || data.some(p => !p || typeof p.title !== "string" || typeof p.description !== "string" || !Array.isArray(p.categories) || !Array.isArray(p.technologies) || !Array.isArray(p.highlights))) {
        throw new Error("Invalid project data");
      }
      list.replaceChildren(...data.map(renderProject));
      if (!data.length) list.append(node("p", "project-status", "More projects coming soon."));
      applyFilter();
    } catch (error) {
      console.error("Could not load portfolio projects:", error);
      const message = node("p", "project-status", "Projects could not be loaded. ");
      const link = node("a", "text-link", "Browse my GitHub repositories ↗");
      link.href = "https://github.com/FnuRuchika";
      message.append(link);
      list.replaceChildren(message);
      count.textContent = "Projects could not be loaded";
    }
  }

  document.querySelectorAll("[data-print]").forEach(button => button.addEventListener("click", () => window.print()));
  document.getElementById("year").textContent = new Date().getFullYear();
  // Enable the original PDF download when the file is present; otherwise retain print.
  async function enableResumeDownload() {
    try {
      const response = await fetch("./resume.pdf", { method: "HEAD", cache: "no-cache" });
      if (response.ok && (response.headers.get("content-type") || "").includes("application/pdf")) {
        document.getElementById("resume-download").hidden = false;
        document.getElementById("resume-print").hidden = true;
      }
    } catch { /* Printable résumé remains available. */ }
  }
  enableResumeDownload();
  loadProjects();
})();
