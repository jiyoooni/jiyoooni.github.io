// ============================================================
//  포트폴리오 내용은 이 파일만 고치면 됩니다.
//  - type: "web" | "video" | "both"
//  - thumb: 이미지 경로 (예: "assets/cafe-thumb.jpg"). 비워두면 색상 그라디언트가 나옵니다.
//  - video: 유튜브 또는 Vimeo 임베드 주소 (예: "https://www.youtube.com/embed/영상ID")
//  - link: 실제 사이트 주소 (웹 작업일 때)
// ============================================================

const SITE = {
  name: "jiyoooni",
  role: "Web Designer & Video Editor",
  intro: "브랜드의 첫인상을 화면과 영상으로 설계합니다.",
  // 쇼릴 영상 임베드 주소. 비워두면 자리표시 화면이 나옵니다.
  showreel: "",
  email: "hello@example.com",
  instagram: "https://instagram.com/",
  behance: "https://behance.net/",
  youtube: "https://youtube.com/",
};

const PROJECTS = [
  {
    title: "카페 브랜드 리뉴얼",
    client: "OO Coffee",
    year: 2026,
    type: "both",
    tags: ["랜딩페이지", "브랜드 필름"],
    thumb: "",
    color: ["#ff7a59", "#ffb36b"],
    summary: "리뉴얼 오픈에 맞춘 랜딩페이지와 30초 브랜드 필름을 함께 제작했습니다.",
    role: "웹디자인, 촬영 디렉션, 편집, 색보정",
    process: "브랜드 키워드 3개를 먼저 정하고, 웹 컬러와 영상 톤을 같은 팔레트로 맞췄습니다.",
    result: "오픈 첫 달 예약 문의 2배, 인스타그램 릴스 조회수 12만 회",
    video: "",
    link: "",
  },
  {
    title: "스타트업 서비스 소개 사이트",
    client: "OO Lab",
    year: 2026,
    type: "web",
    tags: ["UI 디자인", "반응형"],
    thumb: "",
    color: ["#5b6cff", "#9b7bff"],
    summary: "B2B SaaS 서비스의 소개 사이트를 기획부터 디자인까지 맡았습니다.",
    role: "정보 구조 설계, UI 디자인, 디자인 시스템",
    process: "고객 인터뷰에서 나온 질문 순서대로 섹션을 배치해 스크롤만으로 이해되도록 구성했습니다.",
    result: "가입 전환율 1.8% → 3.1%",
    video: "",
    link: "",
  },
  {
    title: "뷰티 브랜드 숏폼 시리즈",
    client: "OO Beauty",
    year: 2025,
    type: "video",
    tags: ["릴스", "쇼츠", "모션그래픽"],
    thumb: "",
    color: ["#ff5fa2", "#ffc2d9"],
    summary: "신제품 런칭을 위한 15초 숏폼 영상 8편을 편집했습니다.",
    role: "편집, 자막 디자인, 모션그래픽",
    process: "첫 1초 안에 제품이 보이도록 컷 구성을 통일하고, 자막 템플릿을 만들어 시리즈 톤을 유지했습니다.",
    result: "시리즈 누적 조회수 80만 회",
    video: "",
    link: "",
  },
  {
    title: "개인 유튜버 채널 편집",
    client: "OO 채널",
    year: 2025,
    type: "video",
    tags: ["유튜브", "롱폼"],
    thumb: "",
    color: ["#1fb88a", "#a6f0c6"],
    summary: "브이로그 채널의 주간 영상 편집과 썸네일 디자인을 담당했습니다.",
    role: "편집, 썸네일, 채널 아트",
    process: "",
    result: "6개월간 구독자 3천 → 2만 명",
    video: "",
    link: "",
  },
  {
    title: "병원 홈페이지 리디자인",
    client: "OO 치과",
    year: 2025,
    type: "web",
    tags: ["리디자인", "모바일"],
    thumb: "",
    color: ["#2fa4ff", "#b8e2ff"],
    summary: "오래된 병원 홈페이지를 모바일 중심으로 다시 설계했습니다.",
    role: "UX 개선, UI 디자인",
    process: "예약 버튼까지의 단계를 5단계에서 2단계로 줄였습니다.",
    result: "모바일 예약 비율 40% 증가",
    video: "",
    link: "",
  },
  {
    title: "전시 홍보 영상 + 웹 포스터",
    client: "OO Gallery",
    year: 2024,
    type: "both",
    tags: ["홍보영상", "이벤트 페이지"],
    thumb: "",
    color: ["#222222", "#777777"],
    summary: "전시 오프닝을 위한 티저 영상과 원페이지 이벤트 사이트를 제작했습니다.",
    role: "아트디렉션, 편집, 웹디자인",
    process: "",
    result: "",
    video: "",
    link: "",
  },
];

const ABOUT = {
  text: [
    "웹디자인과 영상편집을 함께 하는 디자이너입니다.",
    "화면 속 디자인과 움직이는 영상이 같은 이야기를 하도록, 브랜드의 톤을 처음부터 끝까지 맞추는 일을 좋아합니다.",
  ],
  tools: ["Figma", "Photoshop", "Illustrator", "Premiere Pro", "After Effects", "DaVinci Resolve"],
  career: [
    { period: "2024 — 현재", desc: "프리랜서 웹디자이너 · 영상편집자" },
    { period: "2022 — 2024", desc: "OO 에이전시 디자이너" },
  ],
};
