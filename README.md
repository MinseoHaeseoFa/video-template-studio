# Video Template Studio · 영상 편집 템플릿 스튜디오

인스타 릴스와 CapCut에서 **직접 열어 확인한** 영상 편집 템플릿 59건과 **허브 카드 2건**(CapCut 공식 템플릿 탐색기 · rasooliarts 릴스 허브), 모두 61건을 화면 비율(세로 9:16 · 가로 16:9)·용도·필요한 클립 수로 골라 보고,
촬영 팁과 DM 키워드까지 한 화면에서 확인하는 개인용 영상 편집 템플릿 카탈로그입니다.
59건 중 39건은 **@justcreate_1**(`lnk.bio/justcreate`), 16건은 **@srm.template**의 CapCut 템플릿, 1건은 같은 크리에이터의 릴스, 나머지 3건은 다른 크리에이터의 CapCut 템플릿입니다.
맨 앞 두 카드는 템플릿 한 건이 아니라 사이트·채널을 가리키는 **허브 카드**입니다 — 1번 CapCut이 운영하는 공식 템플릿 사이트, 2번 CapCut 튜토리얼만 올리는 **@rasooliarts**의 인스타그램 릴스 허브. 어떤 정렬·필터·검색·초기화에서도 1·2번 자리를 지킵니다.

라이브: <https://video-template-studio-six.vercel.app/> · 쿠사리 빌리지 `창작 골목` 입주 사이트
내가 발견한 템플릿은 폼으로 추가해 이 브라우저에 쌓아 둘 수 있고, JSON으로 PC↔휴대폰 사이를 옮길 수 있습니다.

`index.html`을 브라우저로 열면 바로 동작합니다. 빌드·서버·계정이 필요 없는 정적 웹앱입니다.

---

## 1. 실행

| 방법 | 설명 |
| --- | --- |
| 파일 열기 | `index.html` 더블클릭 (크롬·엣지·사파리 모두 동작) |
| 로컬 서버 | `python3 -m http.server 8000` → `http://localhost:8000/` |
| 배포 | 저장소 루트를 그대로 Vercel·GitHub Pages·Cloudflare Pages에 올리면 됩니다 (정적 사이트) |

`localStorage`를 쓰므로 파일로 열든 서버로 열든 동작은 같습니다. 다만 **열었던 주소(경로)마다 저장소가 따로** 생기므로,
파일 경로를 바꾸면 이전에 담아 둔 목록이 보이지 않습니다. 그럴 때는 **JSON 내보내기 → 가져오기**로 옮기세요.

---

## 2. 화면 구성

1. **히어로** — 수록 건수·크리에이터 수·툴 수 요약, 키워드 검색, 필름 스트립(실제 표지 4컷)
2. **카탈로그** — 필터 박스 상단에 **저장함만 보기** 토글·**필터 초기화** 버튼, 그 아래 용도/분위기 탭, **화면 비율(세로 9:16 · 가로 16:9 · 정방형 1:1)**, 클립 수 칩
   - 카드마다 실제 표지 이미지, 편집 툴 배지, **화면 비율 배지**, 필요 클립 수(또는 **미기재**), 길이, 용도 태그, 게시일
   - 필터·정렬·검색을 바꾸면 목록 상단으로 스크롤이 돌아갑니다
3. **내 템플릿** — 추가 / 수정 / 삭제(2단계 확인), JSON 내보내기 / 가져오기
4. **수록 기준** — 이 카탈로그가 지키는 규칙 4가지

다크/라이트는 우측 상단 해·달 버튼으로 전환하며 선택이 저장됩니다(첫 방문 시 기기 설정을 따름).

### 상세 모달

표지 · 제목 · 크리에이터 · 필요 클립 · 길이 · 비율 · 게시일 · 확인일 · 반응 수와 함께,

* 템플릿 특징 요약
* 추천 촬영·편집 팁(김비서 제안)
* **DM 요청 키워드 복사** (예: `TEMPLATE`)
* **원문(인스타 릴스) 열기**, **CapCut 템플릿 링크 열기**(있을 때만)
* **저장함 담기 / 수정(수록본은 오버라이드로 저장)**

---

## 3. 수록 61건 (2026-11-27 · 28 직접 확인)

### 3-1. 맨 앞 — 허브 카드 2건 (2026-11-28 확인)

| # | 카드 | 원문 | 확인 |
| --- | --- | --- | --- |
| 1 | **CapCut 공식 템플릿 탐색기** (@CapCut) | <https://www.capcut.com/template-explorer?enter_from=page_header&from_page=work_space> | 2026-11-28 |
| 2 | **rasooliarts** (@rasooliarts · Hussain Rasooli) | <https://www.instagram.com/rasooliarts/reels/> | 2026-11-28 |

