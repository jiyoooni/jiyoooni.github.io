// ============================================================
//  포트폴리오 내용은 이 파일만 고치면 됩니다.
//  이미지/영상 파일은 assets 폴더에 넣고 경로를 적어주세요.
// ============================================================

const SITE = {
  name: "김지연",
  handle: "jiyoooni",
  role: "Web Designer × Video Editor",
  // 첫 화면 큰 문구 (두 줄)
  headline: ["화면을 설계하고,", "장면을 편집합니다."],
  intro:
    "8년 차 웹디자이너이자 영상편집자. 브랜드 쇼핑몰과 분양 랜딩페이지를 기획·디자인·퍼블리싱하고, 치과·여성건강 채널의 롱폼과 숏폼을 편집해 수십만 조회수를 만들었습니다.",
  email: "", // 공개해도 되는 이메일을 넣으면 Contact에 표시됩니다
  instagram: "",
  links: [
    { label: "네이버 블로그", url: "https://m.blog.naver.com/jiyeon9770" },
    { label: "티스토리", url: "https://jiyeoncreative.tistory.com" },
    { label: "GitHub", url: "https://github.com/jiyoooni" },
  ],
};

// 첫 화면 숫자 하이라이트
const STATS = [
  { value: "20.7만", label: "유튜브 롱폼 최고 조회수" },
  { value: "18.9만", label: "인스타 릴스 최고 조회수" },
  { value: "16.5만", label: "블로그 누적 방문자" },
  { value: "13+", label: "웹사이트 · 랜딩페이지" },
];

// ---------------- VIDEO : 롱폼 ----------------
// youtube: 유튜브 영상 ID (youtu.be/ 뒤의 값)
const LONGFORM = [
  {
    youtube: "-BotL9wWALc",
    title: "잇몸 망치는 vs 치아 살리는 워터픽 사용법",
    client: "더서울치과 · 치아형제톡",
    views: "20.7만",
    date: "2026.04",
    length: "6:14",
    thumb: "assets/video/yt--BotL9wWALc.jpg",
    featured: true,
    role: "컷 편집 · 자막 · 썸네일",
  },
  {
    youtube: "BKeXVg7P8qU",
    title: "2027년 임플란트 보험 확대｜65세 이상, 지금 할까 기다릴까?",
    client: "더서울치과 · 치아형제톡",
    views: "3.1만",
    date: "2026.11",
    length: "9:48",
    thumb: "assets/video/yt-BKeXVg7P8qU.jpg",
  },
  {
    youtube: "L3yVmeccpYM",
    title: "치아 사이에 음식이 끼는 이유 해결법 알려드립니다",
    client: "더서울치과 · 치아형제톡",
    views: "13.6만",
    date: "2026.04",
    length: "8:26",
    thumb: "assets/video/yt-L3yVmeccpYM.jpg",
  },
  {
    youtube: "WzPG2VuLXlo",
    title: "임플란트 잇몸뼈가 없어도 가능할까? 뼈이식 권하면 '이 말' 해보세요",
    client: "더서울치과 · 치아형제톡",
    views: "10만",
    date: "2026.03",
    length: "5:47",
    thumb: "assets/video/yt-WzPG2VuLXlo.jpg",
  },
];

