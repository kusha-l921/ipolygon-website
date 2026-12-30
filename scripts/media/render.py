"""Renders every original image and film for the iPolygon site into public/media.

  python scripts/media/render.py <work folder> <tracer.exe> preview|stills|films [threads] [names...]

Work is saved as it goes, so a stopped run carries on where it left off.
"""
import math, os, subprocess, sys
import numpy as np
from PIL import Image

work, tracer, mode = sys.argv[1:4]
threads = sys.argv[4] if len(sys.argv) > 4 else "4"
only = sys.argv[5:]
root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
out = os.path.join(root, "public", "media")
os.makedirs(out, exist_ok=True)

# file name: scene, size, samples, brightness
STILLS = {
    "hero-poster": ("hero", 1920, 1080, 16, 0.62),
    "card-marketing": ("marketing", 1280, 960, 25, 0.75),
    "card-social": ("social", 1280, 960, 81, 1.5),
    "card-design": ("design", 1280, 960, 25, 1.25),
    "cta-poster": ("cta", 1920, 1080, 16, 1.0),
    "orbit-reach": ("orbit-reach", 960, 720, 25, 1.5),
    "orbit-clients": ("orbit-clients", 960, 720, 25, 1.35),
    "orbit-growth": ("orbit-growth", 960, 720, 25, 2.0),
    "orbit-team": ("orbit-team", 960, 720, 25, 1.3),
    "about-editorial": ("about", 1600, 1200, 25, 1.1),
    "approach-01-trust": ("approach-1", 1280, 960, 25, 1.3),
    "approach-02-buyers": ("approach-2", 1280, 960, 25, 1.7),
    "approach-03-growth": ("approach-3", 1280, 960, 25, 0.55),
    "services-marketing-banner": ("marketing-wide", 1920, 1080, 16, 0.75),
    "services-designing-banner": ("design-wide", 1920, 1080, 16, 1.25),
}
# file name: poster it starts from, size, samples, picture positions
FILMS = {
    "card-social": ("card-social", 960, 720, 36, 24),
    "card-design": ("card-design", 960, 720, 16, 20),
    "card-marketing": ("card-marketing", 960, 720, 9, 16),
    "cta-ambient": ("cta-poster", 1280, 720, 9, 16),
    "hero-ambient": ("hero-poster", 1280, 720, 9, 16),
}
START = 0.3  # where the light stands in the first picture
FPS, SECONDS = 24, 7


def trace(scene, w, h, spp, u, name):
    path = os.path.join(work, name + ".bin")
    size = w * h * 12
    if not (os.path.exists(path) and os.path.getsize(path) == size):
        flags = 0x40 if os.name == "nt" else 0  # lowest priority, so the computer stays usable
        subprocess.run([tracer, scene, str(w), str(h), str(spp), f"{u:.5f}", path + ".part", threads], check=True, creationflags=flags)
        os.replace(path + ".part", path)
    return np.fromfile(path, "f4").reshape(h, w, 3)


def soften(a, reach, axis):
    """Bell-shaped blur along one axis, built from three running averages."""
    r = max(1, round(reach))
    a = np.moveaxis(a, axis, 0).astype("f8")
    for _ in range(3):
        padded = np.concatenate([np.repeat(a[:1], r + 1, 0), a, np.repeat(a[-1:], r, 0)]).cumsum(0)
        a = (padded[2 * r + 1:] - padded[:-2 * r - 1]) / (2 * r + 1)
    return np.moveaxis(a, 0, axis)


def tidy(light, scene):
    """Removes the last grain where a surface is plain, following the upright lines of the scene."""
    h = light.shape[0]
    if scene == "cta":  # ribs run straight up and down
        return soften(light, h / 60, 0).astype("f4")
    if scene == "hero":  # the red panel
        red = (light[..., 0] > 1.3 * light[..., 1:].max(axis=2)) & (light[..., 0] > 0.01)
        m = red[..., None].astype("f8")
        m[:, : int(light.shape[1] * 0.6)] = 0
        near = soften(soften(m, h / 240, 0), h / 240, 1)  # takes in bright specks inside the panel
        smooth = lambda a: soften(soften(a, h / 45, 0), h / 360, 1)
        weight = smooth(m)
        return np.where((m > 0) | (near > 0.6), smooth(light * m) / np.maximum(weight, 1e-6), light).astype("f4")
    return light


