#!/usr/bin/env python3
"""Generate og.png (1200x630) for Scam School using Pillow and DejaVu fonts."""
from PIL import Image, ImageDraw, ImageFont
import math
import random

W, H = 1200, 630
INK = (23, 42, 50, 255)
INK_SOFT = (62, 77, 80, 255)
PAPER = (242, 236, 223, 255)
SHEET = (251, 247, 237, 255)
RED = (163, 38, 31, 255)
RED_DEEP = (124, 23, 18, 255)
GREEN = (36, 92, 69, 255)
GOLD = (192, 138, 46, 255)
GOLD_PALE = (231, 196, 106, 255)
CREAM = (246, 241, 229, 255)
RULE = (169, 158, 138, 255)

FONT_DIR = "/usr/share/fonts/truetype/dejavu/"
SERIF = FONT_DIR + "DejaVuSerif-Bold.ttf"
SANS = FONT_DIR + "DejaVuSans.ttf"
SANS_BOLD = FONT_DIR + "DejaVuSans-Bold.ttf"
MONO = FONT_DIR + "DejaVuSansMono.ttf"
MONO_BOLD = FONT_DIR + "DejaVuSansMono-Bold.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def text_w(draw, text, f):
    box = draw.textbbox((0, 0), text, font=f)
    return box[2] - box[0], box[3] - box[1]


def stamp(size, label, color, font_size=54, pad_x=22, pad_y=12, border=4, bg=(251, 247, 237, 238)):
    """A rotated rubber-stamp layer."""
    w, h = size
    layer = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rectangle((6, 6, w - 7, h - 7), fill=bg, outline=color, width=border)
    d.rectangle((14, 14, w - 15, h - 15), outline=color, width=1)
    f = font(MONO_BOLD, font_size)
    tw, th = text_w(d, label, f)
    d.text(((w - tw) / 2, (h - th) / 2 - 2), label, font=f, fill=color)
    return layer


# Base paper with a restrained fibre texture.
img = Image.new("RGBA", (W, H), PAPER)
texture = Image.new("RGBA", (W, H), (0, 0, 0, 0))
td = ImageDraw.Draw(texture)
rng = random.Random(1586)
for _ in range(4200):
    x = rng.randrange(W)
    y = rng.randrange(H)
    a = rng.randrange(5, 15)
    td.point((x, y), fill=(74, 62, 42, a))
for _ in range(220):
    x = rng.randrange(W)
    y = rng.randrange(H)
    ln = rng.randrange(2, 9)
    td.line((x, y, x + ln, y), fill=(74, 62, 42, rng.randrange(4, 10)))
img = Image.alpha_composite(img, texture)
draw = ImageDraw.Draw(img)

# Frame and red file-margin stripe.
draw.rectangle((26, 26, W - 27, H - 27), outline=INK, width=2)
draw.rectangle((26, 26, 34, H - 27), fill=RED)
draw.line((34, 546, W - 27, 546), fill=INK, width=2)
draw.line((34, 553, W - 27, 553), fill=RULE, width=1)

mono_meta = font(MONO, 18)
mono_small = font(MONO, 15)
mono_bold = font(MONO_BOLD, 20)
sans = font(SANS, 23)
sans_bold = font(SANS_BOLD, 23)
serif_sub = font(SERIF, 46)
title = font(SERIF, 124)
card_text = font(SANS, 17)
card_mono = font(MONO, 12)

# Header line.
draw.rectangle((64, 64, 76, 76), fill=RED)
draw.text((86, 59), "POIDH FIELD TEST No. 1586", font=mono_meta, fill=INK)
right = "10 SIMULATED CASES  ·  NO REAL LINKS"
rw, _ = text_w(draw, right, mono_meta)
draw.text((W - 64 - rw, 59), right, font=mono_meta, fill=INK_SOFT)

# Big wordmark.
draw.text((60, 83), "SCAM", font=title, fill=INK)
draw.text((60, 194), "SCHOOL", font=title, fill=RED)

# Subhead and supporting copy.
draw.text((64, 326), "Can you spot the scam?", font=serif_sub, fill=INK)
draw.text((64, 392), "A free 10-case field test in modern fraud.", font=sans, fill=INK_SOFT)
draw.text((64, 426), "Read the message. Make the call. Learn the tell.", font=sans, fill=INK_SOFT)

