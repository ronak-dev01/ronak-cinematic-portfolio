# Ronak • Developer Series

[Open the portfolio](https://ronak-dev01.github.io/ronak-cinematic-portfolio/)

A personal portfolio built with HTML, CSS and plain JavaScript. The visual reference is [Sushmita’s portfolio](https://netflix-portfolio-kohl-beta.vercel.app/). The content and portrait belong to Ronak.

## Run and update

Open index.html or serve the directory with a static HTTP server. GitHub Pages publishes the root of main. There are no package installs or build steps.

- Edit the profile, navigation, contact address and footer in index.html.
- Update the expertise, skills and projects collections in app.js. The contact form prepares a draft in the visitor’s email app. Change the address in both index.html and app.js if needed.
- Update styles.css for layout, typography and motion. The portrait is ronak.jpg. The old ribbon artwork is unused.
- Public projects can have a repo name and a public demo URL. Private projects omit the repo field.

## Motion

Scroll through the skills wheel on desktop, or swipe through cards on phones. The project folder opens as it enters the viewport. Click a card for details and press Escape to close. The footer can pause motion, and the page starts in a static layout when the device requests reduced motion. Scroll and pointer events are coalesced into animation frames. Offscreen sections suspend their decorative loops.
