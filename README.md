# Eashwaran Maheswaran – Cinematic Portfolio
Live URL (unchanged): https://eashwarr07.github.io/Myportfolio/

## 1. Update your content (no code editing)
Open `data/portfolio.json` in VS Code, change the text, save, push to GitHub, refresh the live site.
- **Personal info / About / Education / Skills**: `person`, `about`, `education`, `skills`.
- **JOM CLEAN**: `featuredProject` (screenshots, adminScreenshot, video, repo, demo).
- **Other projects**: add another `{ ... }` block inside `projects` (copy an existing one). Fields: title, subtitle, status, description, objectives, technologies, screenshots, repo, demo.
- **Certificates**: add `{ "title": "Name", "image": "assets/certificates/cert1.webp" }` to `certificates`.
- **Achievements**: add `{ "title": "", "date": "", "description": "", "image": "" }` to `achievements`.
- **Entrepreneurship**: add blocks to `leadership` with `photos: ["assets/images/mamo1.webp"]`.
- **Contact**: fill `email`, `linkedin`, `social` (`[{ "label": "Instagram", "url": "..." }]`) and `internship`. Empty fields stay hidden.
- **Résumé**: put your PDF at `assets/documents/resume.pdf` (path set in `resume`). Until then "Coming Soon" shows.
Keep JSON valid: use double quotes, commas between items, no trailing commas.

## 2. Add images
Copy files into `assets/projects/`, `assets/certificates/`, `assets/images/`, `assets/videos/`, then reference them by relative path (e.g. `assets/projects/jom1.webp`). Use WebP/JPG under ~300 KB for fast mobile loading. Portrait: `assets/images/portrait.webp` (already processed, transparent background).

## 3. Preview locally
The site reads JSON, so browsers block it when opened with a double-click. Use either:
- VS Code extension **Live Server** (right-click index.html > Open with Live Server), or
- run `start-preview.bat` (Windows) / `./start-preview.command` (Mac/Linux, needs Python), then open http://localhost:8000

## 4. Deploy to GitHub Pages
In VS Code, open the Myportfolio folder, open the terminal and run:
```
git init
git branch -M main
git remote add origin https://github.com/Eashwarr07/Myportfolio.git
git pull origin main --allow-unrelated-histories
git add .
git commit -m "Launch portfolio"
git push -u origin main
```
(If `remote add` says it already exists, skip that line.) Or upload the extracted contents through the GitHub web page (Add file > Upload files). Pages is already set to main / root; wait 1-2 minutes after pushing. Later updates: `git add .`, `git commit -m "Update"`, `git push`.

## Structure
index.html · style.css · script.js · data/portfolio.json · assets/{images,projects,certificates,icons,videos,documents}
Libraries (GSAP, ScrollTrigger, Three.js) load free from cdnjs; the site needs internet access for animation.


## Résumé preview image
The résumé section shows `assets/documents/resume-preview.webp` as a single sheet. When you replace `resume.pdf`, also replace the preview: export page 1 of the PDF as an image (e.g. PDF to JPG) and save it with that same name (JPG/PNG renamed to .webp will not work; set `resumePreview` in data/portfolio.json to the new file name instead).
