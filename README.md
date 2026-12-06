# Shameem Muhammed — Portfolio

Plain HTML, CSS and JS. No build step. Open `index.html` through any static server (`python3 -m http.server`) or deploy the folder to Vercel/Netlify as is.

## Configure (js/config.js)
- EmailJS: fill `serviceId`, `templateId`, `publicKey`. Template variables: `from_name`, `reply_to`, `message`. Until set, the form opens the visitor's email app (mailto fallback).
- `liveUrls`: add live links for dermaai, pulsetrack, icelog, jamb. Buttons appear only when a URL is set.
- `repos`: add GitHub URLs for classtrack, icelog, civictrack, phishreflex (they fall back to your GitHub profile).

## Content
- Projects: js/work-data.js. Jamb screenshots: replace the placeholder by giving Jamb a `media` of kind `browser` with a screenshot in assets/projects/jamb/.
- Résumé: assets/Shameem-Muhammed-Resume.pdf and resume-page-1.png. The current PDF still says "two-time winner"; regenerate it with the 4 hackathon / 3 paper wins.
- Theme colours: css/tokens.css.
