"""Build realistic matching street signs using the complete case cover art.

FACES also defines the transparent link targets in Hero.module.css.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1] / "public"
OUT = ROOT / "illustrations" / "hero-boulevard"
SOURCE = OUT / "source"
PROJECTS = [
    (ROOT / "cases" / "Roo's Ruckus" / "Cover.png", "Outback slot game concept", "SLOT GAMES"),
    (ROOT / "cases" / "dispatch-center" / "Cover.webp", "Real-time dispatch operations", "B2B ENTERPRISE"),
    (OUT / "meridian-cover.webp", "AI-assisted HR workflow", "AI ENGINEERING"),
]
FACES = {
    "desktop": [(115, 468, 545, 668), (621, 468, 1051, 668), (1127, 468, 1557, 668)],
    "mobile": [(165, 450, 957, 620), (165, 665, 957, 835), (165, 880, 957, 1050)],
}
FONT = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
SMALL_FONT = "/System/Library/Fonts/Supplemental/Arial.ttf"


def mounting(scene, faces, mobile):
    """Narrow shaded metal supports, behind the signs."""
    layer = Image.new("RGBA", scene.size)
    draw = ImageDraw.Draw(layer)
    if mobile:
        # These signs span the two building fronts; avoid freestanding poles.
        for left, top, right, bottom in faces:
            for y in (top + 35, bottom - 35):
                draw.line((130, y, left + 4, y), fill=(42, 38, 48, 230), width=5)
                draw.line((right - 4, y, 992, y), fill=(42, 38, 48, 230), width=5)
        runs = []
    else:
        runs = [(x, bottom - 3, 818) for left, _, right, bottom in faces
                for x in (left + 65, right - 65)]
    for x, top, bottom in runs:
        draw.line((x + 5, top, x + 9, bottom), fill=(5, 5, 14, 80), width=12)
        draw.line((x, top, x, bottom), fill=(51, 48, 57, 255), width=7)
        draw.line((x - 2, top, x - 2, bottom), fill=(155, 137, 127, 170), width=2)
        draw.line((x + 3, top, x + 3, bottom), fill=(8, 9, 18, 210), width=2)
    scene.alpha_composite(layer)


def fitted_cover(path, size):
    """Show every edge of the case cover, with a softened fill behind it."""
    original = Image.open(path).convert("RGB")
    background = ImageOps.fit(original, size, method=Image.Resampling.LANCZOS)
    background = background.filter(ImageFilter.GaussianBlur(17))
    background = Image.blend(background, Image.new("RGB", size, (13, 16, 28)), 0.22)
    cover = ImageOps.contain(original, size, method=Image.Resampling.LANCZOS)
    background.paste(cover, ((size[0] - cover.width) // 2, (size[1] - cover.height) // 2))
    return background


def wrap_words(words, font, max_width):
    lines = []
    current = ""
    for word in words.split():
        candidate = f"{current} {word}".strip()
        if current and font.getlength(candidate) > max_width:
            lines.append(current)
            current = word
        else:
            current = candidate
    if current:
        lines.append(current)
    return lines


def sign(scene, face, art, description, category, mobile):
    left, top, right, bottom = face
    width, height = right - left, bottom - top
    border = 6
    shadow = Image.new("RGBA", scene.size)
    sd = ImageDraw.Draw(shadow)
    sd.rounded_rectangle((left - 6, top - 4, right + 12, bottom + 12),
                         radius=9, fill=(2, 2, 10, 190))
    scene.alpha_composite(shadow.filter(ImageFilter.GaussianBlur(12)))

    board = Image.new("RGBA", (width, height), (16, 18, 29, 255))
    draw = ImageDraw.Draw(board)
    art_width = int((width - 2 * border) * (0.33 if mobile else 0.60))
    cover = fitted_cover(art, (art_width, height - 2 * border))
    board.paste(cover, (border, border))
    divider_x = border + art_width
    draw.line((divider_x, border, divider_x, height - border),
              fill=(100, 104, 111), width=2)

    text_x = divider_x + (24 if mobile else 14)
    category_font = ImageFont.truetype(SMALL_FONT, 22 if mobile else 14)
    body_font = ImageFont.truetype(FONT, 37 if mobile else 22)
    draw.rounded_rectangle((text_x, 28 if mobile else 24,
                            text_x + (5 if mobile else 4), 52 if mobile else 42),
                           radius=2, fill=(255, 173, 135))
    draw.text((text_x + (16 if mobile else 11), 29 if mobile else 23),
              category, font=category_font, fill=(191, 205, 220, 255))
    max_text_width = width - text_x - (22 if mobile else 12)
    line_y = 70 if mobile else 70
    line_height = 42 if mobile else 26
    for line in wrap_words(description, body_font, max_text_width):
        draw.text((text_x, line_y), line, font=body_font, fill=(251, 251, 247))
        line_y += line_height

    draw.rounded_rectangle((0, 0, width - 1, height - 1), radius=7,
                           outline=(93, 94, 102), width=5)
    draw.line((7, 6, width - 8, 6), fill=(209, 198, 185), width=2)
    draw.line((7, height - 7, width - 8, height - 7), fill=(5, 8, 17), width=2)
    scene.alpha_composite(board, (left, top))


for viewport in ("desktop", "mobile"):
    for theme in ("day", "night"):
        scene = Image.open(SOURCE / f"v2-{viewport}-{theme}.webp").convert("RGBA")
        faces = FACES[viewport]
        mounting(scene, faces, viewport == "mobile")
        for face, (art, description, category) in zip(faces, PROJECTS):
            sign(scene, face, art, description, category, viewport == "mobile")
        target = OUT / f"billboard-v2-{viewport}-{theme}.webp"
        scene.convert("RGB").save(target, "WEBP", quality=86, method=6)
        print(target.relative_to(ROOT), target.stat().st_size)