// ---------------- VIDEO : 숏폼 ----------------
// 내 숏츠 파일을 올리려면:
//   1) mp4 파일을 assets/shorts 폴더에 넣고
//   2) 아래 목록에 { video: "assets/shorts/파일이름.mp4", ... } 를 추가하세요.
//   video가 있으면 사이트에서 바로 재생되고, 없으면 instagram/youtube 링크로 재생됩니다.
//   thumb을 비워두면 영상 첫 장면이 썸네일이 됩니다.
const SHORTS = [
  {
    title: "관계 중 방귀 소리, 혹시 질이 늘어난 걸까요?",
    client: "닥터윰 · 여성건강",
    views: "23.8만",
    platform: "youtube",
    id: "O0gHGrqJ6Kc",
    thumb: "assets/shorts/yt-O0gHGrqJ6Kc.jpg",
    video: "",
  },
  {
    title: "임신 중 성관계 5가지 팩트체크",
    client: "닥터윰 · 여성건강",
    views: "18.9만",
    platform: "instagram",
    id: "DhWOhaaBTTz",
    thumb: "assets/shorts/ig-DhWOhaaBTTz.jpg",
    video: "",
  },
  {
    title: "관계 안 하면 다시 좁아질까?",
    client: "닥터윰 · 여성건강",
    views: "14만",
    platform: "instagram",
    id: "DhCs06jNO_c",
    thumb: "assets/shorts/ig-DhCs06jNO_c.jpg",
    video: "",
  },
  {
    title: "관계를 많이 하면 검어진다?",
    client: "닥터윰 · 여성건강",
    views: "10만",
    platform: "instagram",
    id: "DgoUl1KOMaT",
    thumb: "assets/shorts/ig-DgoUl1KOMaT.jpg",
    video: "",
  },
  {
    title: "입 벌릴 때 턱이 휘면 병원 가야 할까?",
    client: "박보라 원장 · 턱관절",
    badge: "NEW",
    video: "assets/shorts/short-jaw.mp4",
    thumb: "assets/shorts/short-jaw.jpg",
  },
  {
    title: "서울대 치대 쌍둥이가 몰래 쓰던 공부법",
    client: "더서울치과 · 치아형제톡",
    badge: "NEW",
    video: "assets/shorts/short-study.mp4",
    thumb: "assets/shorts/short-study.jpg",
  },
  // 예시: 내가 가진 숏츠 파일 추가
  // { title: "숏츠 제목", client: "클라이언트", views: "5만", video: "assets/shorts/my-short-1.mp4", thumb: "" },
];

// ---------------- WEB : 분양 랜딩페이지 ----------------
const LANDINGS = {
  title: "분양 랜딩페이지",
  url: "https://firstfind.kr/",
  year: "2026",
  role: "기획 · UI 디자인 · 퍼블리싱",
  desc:
    "아파트 분양 현장별 모바일 랜딩페이지 7종. 계약 조건을 첫 화면에 보여주고, 입지·모델하우스·평면도를 지나 상담 신청으로 이어지는 전환 중심 구조로 설계했습니다.",
  items: [
    { name: "향남역 그로브 스위첸", url: "https://firstfind.kr/sites/switchen-hyangnam.html", shot: "assets/web/ff-switchen-hyangnam.jpg" },
    { name: "제일풍경채 광주 포에듀", url: "https://firstfind.kr/sites/jeil-gwangju.html", shot: "assets/web/ff-jeil-gwangju.jpg" },
    { name: "힐스테이트 구월아트파크", url: "https://firstfind.kr/sites/hillstate-guweol.html", shot: "assets/web/ff-hillstate-guweol.jpg" },
    { name: "엘리프 시흥 더프라임", url: "https://firstfind.kr/sites/elif-siheung.html", shot: "assets/web/ff-elif-siheung.jpg" },
    { name: "경기광주역 롯데캐슬 시그니처", url: "https://firstfind.kr/sites/lottecastle-guweol.html", shot: "assets/web/ff-lottecastle-guweol.jpg" },
    { name: "북오산 자이 드포레", url: "https://firstfind.kr/sites/site-xiosan.html", shot: "assets/web/ff-site-xiosan.jpg" },
    { name: "오산 헤리티지 자이", url: "https://firstfind.kr/sites/osanheritage.html", shot: "assets/web/ff-osanheritage.jpg" },
  ],
};

