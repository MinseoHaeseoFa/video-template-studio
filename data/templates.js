/* ============================================================
   Video Template Studio · seed data
   ------------------------------------------------------------
   모든 항목은 2026-11-27 김비서가 브라우저로 직접 열어 확인한 공개
   템플릿입니다. 확인하지 못한 값은 null 로 두고 화면에서 "미기재"로
   표시합니다. 추정값을 넣지 마세요.

   필드
   - id            고유 id (영문 소문자·하이픈)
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
    note: "수록된 11건은 모두 2026-11-27에 원문 페이지를 직접 열어 제목·클립 수·길이를 확인한 공개 템플릿입니다."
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
  ]
};
