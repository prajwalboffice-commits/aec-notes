# AEC Note — Voroa static site

This is a plain HTML/CSS/JavaScript website. It requires no npm packages, no framework, and no build command.

## Files

- `index.html` — homepage
- `about.html` — About page
- `articles/how-are-existing-buildings-digitized/index.html` — full article
- `assets/styles.css` — site styles
- `assets/site.js` — small navigation and image-fallback script
- `assets/favicon.svg` — favicon
- `robots.txt` — crawler access

## Deploy to Voroa from GitHub

1. Create a GitHub repository named `aec-note` (Public or Private).
2. Upload the **contents** of this folder to the repository root. Do not upload an extra enclosing `aec-note-voroa` folder.
3. In Voroa, choose **New service → Static Site**.
4. Connect GitHub and grant Voroa access to this repository.
5. Select repository `aec-note` and branch `main`.
6. Set **Publish directory** to `/` because `index.html` is in the repository root.
7. Do not add an npm install command or build command. Voroa serves static files as-is; there is no build step.
8. Deploy. After it is live, enable auto-deploy so commits to `main` publish automatically.

Official Voroa guide: https://getvoroa.com/docs/deploy-static-site/

## Add another article later

1. Create `articles/your-article-slug/index.html`.
2. Link to it from the article list in `index.html`.
3. Commit and push to `main`.

## Featured image

The supplied image URL is used as given: `https://imgh.in/host/mv6bwe`. If the host URL is not a direct image URL or stops serving the file, replace the `src` in the homepage and article page with a direct image URL or a local image stored in `assets/`.