// ---------------- WEB : 브랜드 사이트 ----------------
const WEBSITES = [
  {
    title: "케이브랜즈몰",
    en: "KBRANDS MALL",
    year: "2024.11",
    tags: ["PC/모바일", "Cafe24"],
    img: "assets/web/kbrands.jpg",
    desc: "케이브랜즈의 캐주얼·여성 브랜드를 한곳에서 만나는 종합몰 리뉴얼. PC와 모바일에 최적화된 쇼핑몰을 기획, UI 설계, 퍼블리싱까지 직접 담당했습니다.",
    link: "", // 실제 사이트 주소를 넣어주세요
  },
  {
    title: "말본골프",
    en: "MALBON GOLF",
    year: "2021.01",
    tags: ["반응형 웹", "Cafe24"],
    img: "assets/web/malbon.jpg",
    desc: "캘리포니아 골프웨어 브랜드의 한국 론칭. 딱딱한 해외 쇼핑몰 느낌을 한국 감성에 맞춰 반응형 웹으로 기획, UI, 퍼블리싱을 진행했습니다.",
    link: "https://malbongolfkorea.com/",
  },
  {
    title: "베니토 MADE",
    en: "BENITO",
    year: "2020.07",
    tags: ["반응형 웹", "Cafe24"],
    img: "assets/web/benito.jpg",
    desc: "여성 의류 브랜드의 자체제작 라인 MADE 홍보 랜딩페이지. 많은 상품을 보기 쉽게 노출하도록 기획, 디자인, 퍼블리싱했습니다.",
    link: "https://benito.co.kr/made.html",
  },
  {
    title: "위러브유",
    en: "WE LOVE U",
    year: "2019.05",
    tags: ["반응형 웹", "워드프레스", "다국어"],
    img: "assets/web/weloveu.jpg",
    desc: "글로벌 복지단체 사이트. 지속적인 업로드를 위해 관리가 쉬운 커스텀 워드프레스로 구축하고, 다국어 UI와 웹표준에 신경 썼습니다.",
    link: "https://intlweloveu.org/",
  },
  {
    title: "글로벌바이블세미나",
    en: "GLOBAL BIBLE SEMINAR",
    year: "2018.05",
    tags: ["반응형 웹", "워드프레스"],
    img: "assets/web/seminar.jpg",
    desc: "전 세계 세미나 홍보 사이트. 다양한 언어를 제공하기 위한 UI와 웹표준에 신경 쓰며 기획, 디자인, 퍼블리싱했습니다.",
    link: "https://watvseminar.org/",
  },
  {
    title: "새노래",
    en: "NEW SONG",
    year: "2018.09",
    tags: ["반응형 웹", "UI 디자인"],
    img: "assets/web/newsong.jpg",
    desc: "음원 사이트를 벤치마킹해 개선점을 찾고, 기획·프로토타입·시안으로 개발팀과 협업해 반응형 웹 UI 디자인과 퍼블리싱을 맡았습니다.",
    link: "https://watvnewsong.org/home.wmc",
  },
];

// ---------------- 지원 분야별 섹션 순서 ----------------
// 주소 뒤에 ?for=web 을 붙이면 웹디자인 작업이 먼저 나옵니다. (기본 주소는 영상 먼저)
//   sections: 섹션 순서 / stats: 첫 화면 숫자 순서 (STATS의 몇 번째인지, 0부터)
const VIEWS = {
  web: { sections: ["web", "landing", "design", "video", "shorts", "channel"], stats: [3, 0, 1, 2] },
};

// ---------------- 콘텐츠 디자인 ----------------
// cat: event(이벤트·배너) / detail(상세페이지) / print(인쇄물) / illust(일러스트)
const DESIGN_CATS = { event: "이벤트 · 배너", detail: "상세페이지", print: "인쇄물", illust: "일러스트" };
const DESIGNS = [
  { title: "케이브랜즈몰 그랜드 오픈 기획전", cat: "event", img: "assets/design/kbrands-open.jpg", thumb: "assets/design/kbrands-open-thumb.jpg" },
  { title: "브랜드 연합전", cat: "event", img: "assets/design/brand-sale.jpg", thumb: "assets/design/brand-sale-thumb.jpg" },
  { title: "추석 빅세일", cat: "event", img: "assets/design/chuseok-sale.jpg", thumb: "assets/design/chuseok-sale-thumb.jpg" },
  { title: "TOP · PANTS 1+1", cat: "event", img: "assets/design/top-pants.jpg", thumb: "assets/design/top-pants-thumb.jpg" },
  { title: "Summer 감사제 SALE", cat: "event", img: "assets/design/summer-sale.jpg", thumb: "assets/design/summer-sale-thumb.jpg" },
  { title: "Flash Sale", cat: "event", img: "assets/design/flash-sale.jpg", thumb: "assets/design/flash-sale-thumb.jpg" },
  { title: "첫구매 웰컴 쿠폰", cat: "event", img: "assets/design/welcome-coupon.jpg", thumb: "assets/design/welcome-coupon-thumb.jpg" },
  { title: "플친맺고 쿠폰받자", cat: "event", img: "assets/design/kakao-coupon.jpg", thumb: "assets/design/kakao-coupon-thumb.jpg" },
  { title: "베니토 × 롯데카드 제휴 이벤트", cat: "event", img: "assets/design/lottecard.jpg", thumb: "assets/design/lottecard-thumb.jpg" },
  { title: "디아도라 브랜드 소개", cat: "detail", img: "assets/design/diadora.jpg", thumb: "assets/design/diadora-thumb.jpg" },
  { title: "MARCHEN 룩북", cat: "detail", img: "assets/design/marchen.jpg", thumb: "assets/design/marchen-thumb.jpg" },
  { title: "DUCK 기능성 패션 마스크", cat: "detail", img: "assets/design/duck-mask.jpg", thumb: "assets/design/duck-mask-thumb.jpg" },
  { title: "플라하반 오트밀", cat: "detail", img: "assets/design/flahavans-oat.jpg", thumb: "assets/design/flahavans-oat-thumb.jpg" },
  { title: "Pitchfix 골프 디봇툴", cat: "detail", img: "assets/design/pitchfix.jpg", thumb: "assets/design/pitchfix-thumb.jpg" },
  { title: "WaterWipes 물티슈", cat: "detail", img: "assets/design/waterwipes.jpg", thumb: "assets/design/waterwipes-thumb.jpg" },
  { title: "뉴욕베이글&키친 배너", cat: "print", img: "assets/design/bagel.jpg", thumb: "assets/design/bagel-thumb.jpg" },
  { title: "플라하반 리플렛", cat: "print", img: "assets/design/flahavans-leaflet.jpg", thumb: "assets/design/flahavans-leaflet-thumb.jpg" },
  { title: "The Scullery 리플렛", cat: "print", img: "assets/design/scullery-leaflet.jpg", thumb: "assets/design/scullery-leaflet-thumb.jpg" },
  { title: "The Scullery 제품 라벨", cat: "print", img: "assets/design/scullery-label.jpg", thumb: "assets/design/scullery-label-thumb.jpg" },
  { title: "Taste of Irish Food 에코백", cat: "print", img: "assets/design/irish-ecobag.jpg", thumb: "assets/design/irish-ecobag-thumb.jpg" },
  { title: "긴급재난지원금 안내 포스터", cat: "print", img: "assets/design/relief-poster.jpg", thumb: "assets/design/relief-poster-thumb.jpg" },
  { title: "찜질방 캐릭터", cat: "illust", img: "assets/design/sauna.jpg", thumb: "assets/design/sauna-thumb.jpg" },
  { title: "호랑이", cat: "illust", img: "assets/design/tiger.jpg", thumb: "assets/design/tiger-thumb.jpg" },
  { title: "장미와 소녀", cat: "illust", img: "assets/design/rose-girl.jpg", thumb: "assets/design/rose-girl-thumb.jpg" },
];

