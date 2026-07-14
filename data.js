/**
 * data.js — 포트폴리오 콘텐츠 데이터
 * ─────────────────────────────────────────────────────────
 * 텍스트, 이미지 경로, 날짜, 점수를 모두 이 파일에서 수정하세요.
 * HTML/script.js를 건드리지 않아도 됩니다.
 */

/* ── About Me 슬라이드 ───────────────────────────────────────
   슬라이드를 추가하려면 배열에 객체를 하나 더 추가하세요.
   image: 이미지 파일 경로 (index.html 기준 상대 경로)
   paragraphs: 표시할 문단 배열 (첫 번째 항목이 큰 제목 스타일)
──────────────────────────────────────────────────────────── */
var ABOUT_SLIDES = [
  { image: 'public/images/about/profile_image.png', imageAlt: 'Bo Kyoung Jung 프로필' },
  { image: 'public/images/about/quokka.jpeg',       imageAlt: '쿼카' }
];

/* ── Certifications ─────────────────────────────────────────
   date: 취득 날짜를 'YYYY.MM' 형식으로 채워 넣으세요.
──────────────────────────────────────────────────────────── */
var CERTIFICATIONS = [
  { name: 'CompTIA Security+',  date: '2025.07', issuer: 'CompTIA' },
  { name: '정보처리기사',          date: '2025.12', issuer: '한국산업인력공단' },
  { name: '네트워크관리사 2급',     date: '2024.12', issuer: '한국정보통신자격협회' },
  { name: 'OPIc IH (영어)',         date: '2025.02', issuer: 'ACTFL' }
];

/* ── Core Skills ────────────────────────────────────────────
   score: 0~100 사이 숫자로 입력하세요.
──────────────────────────────────────────────────────────── */
var CORE_SKILLS = [
  { name: 'Security Analysis',        score: 90 },
  { name: 'Technical Documentation',  score: 89 },
  { name: 'Requirement Analysis',     score: 86 },
  { name: 'Service Planning',         score: 84 },
  { name: 'Technical Communication',  score: 84 },
  { name: 'Frontend Development',     score: 82 },
  { name: 'Cloud & Serverless',       score: 75 },
  { name: 'Web Security',             score: 72 }
];

