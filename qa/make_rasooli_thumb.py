#!/usr/bin/env python3
"""rasooliarts 릴스 허브 카드 표지(600×750) 생성.

원본: browser/rasooliarts-reels-2026-11-28-005421.png (1920×993, 2026-11-28 직접 접속 캡처)

카드 좌상단에 CapCut·허브 배지가 얹히므로, 배지가 앉는 위쪽 띠에는 릴스 화면을 깔고
그 아래에 프로필(아바타·이름·게시물/팔로워/팔로우·소개·바이오 링크·하이라이트)을,
맨 아래에 릴스 5컷 타임라인 한 줄을 둔다. 모바일 카드(폭 165px)에서도 배지가 이름을 가리지 않는다.
"""
from pathlib import Path
from PIL import Image, ImageEnhance, ImageFilter

ROOT = Path(__file__).resolve().parent.parent           # downloads/video-template-studio
SRC = ROOT.parent.parent / "browser" / "rasooliarts-reels-2026-11-28-005421.png"
OUT = ROOT / "assets" / "thumbs" / "rasooliarts-reels.jpg"

W, H = 600, 750
GAP = 12

src = Image.open(SRC).convert("RGB")
# 캐처에 같이 찍힌 마우스 커서(흰 배경 위 작은 화살표, x≈709~727 · y≈276~300)를 지운다. 내용 변경이 아니라 촬영 흔적 제거.
src.paste((255, 255, 255), (704, 272, 732, 304))

# (crop box, target height) — 캡처 좌표. 오른쪽 메시지 버튼(x≈1618~)은 잘라낸다.
PLAN = [
    ((1100, 500, 1600, 696), 210),   # 위 띠: 릴스 4·5번 화면(배지가 앉는 자리)
    ((590, 25, 1305, 382), 300),     # 프로필
    ((245, 500, 1600, 960), 195),    # 릴스 5컷 타임라인 한 줄
]


def band(box, height):
    crop = src.crop(box)
    scale = max(W / crop.width, height / crop.height)
    resized = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    left = (resized.width - W) // 2
    top = (resized.height - height) // 2
    return resized.crop((left, top, left + W, top + height))


blocks = [band(box, h) for box, h in PLAN]
total = sum(b.height for b in blocks) + GAP * (len(blocks) - 1)
assert total <= H, total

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
