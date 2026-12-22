# Ronak’s cinematic portfolio

A responsive, static portfolio inspired by a streaming-service interface. Built from scratch with HTML, CSS and JavaScript.

## Run locally

Serve this folder with any static web server. For example, with Python installed:

```sh
python -m http.server 8000
```

Open http://localhost:8000.

## Customize

- Edit the `projects` and `skills` arrays in `app.js` to update the collection and toolkit.
- Add `repo` and `demo` values to a project to display its links. Repository names are relative to `ronak-dev01`.
- Edit the profile, experience and contact links in `index.html`.
- Change colors and layouts in `styles.css`. The hero artwork is in `cinematic-ribbon.jpg`.

MakeMyNotes and PushUforward are featured with placeholder descriptions until their repository links and details are available.

## Deploy

This site can be hosted directly from the repository root with GitHub Pages. In repository Settings → Pages, select **Deploy from a branch**, then **main** and **/(root)**.

The site has no build step or external runtime dependencies. It respects reduced-motion preferences and includes keyboard-accessible navigation and project dialogs.

## Hero artwork

`cinematic-ribbon.jpg` was created using the built-in image generation tool and converted to JPEG for web delivery. The generation prompt was

> Create a premium cinematic 3D abstract artwork for a software developer portfolio website hero. Wide landscape 3:2 composition. A single sculptural, twisting folded ribbon of luminous deep crimson red brushed metallic foil, forming an elegant open loop and sweeping diagonal upward from lower left to upper right, with layered parallel fine grooves and sharp reflective edges. Dramatic red rim lighting, rich scarlet highlights, dark burgundy shadows. Background near-black charcoal with subtle grain and faint red atmospheric glow, seamless dark edges suitable for overlay in a black website. Gallery-quality sophisticated editorial art direction, realistic physical materials, high contrast. Sculpture centered with generous breathing room. No text, letters, logos, people, interface, borders or watermarks.
