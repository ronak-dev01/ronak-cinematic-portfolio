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
