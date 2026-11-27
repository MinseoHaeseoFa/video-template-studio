#!/usr/bin/env python3
"""rasooliarts 릴스 허브 카드 표지(600×750) 생성.

원본: browser/rasooliarts-reels-2026-11-28-005421.png (1920×993, 2026-11-28 직접 접속 캡처)
위에서부터 ① 프로필(아바타·이름·게시물/팔로워/팔로우·소개·바이오 링크·하이라이트)
② 릴스 3컷(영상 + CapCut 타임라인) ③ 릴스 5컷 한 줄 순으로 캡처를 잘라 4:5로 쌓는다.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent           # downloads/video-template-studio
SRC = ROOT.parent.parent / "browser" / "rasooliarts-reels-2026-11-28-005421.png"
OUT = ROOT / "assets" / "thumbs" / "rasooliarts-reels.jpg"

W, H = 600, 750
GAP = 10
BG = (16, 14, 11)          # 카드 썸네일 배경(#100e0b)과 같은 색

src = Image.open(SRC).convert("RGB")

# (left, top, right, bottom) — 캡처 좌표
PROFILE = (590, 25, 1305, 382)      # 아바타·이름·통계·소개·바이오 링크·버튼·하이라이트
CELLS = (822, 500, 1660, 960)       # 릴스 3~5 (영상 + CapCut 타임라인 + 조회수)
LINEUP = (245, 500, 1660, 724)      # 릴스 5컷 한 줄


def band(box, width, height):
    crop = src.crop(box)
    # 비율 유지 리사이즈 후 목표 크기로 가운데 크롭
    scale = max(width / crop.width, height / crop.height)
    resized = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    left = (resized.width - width) // 2
    return resized.crop((left, 0, left + width, height))


blocks = [
    band(PROFILE, W, 300),
    band(CELLS, W, 329),
    band(LINEUP, W, 95),
]
total = sum(b.height for b in blocks) + GAP * (len(blocks) - 1)

# 배경: 같은 캡처를 흐리게 깔아 남는 여백을 채운다
backdrop = src.resize((W, round(src.height * W / src.width)), Image.LANCZOS)
if backdrop.height < H:
    backdrop = backdrop.resize((W, H), Image.LANCZOS)
backdrop = backdrop.crop((0, 0, W, H)).filter(ImageFilter.GaussianBlur(26))
canvas = ImageEnhance.Brightness(backdrop).enhance(0.38)

y = max(0, (H - total) // 2)
for img in blocks:
    canvas.paste(img, (0, y))
    y += img.height + GAP

canvas.save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
print("saved", OUT, canvas.size, "blocks", [b.height for b in blocks], "total", total)
