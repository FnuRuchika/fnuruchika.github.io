# Ruchika Sharma — Personal portfolio

A responsive, dependency-free static portfolio hosted on [GitHub Pages](https://fnuruchika.github.io). No paid hosting, APIs, databases or build step.

## Files

| File | Purpose |
| --- | --- |
| index.html | Homepage, experience, skills, education, contact, printable résumé and optional project diagram templates |
| styles.css | Layout, responsiveness, light/dark themes and print styling |
| script.js | Theme toggle, project rendering and filtering, print button |
| projects.json | Personal project content, technology tags, links and categories |
| assets/favicon.svg | Site icon |
| README.md | Maintenance instructions |

## Update a project

Edit `projects.json`. Each record contains an ID, title, subtitle, description, categories, technologies, highlights, GitHub link, and optional diagram name and label. Optional HTTPS `demo` and `devpost` links also work. Categories currently supported by the filter controls are `ai`, `web`, `vision` and `data`. A new project can omit `diagram`; a title illustration is displayed instead. If adding a custom diagram, add a matching HTML template in index.html with the ID `diagram-your-name`. Keep valid JSON (no trailing commas).

Example project record:

```json
{
  "id": "new-project",
  "title": "New project",
  "subtitle": "AI engineering",
  "description": "What the project does and why it matters.",
  "categories": ["ai", "web"],
  "technologies": ["Python", "FastAPI"],
  "highlights": ["A verified technical contribution"],
  "github": "https://github.com/FnuRuchika/new-project",
  "diagramLabel": "05 / NEW PROJECT"
}
```

## Edit other content

- Name, experience, skills, education and contact: edit index.html.
- Design: edit styles.css.
- Features: edit script.js.
- Printable résumé: edit the `print-only` section in index.html. The Print / save résumé button uses browser printing. Upload your latest approved public résumé as `resume.pdf` in the repository root. The website automatically enables Download résumé when the PDF is available; otherwise the print button remains. The downloaded file is the actual PDF, not a generated printout. To update it, replace resume.pdf with the new file using the same name. Review contact details before publishing.

New visitors see light mode by default. The theme toggle remembers an explicitly chosen dark or light theme locally.

## Preview on your computer

```bash
git clone https://github.com/FnuRuchika/fnuruchika.github.io.git
cd fnuruchika.github.io
python3 -m http.server 8000
```

Open http://localhost:8000. A local HTTP server is needed because the page fetches projects.json. No installation or build required. Stop with Ctrl+C.

## Publish updates

```bash
git pull origin main
# edit files and preview
git add index.html styles.css script.js projects.json assets README.md
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages publishes changes from main. In GitHub, check Actions or Settings → Pages to confirm deployment. Only publish information and assets you have permission to share.