// ---------------- 콘텐츠 채널 ----------------
const CHANNELS = [
  {
    name: "네이버 블로그 · 유익한 정보",
    stat: "누적 방문 16.5만 · 이웃 1,201명",
    desc: "맛집·여행·일상과 건강 정보를 기록하는 블로그. 사진 편집과 썸네일까지 직접 만듭니다.",
    url: "https://m.blog.naver.com/jiyeon9770",
    img: "assets/web/blog-naver.jpg",
  },
  {
    name: "티스토리 · 지연로그",
    stat: "글 47개",
    desc: "생활 정보와 영상편집 노하우를 정리하는 블로그. 릴스 편집 공식 같은 실전 팁을 공유합니다.",
    url: "https://jiyeoncreative.tistory.com",
    img: "assets/web/blog-tistory.jpg",
  },
];

// ---------------- About ----------------
const ABOUT = {
  text: [
    "웹은 사람이 '어디를 눌러야 할지' 알게 만드는 일이고, 영상은 '끝까지 보게' 만드는 일이라고 생각합니다.",
    "그래서 랜딩페이지는 첫 화면에서 핵심 조건을 보여주고 상담까지 이어지게, 숏폼은 첫 1초 안에 궁금하게 만들도록 편집합니다. 기획부터 디자인, 퍼블리싱, 편집까지 혼자서도 끝까지 완성할 수 있습니다.",
  ],
  skills: [
    { group: "Web Design", items: ["Figma", "Photoshop", "Illustrator", "XD", "Sketch"] },
    { group: "Publishing", items: ["HTML5", "CSS3", "jQuery", "Cafe24", "WordPress"] },
    { group: "Video", items: ["Premiere Pro", "자막 · 모션", "썸네일 디자인", "숏폼 · 롱폼"] },
  ],
  career: [
    { year: "2026", desc: "퍼스트파인드 분양 랜딩페이지 7종 · 닥터윰 릴스 편집" },
    { year: "2026", desc: "더서울치과 유튜브 롱폼 · 숏츠 편집" },
    { year: "2024", desc: "케이브랜즈몰 리뉴얼 (Cafe24)" },
    { year: "2021", desc: "말본골프 한국 론칭 쇼핑몰" },
    { year: "2020", desc: "베니토 MADE 랜딩페이지" },
    { year: "2018—19", desc: "위러브유 · 글로벌바이블세미나 · 새노래" },
  ],
};
