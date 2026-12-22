"""Generate TaskFlow PWA PNG icons from the same design as pwa/icons/icon.svg.

Run by .github/workflows/generate-icons.yml so the binary PNGs are created
inside GitHub and never need a manual upload.
"""
from pathlib import Path

from PIL import Image, ImageDraw

INDIGO = (79, 70, 229, 255)  # #4f46e5
WHITE = (255, 255, 255, 255)
ICONS_DIR = Path(__file__).resolve().parent.parent / "pwa" / "icons"


def draw_icon(size: int, rounded: bool) -> Image.Image:
    # Supersample for smooth edges, then downscale.
    scale = 4
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if rounded:
        d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * 96 / 512), fill=INDIGO)
    else:
        # Apple touch icons: full-bleed square, iOS applies its own corner mask.
        d.rectangle([0, 0, s - 1, s - 1], fill=INDIGO)
    # Checkmark matching icon.svg: M140 268 L224 352 L372 184 (512 viewBox).
    pts = [(140 * s / 512, 268 * s / 512), (224 * s / 512, 352 * s / 512),
           (372 * s / 512, 184 * s / 512)]
    d.line(pts, fill=WHITE, width=int(52 * s / 512), joint="curve")
    r = 26 * s / 512
    for x, y in (pts[0], pts[2]):
        d.ellipse([x - r, y - r, x + r, y + r], fill=WHITE)
    return img.resize((size, size), Image.LANCZOS)


def main() -> None:
    ICONS_DIR.mkdir(parents=True, exist_ok=True)
    draw_icon(192, rounded=True).save(ICONS_DIR / "icon-192.png")
    draw_icon(512, rounded=True).save(ICONS_DIR / "icon-512.png")
    draw_icon(180, rounded=False).convert("RGB").save(ICONS_DIR / "apple-touch-icon.png")
    print("Wrote icon-192.png, icon-512.png, apple-touch-icon.png")


if __name__ == "__main__":
    main()
