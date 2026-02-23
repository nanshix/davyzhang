# Reproducible Build Plan

This plan recreates the static website in a clean clone of the repo.

## 1. Prerequisites
- Git
- A static file server (optional) for local preview

## 2. Clone
```bash
git clone git@github.sc156:nanshix/davyzhang.git
cd davyzhang
```

## 3. Project Structure
Expected structure after setup:
- `index.html`
- `tools.html`
- `showcase.html`
- `pricing.html`
- `assets/css/styles.css`
- `assets/js/main.js`
- `assets/js/profile.js`
- `assets/data/profile.json`
- `assets/img/davy-zhang.png`

## 4. Update Business Data
All business data is centralized in:
- `assets/data/profile.json`

Edit this file to change brand name, contact details, or the leader profile.

## 5. Local Preview
Option A: open `index.html` directly in a browser.

Option B: run a local server (recommended for JS fetch):
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080`.

## 6. Verify Key Pages
- Home: `index.html`
- Tools: `tools.html`
- House showcase: `showcase.html`
- Pricing: `pricing.html`

## 7. Publish
Commit and push changes:
```bash
git add .
git commit -m "Update site"
git push origin main
```
