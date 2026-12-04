# Mayur Bhope — Recruiter Portfolio (`MayurJr.github.io`)

A zero-dependency, fast-loading portfolio website designed for technical recruiters and hiring managers, built with semantic HTML, modern CSS, vanilla JavaScript, and a structured JSON data file for effortless updates. Hosted 100% free on **GitHub Pages**.

## Project Structure

```text
MayurJr.github.io/
├── index.html                  # Semantic HTML + SEO/OpenGraph metadata + static fallback
├── css/
│   └── styles.css              # Dark-Tech Editorial & Light theme, responsive bento grids, print styles
├── js/
│   └── app.js                  # Dynamic JSON hydration, theme toggle, project filters, modal drawer, copy-email
├── data/
│   └── portfolio.json          # Single config file for experience, projects, icon links, skills & credentials
├── assets/
│   ├── favicon.svg             # Custom MB monogram favicon
│   └── Mayur_Bhope_Resume.pdf  # 1-page Full-Stack & AI Software Engineer PDF resume
├── .nojekyll                   # Disables Jekyll on GitHub Pages
└── README.md                   # Customization & deployment instructions
```

## Updating Content & Icon Links

Edit [`data/portfolio.json`](data/portfolio.json) to update any section or wire additional icon links:

- **Profile & Social Icons (`socialLinks`)**: Update GitHub, LinkedIn, Email, Phone, or Resume URLs — or add new entries using supported icon keys (`github`, `linkedin`, `mail`, `phone`, `file-text`, `external`).
- **Project Repo / Demo Icons (`projects`)**: Replace the default `githubUrl` (`https://github.com/MayurJr?tab=repositories`) with specific repository URLs, and add a `liveUrl` to automatically show a Live Demo icon button on that project card.
- **Research Paper URL (`research.url`)**: Paste your IJRPR paper URL or DOI to automatically display a **Read Paper** button inside the Research card.
- **Resume PDF**: Replace `assets/Mayur_Bhope_Resume.pdf` whenever you update your general CV.

> **Tip:** If you also keep `index.html` static fallback tags updated (or edit `portfolio.json` for GitHub Pages), visitors over HTTPS always render directly from `data/portfolio.json`, while local `file://` opens work cleanly without CORS errors.

## Local Preview

Run a local static server from inside `MayurJr.github.io/`:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Free Hosting on GitHub Pages (`https://mayurjr.github.io`)

1. Create a **public** repository on GitHub named **`MayurJr.github.io`** (must match your exact GitHub username `MayurJr`!).
2. Initialize Git and push this folder:
   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Initial recruiter portfolio"
   git remote add origin https://github.com/MayurJr/MayurJr.github.io.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `(root)`
   - Click **Save**
4. Within ~1–2 minutes, your portfolio will be live at **`https://mayurjr.github.io`**.

### Free Alternatives (Optional)
- **Cloudflare Pages** (`pages.dev`): Connect the same GitHub repo, framework preset `None`, build output `/`.
- **Netlify / Vercel**: Drag-and-drop this folder or connect the GitHub repo for automatic deploys.
