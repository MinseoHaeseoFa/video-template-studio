/* ============================================================
   Video Template Studio · seed data
   ------------------------------------------------------------
   모든 항목은 2026-11-27 김비서가 직접 열어 확인한 공개 템플릿입니다.
   @justcreate_1 39건은 lnk.bio/justcreate의 링크를 따라 각 CapCut 템플릿
   페이지에 들어가 구조화 데이터(templateDetail)에서 값을 읽었습니다. 확인하지 못한 값은 null 로 두고 화면에서 "미기재"로
   표시합니다. 추정값을 넣지 마세요.

   필드
   - id            고유 id (영문 소문자·하이픈)
   - label         크리에이터 목록 표기 (예: "13P" 세로 13번째 · "26L" 가로 26번째)
   - series        크리에이터가 나눈 목록 구분 (portrait | landscape)
   - capcutTitle   CapCut 페이지에 적힌 원문 제목 (목록 표기와 다를 수 있음)
   - usageCount    CapCut 사용 수(정렬용 숫자) · 모르면 없음
   - shareUrl      크리에이터가 공유한 CapCut 짧은 주소(tv2)
   - note          화면에 덧붙일 확인 메모 · 없으면 없음
   - title         템플릿 이름 (원문 표기 유지)
   - creator       { handle, name, platform }
   - purposes      용도/분위기 키 배열
                   celebration | travel | cinematic | daily | transition
   - tool          capcut | reels | vllo | other
   - clipCount     필요한 클립(사진·영상) 수 · 모르면 null
   - durationSec   완성 영상 길이(초) · 모르면 null
   - aspect        화면 비율 (예: "9:16")
   - sourceUrl     원문(인스타 릴스 / CapCut 템플릿 페이지)
   - capcutUrl     CapCut 템플릿으로 바로 여는 링크 · 없으면 null
   - dmKeyword     DM 요청 키워드 · 없으면 null
   - thumbnail     대표 이미지 경로
   - summary       템플릿 특징 요약 (확인된 설명 기반)
   - tips          추천 촬영/편집 팁 (김비서 제안)
   - tags          해시태그·키워드
   - stats         { label, value } — 확인된 반응 수치
   - publishedAt   게시일 · 모르면 null
   - verifiedAt    확인일
   - origin        "seed"
   ============================================================ */
