#!/usr/bin/env python3
"""rasooliarts 릴스 허브 카드 표지(600×750) 생성.

원본: browser/rasooliarts-reels-2026-11-28-005421.png (1920×993, 2026-11-28 직접 접속 캡처)
위에서부터 ① 상단 여백(카드 배지가 프로필을 가리지 않도록) ② 프로필(아바타·이름·게시물/팔로워/팔로우·
소개·바이오 링크·하이라이트) ③ 릴스 3컷(영상 + CapCut 타임라인) ④ 릴스 5컷 한 줄 순으로 쌓는다.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent           # downloads/video-template-studio
SRC = ROOT.parent.parent / "browser" / "rasooliarts-reels-2026-11-28-005421.png"
OUT = ROOT / "assets" / "thumbs" / "rasooliarts-reels.jpg"

W, H = 600, 750
TOP_PAD = 50       # 카드 좌상단 CapCut·허브 배지가 앉는 자리
GAP = 10

src = Image.open(SRC).convert("RGB")

# (crop box, target height) — 캡처 좌표
PLAN = [
    ((590, 25, 1305, 382), 296),    # 프로필
    ((822, 500, 1600, 960), 329),   # 릴스 3~5 (영상 + CapCut 타임라인 + 조회수) — 오른쪽 메시지 버튼은 잘라냄
    ((245, 500, 1600, 634), 55),    # 릴스 5컷 한 줄
]


def band(box, height):
    crop = src.crop(box)
    scale = max(W / crop.width, height / crop.height)
    resized = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    left = (resized.width - W) // 2
    return resized.crop((left, 0, left + W, height))


blocks = [band(box, h) for box, h in PLAN]
total = TOP_PAD + sum(b.height for b in blocks) + GAP * (len(blocks) - 1)
assert total <= H, total

# 배경: 같은 캡처를 흐리게 깔아 남는 여백을 채운다
backdrop = src.resize((W, round(src.height * W / src.width)), Image.LANCZOS)
if backdrop.height < H:
    backdrop = backdrop.resize((W, H), Image.LANCZOS)
backdrop = backdrop.crop((0, 0, W, H)).filter(ImageFilter.GaussianBlur(26))
canvas = ImageEnhance.Brightness(backdrop).enhance(0.38)

y = TOP_PAD + max(0, (H - total) // 2)
for img in blocks:
    canvas.paste(img, (0, y))
    y += img.height + GAP

canvas.save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
print("saved", OUT, canvas.size, "blocks", [b.height for b in blocks], "total", total)
