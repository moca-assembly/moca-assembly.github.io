# MOCA project page

Source of https://moca-assembly.github.io/, the project page of
"MOCA: Multi-Object Clustering and Assembly with Rectified Point Flow".

A static page: `index.html`, `static/css/index.css`, `static/js/index.js`, the images under
`static/images/` and the turntable clips under `static/videos/`. Bulma, Font Awesome and the fonts load from CDNs. `.nojekyll` makes GitHub
Pages serve the files as they are.

## Preview locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Deploy

GitHub Pages serves the `main` branch from the repository root
(Settings -> Pages -> Deploy from a branch -> `main`, `/ (root)`).

## Credits

The layout follows the [Nerfies](https://github.com/nerfies/nerfies.github.io) template,
licensed under [CC BY-SA 4.0](http://creativecommons.org/licenses/by-sa/4.0/).
