# Smart Hybrid EV Charging System: project website

Multi-page website for the final year project (solar, wind, regenerative suspension and wheel dynamo charging two 12 V batteries, monitored by an ESP32).

## Pages
- `index.html`: 3D model. Tap a part to open its video.
- `components.html`: each energy source and the control unit.
- `diagram.html`: block diagram.
- `working.html`: working principle, how to use, demo video.
- `applications.html`: applications and future scope.
- `about.html`: team and guide.

## Add your videos
Put the files in the `videos/` folder with exactly these names:
`solar.mp4`, `wind.mp4`, `suspension.mp4`, `dynamo.mp4`, `demo.mp4`
(MP4 with H.264 video plays in every browser. GitHub rejects files over 100 MB, so keep each video small.)

## Run locally
```
python -m http.server 8000
```
Open http://localhost:8000

## Publish on GitHub Pages
1. Push this folder to a GitHub repository.
2. Repository Settings, Pages, Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Your site appears at `https://<username>.github.io/<repository>/`.

The 3D model uses Three.js from a CDN, so the site needs internet access.