# Small proof-point row with stamps.
proof_y = 482
draw.line((64, proof_y, 672, proof_y), fill=RULE, width=1)
proofs = ["NO TIMER", "AI VOICE CLONING", "NO TRACKING"]
px = 64
for p in proofs:
    pw, _ = text_w(draw, p, mono_small)
    draw.rectangle((px, proof_y + 18, px + 8, proof_y + 26), fill=RED)
    draw.text((px + 14, proof_y + 12), p, font=mono_small, fill=INK_SOFT)
    px += pw + 44


# ---------------------------------------------------------------------------
# A tilted evidence card on the right.
# ---------------------------------------------------------------------------
CL_W, CL_H = 440, 470
card = Image.new("RGBA", (CL_W, CL_H), (0, 0, 0, 0))
cd = ImageDraw.Draw(card)
# Hard offset shadow.
cd.rectangle((50, 50, 398, 428), fill=(23, 42, 50, 38))
# Sheet.
cd.rectangle((36, 36, 384, 414), fill=SHEET, outline=INK, width=3)
# File tab.
cd.rectangle((56, 55, 168, 86), fill=INK)
cd.text((67, 63), "CASE 07", font=font(MONO_BOLD, 15), fill=CREAM)
# Channel label and simulated badge.
cd.text((56, 100), "MARKETPLACE MESSAGE", font=font(MONO, 12), fill=INK_SOFT)
cd.rectangle((234, 94, 366, 116), outline=RULE, width=1, fill=(242, 236, 223, 255))
cd.text((242, 99), "SIMULATED MESSAGE", font=font(MONO_BOLD, 10), fill=INK_SOFT)
# Divider.
cd.line((56, 128, 364, 128), fill=RULE, width=1)

# A faux buyer message.
cd.text((56, 144), "Payment of $300 is on hold.", font=font(SANS_BOLD, 20), fill=INK)
cd.rectangle((56, 180, 288, 202), fill=(226, 183, 86, 130))
cd.text((56, 177), "Send $120 in gift cards", font=font(SANS_BOLD, 20), fill=INK)
cd.text((56, 207), "to release it.", font=font(SANS_BOLD, 20), fill=INK)
cd.rectangle((56, 244, 364, 306), outline=RULE, width=1, fill=(247, 241, 228, 255))
cd.text((67, 254), "The fee is fully refundable.", font=font(SANS, 15), fill=INK_SOFT)
cd.text((67, 279), "From: notice@payment-notice.example", font=font(MONO, 11), fill=INK_SOFT)
# A dashed under-rule.
for x in range(56, 365, 10):
    cd.line((x, 323, x + 5, 323), fill=RULE, width=1)
cd.text((56, 336), "Listing: Touring bicycle · $180", font=font(SANS, 14), fill=INK_SOFT)
cd.text((56, 358), "Buyer: K. Doyle · out of town", font=font(SANS, 14), fill=INK_SOFT)
# Stamp on the card, kept inside its own sheet.
cs = stamp((170, 62), "SCAM", RED, font_size=32, pad_x=12, pad_y=6, border=3)
cs = cs.rotate(-10, resample=Image.BICUBIC, expand=True)
card.alpha_composite(cs, (188, 330))

card = card.rotate(-4.2, resample=Image.BICUBIC, expand=True)
# Fit the card neatly above the bottom line.
if card.height > 442:
    scale = 442.0 / card.height
    card = card.resize((int(card.width * scale), int(card.height * scale)), Image.LANCZOS)
img.alpha_composite(card, (742, 88))

# A short red rule connecting the copy to the evidence card.
draw = ImageDraw.Draw(img)
draw.line((680, 92, 738, 92), fill=RED, width=3)
draw.ellipse((674, 88, 682, 96), fill=RED)

# Footer line: bounty reference and URL.
draw.rectangle((64, 576, 76, 588), fill=RED)
draw.text((86, 571), "BUILT FOR POIDH BOUNTY #1586", font=font(MONO_BOLD, 18), fill=RED_DEEP)
url_font = font(MONO_BOLD, 18)
url = "poidh.xyz/base/bounty/1586"
uw, _ = text_w(draw, url, url_font)
draw.text((W - 64 - uw, 571), url, font=url_font, fill=INK)

img.convert("RGB").save("og.png", optimize=True)
print("wrote og.png", Image.open("og.png").size)