def grade(light, exposure):
    x = 1 - np.exp(-1.15 * exposure * np.maximum(light, 0))
    x = x ** (1 / 2.2)
    x = x + 0.10 * (x * x * (3 - 2 * x) - x) * 2  # a little more contrast
    grey = x.mean(axis=2, keepdims=True)
    return np.clip(grey + (x - grey) * 1.08, 0, 1)


def to_bytes(x):
    dither = np.random.default_rng(3).random(x.shape[:2] + (1,)) - 0.5  # stops banding in dark tones
    return np.clip(x * 255 + 0.5 + dither * 1.6, 0, 255).astype("u1")


if mode in ("preview", "stills"):
    tiles = []
    for name, (scene, w, h, spp, ex) in STILLS.items():
        if only and name not in only:
            continue
        if mode == "preview":
            w, h, spp = w * 480 // w, h * 480 // w, 25
            img = Image.fromarray(to_bytes(grade(trace(scene, w, h, spp, START, "p-" + name), ex)))
            tile = Image.new("RGB", (480, 360)); tile.paste(img); tiles.append(tile)
        else:
            Image.fromarray(to_bytes(grade(tidy(trace(scene, w, h, spp, START, "s-" + name), scene), ex))).save(
                os.path.join(out, name + ".webp"), quality=88, method=6)
            print("saved", name, flush=True)
    if tiles:
        sheet = Image.new("RGB", (480 * 4, 360 * math.ceil(len(tiles) / 4)))
        for i, t in enumerate(tiles):
            sheet.paste(t, (i % 4 * 480, i // 4 * 360))
        sheet.save(os.path.join(work, "sheet.jpg"), quality=90)

if mode == "films":
    import imageio_ffmpeg
    for name, (still, w, h, spp, count) in FILMS.items():
        if only and name not in only:
            continue
        scene, ex = STILLS[still][0], STILLS[still][4]
        ring = scene == "social"  # ripples run forwards for ever; elsewhere the light goes out and comes back
        places = [(START + i / count) % 1 for i in range(count)] if ring else [i / (count - 1) for i in range(count)]
        keys = []
        for i, u in enumerate(places):
            keys.append(tidy(trace(scene, w, h, spp, u, f"f-{name}-{i:02d}"), scene))
            print(name, i + 1, "of", count, flush=True)
        # films use fewer samples than their poster, which leaves them a touch darker: bring the two level
        sw, sh, sspp = STILLS[still][1:4]
        first = 0 if ring else START * (count - 1)
        a, k = int(first), first - int(first)
        start = keys[a] * (1 - k) + keys[min(a + 1, count - 1)] * k
        level = tidy(trace(scene, sw, sh, sspp, START, "s-" + still), scene).mean((0, 1)) / start.mean((0, 1))
        keys = [key * level.astype("f4") for key in keys]
        if name == "cta-ambient":  # soft enough that its poster can be the first frame itself
            frame = keys[a] * (1 - k) + keys[min(a + 1, count - 1)] * k
            Image.fromarray(to_bytes(grade(frame, ex))).resize((sw, sh), Image.LANCZOS).save(
                os.path.join(out, still + ".webp"), quality=88, method=6)
        total = FPS * SECONDS
        film = imageio_ffmpeg.write_frames(
            os.path.join(out, name + ".mp4"), (w, h), fps=FPS, codec="libx264", pix_fmt_out="yuv420p", macro_block_size=8,
            quality=None, output_params=[
                "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-colorspace", "bt709", "-color_primaries", "bt709",
                "-color_trc", "bt709", "-color_range", "tv", "-crf", "21", "-preset", "slow", "-movflags", "+faststart", "-an"])
        film.send(None)
        shift = math.acos(1 - 2 * START)
        for f in range(total):
            t = f / total
            at = t * count if ring else (0.5 - 0.5 * math.cos(2 * math.pi * t + shift)) * (count - 1)
            a = int(at); b = (a + 1) % count if ring else min(a + 1, count - 1); k = at - a
            film.send(to_bytes(grade(keys[a % count] * (1 - k) + keys[b] * k, ex)).tobytes())
        film.close()
        print("saved", name, os.path.getsize(os.path.join(out, name + ".mp4")) // 1024, "KB", flush=True)