* 두 카드 모두 템플릿 한 건이 아니라 **사이트·채널을 가리키는 허브 카드**입니다. 용도·화면 비율·클립 수 필터에 끼어들지 않도록 `purposes: []`, `clipCount: null`, `durationSec: null`, `aspect: null`로 두고, `pinned: true` + `pinOrder`(1·2)로 목록 맨 앞 두 자리에 고정했습니다. 필터를 걸면 허브 카드는 목록에서 빠지고(템플릿만 남음), 필터를 풀면 다시 1·2번으로 돌아옵니다.
* 원문 주소는 로그인하지 않은 브라우저에서 열면 CapCut 첫 화면(`/ko-kr/`)으로 넘어갑니다(2026-11-28 확인). 그래서 카드 표지는 같은 날 CapCut **공식 템플릿 페이지**(`https://www.capcut.com/ko-kr/template`)를 열어 캡처했습니다. 상세 모달에도 이 사실을 적어 두었습니다.
* **rasooliarts**는 인스타그램 `@rasooliarts`(Hussain Rasooli · 인증 배지)의 **릴스 탭**입니다. 대표님 요청 주소 `https://www.instagram.com/rasooliarts/reels/` 그대로 열리고, 원문 바로가기 버튼 문구도 `rasooliarts 릴스 열기`입니다. 소개는 `Capcut Tutorial`, 확인 당시 규모는 팔로워 26.2만 · 게시물 402였습니다. 표지는 2026-11-28에 이 페이지를 직접 열어 캡처한 화면을 4:5(600×750)로 가공한 것입니다 — 위 띠는 릴스 화면(카드 좌상단 CapCut·허브 배지가 앉는 자리), 가운데는 프로필(아바타·이름·게시물/팔로워/팔로우·소개·바이오 링크·하이라이트), 아래는 릴스 5컷 타임라인(가공 스크립트 `qa/make_rasooli_thumb.py`).
* 카드 표기 — 1번: 배지 `CapCut` + `공식`, 표시 `템플릿 허브` · `로그인 후 열림`, 태그 `공식 사이트`, 푸터 `capcut.com`. 2번: 배지 `CapCut` + `허브`, 표시 `릴스 허브` · `CapCut 튜토리얼`, 태그 `인스타 릴스` · `튜토리얼`, 푸터 `instagram.com`.


표의 값은 원문 페이지에서 확인한 값입니다. 확인할 수 없는 값은 비워 두고 화면에서 **미기재**로 표시합니다.
길이는 릴스 플레이어에서 측정한 재생 길이(초)이며, CapCut 항목(2~4번)은 템플릿 페이지에 표시된 클립 수·길이를 그대로 옮겼습니다.