window.VTS_SEED = {
  schemaVersion: 1,
  generatedAt: "2026-11-27",
  studio: {
    name: "Video Template Studio",
    nameKo: "영상 편집 템플릿 스튜디오",
    note: "수록된 66건은 모두 2026-11-27에 원문 페이지를 직접 열어 제목·클립 수·길이를 확인한 공개 템플릿입니다. 그중 39건은 @justcreate_1이 lnk.bio에 공개한 CapCut 템플릿(PORTRAIT 13 · LANDSCAPE 26), 16건은 @srm.template의 CapCut 템플릿(가로 16:9)입니다."
  },
  templates: [
    {
      id: "srm-happy-birthday-baby",
      title: "HAPPY BIRTHDAY BABY",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["celebration"],
      tool: "capcut",
      clipCount: 16,
      durationSec: 24.2,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/DgNTGEXhFwN/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/birthday-baby.jpg",
      summary: "함께한 순간을 모아 생일 영상으로 만드는 16컷 무료 CapCut 템플릿입니다. 크리에이터 설명 그대로 “Easy to Edit | Just Add Your Clips” — 컷만 채우면 완성됩니다.",
      tips: [
        "어린 시절부터 최근까지 시간순으로 16컷을 미리 골라 두면 컷 맞추기가 가장 쉽습니다.",
        "얼굴이 크게 나온 사진을 앞쪽에 배치하면 세로 9:16 화면에서 훨씬 또렷하게 보입니다.",
        "릴스 댓글에 TEMPLATE을 남기면 크리에이터가 CapCut 링크를 DM으로 보내줍니다."
      ],
      tags: ["#capcuttemplate", "#happybirthday", "#birthdayvideo", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "161 · 48" },
      publishedAt: "2026-11-26",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-mini-vlog",
      title: "MINI VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["travel", "daily"],
      tool: "capcut",
      clipCount: 17,
      durationSec: 20.8,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/DgKpYC2BLPX/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/mini-vlog.jpg",
      summary: "짧은 여행·카페·오후의 장면을 20초 남짓 미니 브이로그로 묶는 17컷 템플릿입니다. “Small moments, big memories”라는 소개처럼 길지 않은 하루를 담기 좋습니다.",
      tips: [
        "같은 장소에서 찍은 컷을 3~4개 연속으로 넣으면 장소 전환이 자연스럽습니다.",
        "핸드폰 세로 촬영본이면 컷마다 흔들림이 달라도 템플릿 전환이 가려줍니다.",
        "컷 수가 17개라 촬영 전에 17장면을 정해 두면 편집 시간이 크게 줄어듭니다."
      ],
      tags: ["#minivlog", "#capcuttemplate", "#videography", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "177 · 41" },
      publishedAt: "2026-11-25",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-cinema-vlog",
      title: "CINEMA VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["cinematic", "travel"],
      tool: "capcut",
      clipCount: 17,
      durationSec: 19.9,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/DgFBXhXBbRM/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/cinema-vlog.jpg",
      summary: "영화 예고편 같은 톤으로 여행·일상 장면을 묶는 17컷 시네마 브이로그 템플릿입니다. 자막과 검은 여백을 살린 구성이 특징입니다.",
      tips: [
        "노을·역광처럼 명암이 큰 장면을 넣으면 시네마 톤이 확실히 살아납니다.",
        "컷마다 피사체를 화면 중앙에 두면 레터박스 여백과 겹치지 않습니다.",
        "자막 문구는 짧게(10자 내외) 넣어야 세로 화면에서 잘 읽힙니다."
      ],
      tags: ["#capcuttemplate", "#cinematic", "#travelvlog", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "370 · 95" },
      publishedAt: "2026-11-23",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-daily-vlog",
      title: "DAILY VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["daily"],
      tool: "capcut",
      clipCount: 17,
      durationSec: 16.7,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/Df98X7yBLXS/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/daily-vlog.jpg",
      summary: "평범한 하루의 장면들을 17컷으로 엮어 16초 남짓의 데일리 브이로그로 만드는 템플릿입니다. 컷 길이가 짧아 기록용으로 쓰기 좋습니다.",
      tips: [
        "아침·점심·저녁처럼 시간대별로 컷을 나누면 하루의 흐름이 보입니다.",
        "같은 동작(커피 붓기, 걷기)을 여러 컷에 나눠 담으면 리듬이 생깁니다.",
        "17컷 중 3~4컷은 풍경만 넣으면 영상이 답답하지 않습니다."
      ],
      tags: ["#dailyvlog", "#capcuttemplate", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "310 · 87" },
      publishedAt: "2026-11-20",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-birthday-cinematic",
      title: "BIRTHDAY CINEMATIC",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["celebration", "cinematic"],
      tool: "capcut",
      clipCount: 22,
      durationSec: 23.8,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/Df4vk56BLQV/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/birthday-cinematic.jpg",
      summary: "생일을 영화 개봉처럼 연출하는 22컷 시네마틱 생일 템플릿입니다. 크리에이터 소개대로 “Celebrate your special day like a movie premiere”.",
      tips: [
        "22컷이 필요하니 생일 당일 촬영분과 지난 사진을 미리 반반으로 나눠 준비하세요.",
        "촛불·케이크 클로즈업 컷을 중간에 두면 흐름이 살아납니다.",
        "세로 9:16 기준이라 가로 사진은 미리 확대해 두는 편이 안전합니다."
      ],
      tags: ["#capcuttemplate", "#cinematic", "#birthday", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "279 · 136" },
      publishedAt: "2026-11-18",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-wedding-teaser",
      title: "WEDDING TEASER",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["celebration", "cinematic"],
      tool: "capcut",
      clipCount: 11,
      durationSec: 16.2,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/DfuIspQB-78/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/wedding-teaser.jpg",
      summary: "결혼식·리마인드 촬영본을 11컷으로 압축해 16초 예고편으로 만드는 템플릿입니다. 컷 수가 적어 사진만으로도 구성할 수 있습니다.",
      tips: [
        "식전영상·예고편 용도라면 11컷 중 4컷을 신랑·신부 클로즈업으로 채우세요.",
        "예식장 스크린에서도 보여줄 계획이면 세로 원본보다 가로 크롭 여유를 남겨 두세요.",
        "마지막 컷은 두 사람이 함께 나온 장면으로 두면 마무리가 깔끔합니다."
      ],
      tags: ["#wedding", "#teaser", "#capcuttemplate", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "1.2천 · 453" },
      publishedAt: "2026-11-14",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-2026-recap",
      title: "2026 RECAP",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["daily", "cinematic"],
      tool: "capcut",
      clipCount: 20,
      durationSec: 22.8,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/Df7JEuahYp2/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/recap-2026.jpg",
      summary: "한 해의 순간을 20컷으로 되짚는 연말 결산 템플릿입니다. “Look back on your year”라는 소개처럼 1월부터 12월까지 시간순 구성에 맞습니다.",
      tips: [
        "달마다 1~2컷씩 고르면 20컷이 자연스럽게 채워집니다.",
        "계절이 바뀌는 컷(벚꽃 → 단풍 → 눈)을 넣으면 흐름이 한눈에 보입니다.",
        "12월 말에 몰아 만들 때는 사진 앨범에서 ‘월별’로 먼저 정리해 두세요."
      ],
      tags: ["#2026", "#recap", "#capcuttemplate", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "1.3천 · 471" },
      publishedAt: "2026-11-19",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srm-thank-you-2026",
      title: "THANK YOU 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "instagram" },
      purposes: ["daily", "cinematic"],
      tool: "capcut",
      clipCount: 18,
      durationSec: 29.7,
      aspect: "9:16",
      sourceUrl: "https://www.instagram.com/reel/DfzM9KQSJG_/",
      capcutUrl: null,
      dmKeyword: "TEMPLATE",
      thumbnail: "assets/thumbs/thank-you-2026.jpg",
      summary: "한 해에 고마웠던 순간을 18컷으로 정리하는 연말 감사 템플릿입니다. 수록된 템플릿 중 가장 길어(29.7초) 여유 있는 마무리에 어울립니다.",
      tips: [
        "사람이 나온 컷을 뒤쪽에 몰아 두면 감사 인사처럼 읽힙니다.",
        "30초 구성이므로 한 컷에 2초 이상 쓰이는 구간이 있습니다. 흔들린 컷은 빼세요.",
        "연말 모임 전에 미리 만들어 두면 송년회에서 바로 보여줄 수 있습니다."
      ],
      tags: ["#2026", "#thankyou", "#capcuttemplate", "#srmtemplate"],
      stats: { label: "인스타 좋아요·댓글", value: "3.9천 · 1.2천" },
      publishedAt: "2026-11-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "cc-2-pics",
      title: "2 Pics",
      creator: { handle: "@Po", name: "Po", platform: "capcut" },
      purposes: ["transition"],
      tool: "capcut",
      clipCount: 2,
      durationSec: 20,
      aspect: "9:16",
      sourceUrl: "https://www.capcut.com/ko-kr/template-detail/fyp-foryou-transisi-protrend-popo-hrtz/7414762620689108242",
      capcutUrl: "https://www.capcut.com/ko-kr/template-detail/fyp-foryou-transisi-protrend-popo-hrtz/7414762620689108242",
      dmKeyword: null,
      thumbnail: "assets/thumbs/cc-2pics.jpg",
      summary: "사진 2장만 넣으면 20초 전환 영상이 되는 CapCut 공개 템플릿입니다. 39만 회 넘게 사용된 인기 전환 구성입니다.",
      tips: [
        "두 장은 같은 인물·같은 옷으로 찍어야 전환이 이어져 보입니다.",
        "배경만 바꾼 두 장(실내 → 야외)을 쓰면 이동한 느낌이 납니다.",
        "CapCut 앱에서 ‘이 템플릿 사용’을 누르면 사진 두 칸이 자동으로 생깁니다."
      ],
      tags: ["#transition", "#2pics", "#capcuttemplate"],
      stats: { label: "CapCut 사용 수", value: "396.16K" },
      publishedAt: null,
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "cc-good-slowmo",
      title: "Good slowmo",
      creator: { handle: "@AS Templates _AR_", name: "AS Templates _AR_", platform: "capcut" },
      purposes: ["transition", "daily"],
      tool: "capcut",
      clipCount: 1,
      durationSec: 18,
      aspect: "9:16",
      sourceUrl: "https://www.capcut.com/ko-kr/template-detail/aestheticvideos-foryou-fyp-viraltiktok-trending/7563625123031371061",
      capcutUrl: "https://www.capcut.com/ko-kr/template-detail/aestheticvideos-foryou-fyp-viraltiktok-trending/7563625123031371061",
      dmKeyword: null,
      thumbnail: "assets/thumbs/cc-good-slowmo.jpg",
      summary: "짧은 영상 한 편을 18초 슬로모션 무드로 늘려 주는 CapCut 템플릿입니다. 229만 회 사용으로 수록작 중 사용 수가 가장 많습니다.",
      tips: [
        "원본이 1컷이라 처음부터 천천히 움직이는 장면(걷기·머리 넘기기)이 잘 맞습니다.",
        "빛이 많은 낮 장면을 쓰면 슬로모션에서 입자가 덜 보입니다.",
        "세로 9:16 원본이 없으면 CapCut에서 크롭 후 빈 공간을 배경색으로 채우세요."
      ],
      tags: ["#aesthetic", "#slowmo", "#capcuttemplate"],
      stats: { label: "CapCut 사용 수", value: "2.29M" },
      publishedAt: null,
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "cc-snow",
      title: "Snow tuyết rơi",
      creator: { handle: "@An Way", name: "An Way", platform: "capcut" },
      purposes: ["cinematic", "daily"],
      tool: "capcut",
      clipCount: 1,
      durationSec: 25,
      aspect: "9:16",
      sourceUrl: "https://www.capcut.com/ko-kr/template-detail/snow-tuyetroi-topcreator-procreator-eoy24/7437071865727814973",
      capcutUrl: "https://www.capcut.com/ko-kr/template-detail/snow-tuyetroi-topcreator-procreator-eoy24/7437071865727814973",
      dmKeyword: null,
      thumbnail: "assets/thumbs/cc-snow.jpg",
      summary: "눈 내리는 겨울 장면 한 컷을 25초 시네마틱 무드로 만드는 CapCut 템플릿입니다. CapCut 페이지 주소와 해시태그에 top creator·procreator 표시가 붙어 있습니다.",
      tips: [
        "눈이 실제로 오는 날 찍은 한 컷이 가장 잘 어울립니다.",
        "겨울 여행 사진 한 장만 있어도 되므로 연말 카드 영상으로 쓰기 좋습니다.",
        "어두운 옷을 입은 인물 컷이 눈과 대비되어 잘 보입니다."
      ],
      tags: ["#snow", "#winter", "#capcuttemplate", "#procreator"],
      stats: { label: "CapCut 사용 수", value: "283.91K" },
      publishedAt: null,
      verifiedAt: "2026-11-27",
      origin: "seed"
    }
,
    /* ---------- @justcreate_1 · lnk.bio/justcreate 39건 ----------
       PORTRAIT 13건(P) + LANDSCAPE 26건(L). 2026-11-27 각 CapCut 템플릿
       페이지의 구조화 데이터에서 제목·클립 수·길이·비율·반응 수를 직접 읽어
       옮겼습니다. 목록 표기(1P~26L)는 크리에이터가 lnk.bio에 올린 순서입니다. */
    {
      id: "jc-1p",
      label: "1P",
      series: "portrait",
      title: "1P · Live Your Life",
      capcutTitle: "live your life",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 48,
      durationSec: 25.5,
      aspect: "9:16",
      usageCount: 76574,
      sourceUrl: "https://www.capcut.com/template-detail/live-your-life/7681912857948196117",
      capcutUrl: "https://www.capcut.com/template-detail/live-your-life/7681912857948196117",
      shareUrl: "https://www.capcut.com/tv2/ZSqNe51Rx/%20live%20your%20life",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-1p.jpg",
      summary: "일상 브이로그 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #dailyvlog #recap #moments #travel #cinematic. 48컷을 채우면 25.5초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 76,574회·좋아요 14,520개입니다.",
      tips: [
        "한 컷에 약 0.53초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "48컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 48장을 먼저 표시해 두세요."
      ],
      tags: [
        "#dailyvlog",
        "#recap",
        "#moments",
        "#travel",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 76,574회 · 좋아요 14,520개" },
      publishedAt: "2026-09-05",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-2p",
      label: "2P",
      series: "portrait",
      title: "2P · CINEMATIC VLOG",
      capcutTitle: "cinematic",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "transition"
      ],
      tool: "capcut",
      clipCount: 15,
      durationSec: 20.2,
      aspect: "9:16",
      usageCount: 1757,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic/7687247875251686676",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic/7687247875251686676",
      shareUrl: "https://www.capcut.com/tv2/ZSbUBCnxo/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-2p.jpg",
      summary: "전환 효과 · 시네마틱 톤 구성입니다. CapCut 페이지 해시태그는 #vlog #transition #cinematic #recap #moments. 15컷을 채우면 20.2초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 1,757회·좋아요 231개입니다.",
      tips: [
        "컷당 1.3초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "컷이 15장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#vlog",
        "#transition",
        "#cinematic",
        "#recap",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,757회 · 좋아요 231개" },
      publishedAt: "2026-09-19",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-3p",
      label: "3P",
      series: "portrait",
      title: "3P · CINEMATIC VLOG",
      capcutTitle: "cinematic vlogs",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 15,
      durationSec: 14.3,
      aspect: "9:16",
      usageCount: 2262,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic-vlogs/7691698195751013653",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic-vlogs/7691698195751013653",
      shareUrl: "https://www.capcut.com/tv2/ZSbyumY2y/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-3p.jpg",
      summary: "지난 시간을 정리하는 리캡 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #recap #travel #vlog #moments #cinematic. 15컷을 채우면 14.3초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 2,262회·좋아요 673개입니다.",
      tips: [
        "1컷에 0.95초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "15컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#recap",
        "#travel",
        "#vlog",
        "#moments",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,262회 · 좋아요 673개" },
      publishedAt: "2026-10-01",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-4p",
      label: "4P",
      series: "portrait",
      title: "4P · DON’T BE DUMB",
      capcutTitle: "Cinematic",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 17,
      durationSec: 19.3,
      aspect: "9:16",
      usageCount: 2941,
      sourceUrl: "https://www.capcut.com/template-detail/Cinematic/7690231014047927572",
      capcutUrl: "https://www.capcut.com/template-detail/Cinematic/7690231014047927572",
      shareUrl: "https://www.capcut.com/tv2/ZSbUSJEBT/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-4p.jpg",
      summary: "지난 시간을 정리하는 리캡 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #vlog #recap #moments #cinematic #daily. 17컷을 채우면 19.3초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 2,941회·좋아요 465개입니다.",
      tips: [
        "한 컷이 1.1초로 길어 흔들림이 그대로 보입니다. 삼각대나 거치대에 올려 찍은 컷을 권합니다.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "컷이 17장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#vlog",
        "#recap",
        "#moments",
        "#cinematic",
        "#daily"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,941회 · 좋아요 465개" },
      publishedAt: "2026-09-27",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-5p",
      label: "5P",
      series: "portrait",
      title: "5P · CINEMATIC TRAVEL",
      capcutTitle: "cinematic travel",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 56,
      durationSec: 13.5,
      aspect: "9:16",
      usageCount: 1682,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic-travel/7690934400439143701",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic-travel/7690934400439143701",
      shareUrl: "https://www.capcut.com/tv2/ZSbUSfPc3/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-5p.jpg",
      summary: "지난 시간을 정리하는 리캡 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #recap #travel #cinematic #vlog #moments. 56컷을 채우면 13.5초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 1,682회·좋아요 198개입니다.",
      tips: [
        "컷당 0.24초 — 눈으로 따라가기 어려운 속도라 비슷한 구도의 컷을 여러 장 준비해 두면 편합니다.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "56컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 56장을 먼저 표시해 두세요."
      ],
      tags: [
        "#recap",
        "#travel",
        "#cinematic",
        "#vlog",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,682회 · 좋아요 198개" },
      publishedAt: "2026-09-29",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-6p",
      label: "6P",
      series: "portrait",
      title: "6P · DAILY VLOGS",
      capcutTitle: "daily vlogs",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 27,
      durationSec: 19.3,
      aspect: "9:16",
      usageCount: 36664,
      sourceUrl: "https://www.capcut.com/template-detail/daily-vlogs/7659423371842571541",
      capcutUrl: "https://www.capcut.com/template-detail/daily-vlogs/7659423371842571541",
      shareUrl: "https://www.capcut.com/tv2/ZSgJMMw6L/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-6p.jpg",
      summary: "시네마틱 톤 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #travel #recap #moments. 27컷을 채우면 19.3초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 36,664회·좋아요 6,931개입니다.",
      tips: [
        "1컷이 0.71초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "컷이 27장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#travel",
        "#recap",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 36,664회 · 좋아요 6,931개" },
      publishedAt: "2026-07-06",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-7p",
      label: "7P",
      series: "portrait",
      title: "7P · MOMENTS OF 2026",
      capcutTitle: "moments of 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 43,
      durationSec: 23.4,
      aspect: "9:16",
      usageCount: 175,
      sourceUrl: "https://www.capcut.com/template-detail/moments-of-2026/7698741099472440596",
      capcutUrl: "https://www.capcut.com/template-detail/moments-of-2026/7698741099472440596",
      shareUrl: "https://www.capcut.com/tv2/ZSpuDpkaL/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-7p.jpg",
      summary: "2026년 사진을 몰아 담는 덤프 · 한 해를 되짚는 연말 결산 구성입니다. CapCut 페이지 해시태그는 #2026dump #2026recap #travel #vlog #mytemplatepro. 43컷을 채우면 23.4초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 175회·좋아요 40개입니다.",
      tips: [
        "한 컷에 약 0.54초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "43컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 43장을 먼저 표시해 두세요."
      ],
      tags: [
        "#2026dump",
        "#2026recap",
        "#travel",
        "#vlog",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 175회 · 좋아요 40개" },
      publishedAt: "2026-10-20",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-8p",
      label: "8P",
      series: "portrait",
      title: "8P · REMEMBER 2026",
      capcutTitle: "remember 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 55,
      durationSec: 28.8,
      aspect: "9:16",
      usageCount: 732,
      sourceUrl: "https://www.capcut.com/template-detail/remember-2026/7708422831066877191",
      capcutUrl: "https://www.capcut.com/template-detail/remember-2026/7708422831066877191",
      shareUrl: "https://www.capcut.com/tv2/ZSpsNG5Sv/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-8p.jpg",
      summary: "기억을 모으는 메모리 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #memories #moments #2026 #2026recap #2026dump. 55컷을 채우면 28.8초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 732회·좋아요 119개입니다.",
      tips: [
        "컷당 0.52초 리듬입니다. 같은 장소에서 각도만 바꿔 찍은 컷을 3~4개 준비하면 채우기 쉽습니다.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "필요한 컷이 55장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#memories",
        "#moments",
        "#2026",
        "#2026recap",
        "#2026dump"
      ],
      stats: { label: "CapCut 반응", value: "사용 732회 · 좋아요 119개" },
      publishedAt: "2026-11-15",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-9p",
      label: "9P",
      series: "portrait",
      title: "9P · CINEMATIC VLOG",
      capcutTitle: "daily vlo",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 26,
      durationSec: 18.6,
      aspect: "9:16",
      usageCount: 230,
      sourceUrl: "https://www.capcut.com/template-detail/daily-vlo/7708733956962782472",
      capcutUrl: "https://www.capcut.com/template-detail/daily-vlo/7708733956962782472",
      shareUrl: "https://www.capcut.com/tv2/ZSpWhcCUR/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-9p.jpg",
      summary: "시네마틱 톤 · 짧은 미니 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #minivlog #daily #mytemplatepro. 26컷을 채우면 18.6초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 230회·좋아요 50개입니다.",
      tips: [
        "1컷이 0.72초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "26컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#minivlog",
        "#daily",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 230회 · 좋아요 50개" },
      publishedAt: "2026-11-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-10p",
      label: "10P",
      series: "portrait",
      title: "10P · 2026 MOMENTS",
      capcutTitle: "2026 Recap",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 37,
      durationSec: 17.6,
      aspect: "9:16",
      usageCount: 608,
      sourceUrl: "https://www.capcut.com/template-detail/2026-Recap/7708351024825781512",
      capcutUrl: "https://www.capcut.com/template-detail/2026-Recap/7708351024825781512",
      shareUrl: "https://www.capcut.com/tv2/ZSpc9YeC1/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-10p.jpg",
      summary: "순간들을 모으는 모먼트 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #moments #travel #vlog #2026recap #2026dump. 37컷을 채우면 17.6초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 608회·좋아요 185개입니다.",
      tips: [
        "한 컷에 약 0.48초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "컷이 37장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#moments",
        "#travel",
        "#vlog",
        "#2026recap",
        "#2026dump"
      ],
      stats: { label: "CapCut 반응", value: "사용 608회 · 좋아요 185개" },
      publishedAt: "2026-11-15",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-11p",
      label: "11P",
      series: "portrait",
      title: "11P · 2026 RECAP",
      capcutTitle: "the end 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 45,
      durationSec: 36.4,
      aspect: "9:16",
      usageCount: 2497,
      sourceUrl: "https://www.capcut.com/template-detail/the-end-2026/7710218135261023496",
      capcutUrl: "https://www.capcut.com/template-detail/the-end-2026/7710218135261023496",
      shareUrl: "https://www.capcut.com/tv2/ZSs8cEUVb/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-11p.jpg",
      summary: "크리에이터 프로 템플릿 · 2026년 사진을 몰아 담는 덤프 구성입니다. CapCut 페이지 해시태그는 #mytemplatepro #2026dump #2026moments #2026recap #fyp. 45컷을 채우면 36.4초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 2,497회·좋아요 1,643개입니다.",
      tips: [
        "컷당 0.81초 리듬입니다. 같은 장소에서 각도만 바꿔 찍은 컷을 3~4개 준비하면 채우기 쉽습니다.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "45컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 45장을 먼저 표시해 두세요."
      ],
      tags: [
        "#mytemplatepro",
        "#2026dump",
        "#2026moments",
        "#2026recap",
        "#fyp"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,497회 · 좋아요 1,643개" },
      publishedAt: "2026-11-20",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-12p",
      label: "12P",
      series: "portrait",
      title: "12P · 2026 TRAVEL RECAP",
      capcutTitle: "2026 recap",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel"
      ],
      tool: "capcut",
      clipCount: 34,
      durationSec: 22.8,
      aspect: "9:16",
      usageCount: 58,
      sourceUrl: "https://www.capcut.com/template-detail/2026-recap/7709815610972196104",
      capcutUrl: "https://www.capcut.com/template-detail/2026-recap/7709815610972196104",
      shareUrl: "https://www.capcut.com/tv2/ZSs83RByd/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-12p.jpg",
      summary: "여행 장면 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #travel #moments #recap #2026 #mytemplatepro. 34컷을 채우면 22.8초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 58회·좋아요 6개입니다.",
      tips: [
        "1컷이 0.67초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "9:16 세로 전용 구성입니다. 릴스·쇼츠·틱톡에 그대로 올릴 수 있고, 위아래 여백에 자막이 놓입니다.",
        "컷이 34장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#travel",
        "#moments",
        "#recap",
        "#2026",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 58회 · 좋아요 6개" },
      publishedAt: "2026-11-19",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-13p",
      label: "13P",
      series: "portrait",
      title: "13P · TRAINING SEASON X 2026",
      capcutTitle: "2026 x Training S",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 39,
      durationSec: 32.3,
      aspect: "9:16",
      usageCount: 39,
      sourceUrl: "https://www.capcut.com/template-detail/2026-x-Training-S/7712094361672060178",
      capcutUrl: "https://www.capcut.com/template-detail/2026-x-Training-S/7712094361672060178",
      shareUrl: "https://www.capcut.com/tv2/ZSs6a58KS/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-13p.jpg",
      summary: "지난 시간을 정리하는 리캡 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #2026 #recap #travel #moments #mytemplatepro. 39컷을 채우면 32.3초 세로 9:16 영상이 되고, 2026-11-27 확인 기준 사용 39회·좋아요 10개입니다.",
      tips: [
        "한 컷에 약 0.83초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "세로 9:16 — 휴대폰 세로 촬영본을 그대로 넣으면 잘리지 않습니다. 가로 사진은 미리 세로로 크롭해 두세요.",
        "39컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#2026",
        "#recap",
        "#travel",
        "#moments",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 39회 · 좋아요 10개" },
      publishedAt: "2026-11-25",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-1l",
      label: "1L",
      series: "landscape",
      title: "1L · Training Season",
      capcutTitle: "training season",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 11,
      durationSec: 28.6,
      aspect: "16:9",
      usageCount: 460,
      sourceUrl: "https://www.capcut.com/template-detail/training-season/7679773639637470484",
      capcutUrl: "https://www.capcut.com/template-detail/training-season/7679773639637470484",
      shareUrl: "https://www.capcut.com/tv2/ZSqRntkjE/%20training%20season",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-1l.jpg",
      summary: "여행 장면 · 시네마틱 톤 구성입니다. CapCut 페이지 해시태그는 #travel #vlog #cinematic #moments #aesthetic. 11컷을 채우면 28.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 460회·좋아요 138개입니다.",
      tips: [
        "컷당 2.6초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "11컷만 채우면 되니 사진 몇 장으로도 완성됩니다. 표지로 쓸 컷을 먼저 정해 두세요."
      ],
      tags: [
        "#travel",
        "#vlog",
        "#cinematic",
        "#moments",
        "#aesthetic"
      ],
      stats: { label: "CapCut 반응", value: "사용 460회 · 좋아요 138개" },
      publishedAt: "2026-08-30",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-2l",
      label: "2L",
      series: "landscape",
      title: "2L · A DAY OUT",
      capcutTitle: "a day out",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 25,
      durationSec: 17.4,
      aspect: "16:9",
      usageCount: 3181,
      sourceUrl: "https://www.capcut.com/template-detail/a-day-out/7682383458009926932",
      capcutUrl: "https://www.capcut.com/template-detail/a-day-out/7682383458009926932",
      shareUrl: "https://www.capcut.com/tv2/ZSqQ9ojoD/%20a%20day%20out",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-2l.jpg",
      summary: "일상 브이로그 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #vlog #daily #moments #minivlog #recap. 25컷을 채우면 17.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 3,181회·좋아요 382개입니다.",
      tips: [
        "1컷이 0.7초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "25컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#vlog",
        "#daily",
        "#moments",
        "#minivlog",
        "#recap"
      ],
      stats: { label: "CapCut 반응", value: "사용 3,181회 · 좋아요 382개" },
      publishedAt: "2026-09-06",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-3l",
      label: "3L",
      series: "landscape",
      title: "3L · CINEMATIC VLOG",
      capcutTitle: "cinematic vlog",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 44,
      durationSec: 23.6,
      aspect: "16:9",
      usageCount: 2255,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic-vlog/7682763437209947412",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic-vlog/7682763437209947412",
      shareUrl: "https://www.capcut.com/tv2/ZSqQx4ce5/%20cinematic%20vlog",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-3l.jpg",
      summary: "지난 시간을 정리하는 리캡 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #recap #vlog #travel #moments #cinematic. 44컷을 채우면 23.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 2,255회·좋아요 475개입니다.",
      tips: [
        "한 컷에 약 0.54초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "필요한 컷이 44장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#recap",
        "#vlog",
        "#travel",
        "#moments",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,255회 · 좋아요 475개" },
      publishedAt: "2026-09-07",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-4l",
      label: "4L",
      series: "landscape",
      title: "4L · Sawadika x We on Go",
      capcutTitle: "sawadika x we on go",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 22,
      durationSec: 35.0,
      aspect: "16:9",
      usageCount: 987,
      sourceUrl: "https://www.capcut.com/template-detail/sawadika-x-we-on-go/7686098914008648980",
      capcutUrl: "https://www.capcut.com/template-detail/sawadika-x-we-on-go/7686098914008648980",
      shareUrl: "https://www.capcut.com/tv2/ZSqqKyoc5/%20sawadika%20x%20we%20on%20go",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-4l.jpg",
      summary: "시네마틱 톤 · 전환 효과 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #transition #travel #moments. 22컷을 채우면 35.0초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 987회·좋아요 194개입니다.",
      tips: [
        "컷당 1.6초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "22컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#transition",
        "#travel",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 987회 · 좋아요 194개" },
      publishedAt: "2026-09-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-5l",
      label: "5L",
      series: "landscape",
      title: "5L · CINEMATIC TRAVEL",
      capcutTitle: "cinematic travel",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 57,
      durationSec: 13.5,
      aspect: "16:9",
      usageCount: 9668,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic-travel/7690596631296642310",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic-travel/7690596631296642310",
      shareUrl: "https://www.capcut.com/tv2/ZSbUBkgYY/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-5l.jpg",
      summary: "여행 장면 · 시네마틱 톤 구성입니다. CapCut 페이지 해시태그는 #travel #cinematic #recap #vlog #moments. 57컷을 채우면 13.5초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 9,668회·좋아요 741개입니다.",
      tips: [
        "1컷당 0.24초밖에 안 되니, 먼 곳의 풍경보다 가까이서 찍은 장면이 살아납니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "필요한 컷이 57장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#travel",
        "#cinematic",
        "#recap",
        "#vlog",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 9,668회 · 좋아요 741개" },
      publishedAt: "2026-09-28",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-6l",
      label: "6L",
      series: "landscape",
      title: "6L · CINEMATIC",
      capcutTitle: "cinematic",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 21,
      durationSec: 27.3,
      aspect: "16:9",
      usageCount: 980,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic/7687955852153621780",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic/7687955852153621780",
      shareUrl: "https://www.capcut.com/tv2/ZSbUShuDE/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-6l.jpg",
      summary: "여행 장면 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #travel #vlog #recap #moments #cinematic. 21컷을 채우면 27.3초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 980회·좋아요 282개입니다.",
      tips: [
        "한 컷이 1.3초로 길어 흔들림이 그대로 보입니다. 삼각대나 거치대에 올려 찍은 컷을 권합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "21컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#travel",
        "#vlog",
        "#recap",
        "#moments",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 980회 · 좋아요 282개" },
      publishedAt: "2026-09-21",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-7l",
      label: "7L",
      series: "landscape",
      title: "7L · DON’T BE DUMB",
      capcutTitle: "Cinematic",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 17,
      durationSec: 19.3,
      aspect: "16:9",
      usageCount: 1237,
      sourceUrl: "https://www.capcut.com/template-detail/Cinematic/7689810550443773205",
      capcutUrl: "https://www.capcut.com/template-detail/Cinematic/7689810550443773205",
      shareUrl: "https://www.capcut.com/tv2/ZSbUSUqDP/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-7l.jpg",
      summary: "시네마틱 톤 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #vlog #cinematic #moments #recap #dailyvlog. 17컷을 채우면 19.3초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,237회·좋아요 234개입니다.",
      tips: [
        "컷당 1.1초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 17장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#vlog",
        "#cinematic",
        "#moments",
        "#recap",
        "#dailyvlog"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,237회 · 좋아요 234개" },
      publishedAt: "2026-09-26",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-8l",
      label: "8L",
      series: "landscape",
      title: "8L · A DAY OUT",
      capcutTitle: "A Day Out",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 19,
      durationSec: 21.6,
      aspect: "16:9",
      usageCount: 1481,
      sourceUrl: "https://www.capcut.com/template-detail/A-Day-Out/7686535307214294292",
      capcutUrl: "https://www.capcut.com/template-detail/A-Day-Out/7686535307214294292",
      shareUrl: "https://www.capcut.com/tv2/ZSbUSqsSH/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-8l.jpg",
      summary: "시네마틱 톤 · 일상 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #daily #vlog #moments #simpleday. 19컷을 채우면 21.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,481회·좋아요 183개입니다.",
      tips: [
        "1컷에 1.1초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "19컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#cinematic",
        "#daily",
        "#vlog",
        "#moments",
        "#simpleday"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,481회 · 좋아요 183개" },
      publishedAt: "2026-09-18",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-9l",
      label: "9L",
      series: "landscape",
      title: "9L · VIVA LA VIDA",
      capcutTitle: "viva la vida",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel"
      ],
      tool: "capcut",
      clipCount: 29,
      durationSec: 23.3,
      aspect: "16:9",
      usageCount: 1987,
      sourceUrl: "https://www.capcut.com/template-detail/viva-la-vida/7677650582634630421",
      capcutUrl: "https://www.capcut.com/template-detail/viva-la-vida/7677650582634630421",
      shareUrl: "https://www.capcut.com/tv2/ZSbUAhpov/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-9l.jpg",
      summary: "여행 장면 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #travel #vlog #recap #cinematic #moments. 29컷을 채우면 23.3초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,987회·좋아요 422개입니다.",
      tips: [
        "한 컷에 약 0.8초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 29장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#travel",
        "#vlog",
        "#recap",
        "#cinematic",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,987회 · 좋아요 422개" },
      publishedAt: "2026-08-25",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-10l",
      label: "10L",
      series: "landscape",
      title: "10L · WELCOME TO LOCATION",
      capcutTitle: "Cinematic Vlo",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel"
      ],
      tool: "capcut",
      clipCount: 24,
      durationSec: 35.9,
      aspect: "16:9",
      usageCount: 757,
      sourceUrl: "https://www.capcut.com/template-detail/Cinematic-Vlo/7683531494198955284",
      capcutUrl: "https://www.capcut.com/template-detail/Cinematic-Vlo/7683531494198955284",
      shareUrl: "https://www.capcut.com/tv2/ZSbV9kfvK/%20Cinematic%20Vlo",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-10l.jpg",
      summary: "여행 장면 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #travel #recap #moments #vlog #minivlog. 24컷을 채우면 35.9초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 757회·좋아요 184개입니다.",
      tips: [
        "컷당 1.5초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "24컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#travel",
        "#recap",
        "#moments",
        "#vlog",
        "#minivlog"
      ],
      stats: { label: "CapCut 반응", value: "사용 757회 · 좋아요 184개" },
      publishedAt: "2026-09-09",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-11l",
      label: "11L",
      series: "landscape",
      title: "11L · Cinematic",
      capcutTitle: "cinema vlo",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 29,
      durationSec: 42.7,
      aspect: "16:9",
      usageCount: 2671,
      sourceUrl: "https://www.capcut.com/template-detail/cinema-vlo/7671979500380491028",
      capcutUrl: "https://www.capcut.com/template-detail/cinema-vlo/7671979500380491028",
      shareUrl: "https://www.capcut.com/tv2/ZSbpwuXkL/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-11l.jpg",
      summary: "여행 장면 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #travel #recap #moments #vlog #cinematic. 29컷을 채우면 42.7초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 2,671회·좋아요 376개입니다.",
      tips: [
        "1컷에 1.5초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 29장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#travel",
        "#recap",
        "#moments",
        "#vlog",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,671회 · 좋아요 376개" },
      publishedAt: "2026-08-09",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-12l",
      label: "12L",
      series: "landscape",
      title: "12L · EVERY MOMENT",
      capcutTitle: "every moment | recap",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 47,
      durationSec: 93.6,
      aspect: "16:9",
      usageCount: 14240,
      sourceUrl: "https://www.capcut.com/template-detail/every-moment-recap/7640540600768417044",
      capcutUrl: "https://www.capcut.com/template-detail/every-moment-recap/7640540600768417044",
      shareUrl: "https://www.capcut.com/tv2/ZSb7yReMx/%20every%20moment%20%7C%20recap",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-12l.jpg",
      summary: "크리에이터 프로 템플릿 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #protemplatetrends #recap #vlog #cinematic #protemplate. 47컷을 채우면 93.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 14,240회·좋아요 4,847개입니다.",
      tips: [
        "한 컷이 2.0초로 길어 흔들림이 그대로 보입니다. 삼각대나 거치대에 올려 찍은 컷을 권합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "47컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 47장을 먼저 표시해 두세요."
      ],
      tags: [
        "#protemplatetrends",
        "#recap",
        "#vlog",
        "#cinematic",
        "#protemplate"
      ],
      stats: { label: "CapCut 반응", value: "사용 14,240회 · 좋아요 4,847개" },
      publishedAt: "2026-05-17",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-13l",
      label: "13L",
      series: "landscape",
      title: "13L · CINEMATIC VLOG",
      capcutTitle: "cinematic vlog",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 15,
      durationSec: 12.6,
      aspect: "16:9",
      usageCount: 1193,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic-vlog/7598261438435822853",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic-vlog/7598261438435822853",
      shareUrl: "https://www.capcut.com/tv2/ZSg81AKd4/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-13l.jpg",
      summary: "일상 브이로그 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #daily #recap #vlog #minivlog #cinematic. 15컷을 채우면 12.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,193회·좋아요 175개입니다.",
      tips: [
        "컷당 0.84초 리듬입니다. 같은 장소에서 각도만 바꿔 찍은 컷을 3~4개 준비하면 채우기 쉽습니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 15장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#daily",
        "#recap",
        "#vlog",
        "#minivlog",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,193회 · 좋아요 175개" },
      publishedAt: "2026-01-23",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-14l",
      label: "14L",
      series: "landscape",
      title: "14L · COMING SOON",
      capcutTitle: "Coming soon",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 8,
      durationSec: 23.0,
      aspect: "16:9",
      usageCount: 1667,
      sourceUrl: "https://www.capcut.com/template-detail/Coming-soon/7612627585247235381",
      capcutUrl: "https://www.capcut.com/template-detail/Coming-soon/7612627585247235381",
      shareUrl: "https://www.capcut.com/tv2/ZSg2Cgdgc/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-14l.jpg",
      summary: "시네마틱 톤 · 예고편형 구성입니다. CapCut 페이지 해시태그는 #cinematic #comingsoon #vlog #film #protemplates. 8컷을 채우면 23.0초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,667회·좋아요 114개입니다.",
      tips: [
        "1컷에 2.9초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "컷이 8장뿐이라 한 장 한 장이 중요합니다. 가장 마음에 드는 컷을 마지막에 두세요."
      ],
      tags: [
        "#cinematic",
        "#comingsoon",
        "#vlog",
        "#film",
        "#protemplates"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,667회 · 좋아요 114개" },
      publishedAt: "2026-03-02",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-15l",
      label: "15L",
      series: "landscape",
      title: "15L · LIVE YOUR LIFE",
      capcutTitle: "Live your life",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 44,
      durationSec: 12.9,
      aspect: "16:9",
      usageCount: 307,
      sourceUrl: "https://www.capcut.com/template-detail/Live-your-life/7629328629012434197",
      capcutUrl: "https://www.capcut.com/template-detail/Live-your-life/7629328629012434197",
      shareUrl: "https://www.capcut.com/tv2/ZSgSoXNpR/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-15l.jpg",
      summary: "시네마틱 톤 · 전환 효과 구성입니다. CapCut 페이지 해시태그는 #cinematic #transition #recap #vlog #trend. 44컷을 채우면 12.9초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 307회·좋아요 58개입니다.",
      tips: [
        "한 컷이 약 0.29초로 아주 짧습니다. 흔들린 컷도 티가 덜 나지만, 컷마다 피사체가 한눈에 읽혀야 합니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "필요한 컷이 44장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#cinematic",
        "#transition",
        "#recap",
        "#vlog",
        "#trend"
      ],
      stats: { label: "CapCut 반응", value: "사용 307회 · 좋아요 58개" },
      publishedAt: "2026-04-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-16l",
      label: "16L",
      series: "landscape",
      title: "16L · SHORT CINEMA",
      capcutTitle: "short cinema",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 12,
      durationSec: 25.8,
      aspect: "16:9",
      usageCount: 60067,
      sourceUrl: "https://www.capcut.com/template-detail/short-cinema/7663458132630228244",
      capcutUrl: "https://www.capcut.com/template-detail/short-cinema/7663458132630228244",
      shareUrl: "https://www.capcut.com/tv2/ZSgHDuPvm/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-16l.jpg",
      summary: "시네마틱 톤 · 짧은 미니 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #minivlog #aesthetic #moments. 12컷을 채우면 25.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 60,067회·좋아요 3,851개입니다.",
      tips: [
        "컷당 2.1초 — 화면에 오래 머무르므로 구도가 단정한 컷을 골라야 합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "컷이 12장뿐이라 한 장 한 장이 중요합니다. 가장 마음에 드는 컷을 마지막에 두세요."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#minivlog",
        "#aesthetic",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 60,067회 · 좋아요 3,851개" },
      publishedAt: "2026-07-17",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-17l",
      label: "17L",
      series: "landscape",
      title: "17L · REMEMBER 2026",
      capcutTitle: "remember 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 55,
      durationSec: 28.8,
      aspect: "16:9",
      usageCount: 23205,
      sourceUrl: "https://www.capcut.com/template-detail/remember-2026/7698345196467146004",
      capcutUrl: "https://www.capcut.com/template-detail/remember-2026/7698345196467146004",
      shareUrl: "https://www.capcut.com/tv2/ZSgfaVc9j/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-17l.jpg",
      summary: "크리에이터 프로 템플릿 · 한 해를 되짚는 연말 결산 구성입니다. CapCut 페이지 해시태그는 #mytemplatepro #2026recap #2026moments #2026dump #fyp. 55컷을 채우면 28.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 23,205회·좋아요 16,047개입니다.",
      tips: [
        "1컷이 0.52초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "필요한 컷이 55장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#mytemplatepro",
        "#2026recap",
        "#2026moments",
        "#2026dump",
        "#fyp"
      ],
      stats: { label: "CapCut 반응", value: "사용 23,205회 · 좋아요 16,047개" },
      publishedAt: "2026-10-19",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-18l",
      label: "18L",
      series: "landscape",
      title: "18L · CINEMATIC LA",
      capcutTitle: "cinematic",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 16,
      durationSec: 30.3,
      aspect: "16:9",
      usageCount: 122,
      sourceUrl: "https://www.capcut.com/template-detail/cinematic/7702027742707060020",
      capcutUrl: "https://www.capcut.com/template-detail/cinematic/7702027742707060020",
      shareUrl: "https://www.capcut.com/tv2/ZSgWveFos/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-18l.jpg",
      summary: "LA 여행 · 시네마틱 톤 구성입니다. CapCut 페이지 해시태그는 #la #cinematic #aesthetic #2016vibes #mytemplatepro. 16컷을 채우면 30.3초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 122회·좋아요 35개입니다.",
      tips: [
        "한 컷이 1.9초로 길어 흔들림이 그대로 보입니다. 삼각대나 거치대에 올려 찍은 컷을 권합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "16컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#la",
        "#cinematic",
        "#aesthetic",
        "#2016vibes",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 122회 · 좋아요 35개" },
      publishedAt: "2026-10-29",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-19l",
      label: "19L",
      series: "landscape",
      title: "19L · the end 2026",
      capcutTitle: "the end 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 57,
      durationSec: 31.4,
      aspect: "16:9",
      usageCount: 1484,
      sourceUrl: "https://www.capcut.com/template-detail/the-end-2026/7695035076773498133",
      capcutUrl: "https://www.capcut.com/template-detail/the-end-2026/7695035076773498133",
      shareUrl: "https://www.capcut.com/tv2/ZSpeCDHwN/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-19l.jpg",
      summary: "기억을 모으는 메모리 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #memories #moments #theend #2026 #vibes. 57컷을 채우면 31.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,484회·좋아요 1,246개입니다.",
      tips: [
        "컷당 0.55초 리듬입니다. 같은 장소에서 각도만 바꿔 찍은 컷을 3~4개 준비하면 채우기 쉽습니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "필요한 컷이 57장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#memories",
        "#moments",
        "#theend",
        "#2026",
        "#vibes"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,484회 · 좋아요 1,246개" },
      publishedAt: "2026-10-10",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-20l",
      label: "20L",
      series: "landscape",
      title: "20L · 2026 RECAP",
      capcutTitle: "2026 recap",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 78,
      durationSec: 36.4,
      aspect: "16:9",
      usageCount: 436,
      sourceUrl: "https://www.capcut.com/template-detail/2026-recap/7708664023604120850",
      capcutUrl: "https://www.capcut.com/template-detail/2026-recap/7708664023604120850",
      shareUrl: "https://www.capcut.com/tv2/ZSptDg655/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-20l.jpg",
      summary: "순간들을 모으는 모먼트 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #moments #2026 #travel #2026recap #2026dump. 78컷을 채우면 36.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 436회·좋아요 99개입니다.",
      tips: [
        "1컷이 0.47초 정도라 표정 변화나 손동작이 천천히 드러납니다. 인물 클로즈업 컷을 섞어 보세요.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "78컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 78장을 먼저 표시해 두세요."
      ],
      tags: [
        "#moments",
        "#2026",
        "#travel",
        "#2026recap",
        "#2026dump"
      ],
      stats: { label: "CapCut 반응", value: "사용 436회 · 좋아요 99개" },
      publishedAt: "2026-11-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-21l",
      label: "21L",
      series: "landscape",
      title: "21L · REMEMBER 2026",
      capcutTitle: "remember 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 55,
      durationSec: 28.8,
      aspect: "1:1",
      usageCount: 667,
      sourceUrl: "https://www.capcut.com/template-detail/remember-2026/7705021327484128533",
      capcutUrl: "https://www.capcut.com/template-detail/remember-2026/7705021327484128533",
      shareUrl: "https://www.capcut.com/tv2/ZSpcHakVe/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-21l.jpg",
      summary: "순간들을 모으는 모먼트 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #moments #2026 #recap #memories #trending. 55컷을 채우면 28.8초 정방형 1:1 영상이 되고, 2026-11-27 확인 기준 사용 667회·좋아요 189개입니다.",
      tips: [
        "한 컷에 약 0.52초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "정방형 1:1 — 인스타 피드에 그대로 올리는 비율입니다. 인물을 중앙에 두고 위아래 여백을 남겨 찍으면 크롭이 편합니다.",
        "필요한 컷이 55장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#moments",
        "#2026",
        "#recap",
        "#memories",
        "#trending"
      ],
      stats: { label: "CapCut 반응", value: "사용 667회 · 좋아요 189개" },
      publishedAt: "2026-11-06",
      verifiedAt: "2026-11-27",
      note: "lnk.bio 목록에는 LANDSCAPE로 올라와 있지만 CapCut 페이지의 실제 화면 비율은 1:1입니다.",
      origin: "seed"
    },
    {
      id: "jc-22l",
      label: "22L",
      series: "landscape",
      title: "22L · 2026 MOMENTS",
      capcutTitle: "2026moments",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 50,
      durationSec: 18.4,
      aspect: "16:9",
      usageCount: 275,
      sourceUrl: "https://www.capcut.com/template-detail/2026moments/7710855562572877074",
      capcutUrl: "https://www.capcut.com/template-detail/2026moments/7710855562572877074",
      shareUrl: "https://www.capcut.com/tv2/ZSsd9dpcy/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-22l.jpg",
      summary: "여행 장면 · 순간들을 모으는 모먼트 구성입니다. CapCut 페이지 해시태그는 #travel #moments #2026recap #2026dump #2026. 50컷을 채우면 18.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 275회·좋아요 90개입니다.",
      tips: [
        "컷당 0.37초 — 눈으로 따라가기 어려운 속도라 비슷한 구도의 컷을 여러 장 준비해 두면 편합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "50컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 50장을 먼저 표시해 두세요."
      ],
      tags: [
        "#travel",
        "#moments",
        "#2026recap",
        "#2026dump",
        "#2026"
      ],
      stats: { label: "CapCut 반응", value: "사용 275회 · 좋아요 90개" },
      publishedAt: "2026-11-22",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-23l",
      label: "23L",
      series: "landscape",
      title: "23L · 2026 MOMENTS",
      capcutTitle: "2026 moments",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 32,
      durationSec: 31.4,
      aspect: "16:9",
      usageCount: 148,
      sourceUrl: "https://www.capcut.com/template-detail/2026-moments/7710642470580866322",
      capcutUrl: "https://www.capcut.com/template-detail/2026-moments/7710642470580866322",
      shareUrl: "https://www.capcut.com/tv2/ZSs8c94YE/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-23l.jpg",
      summary: "여행 장면 · 지난 시간을 정리하는 리캡 구성입니다. CapCut 페이지 해시태그는 #travel #vlog #recap #2026 #mytemplatepro. 32컷을 채우면 31.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 148회·좋아요 33개입니다.",
      tips: [
        "1컷에 0.98초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 32장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#travel",
        "#vlog",
        "#recap",
        "#2026",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 148회 · 좋아요 33개" },
      publishedAt: "2026-11-21",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-24l",
      label: "24L",
      series: "landscape",
      title: "24L · 2026 x Training season",
      capcutTitle: "2026 x season",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 39,
      durationSec: 32.3,
      aspect: "16:9",
      usageCount: 1053,
      sourceUrl: "https://www.capcut.com/template-detail/2026-x-season/7711678965575879943",
      capcutUrl: "https://www.capcut.com/template-detail/2026-x-season/7711678965575879943",
      shareUrl: "https://www.capcut.com/tv2/ZSsFv7Fde/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-24l.jpg",
      summary: "트레이닝 시즌 · 크리에이터 프로 템플릿 구성입니다. CapCut 페이지 해시태그는 #trainingseason #mytemplatepro #2026 #moments #recap. 39컷을 채우면 32.3초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 1,053회·좋아요 496개입니다.",
      tips: [
        "한 컷에 약 0.83초씩 머뭅니다. 걷기·물결처럼 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "39컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#trainingseason",
        "#mytemplatepro",
        "#2026",
        "#moments",
        "#recap"
      ],
      stats: { label: "CapCut 반응", value: "사용 1,053회 · 좋아요 496개" },
      publishedAt: "2026-11-24",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-25l",
      label: "25L",
      series: "landscape",
      title: "25L · 2026 IS",
      capcutTitle: "2026 is",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 34,
      durationSec: 22.2,
      aspect: "16:9",
      usageCount: 37,
      sourceUrl: "https://www.capcut.com/template-detail/2026-is/7712112988639038728",
      capcutUrl: "https://www.capcut.com/template-detail/2026-is/7712112988639038728",
      shareUrl: "https://www.capcut.com/tv2/ZSsMqtEdv/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-25l.jpg",
      summary: "지난 시간을 정리하는 리캡 · 여행 장면 구성입니다. CapCut 페이지 해시태그는 #comestoanend #recap #vlog #travel #mytemplatepro. 34컷을 채우면 22.2초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 37회·좋아요 3개입니다.",
      tips: [
        "컷당 0.65초 리듬입니다. 같은 장소에서 각도만 바꿔 찍은 컷을 3~4개 준비하면 채우기 쉽습니다.",
        "16:9 가로 구성이라 영상이 넓게 보입니다. 가로 촬영이 어려우면 세로 원본의 위아래를 잘라 넣어도 됩니다.",
        "컷이 34장이라 시간순으로만 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#comestoanend",
        "#recap",
        "#vlog",
        "#travel",
        "#mytemplatepro"
      ],
      stats: { label: "CapCut 반응", value: "사용 37회 · 좋아요 3개" },
      publishedAt: "2026-11-25",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "jc-26l",
      label: "26L",
      series: "landscape",
      title: "26L · THE END OF 2026",
      capcutTitle: "the end of 2026",
      creator: { handle: "@justcreate_1", name: "JustCreate", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 30,
      durationSec: 31.1,
      aspect: "16:9",
      usageCount: 113,
      sourceUrl: "https://www.capcut.com/template-detail/the-end-of-2026/7708246142642916615",
      capcutUrl: "https://www.capcut.com/template-detail/the-end-of-2026/7708246142642916615",
      shareUrl: "https://www.capcut.com/tv2/ZSsS2b5e9/",
      dmKeyword: null,
      thumbnail: "assets/thumbs/jc-26l.jpg",
      summary: "순간들을 모으는 모먼트 · 연말 마무리 구성입니다. CapCut 페이지 해시태그는 #moments #2026 #theend #2026recap #2026dump. 30컷을 채우면 31.1초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 113회·좋아요 82개입니다.",
      tips: [
        "1컷에 1.0초씩 쓰이니, 같은 장면을 두 번 찍어 둘 중 흔들리지 않은 쪽을 쓰세요.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "30컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#moments",
        "#2026",
        "#theend",
        "#2026recap",
        "#2026dump"
      ],
      stats: { label: "CapCut 반응", value: "사용 113회 · 좋아요 82개" },
      publishedAt: "2026-11-15",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    /* ---------- @srm.template · CapCut 템플릿 16건 (가로 16:9) ----------
       대표님이 준 template-detail 16개 주소를 2026-11-27 직접 열어 값이 있는
       페이지만 수록했습니다. 모두 가로 16:9 · 크리에이터 srm(CapCut 표기).
       같은 이름의 인스타 릴스 항목이 이미 있는 건은 note에 그 사실을 적었습니다. */
    {
      id: "srmc-01",
      title: "2026 RECAP",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 53,
      durationSec: 22.8,
      aspect: "16:9",
      usageCount: 215,
      sourceUrl: "https://www.capcut.com/template-detail/2026-RECAP/7709862587952827669",
      capcutUrl: "https://www.capcut.com/template-detail/2026-RECAP/7709862587952827669",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-01.jpg",
      summary: "지난 시간을 정리하는 리캡 · 기억을 모으는 메모리 구성입니다. CapCut 페이지 해시태그는 #2026 #recap #memories #moments #theend. 53컷을 채우면 22.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 215회·좋아요 43개입니다.",
      tips: [
        "컷당 0.43초 — 같은 장면을 각도만 바꿔 여러 컷 찍어 두면 채우기 쉽습니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "필요한 컷이 53장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#2026",
        "#recap",
        "#memories",
        "#moments",
        "#theend"
      ],
      stats: { label: "CapCut 반응", value: "사용 215회 · 좋아요 43개" },
      publishedAt: "2026-11-19",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 20컷 · 22.8초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 53컷 · 22.8초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-02",
      title: "HAPPY BIRTHDAY BABY",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "celebration"
      ],
      tool: "capcut",
      clipCount: 39,
      durationSec: 24.2,
      aspect: "16:9",
      usageCount: 42,
      sourceUrl: "https://www.capcut.com/template-detail/HAPPY-BIRTHDAY-BABY/7712480303746387221",
      capcutUrl: "https://www.capcut.com/template-detail/HAPPY-BIRTHDAY-BABY/7712480303746387221",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-02.jpg",
      summary: "생일 축하 · 가족의 순간 구성입니다. CapCut 페이지 해시태그는 #happybirthday #familymoments #babyvlog #cinematic. 39컷을 채우면 24.2초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 42회·좋아요 10개입니다.",
      tips: [
        "한 컷에 약 0.62초씩 머뭅니다. 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "39컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#happybirthday",
        "#familymoments",
        "#babyvlog",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 42회 · 좋아요 10개" },
      publishedAt: "2026-11-26",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 16컷 · 24.2초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 39컷 · 24.2초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-03",
      title: "CINEMA VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 43,
      durationSec: 19.8,
      aspect: "16:9",
      usageCount: 129,
      sourceUrl: "https://www.capcut.com/template-detail/CINEMA-VLOG/7711287059822136577",
      capcutUrl: "https://www.capcut.com/template-detail/CINEMA-VLOG/7711287059822136577",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-03.jpg",
      summary: "시네마틱 톤 · 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #cinema. 43컷을 채우면 19.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 129회·좋아요 20개입니다.",
      tips: [
        "컷당 0.46초 리듬입니다. 장소가 바뀌는 컷을 앞쪽에 몰아 두면 흐름이 분명해집니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "필요한 컷이 43장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#cinema"
      ],
      stats: { label: "CapCut 반응", value: "사용 129회 · 좋아요 20개" },
      publishedAt: "2026-11-23",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 17컷 · 19.9초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 43컷 · 19.8초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-04",
      title: "DAILY VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily"
      ],
      tool: "capcut",
      clipCount: 58,
      durationSec: 16.7,
      aspect: "16:9",
      usageCount: 209,
      sourceUrl: "https://www.capcut.com/template-detail/DAILY-VLOG/7710263438764805397",
      capcutUrl: "https://www.capcut.com/template-detail/DAILY-VLOG/7710263438764805397",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-04.jpg",
      summary: "시네마틱 톤 · 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #dailyvlog #cinema #daily. 58컷을 채우면 16.7초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 209회·좋아요 45개입니다.",
      tips: [
        "한 컷이 약 0.29초로 아주 짧습니다. 컷마다 피사체가 한눈에 읽혀야 흐름이 살아납니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "58컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 58장을 먼저 표시해 두세요."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#dailyvlog",
        "#cinema",
        "#daily"
      ],
      stats: { label: "CapCut 반응", value: "사용 209회 · 좋아요 45개" },
      publishedAt: "2026-11-20",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 17컷 · 16.7초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 58컷 · 16.7초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-05",
      title: "BIRTHDAY CINEMATIC",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "celebration",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 53,
      durationSec: 23.8,
      aspect: "16:9",
      usageCount: 347,
      sourceUrl: "https://www.capcut.com/template-detail/BIRTHDAY-CINEMATIC/7709516209988914453",
      capcutUrl: "https://www.capcut.com/template-detail/BIRTHDAY-CINEMATIC/7709516209988914453",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-05.jpg",
      summary: "시네마틱 톤 · 생일 구성입니다. CapCut 페이지 해시태그는 #cinematic #birthaday #moments #happybirthday. 53컷을 채우면 23.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 347회·좋아요 38개입니다.",
      tips: [
        "컷당 0.45초 — 같은 장면을 각도만 바꿔 여러 컷 찍어 두면 채우기 쉽습니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "필요한 컷이 53장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#cinematic",
        "#birthaday",
        "#moments",
        "#happybirthday"
      ],
      stats: { label: "CapCut 반응", value: "사용 347회 · 좋아요 38개" },
      publishedAt: "2026-11-18",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 22컷 · 23.8초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 53컷 · 23.8초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-06",
      title: "GOODBYE 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 17,
      durationSec: 20.1,
      aspect: "16:9",
      usageCount: 101,
      sourceUrl: "https://www.capcut.com/template-detail/GOODBYE-2026/7709133538150436102",
      capcutUrl: "https://www.capcut.com/template-detail/GOODBYE-2026/7709133538150436102",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-06.jpg",
      summary: "2026년과의 작별 · 기억을 모으는 메모리 구성입니다. CapCut 페이지 해시태그는 #goodbye2026 #2026 #memories #cinematic. 17컷을 채우면 20.1초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 101회·좋아요 16개입니다.",
      tips: [
        "한 컷이 1.2초로 길어 흔들림이 드러납니다. 거치대에 올려 찍은 컷을 권합니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "17컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#goodbye2026",
        "#2026",
        "#memories",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 101회 · 좋아요 16개" },
      publishedAt: "2026-11-17",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-07",
      title: "THANK YOU 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 18,
      durationSec: 29.6,
      aspect: "16:9",
      usageCount: 792,
      sourceUrl: "https://www.capcut.com/template-detail/THANK-YOU-2026/7708717651635375412",
      capcutUrl: "https://www.capcut.com/template-detail/THANK-YOU-2026/7708717651635375412",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-07.jpg",
      summary: "2026년 감사 인사 · 한 해를 되짚는 연말 결산 구성입니다. CapCut 페이지 해시태그는 #thankyou2026 #2026recap #goodbye2026 #memories #recap. 18컷을 채우면 29.6초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 792회·좋아요 391개입니다.",
      tips: [
        "컷당 1.6초 — 오래 머무르니 구도가 단정한 컷을 골라야 합니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "컷이 18장이라 시간순으로 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#thankyou2026",
        "#2026recap",
        "#goodbye2026",
        "#memories",
        "#recap"
      ],
      stats: { label: "CapCut 반응", value: "사용 792회 · 좋아요 391개" },
      publishedAt: "2026-11-16",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 18컷 · 29.7초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 18컷 · 29.6초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-08",
      title: "WEDDING TEASER",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "celebration",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 31,
      durationSec: 16.2,
      aspect: "16:9",
      usageCount: 2118,
      sourceUrl: "https://www.capcut.com/template-detail/WEDDING-TEASER/7707982285311659284",
      capcutUrl: "https://www.capcut.com/template-detail/WEDDING-TEASER/7707982285311659284",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-08.jpg",
      summary: "시네마틱 톤 · 웨딩 구성입니다. CapCut 페이지 해시태그는 #cinematic #wedding #teaser. 31컷을 채우면 16.2초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 2,118회·좋아요 288개입니다.",
      tips: [
        "한 컷에 약 0.52초씩 머뭅니다. 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "31컷이면 하루치 촬영으로 충분합니다. 아침·낮·저녁으로 나눠 찍으면 흐름이 생깁니다."
      ],
      tags: [
        "#cinematic",
        "#wedding",
        "#teaser"
      ],
      stats: { label: "CapCut 반응", value: "사용 2,118회 · 좋아요 288개" },
      publishedAt: "2026-11-14",
      verifiedAt: "2026-11-27",
      note: "카탈로그에 같은 이름의 인스타 릴스 항목이 따로 있습니다(9:16 · 11컷 · 16.2초). 이 항목은 CapCut 템플릿 페이지 값(16:9 · 31컷 · 16.2초)입니다.",
      origin: "seed"
    },
    {
      id: "srmc-09",
      title: "GOODBYE 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 17,
      durationSec: 19.7,
      aspect: "16:9",
      usageCount: 147,
      sourceUrl: "https://www.capcut.com/template-detail/GOODBYE-2026/7707644769098337557",
      capcutUrl: "https://www.capcut.com/template-detail/GOODBYE-2026/7707644769098337557",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-09.jpg",
      summary: "시네마틱 톤 · 2026년과의 작별 구성입니다. CapCut 페이지 해시태그는 #cinematic #goodbye2026 #2026 #recap #moments. 17컷을 채우면 19.7초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 147회·좋아요 16개입니다.",
      tips: [
        "컷당 1.2초 — 오래 머무르니 구도가 단정한 컷을 골라야 합니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "컷이 17장이라 시간순으로 늘어놓아도 이야기가 됩니다. 날짜별로 폴더를 나눠 두세요."
      ],
      tags: [
        "#cinematic",
        "#goodbye2026",
        "#2026",
        "#recap",
        "#moments"
      ],
      stats: { label: "CapCut 반응", value: "사용 147회 · 좋아요 16개" },
      publishedAt: "2026-11-13",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-10",
      title: "CINEMATIC VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "cinematic",
        "daily"
      ],
      tool: "capcut",
      clipCount: 56,
      durationSec: 26.4,
      aspect: "16:9",
      usageCount: 666,
      sourceUrl: "https://www.capcut.com/template-detail/CINEMATIC-VLOG/7704704485154622741",
      capcutUrl: "https://www.capcut.com/template-detail/CINEMATIC-VLOG/7704704485154622741",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-10.jpg",
      summary: "시네마틱 톤 · 브이로그 구성입니다. CapCut 페이지 해시태그는 #cinematic #vlog #cinema #dailycinema. 56컷을 채우면 26.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 666회·좋아요 102개입니다.",
      tips: [
        "한 컷에 약 0.47초씩 머뭅니다. 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "56컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 56장을 먼저 표시해 두세요."
      ],
      tags: [
        "#cinematic",
        "#vlog",
        "#cinema",
        "#dailycinema"
      ],
      stats: { label: "CapCut 반응", value: "사용 666회 · 좋아요 102개" },
      publishedAt: "2026-11-05",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-11",
      title: "NEW CHAPTER 2027",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 1,
      durationSec: 14.2,
      aspect: "16:9",
      usageCount: 205,
      sourceUrl: "https://www.capcut.com/template-detail/NEW-CHAPTER-2027/7701244335483817237",
      capcutUrl: "https://www.capcut.com/template-detail/NEW-CHAPTER-2027/7701244335483817237",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-11.jpg",
      summary: "2027년 새 출발 · 2026년과의 작별 구성입니다. CapCut 페이지 해시태그는 #welcome2027 #goodbye2026 #happynewyear. 1컷을 채우면 14.2초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 205회·좋아요 39개입니다.",
      tips: [
        "컷당 14.2초 — 오래 머무르니 구도가 단정한 컷을 골라야 합니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "1컷만 채우면 되니 사진 몇 장으로도 완성됩니다."
      ],
      tags: [
        "#welcome2027",
        "#goodbye2026",
        "#happynewyear"
      ],
      stats: { label: "CapCut 반응", value: "사용 205회 · 좋아요 39개" },
      publishedAt: "2026-10-27",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-12",
      title: "TRAVEL VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "travel",
        "daily"
      ],
      tool: "capcut",
      clipCount: 58,
      durationSec: 24.9,
      aspect: "16:9",
      usageCount: 226,
      sourceUrl: "https://www.capcut.com/template-detail/TRAVEL-VLOG/7700822053296885012",
      capcutUrl: "https://www.capcut.com/template-detail/TRAVEL-VLOG/7700822053296885012",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-12.jpg",
      summary: "여행 브이로그 · 브이로그 구성입니다. CapCut 페이지 해시태그는 #travelvlog #vlog #diary #trip. 58컷을 채우면 24.9초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 226회·좋아요 34개입니다.",
      tips: [
        "한 컷이 약 0.43초로 아주 짧습니다. 컷마다 피사체가 한눈에 읽혀야 흐름이 살아납니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "58컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 58장을 먼저 표시해 두세요."
      ],
      tags: [
        "#travelvlog",
        "#vlog",
        "#diary",
        "#trip"
      ],
      stats: { label: "CapCut 반응", value: "사용 226회 · 좋아요 34개" },
      publishedAt: "2026-10-26",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-13",
      title: "TRAVEL VLOG",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "travel",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 57,
      durationSec: 26.8,
      aspect: "16:9",
      usageCount: 863,
      sourceUrl: "https://www.capcut.com/template-detail/TRAVEL-VLOG/7697512273450978581",
      capcutUrl: "https://www.capcut.com/template-detail/TRAVEL-VLOG/7697512273450978581",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-13.jpg",
      summary: "여행 · 브이로그 구성입니다. CapCut 페이지 해시태그는 #travel #vlog #cinematic. 57컷을 채우면 26.8초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 863회·좋아요 142개입니다.",
      tips: [
        "컷당 0.47초 리듬입니다. 장소가 바뀌는 컷을 앞쪽에 몰아 두면 흐름이 분명해집니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "필요한 컷이 57장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#travel",
        "#vlog",
        "#cinematic"
      ],
      stats: { label: "CapCut 반응", value: "사용 863회 · 좋아요 142개" },
      publishedAt: "2026-10-17",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-14",
      title: "REMEMBER 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 71,
      durationSec: 27.0,
      aspect: "16:9",
      usageCount: 381,
      sourceUrl: "https://www.capcut.com/template-detail/REMEMBER-2026/7697255752221904180",
      capcutUrl: "https://www.capcut.com/template-detail/REMEMBER-2026/7697255752221904180",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-14.jpg",
      summary: "기억 · 시네마틱 톤 구성입니다. CapCut 페이지 해시태그는 #remember #2026 #cinematic #moments #vlog. 71컷을 채우면 27.0초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 381회·좋아요 69개입니다.",
      tips: [
        "한 컷이 약 0.38초로 아주 짧습니다. 컷마다 피사체가 한눈에 읽혀야 흐름이 살아납니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "71컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 71장을 먼저 표시해 두세요."
      ],
      tags: [
        "#remember",
        "#2026",
        "#cinematic",
        "#moments",
        "#vlog"
      ],
      stats: { label: "CapCut 반응", value: "사용 381회 · 좋아요 69개" },
      publishedAt: "2026-10-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-15",
      title: "100 MOMENTS OF 2026",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 110,
      durationSec: 34.4,
      aspect: "16:9",
      usageCount: 289,
      sourceUrl: "https://www.capcut.com/template-detail/100-MOMENTS-OF-2026/7697157166003670292",
      capcutUrl: "https://www.capcut.com/template-detail/100-MOMENTS-OF-2026/7697157166003670292",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-15.jpg",
      summary: "한 해를 되짚는 연말 결산 · 100컷 모음 구성입니다. CapCut 페이지 해시태그는 #2026recap #100clips #memories #yearrecap. 110컷을 채우면 34.4초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 289회·좋아요 38개입니다.",
      tips: [
        "컷당 0.31초 — 같은 장면을 각도만 바꿔 여러 컷 찍어 두면 채우기 쉽습니다.",
        "16:9 가로 구성이라 화면이 넓게 보입니다. 풍경·군중 장면이 잘 어울립니다.",
        "필요한 컷이 110장이라 촬영 전에 장면 목록을 적어 두면 편집이 절반으로 줄어듭니다."
      ],
      tags: [
        "#2026recap",
        "#100clips",
        "#memories",
        "#yearrecap"
      ],
      stats: { label: "CapCut 반응", value: "사용 289회 · 좋아요 38개" },
      publishedAt: "2026-10-16",
      verifiedAt: "2026-11-27",
      origin: "seed"
    },
    {
      id: "srmc-16",
      title: "MY 2026 MOVIE",
      creator: { handle: "@srm.template", name: "SRM", platform: "capcut" },
      purposes: [
        "daily",
        "cinematic"
      ],
      tool: "capcut",
      clipCount: 43,
      durationSec: 23.5,
      aspect: "16:9",
      usageCount: 456,
      sourceUrl: "https://www.capcut.com/template-detail/MY-2026-MOVIE/7695427416310730005",
      capcutUrl: "https://www.capcut.com/template-detail/MY-2026-MOVIE/7695427416310730005",
      dmKeyword: null,
      thumbnail: "assets/thumbs/srmc-16.jpg",
      summary: "영화 같은 구성 · 연말 마무리 구성입니다. CapCut 페이지 해시태그는 #2026 #movie #theend #cinematic #recap. 43컷을 채우면 23.5초 가로 16:9 영상이 되고, 2026-11-27 확인 기준 사용 456회·좋아요 70개입니다.",
      tips: [
        "한 컷에 약 0.55초씩 머뭅니다. 움직임이 있는 컷을 넣으면 정지 사진보다 자연스럽습니다.",
        "가로 16:9 — 유튜브·TV 재생에 맞는 비율입니다. 세로 촬영본은 좌우가 크게 잘리니 가로로 찍은 컷을 준비하세요.",
        "43컷을 미리 골라 두는 것이 핵심입니다. 사진 앨범에서 즐겨찾기로 43장을 먼저 표시해 두세요."
      ],
      tags: [
        "#2026",
        "#movie",
        "#theend",
        "#cinematic",
        "#recap"
      ],
      stats: { label: "CapCut 반응", value: "사용 456회 · 좋아요 70개" },
      publishedAt: "2026-10-11",
      verifiedAt: "2026-11-27",
      origin: "seed"
    }
  ]
};
