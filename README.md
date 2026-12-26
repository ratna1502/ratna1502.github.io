# Ratna Singh — Personal Portfolio (`ratna1502.github.io`)

Minimal, responsive, zero-build personal portfolio website prepared for free **GitHub Pages** deployment at `https://ratna1502.github.io`.

## Highlights

- **White default theme + Dark mode** toggle (persisted in `localStorage`)
- **Zero external build dependencies** — pure semantic HTML, CSS, and vanilla JavaScript
- **Verified profile & links** — only public GitHub repositories and live demos are linked; private repos and confidential research are labeled transparently
- **Interactive project filtering & detail modal**
- **Downloadable CV** (`Ratna_Singh_CV.pdf`)
- **Freelance services** with `INR (₹)` / `USD ($)` toggle
- **SEO ready** — Open Graph, Twitter Card, canonical URL, JSON-LD `Person` schema, `robots.txt`, and `sitemap.xml`

## Project Structure

```text
ratna1502.github.io/
├── index.html          # Main page markup, SEO metadata & JSON-LD schema
├── styles.css          # Editorial design system (light default + dark mode)
├── data.js             # Structured profile, experience, projects, research & services data
├── app.js              # Theme toggle, filters, modal, currency toggle & clipboard logic
├── Ratna_Singh_CV.pdf  # Downloadable CV (replace anytime with an updated PDF)
├── favicon.svg         # Minimal RS monogram favicon
├── 404.html            # Clean fallback page for GitHub Pages
├── robots.txt          # Search engine crawl directive
├── sitemap.xml         # Sitemap pointing to ratna1502.github.io
└── .nojekyll           # Disables Jekyll processing on GitHub Pages
```

## Local Preview

You can preview locally with Python (or any static server):

```bash
cd ratna1502.github.io
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Free GitHub Pages Deployment (`ratna1502.github.io`)

Because this is a **user site**, GitHub automatically serves it from a public repository named **exactly** `ratna1502.github.io` under the `ratna1502` account.

1. **Create the repository on GitHub:**
   - Go to [github.com/new](https://github.com/new)
   - Repository name: `ratna1502.github.io`
   - Visibility: **Public** (required for free GitHub Pages)
   - Do **not** initialize with a README or `.gitignore`.

2. **Initialize Git and push these files:**
   ```bash
   cd C:\Users\ratna\.gemini\antigravity\scratch\ratna1502.github.io
   git init -b main
   git add .
   git commit -m "Initial portfolio site for ratna1502.github.io"
   git remote add origin https://github.com/ratna1502/ratna1502.github.io.git
   git push -u origin main
   ```

3. **Verify GitHub Pages settings:**
   - Open `https://github.com/ratna1502/ratna1502.github.io/settings/pages`
   - Under **Build and deployment → Source**, select **Deploy from a branch**
   - Branch: `main` · Folder: `/ (root)` → click **Save**
   - Within 1–2 minutes, your site will be live at **`https://ratna1502.github.io/`** with free HTTPS!

4. **Updating your CV later:**
   - Replace `Ratna_Singh_CV.pdf` with your latest resume PDF (keeping the same filename), commit, and push.

## Privacy & Research Note

- Confidential/unpublished research and private repositories are intentionally excluded from public links.
- No phone number is exposed in the public HTML to avoid scraper spam; contact is routed via email, LinkedIn, GitHub, and the downloadable CV.