| # | 템플릿 | 크리에이터 | 툴 | 클립 | 길이 | 게시일 | 출처 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | MINI VLOG | @srm.template | CapCut | 17 | 20.8초 | 2026-11-25 | [릴스](https://www.instagram.com/reel/DgKpYC2BLPX/) |
| 2 | 2 Pics | @Po | CapCut | 2 | 20초 | 미기재 | [CapCut](https://www.capcut.com/ko-kr/template-detail/fyp-foryou-transisi-protrend-popo-hrtz/7414762620689108242) |
| 3 | Good slowmo | @AS Templates _AR_ | CapCut | 1 | 18초 | 미기재 | [CapCut](https://www.capcut.com/ko-kr/template-detail/aestheticvideos-foryou-fyp-viraltiktok-trending/7563625123031371061) |
| 4 | Snow tuyết rơi | @An Way | CapCut | 1 | 25초 | 미기재 | [CapCut](https://www.capcut.com/ko-kr/template-detail/snow-tuyetroi-topcreator-procreator-eoy24/7437071865727814973) |

* 1번(MINI VLOG)의 DM 키워드는 `TEMPLATE`입니다(원문 안내 문구 그대로).
* 2~4번은 CapCut 템플릿 페이지가 원문이므로 **CapCut 템플릿 링크 열기** 버튼이 그 주소로 연결됩니다.
* 이 표에서 빠진 HAPPY BIRTHDAY BABY · CINEMA VLOG · DAILY VLOG · 2026 RECAP · BIRTHDAY CINEMATIC · THANK YOU 2026 · WEDDING TEASER 7건(인스타 릴스 9:16)은 아래 3-3의 같은 이름 CapCut 항목과 이름이 겹쳐 2026-11-27 밤에 목록에서 덜어 냈습니다. 원문 링크는 각 CapCut 항목의 `sourceUrl`과 같습니다.
* 반응 수(좋아요·댓글 / CapCut 사용 수)는 확인 시점 값이며 상세 모달에만 표시합니다.

### 3-2. @justcreate_1 — 세로 13건(P) + 가로 26건(L) = 39건

`https://lnk.bio/justcreate`에 공개된 링크를 따라 각 CapCut 템플릿 페이지에 들어가,
페이지의 구조화 데이터(`templateDetail`)에서 제목·클립 수·길이·화면 비율·사용 수를 직접 읽었습니다.
제목은 크리에이터가 lnk.bio에 적은 표기(1P~26L)를 그대로 쓰고, CapCut 페이지 표기가 다르면 상세 화면에 함께 적었습니다.

* **21L**은 lnk.bio 목록에 LANDSCAPE로 올라와 있지만 CapCut 페이지의 실제 화면 비율이 **1:1**입니다. 화면에는 실제 값(정방형 1:1)으로 넣고 상세에 그 사실을 적었습니다.
* 8P(9:16) · 17L(16:9) · 21L(1:1)은 같은 디자인(‘remember 2026’, 55컷 · 28.8초)을 비율만 바꿔 올린 별도 템플릿입니다. 13P·24L도 같은 디자인(39컷 · 32.3초)의 세로/가로판입니다.

| # | 템플릿 (크리에이터 표기) | 클립 | 길이 | 비율 | CapCut 사용 | 링크 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 1P · Live Your Life | 48 | 25.5초 | 9:16 | 76,574 | [CapCut](https://www.capcut.com/template-detail/live-your-life/7681912857948196117) |
| 2 | 2P · CINEMATIC VLOG | 15 | 20.2초 | 9:16 | 1,757 | [CapCut](https://www.capcut.com/template-detail/cinematic/7687247875251686676) |
| 3 | 3P · CINEMATIC VLOG | 15 | 14.3초 | 9:16 | 2,262 | [CapCut](https://www.capcut.com/template-detail/cinematic-vlogs/7691698195751013653) |
| 4 | 4P · DON’T BE DUMB | 17 | 19.3초 | 9:16 | 2,941 | [CapCut](https://www.capcut.com/template-detail/Cinematic/7690231014047927572) |
| 5 | 5P · CINEMATIC TRAVEL | 56 | 13.5초 | 9:16 | 1,682 | [CapCut](https://www.capcut.com/template-detail/cinematic-travel/7690934400439143701) |
| 6 | 6P · DAILY VLOGS | 27 | 19.3초 | 9:16 | 36,664 | [CapCut](https://www.capcut.com/template-detail/daily-vlogs/7659423371842571541) |
| 7 | 7P · MOMENTS OF 2026 | 43 | 23.4초 | 9:16 | 175 | [CapCut](https://www.capcut.com/template-detail/moments-of-2026/7698741099472440596) |
| 8 | 8P · REMEMBER 2026 | 55 | 28.8초 | 9:16 | 732 | [CapCut](https://www.capcut.com/template-detail/remember-2026/7708422831066877191) |
| 9 | 9P · CINEMATIC VLOG | 26 | 18.6초 | 9:16 | 230 | [CapCut](https://www.capcut.com/template-detail/daily-vlo/7708733956962782472) |
| 10 | 10P · 2026 MOMENTS | 37 | 17.6초 | 9:16 | 608 | [CapCut](https://www.capcut.com/template-detail/2026-Recap/7708351024825781512) |
| 11 | 11P · 2026 RECAP | 45 | 36.4초 | 9:16 | 2,497 | [CapCut](https://www.capcut.com/template-detail/the-end-2026/7710218135261023496) |
| 12 | 12P · 2026 TRAVEL RECAP | 34 | 22.8초 | 9:16 | 58 | [CapCut](https://www.capcut.com/template-detail/2026-recap/7709815610972196104) |
| 13 | 13P · TRAINING SEASON X 2026 | 39 | 32.3초 | 9:16 | 39 | [CapCut](https://www.capcut.com/template-detail/2026-x-Training-S/7712094361672060178) |
| 14 | 1L · Training Season | 11 | 28.6초 | 16:9 | 460 | [CapCut](https://www.capcut.com/template-detail/training-season/7679773639637470484) |
| 15 | 2L · A DAY OUT | 25 | 17.4초 | 16:9 | 3,181 | [CapCut](https://www.capcut.com/template-detail/a-day-out/7682383458009926932) |
| 16 | 3L · CINEMATIC VLOG | 44 | 23.6초 | 16:9 | 2,255 | [CapCut](https://www.capcut.com/template-detail/cinematic-vlog/7682763437209947412) |
| 17 | 4L · Sawadika x We on Go | 22 | 35초 | 16:9 | 987 | [CapCut](https://www.capcut.com/template-detail/sawadika-x-we-on-go/7686098914008648980) |
| 18 | 5L · CINEMATIC TRAVEL | 57 | 13.5초 | 16:9 | 9,668 | [CapCut](https://www.capcut.com/template-detail/cinematic-travel/7690596631296642310) |
| 19 | 6L · CINEMATIC | 21 | 27.3초 | 16:9 | 980 | [CapCut](https://www.capcut.com/template-detail/cinematic/7687955852153621780) |
| 20 | 7L · DON’T BE DUMB | 17 | 19.3초 | 16:9 | 1,237 | [CapCut](https://www.capcut.com/template-detail/Cinematic/7689810550443773205) |
| 21 | 8L · A DAY OUT | 19 | 21.6초 | 16:9 | 1,481 | [CapCut](https://www.capcut.com/template-detail/A-Day-Out/7686535307214294292) |
| 22 | 9L · VIVA LA VIDA | 29 | 23.3초 | 16:9 | 1,987 | [CapCut](https://www.capcut.com/template-detail/viva-la-vida/7677650582634630421) |
| 23 | 10L · WELCOME TO LOCATION | 24 | 35.9초 | 16:9 | 757 | [CapCut](https://www.capcut.com/template-detail/Cinematic-Vlo/7683531494198955284) |
| 24 | 11L · Cinematic | 29 | 42.7초 | 16:9 | 2,671 | [CapCut](https://www.capcut.com/template-detail/cinema-vlo/7671979500380491028) |
| 25 | 12L · EVERY MOMENT | 47 | 93.6초 | 16:9 | 14,240 | [CapCut](https://www.capcut.com/template-detail/every-moment-recap/7640540600768417044) |
| 26 | 13L · CINEMATIC VLOG | 15 | 12.6초 | 16:9 | 1,193 | [CapCut](https://www.capcut.com/template-detail/cinematic-vlog/7598261438435822853) |
| 27 | 14L · COMING SOON | 8 | 23초 | 16:9 | 1,667 | [CapCut](https://www.capcut.com/template-detail/Coming-soon/7612627585247235381) |
| 28 | 15L · LIVE YOUR LIFE | 44 | 12.9초 | 16:9 | 307 | [CapCut](https://www.capcut.com/template-detail/Live-your-life/7629328629012434197) |
| 29 | 16L · SHORT CINEMA | 12 | 25.8초 | 16:9 | 60,067 | [CapCut](https://www.capcut.com/template-detail/short-cinema/7663458132630228244) |
| 30 | 17L · REMEMBER 2026 | 55 | 28.8초 | 16:9 | 23,205 | [CapCut](https://www.capcut.com/template-detail/remember-2026/7698345196467146004) |
| 31 | 18L · CINEMATIC LA | 16 | 30.3초 | 16:9 | 122 | [CapCut](https://www.capcut.com/template-detail/cinematic/7702027742707060020) |
| 32 | 19L · the end 2026 | 57 | 31.4초 | 16:9 | 1,484 | [CapCut](https://www.capcut.com/template-detail/the-end-2026/7695035076773498133) |
| 33 | 20L · 2026 RECAP | 78 | 36.4초 | 16:9 | 436 | [CapCut](https://www.capcut.com/template-detail/2026-recap/7708664023604120850) |
| 34 | 21L · REMEMBER 2026 | 55 | 28.8초 | 1:1 | 667 | [CapCut](https://www.capcut.com/template-detail/remember-2026/7705021327484128533) |
| 35 | 22L · 2026 MOMENTS | 50 | 18.4초 | 16:9 | 275 | [CapCut](https://www.capcut.com/template-detail/2026moments/7710855562572877074) |
| 36 | 23L · 2026 MOMENTS | 32 | 31.4초 | 16:9 | 148 | [CapCut](https://www.capcut.com/template-detail/2026-moments/7710642470580866322) |
| 37 | 24L · 2026 x Training season | 39 | 32.3초 | 16:9 | 1,053 | [CapCut](https://www.capcut.com/template-detail/2026-x-season/7711678965575879943) |
| 38 | 25L · 2026 IS | 34 | 22.2초 | 16:9 | 37 | [CapCut](https://www.capcut.com/template-detail/2026-is/7712112988639038728) |
| 39 | 26L · THE END OF 2026 | 30 | 31.1초 | 16:9 | 113 | [CapCut](https://www.capcut.com/template-detail/the-end-of-2026/7708246142642916615) |

### 3-3. @srm.template — CapCut 템플릿 16건 (모두 가로 16:9)

대표님이 주신 `template-detail` 주소 16개를 직접 열어 값이 있는 페이지만 수록했습니다(16개 모두 정상).
이미 수록된 항목과 `template_id`가 겹치는 건은 없습니다.
2026 RECAP · HAPPY BIRTHDAY BABY · CINEMA VLOG · DAILY VLOG · BIRTHDAY CINEMATIC · THANK YOU 2026 · WEDDING TEASER
7건은 **이름이 같은 인스타 릴스 항목(9:16)이 함께 수록되어 있었습니다.** 2026-11-27 밤에 그 릴스 항목을 목록에서 덜어 내고
CapCut 직결 항목(`srmc-*`) 하나씩만 남겼습니다. 상세 화면에 있던 “같은 이름의 인스타 릴스 항목이 따로 있습니다” 안내도 함께 지웠습니다.
GOODBYE 2026(6·9번)과 TRAVEL VLOG(12·13번)는 CapCut 안에서도 이름이 같지만 `template_id`·클립 수·구성이 다른 별개 템플릿이라 둘 다 둡니다.

| # | 템플릿 (CapCut 표기) | 클립 | 길이 | 비율 | CapCut 사용 | 링크 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 2026 RECAP | 53 | 22.8초 | 16:9 | 215 | [CapCut](https://www.capcut.com/template-detail/2026-RECAP/7709862587952827669) |
| 2 | HAPPY BIRTHDAY BABY | 39 | 24.2초 | 16:9 | 42 | [CapCut](https://www.capcut.com/template-detail/HAPPY-BIRTHDAY-BABY/7712480303746387221) |
| 3 | CINEMA VLOG | 43 | 19.8초 | 16:9 | 129 | [CapCut](https://www.capcut.com/template-detail/CINEMA-VLOG/7711287059822136577) |
| 4 | DAILY VLOG | 58 | 16.7초 | 16:9 | 209 | [CapCut](https://www.capcut.com/template-detail/DAILY-VLOG/7710263438764805397) |
| 5 | BIRTHDAY CINEMATIC | 53 | 23.8초 | 16:9 | 347 | [CapCut](https://www.capcut.com/template-detail/BIRTHDAY-CINEMATIC/7709516209988914453) |
| 6 | GOODBYE 2026 | 17 | 20.1초 | 16:9 | 101 | [CapCut](https://www.capcut.com/template-detail/GOODBYE-2026/7709133538150436102) |
| 7 | THANK YOU 2026 | 18 | 29.6초 | 16:9 | 792 | [CapCut](https://www.capcut.com/template-detail/THANK-YOU-2026/7708717651635375412) |
| 8 | WEDDING TEASER | 31 | 16.2초 | 16:9 | 2,118 | [CapCut](https://www.capcut.com/template-detail/WEDDING-TEASER/7707982285311659284) |
| 9 | GOODBYE 2026 | 17 | 19.7초 | 16:9 | 147 | [CapCut](https://www.capcut.com/template-detail/GOODBYE-2026/7707644769098337557) |
| 10 | CINEMATIC VLOG | 56 | 26.4초 | 16:9 | 666 | [CapCut](https://www.capcut.com/template-detail/CINEMATIC-VLOG/7704704485154622741) |
| 11 | NEW CHAPTER 2027 | 1 | 14.2초 | 16:9 | 205 | [CapCut](https://www.capcut.com/template-detail/NEW-CHAPTER-2027/7701244335483817237) |
| 12 | TRAVEL VLOG | 58 | 24.9초 | 16:9 | 226 | [CapCut](https://www.capcut.com/template-detail/TRAVEL-VLOG/7700822053296885012) |
| 13 | TRAVEL VLOG | 57 | 26.8초 | 16:9 | 863 | [CapCut](https://www.capcut.com/template-detail/TRAVEL-VLOG/7697512273450978581) |
| 14 | REMEMBER 2026 | 71 | 27초 | 16:9 | 381 | [CapCut](https://www.capcut.com/template-detail/REMEMBER-2026/7697255752221904180) |
| 15 | 100 MOMENTS OF 2026 | 110 | 34.4초 | 16:9 | 289 | [CapCut](https://www.capcut.com/template-detail/100-MOMENTS-OF-2026/7697157166003670292) |
| 16 | MY 2026 MOVIE | 43 | 23.5초 | 16:9 | 456 | [CapCut](https://www.capcut.com/template-detail/MY-2026-MOVIE/7695427416310730005) |

### 편집 툴 필터는 2026-11-28에 화면에서 뺐습니다

2026-11-28 지시에 따라 필터 박스의 `편집 툴` 줄, `크리에이터`·`정렬` 드롭다운을 지우고 `저장함만 보기`·`필터 초기화`를 필터 박스 맨 위로 옮겼습니다.
필터 칸은 **용도 · 화면 비율 · 클립 수** 세 줄만 남았지만, 카드의 편집 툴 배지와 `내 템플릿 추가` 폼의 편집 툴 선택(저장 값)은 그대로 둡니다.

---

## 4. 내 템플릿 추가 · JSON 스키마

추가 폼에서 입력한 값은 아래 JSON으로 저장됩니다. 필드 이름을 그대로 두면 나중에 노션 `Second Brain` 데이터베이스나
다른 도구로 옮길 때 매핑이 쉽습니다.

```json
{
  "id": "mine-mabc1234",
  "title": "겨울 산책 감성 템플릿",
  "creator": { "handle": "@kusari", "name": "kusari", "platform": "custom" },
  "purposes": ["daily"],
  "tool": "vllo",
  "clipCount": 9,
  "durationSec": 18,
  "aspect": "9:16",
  "sourceUrl": "https://www.instagram.com/reel/…",
  "capcutUrl": null,
  "dmKeyword": "TEMPLATE",
  "thumbnail": "https://…/cover.jpg",
  "summary": "특징 메모",
  "tips": ["첫 줄 팁", "둘째 줄 팁"],
  "tags": [],
  "stats": null,
  "publishedAt": null,
  "verifiedAt": "2026-11-27",
  "origin": "user"
}
```

| 필드 | 값 |
| --- | --- |
| `purposes` | `celebration` · `travel` · `cinematic` · `daily` · `transition` |
| `tool` | `capcut` · `reels` · `vllo` · `other` |
| `clipCount` / `durationSec` | 숫자 또는 `null`(모르면 비움 → 화면에 미기재) |
| `thumbnail` | `https://…` 주소 또는 `assets/…` 경로. 없으면 클립 프리뷰 카드로 표시 |
| `kind` · `pinned` · `pinOrder` | 허브 카드일 때만 — `"hub"`, `true`, 1·2 (목록 맨 앞 고정 순서) |

### 백업 파일 형식

내보내기 파일은 아래 묶음입니다. 다른 기기에서 **가져오기**하면 id 기준으로 새 항목은 추가, 같은 항목은 갱신됩니다.

```json
{ "schema": "video-template-studio", "schemaVersion": 1, "exportedAt": "…",
  "templates": [ … ], "favorites": ["id", …], "overrides": { "id": { … } }, "hidden": ["id", …] }
```

### 저장 키(localStorage)

| 키 | 내용 |
| --- | --- |
| `vts.mine.v1` | 내가 추가한 템플릿 |
| `vts.favs.v1` | 저장함(즐겨찾기) id 목록 |
| `vts.overrides.v1` | 수록본을 수정했을 때의 덮어쓰기 값 |
| `vts.hidden.v1` | 수록본을 목록에서 숨긴 id |
| `vts.theme.v1` | light / dark |

서버로 아무것도 보내지 않습니다. 브라우저 저장소를 지우면 목록도 사라지므로, 중요한 목록은 JSON으로 백업하세요.

---

## 5. 파일 구조

```
video-template-studio/
├── index.html          화면 구조
├── style.css           디자인 토큰·레이아웃·다크 모드·반응형
├── app.js              필터·검색·정렬, 상세 모달, CRUD, JSON 백업
├── data/templates.js   수록 데이터 61건 (window.VTS_SEED · 허브 2 + 템플릿 59)
├── assets/thumbs/      표지 이미지 61장 (4:5 카드용 600×750, 약 7~100KB)
├── assets/fonts/       Gowun 세리프 웹폰트 (한글 포함, OFL)
├── og-image.png        공유 카드 1200×630
└── qa/                 Playwright 검증 스크립트·결과·스크린샷
```

수록 항목을 늘리려면 `data/templates.js`의 `templates` 배열에 같은 형식으로 한 건을 더하고,
표지 이미지를 `assets/thumbs/`에 넣으면 카드·필터·크리에이터 목록·통계가 자동으로 갱신됩니다.

---

## 6. Playwright 실측 검증 (2026-11-27)

데스크톱 1280×800 / 모바일 390×844에서 실제 클릭·입력으로 확인했습니다. 결과 원본은 `qa/report.json`(저장소 포함), 화면 캡처는 작업 폴더의 `qa/*.png`에 있습니다.

### 6-1. 1차 — 11건 기준 (2026-11-27 오전)

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 · 페이지 예외 | **0건** (데스크톱·모바일) |
| 수록 카드 렌더 | 11건 |
| 용도 필터 `생일/기념일` | 3건 (HAPPY BIRTHDAY BABY · BIRTHDAY CINEMATIC · WEDDING TEASER) |
| 편집 툴 `CapCut` | 11건 |
| 클립 수 `다량(13컷+)` | 7건 |
| 검색 `vlog` | 3건 (MINI · CINEMA · DAILY VLOG) |
| 검색 결과 없음 → 빈 상태 | 표시됨 |
| 상세 모달 열기/닫기 | 정상, 1번 카드 = HAPPY BIRTHDAY BABY, 팁·DM 복사 버튼 표시 |
| 즐겨찾기 담기 → 저장함만 보기 | 1건 |
| 필터 변경 시 스크롤 복원 | 1600px → 456px(카탈로그 상단) 일치 |
| 템플릿 추가 → 목록 반영 | 12건, 내 템플릿 1건, `VLLO` 필터 1건 |
| 수정 | 제목 변경 반영 |
| 삭제(2단계 확인) | 확인 대화상자 표시 후 11건으로 복귀 |
| JSON 내보내기 | 파일 생성, `templates` 1건 |
| JSON 가져오기 | 다시 12건으로 복원 |
| 다크 모드 전환 | `data-theme="dark"` 적용 |
| 이미지 로드 | 15/15 (모바일 포함) |
| 가로 넘침 | 데스크톱 1280/1280px, 모바일 390/390px → **0px** |
| 모바일 카드 그리드 | 2열, 상세 모달 폭 353px(화면 390px 안에 들어옴) |

검증 스크립트: `qa/run_qa.py` (실행: `python3 qa/run_qa.py`)

### 6-2. 2차 — 66건 · 세로/가로 필터 추가 후 (2026-11-27 밤)

`@justcreate_1` 39건 + `@srm.template` 16건을 넣고 화면 비율 필터를 붙인 뒤 같은 조건으로 다시 돌린 결과입니다.

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 · 페이지 예외 | **0건** (데스크톱·모바일) |
| 수록 카드 렌더 | **66건** (히어로·통계 카운터도 66) |
| 크리에이터 수 | 5 — `@justcreate_1` 39 · `@srm.template` 24(인스타 릴스 8 + CapCut 16) · `@Po` 1 · `@AS Templates _AR_` 1 · `@An Way` 1 |
| 화면 비율 칩 | 전체 66 · 세로 9:16 **24** · 가로 16:9 **41** · 정방형 1:1 **1** |
| 화면 비율 필터 | 9:16 → 24건(배지 전부 9:16) · 16:9 → 41건 · 1:1 → 1건(21L · REMEMBER 2026) |
| 크리에이터 `@justcreate_1` | 39건 / `@justcreate_1` + 세로 9:16 = 13건 |
| 정렬 `사용 많은 순` | 1P(Live Your Life, 76,574) → 16L(Short Cinema, 60,067) → 6P(Daily Vlogs, 36,664) |
| 상세 모달 (13P) | 제목·`CapCut 반응 사용 39회 · 좋아요 10개`·팁 3개·원문 링크 `template-detail/2026-x-Training-S/7712094361672060178` |
| 상세 모달 (21L) | 화면 비율 1:1 + “목록엔 LANDSCAPE, 실제는 1:1” 안내 표시 |
| 상세 모달 (srmc-02) | 39컷 · 24초 · 16:9 + “같은 이름의 인스타 릴스 항목(9:16 · 16컷 · 24.2초)” 안내 |
| 이미지 로드 | **70/70** (`naturalWidth > 0`, PC·모바일 모두, 깨진 이미지 0) |
| 가로 넘침 | 데스크톱 1280/1280px · 모바일 390/390px(필터·상세 모달 열린 상태 포함) → **0px** |
| 모바일 그리드 | 2열, 상세 모달 본문 351px(화면 390px 안) |
| 다크 모드 | `data-theme="dark"` 적용 |

검증 스크립트: `qa/run_qa_justcreate.py` — 캡처는 `qa/JC_PC1280_*.png` · `qa/JC_MOBILE390_*.png`.

### 6-3. 3차 — 이름 중복 7건 정리 후 59건 (2026-11-27 밤 · 라이브 실측)

@srm.template 인스타 릴스 9:16 구 항목 7건을 덜어 내고 CapCut 직결 항목만 남긴 뒤,
**라이브** <https://video-template-studio-six.vercel.app/> 에서 데스크톱 1280×800 / 모바일 390×844 로 다시 돌린 결과입니다
(원본: `qa/report_dedupe_live.json`, 스크립트 `qa/run_qa_dedupe.py`, 캡처 `qa/LIVE_*.png`).

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 · 페이지 예외 | **0건** (데스크톱·모바일) |
| 수록 카드 렌더 | **59건** (`#statTotal` 59 · `#heroCount` 59 · `수록 59건`) |
| 크리에이터 수 | 5 — `@justcreate_1` 39 · `@srm.template` 17(릴스 1 + CapCut 16) · `@Po` 1 · `@AS Templates _AR_` 1 · `@An Way` 1 |
| 화면 비율 칩 | 전체 59 · 세로 9:16 **17** · 가로 16:9 **41** · 정방형 1:1 **1** |
| 제거한 7개 id | 화면에 없음(`srm-happy-birthday-baby` 등 7개 id 조회 결과 0) |
| `@srm.template` 필터 | 17건 / 전체 59건 |
| 중복 이름 | **인스타 릴스↔CapCut 이름 중복 0건**. CapCut 안에서만 GOODBYE 2026×2 · TRAVEL VLOG×2(아래 설명) |
| 상세 모달 (srmc-02) | “같은 이름의 인스타 릴스 항목이 따로 있습니다” 안내 **표시 안 됨** |
| 이미지 로드 | 데스크톱 **64/64** · 모바일 **63/63** (`naturalWidth > 0`, 깨진 이미지 0) · 카드 표지 59장 모두 서로 다른 파일 |
| 가로 넘침 | 데스크톱 1280/1280px · 모바일 390/390px(필터·상세 모달 열린 상태 포함) → **0px** |
| 모바일 그리드 | 2열, 상세 모달 본문 351px(화면 390px 안) |
| 검색 확인 | `birthday` 2건(HAPPY BIRTHDAY BABY · BIRTHDAY CINEMATIC) · `Wedding` 1건 — 모두 CapCut 항목만 남음 |

남은 같은 이름 2쌍은 **CapCut 원문에서도 제목이 같은 별개 템플릿**입니다(직접 페이지 확인).
GOODBYE 2026 = 17컷·20.1초(template_id 7709133538150436102) / 17컷·19.7초(7707644769098337557),
TRAVEL VLOG = 58컷·24.9초(7700822053296885012) / 57컷·26.8초(7697512273450978581).
표지 디자인도 서로 달라, 같은 항목이 두 번 들어간 것이 아니므로 둘 다 둡니다.

---

### 6-4. 4차 — 공식 CapCut 탐색기 맨 앞 추가 + 필터 UI 정리 후 60건 (2026-11-28 · 라이브 실측)

공식 CapCut 템플릿 탐색기 허브 카드를 맨 앞에 넣고, 필터 박스에서 `편집 툴` 줄·`크리에이터`·`정렬`을 없애고 `저장함만 보기`·`필터 초기화`를 맨 위로 옮긴 뒤
**라이브** <https://video-template-studio-six.vercel.app/> 에서 데스크톱 1280×800 / 모바일 390×844 로 다시 돌린 결과입니다
(원본: `qa/report_60_live.json`, 스크립트 `qa/run_qa_60.py`, 캡처 `qa/LIVE_PC1280_0*.png` · `qa/LIVE_MOBILE390_0*.png`).

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 · 페이지 예외 | **0건** (데스크톱·모바일) |
| 수록 카드 렌더 | **60건** (`#statTotal` 60 · `#heroCount` 60 · `수록 60건`) |
| 첫 카드 | `official-capcut-explorer` — **CapCut 공식 템플릿 탐색기**, 배지 `CapCut` + `공식`, 표시 `템플릿 허브` · `로그인 후 열림`, 태그 `공식 사이트` |
| 허브 카드 상세 | 제목·`공식 사이트 · 템플릿 허브`·분류 8개·`CapCut 계정 로그인 후 열림`·확인일 2026-11-28, 원문 버튼 `CapCut 공식 템플릿 탐색기 열기` → `https://www.capcut.com/template-explorer?enter_from=page_header&from_page=work_space` |
| 편집 툴 필터 · 크리에이터·정렬 드롭다운 | **화면에 없음** (`#toolChips` · `#creatorSelect` · `#sortSelect` · `#statTools` 0개) · 필터 라벨은 `용도 · 분위기` · `화면 비율` · `클립 수` 세 줄 |
| 필터 박스 상단 | `저장함만 보기` 토글(PC x=43, y=733)과 `필터 초기화`(x=185)가 첫 줄(Purpose 줄 y=781보다 위)에 나란히 |
| 필터 칩 | 전체 60 · 여행/브이로그 21 · 생일/기념일 3 · 시네마틱 36 · 일상/감성 34 · 릴스/쇼츠 전환 3 / 세로 9:16 17 · 가로 16:9 41 · 정방형 1:1 1 / 다량(13컷+) 52 |
| 필터 동작 | 생일/기념일 3건 → `필터 초기화` 후 60건, 첫 카드 다시 허브 |
| 저장함만 보기 | 허브 카드 담기 → 1건, 해제 → 60건 |
| 검색 `공식` | 1건 (허브 카드) |
| 이미지 로드 | 데스크톱 **65/65** · 모바일 **64/64** (`naturalWidth > 0`, 깨진 이미지 0) · 카드 표지 60장 모두 서로 다른 파일 |
| 가로 넘침 | 데스크톱 1280/1280px · 모바일 390/390px(필터·상세 모달 열린 상태 포함) → **0px** |
| 모바일 | 카드 60건, 2열 그리드, 상단 토글·초기화 버튼이 390px 안에 나란히(토글 x=32~160, 버튼 x=170~257), 상세 모달 본문 351/351px |
| 히어로 문구 | 39·16건 문장 삭제 · `편집 툴` 단어와 히어로 `편집 툴` 칩 제거 (칩은 수록 템플릿 · 크리에이터 · 내 템플릿) |

### 6-5. 5차 — 2번 자리에 rasooliarts 릴스 허브 추가 후 61건 (2026-11-28 · 라이브 실측)

1번 CapCut 공식 탐색기 뒤 **2번 자리에 rasooliarts 릴스 허브**를 넣고, 두 허브 카드를 같은 방식(표지 배지·표시·태그·푸터·상세 사실)으로 그리는 구조로 정리한 뒤
**라이브** <https://video-template-studio-six.vercel.app/> 에서 데스크톱 1280×800 / 모바일 390×844 로 다시 돌린 결과입니다
(원본: `qa/report_61_live.json`, 스크립트 `qa/run_qa_61.py`, 캐처 `qa/LIVE_PC1280_0*.png` · `qa/LIVE_MOBILE390_0*.png`).

| 항목 | 결과 |
| --- | --- |
| 콘솔 에러 · 페이지 예외 | **0건** (데스크톱·모바일) |
| 수록 카드 렌더 | **61건** (`#statTotal` 61 · `#heroCount` 61 · `수록 61건`) |
| 1·2번 자리 | `official-capcut-explorer` → `rasooliarts-reels-hub` (첫 로딩·필터 초기화 후·다크 모드 모두 동일) |
| 2번 카드 표기 | 제목 `rasooliarts` · `@rasooliarts` · 배지 `CapCut` + `허브` · 표시 `릴스 허브` · `CapCut 튜토리얼` · 태그 `인스타 릴스` `튜토리얼` · 푸터 `instagram.com` |
| 2번 카드 상세 | 성격 `인스타그램 릴스 · CapCut 튜토리얼 허브` · 주요 채널 `인스타 릴스 · 바이오(WhatsApp · TikTok · Telegram) · 하이라이트 Template Links` · 규모 `팔로워 26.2만 · 게시물 402` · 확인일 `2026-11-28` · 원문 버튼 `rasooliarts 릴스 열기` → `https://www.instagram.com/rasooliarts/reels/` (요청 주소와 글자 단위 일치) |
| 1번 카드 회귀 | 상세 사실·문구·버튼(`CapCut 공식 템플릿 탐색기 열기` → template-explorer) 그대로 |
| 필터와 허브 | 생일/기념일 3건 · 세로 9:16 17건 — 모두 허브 카드 빠짐(`aspect_916_has_hub` 0), 초기화 후 61건 복귀하며 첫 두 장이 다시 허브 |
| 검색 | `허브` 2건(1번·2번 순서) · `rasooliarts` 1건 |
| 저장함만 보기 | 2번 카드 담기 → 1건(`rasooliarts-reels-hub`) |
| 이미지 로드 | 데스크톱 **66/66** · 모바일 **65/65** (`naturalWidth > 0`, 깨진 이미지 0) · 카드 표지 61장 모두 서로 다른 파일 |
| 가로 넘침 | 데스크톱 1280/1280px · 모바일 390/390px(필터·상세 모달 열린 상태 포함) → **0px** |
| 모바일 | 카드 61건, 2열 그리드, 첫 두 장이 1·2번, 상세 모달 본문 351/351px |
| 크리에이터 수 | 7 (`@CapCut`·`@rasooliarts` 포함) |

2번 카드 표지는 2026-11-28에 원문 페이지를 직접 열어 캡처한 화면을 4:5(600×750)로 가공한 것입니다 — 위 띠(릴스 화면·배지 자리) + 프로필 + 릴스 5컷 타임라인. 재생성은 `python3 qa/make_rasooli_thumb.py`(원본 `browser/rasooliarts-reels-2026-11-28-005421.png`).

---

## 7. 알아 둘 것

* **표지는 크리에이터의 원문 이미지**입니다. 템플릿을 알아보기 쉽게 하려고 원문 표지(img)를 그대로 저장했습니다.
  공개 배포·상업적 이용 시에는 각 크리에이터의 이용 조건을 확인하고, 필요하면 표지를 비우세요(클립 프리뷰 카드로 대체됩니다).
* **템플릿 파일은 담겨 있지 않습니다.** 사용은 원문 안내(댓글 키워드 → DM 링크, CapCut 페이지의 ‘이 템플릿 사용’)를 따릅니다.
* CapCut 표지 이미지 주소는 서명이 붙은 CDN 주소라 시간이 지나면 열리지 않을 수 있습니다. 그래서 표지는 내려받아 저장했습니다.
* 인스타 릴스의 클립 수·길이는 크리에이터가 설명에 적은 값과 실제 재생 길이입니다. 적혀 있지 않은 값은 **미기재**로 남겼습니다.
* `@justcreate_1`·`@srm.template` 55건의 클립 수·길이·사용 수는 CapCut 템플릿 페이지의 값이고, 길이는 페이지의 밀리초 값을 초 단위로 반올림해 저장했습니다(`durationSec`).
* 카드 표지는 모두 4:5(600×750)로 맞췄습니다. 9:16 표지는 가운데를 잘라 쓰고, 16:9·1:1 표지는 같은 표지를 흐리게 깐 배경 위에 원본 프레임을 얹어 잘림 없이 보이게 했습니다.
* 이름이 완전히 같은 항목은 **GOODBYE 2026**(17컷·20.1초 / 17컷·19.7초)과 **TRAVEL VLOG**(58컷·24.9초 / 57컷·26.8초) 두 쌍입니다. 각각 다른 `template_id`의 별개 템플릿이고 표지 디자인도 달라, 같은 이름의 구 항목을 정리한 뒤에도 둘 다 남겼습니다. 그 밖에 `8P/17L/21L · REMEMBER 2026`처럼 앞에 크리에이터 목록 표기(1P~26L)가 붙은 항목은 이름이 겹치지 않습니다.
* 개인정보를 다루지 않습니다. 계정·서버·추적 스크립트가 없습니다.

---

## 8. 2026-11-27 문구 정비 — `영상 편집 템플릿`으로 명확히

이 앱은 영상을 **만드는(생성하는)** 도구가 아니라, 이미 찍은 클립을 **편집할 때 쓰는 템플릿**을 모아 두는 카탈로그입니다. 그 구분이 화면·검색·공유 카드 어디서나 읽히도록 다듬었습니다.

| 위치 | 이전 | 이후 |
| --- | --- | --- |
| 브랜드 부제 · footer | 영상 템플릿 스튜디오 | **영상 편집 템플릿 스튜디오** |
| `<title>` · `og:title` | 영상 템플릿 스튜디오 · Video Template Studio | **영상 편집 템플릿 스튜디오 · 릴스·CapCut 편집 템플릿 카탈로그** |
| 카탈로그 제목 | 어떤 영상을 만들까요? | **어떤 영상을 편집할까요?** |
| 히어로 · 리드 | 마음에 든 영상 템플릿을 | **마음에 든 영상 편집 템플릿을** (직접 확인한 영상 편집 템플릿만) |
| `data/templates.js` | `studio.nameKo: "영상 템플릿 스튜디오"` | `"영상 편집 템플릿 스튜디오"` |

- **공유 카드 절대 주소**: `og:url` · `og:image` · `twitter:image` 를 라이브 주소 `https://video-template-studio-six.vercel.app/` 기준 절대 경로로 넣고 `og:type`·`og:site_name`·`og:image:width/height`·`twitter:card`(`summary_large_image`)·`canonical` 을 함께 채웠습니다.
- **공유 카드 이미지**(`og-image.png` 1200×630)도 제목을 `영상 편집 템플릿을,` 로 다시 그렸습니다. 원본은 `qa/og-card.html`, 생성은 `python3 qa/make_og.py`.
- **모바일 640px 이하**에서도 한국어 부제가 보이도록 표시했습니다(8.5px, 상단 버튼과 8px 간격).

---

2026-11-27 · 김비서 제작 · 외부 라이브러리 없는 정적 웹앱