/* ── Projects ───────────────────────────────────────────────
   videoSrc : mp4 영상 경로, 없으면 null  → Demo Video 섹션 숨김
   pdfSrc   : PDF 파일 경로, 없으면 null  → Report Preview 섹션 숨김
   예시)
     videoSrc: 'public/videos/gangnam-demo.mp4'
     pdfSrc:   'public/pdf/seoul-vuln-report.pdf'
──────────────────────────────────────────────────────────── */
var PROJECTS = [
  {
    category: 'Data Visualization / Digital Twin',
    title: '디지털 트윈 기반 강남역 실시간 관제 대시보드',
    period: '2025.09 ~ 2025.12',
    summary: '실시간 교통·유동인구 데이터를 시각화한 관제형 대시보드 프로젝트',
    tags: ['React', 'Google Maps', 'Chart.js', 'REST API', 'WebSocket'],
    overview: '강남역 일대의 실시간 교통 정보와 유동인구 데이터를 시각화하여 혼잡도 변화를 직관적으로 파악할 수 있는 관제 대시보드를 기획·개발한 프로젝트입니다.',
    role: 'Project Planning / PPT / Frontend Development',
    contributions: [
      '프로젝트 기획 및 발표 자료 구성 주도',
      'React 기반 관제 대시보드 화면 구현',
      'Google Maps·Chart.js를 활용해 위치·혼잡도 시각화 구성',
      'REST API 및 WebSocket 연동으로 실시간 데이터 반영 구조 구현'
    ],
    techStack: ['React', 'Google Maps', 'Chart.js', 'REST API', 'WebSocket'],
    outcome: [
      '실시간 데이터 기반 시각화 경험 확보',
      '관제형 UI 설계와 데이터 흐름 연결 경험 축적',
      '팀 프로젝트 기획·발표 역량 강화'
    ],
    videoSrc: 'public/videos/gangnam-demo.mp4',
    pdfSrc:   null
  },
  {
    category: 'Cyber Security / Vulnerability Assessment',
    title: '서울시민청 웹 취약점 진단',
    period: '2024.08',
    summary: '웹 서비스 취약점을 점검하고 조치 권고안을 작성한 보안 진단 프로젝트',
    tags: ['Web Security', 'Vulnerability Assessment', 'Reporting', 'OWASP'],
    overview: '서울시민청 웹 서비스를 대상으로 취약점을 점검하고, 실제 대응에 활용할 수 있는 조치 권고안을 작성한 보안 진단 프로젝트입니다.',
    role: 'Vulnerability Assessment / Technical Reporting',
    contributions: [
      '주요 웹 기능 대상 취약점 점검 수행',
      '약한 비밀번호 정책·파일 업로드 관련 취약점 등 총 2건의 주요 취약점 발견',
      '취약점 원인·영향 범위·대응 방안을 포함한 기술 보고서 작성',
      '실무 적용 가능한 형태의 조치 권고안 정리'
    ],
    techStack: ['Web Vulnerability Assessment', 'OWASP-based Review', 'Technical Reporting'],
    outcome: [
      '웹 취약점 진단 프로세스에 대한 실무 감각 확보',
      '발견 결과를 문서화하고 전달하는 보안 보고 역량 강화'
    ],
    videoSrc: null,
    pdfSrc:   'public/pdf/seoul-vuln-report.pdf'
  },
  {
    category: 'Embedded / Software Engineering',
    title: '자동차 전장 제어 시스템 SW 공학 프로젝트',
    period: '2024.09 ~ 2024.12',
    summary: 'TDD 기반으로 전장 제어 소프트웨어를 설계·구현한 프로젝트',
    tags: ['TDD', 'Software Design', 'Embedded', 'Testing'],
    overview: '자동차 전장 제어 소프트웨어를 대상으로 요구사항 정의부터 설계, 테스트까지 소프트웨어 공학 관점에서 구현한 프로젝트입니다.',
    role: 'Software Design / Testing',
    contributions: [
      '전장 제어 SW의 요구사항 정의 및 규격화 수행',
      '안전 및 예외 처리 로직 설계',
      'TDD 기반으로 기능 구현 및 테스트 검증 수행',
      '구조화된 개발 프로세스 적용으로 품질 중심 개발 경험 축적'
    ],
    techStack: ['TDD', 'Software Engineering', 'Test Design', 'Requirement Specification'],
    outcome: [
      '요구사항 기반 설계와 테스트 중심 개발 프로세스 경험',
      '시스템 로직을 구조적으로 정의하고 검증하는 역량 강화'
    ],
    videoSrc: null,
    pdfSrc:   null
  },
  {
    category: 'Cloud / Web Development',
    title: '음악방송 실시간 투표 시스템 (AWS Serverless)',
    period: '2024.10 ~ 2024.12',
    summary: 'AWS 서버리스 아키텍처 기반의 투표 및 결과 집계 시스템 구현',
    tags: ['AWS', 'Serverless', 'API Gateway', 'Lambda', 'Cognito'],
    overview: '실시간 투표와 결과 집계를 지원하는 웹 시스템을 AWS 서버리스 구조로 구현한 프로젝트입니다.',
    role: 'Frontend / Cloud Backend',
    contributions: [
      '투표 및 결과 UI 구현',
      'API Gateway·Lambda를 연동한 서버리스 API 구성',
      'Cognito 기반 사용자 인증 적용',
      '리소스·메서드 설계를 통한 기능별 API 흐름 구성'
    ],
    techStack: ['AWS Lambda', 'API Gateway', 'Cognito', 'Serverless Architecture'],
    outcome: [
      '서버리스 아키텍처에 대한 이해도 향상',
      '프론트엔드·클라우드 백엔드 연동 경험 확보'
    ],
    videoSrc: null,
    pdfSrc:   null
  }
];
