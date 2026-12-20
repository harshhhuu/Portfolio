# Portfolio shorts

Each film is 540 frames at 30 fps. Edit the compositions in stage.jsx and the sound design in finish.py. Screens in motion/screens are the POS demo terminal and dashboard, AccessAI documentation captures, and the Aura frontend with an offline sample queue. Animated scenes use illustrative data and do not access live services.

From the portfolio root, install the separate rendering dependencies with `npm install --prefix motion` and `python -m pip install numpy scipy imageio-ffmpeg`. Set BROWSER_BIN to an installed Chromium headless shell if needed. The lettering uses Windows system fonts.

```powershell
node motion/render.mjs proof pos-saas access-ai aura-ai
node motion/render.mjs render pos-saas access-ai aura-ai
python motion/finish.py pos-saas access-ai aura-ai
```

The proof and render steps write to motion/.output. The final step replaces the three full films and muted previews in public/films and their posters in public/images. You can pass a single project slug to any step.

