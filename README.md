# RED. — Creator Management Portfolio

Responsive portfolio website for RED, built with HTML, CSS and vanilla JavaScript.

## Files
- `index.html` — page content and structure
- `style.css` — layout, responsive styling and visual effects
- `script.js` — mobile navigation and current-year footer
- `assets/` — RED logo and website photography

## Preview locally
Open `index.html` in a browser, or use VS Code Live Server.

## Publish with GitHub Pages
1. Push the contents of this folder to your GitHub repository.
2. Open **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select your publishing branch (`main` or `master`) and `/(root)`.
5. Save and wait for the deployment to complete.

## Contact details
The contact section is configured with:
- `redcreatoroffice@gmail.com`
- `https://www.instagram.com/growwith.red/`

## Updating the site
After editing files, run:
```bash
git add .
git commit -m "Update RED portfolio"
git push
```
GitHub Pages will redeploy automatically.


## Scroll animations
The site includes lightweight Intersection Observer reveal animations, staggered service/process cards, hero text entrance motion, and `prefers-reduced-motion` support. No animation library is required.
