# iPolygon pictures and films

Every file in `public/media/` is original. The scenes were modelled in code and rendered with our own
ray tracer in `scripts/media/`. Nothing comes from a stock library or from another page.

## Replacing a file

1. Save the new file in `public/media/` under exactly the same name.
2. If you replace a film, replace its poster too. The poster must be the film's first frame.
3. Run `npm run build` again for the live site.

Films: H.264 `.mp4`, `yuv420p`, no sound, 6 to 8 seconds, first and last frame alike, under 3.5 MB.
Pictures: `.webp`, 1280 px wide or more (1920 px for banners).

## Making them again

Change a scene in `scripts/media/scenes.h`, then run:

```
g++ -O3 -march=native -ffast-math -fno-finite-math-only -std=c++17 -static scripts/media/tracer.cpp -o tracer.exe
python scripts/media/render.py work tracer.exe preview
python scripts/media/render.py work tracer.exe stills
python scripts/media/render.py work tracer.exe films
```

The script needs Python with `numpy`, `Pillow` and `imageio-ffmpeg`. A full run takes an hour or more.
Finished parts are kept in the `work` folder, so empty it after changing a scene.

## Prompts, if you ever use an AI image or video tool

Add this to every prompt:

> Architectural minimalism, soft studio rim light, clean geometric shadows, fine stone and paper texture.
> Colours limited to deep navy #161F29, steel slate #233140, pale steel #A9BACB, warm white #FFFDF9, sand
> #DDD2BF and a small touch of brick red #CB3620. Calm and quiet. No text, letters, numbers, logos, people,
> screens, phones, purple or neon.

| File | Size | Scene |
|---|---|---|
| `hero-ambient.mp4`, `hero-poster.webp` | 16:9 | Ribbed frosted glass fins on both sides of a dark stone room, one fin brick red. A soft light glides behind them. Dark, empty centre |
| `card-marketing.mp4`, `.webp` | 4:3 | Clear and frosted glass prisms on dark stone around one red sphere. A beam moves across them |
| `card-social.mp4`, `.webp` | 4:3 | Rings spreading over a steel-blue surface from two pearl spheres and one red one |
| `card-design.mp4`, `.webp` | 4:3 | Cream ceramic shapes, a slate block and stacked paper in warm light. The shadows shift slowly |
| `cta-ambient.mp4`, `cta-poster.webp` | 16:9 | Dark fluted wall. Thin cool and warm light slides over the ribs |
| `orbit-reach.webp` | 4:3 | Row of glass rods on dark slate with light passing through |
| `orbit-clients.webp` | 4:3 | Slate and white stone blocks fitted together, one red |
| `orbit-growth.webp` | 4:3 | Rising steps in pale and slate stone, small red sphere on top |
| `orbit-team.webp` | 4:3 | From above: navy notebook, metal pen, glass block and red disc on pale stone |
| `about-editorial.webp` | 4:3 | Sunlit studio with timber table and bench, timber slats, concrete walls. No people |
| `approach-01-trust.webp` | 4:3 | Dark stone monolith with a crisp edge of light |
| `approach-02-buyers.webp` | 4:3 | Upright lens on slate narrowing a path of light onto a red stone |
| `approach-03-growth.webp` | 4:3 | Rising frosted glass plates lit from below, the tallest one red |
| `services-marketing-banner.webp` | 16:9 | Wide version of `card-marketing` |
| `services-designing-banner.webp` | 16:9 | Wide version of `card-design` |
