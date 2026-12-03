export const roadmapMilestones = [
  {
    id: 'M1',
    status: 'current',
    title: { en: 'Foundation & Architecture', ko: '기반 구축 및 아키텍처' },
    detail: {
      en: 'Responsive layout, bilingual toggle, light/dark theme, audio engine, resource previews, Netlify setup.',
      ko: '반응형 레이아웃, 한/영 전환, 라이트/다크 테마, 오디오 엔진, 자료 미리보기, Netlify 구성.'
    }
  },
  {
    id: 'M2',
    status: 'upcoming',
    title: { en: 'Dataset & Topic Selection', ko: '데이터셋 및 연구 주제 선정' },
    detail: {
      en: 'Define verified public/academic dataset, schema, and research questions.',
      ko: '검증된 공공·학술 데이터셋, 스키마, 핵심 연구 질문 확정.'
    }
  },
  {
    id: 'M3',
    status: 'upcoming',
    title: { en: 'Data Analysis & Report', ko: '데이터 분석 및 연구 보고서' },
    detail: {
      en: 'Reproducible analysis scripts, statistical visuals, and downloadable PDF brief.',
      ko: '재현 가능한 분석 스크립트, 통계 시각화 및 다운로드용 보고서 작성.'
    }
  },
  {
    id: 'M4',
    status: 'upcoming',
    title: { en: 'Generated Visual Assets', ko: '생성형 이미지 및 시각 자산' },
    detail: {
      en: 'Populate Gallery plates with curated generative imagery and art direction.',
      ko: '생성형 아트워크와 일관된 비주얼 디렉션으로 갤러리 플레이트 구성.'
    }
  },
  {
    id: 'M5',
    status: 'upcoming',
    title: { en: 'Motion Effect', ko: '모션 이펙트 제작' },
    detail: {
      en: 'Integrate motion graphics reels and kinetic visual storytelling.',
      ko: '모션 그래픽 릴 및 키네틱 데이터 스토리텔링 영상 통합.'
    }
  },
  {
    id: 'M6',
    status: 'upcoming',
    title: { en: 'Interactive Ebook', ko: '인터랙티브 전자책' },
    detail: {
      en: 'Connect interactive spread-based ebook reader inside Archive & Projects.',
      ko: '아카이브 및 프로젝트 섹션과 인터랙티브 전자책 뷰어 연결.'
    }
  },
  {
    id: 'M7',
    status: 'upcoming',
    title: { en: 'Final Integration & Launch', ko: '최종 통합 및 공개 배포' },
    detail: {
      en: 'Replace all placeholders, optimize media, and verify public Netlify release.',
      ko: '모든 플레이스홀더 교체, 미디어 최적화 및 Netlify 최종 검증.'
    }
  }
];

export const portfolioProjects = [
  {
    id: 'proj-data-foundation',
    category: 'data',
    milestone: 'M2 / M3 Slot',
    year: 'M1 Template',
    artVariant: 'chart',
    galleryPlateIds: ['gal-3', 'gal-1'],
    title: {
      en: '[Placeholder] Quantitative Dataset Exploratory Study',
      ko: '[플레이스홀더] 정량 데이터셋 탐색적 분석 스터디'
    },
    summary: {
      en: 'Structured slot prepared for M2 dataset selection and M3 statistical analysis outputs without fabricated metrics.',
      ko: 'M2 데이터셋 선정 및 M3 통계 분석 산출물을 배치하기 위한 구조화 슬롯입니다(가상 수치 미포함).'
    },
    overview: {
      en: 'This project slot reserves space for the upcoming M2–M3 analytical pipeline: raw dataset auditing, preprocessing documentation, exploratory charts, and interpretable executive takeaways.',
      ko: '이 프로젝트 슬롯은 다가오는 M2–M3 분석 파이프라인(원천 데이터 점검, 전처리 문서화, 탐색적 시각화, 해석 가능한 핵심 요약)을 수용하기 위해 설계되었습니다.'
    },
    backgroundObjectives: {
      en: '[Placeholder] Objective: Select an open, verifiable dataset in M2, establish clear data-quality checks, and answer a well-scoped empirical question with transparent limitations.',
      ko: '[플레이스홀더] 목표: M2 단계에서 출처와 라이선스가 검증된 공개 데이터셋을 선정하고, 전처리 품질 기준을 세워 명확한 실증 연구 질문을 검증합니다.'
    },
    pipeline: {
      en: 'M2 Dataset Schema → Python/R Cleaning → Reproducible Charts → M3 PDF Report',
      ko: 'M2 데이터 스키마 → Python/R 전처리 → 재현 가능한 차트 → M3 PDF 보고서'
    },
    tools: ['Python (Planned)', 'CSV / JSON Schema', 'Jupyter Notebook', 'Reproducible Charts'],
    roleContribution: {
      en: '[Placeholder Role] Sole undergraduate researcher responsible for dataset vetting, cleaning pipeline, statistical checks, and visual reporting.',
      ko: '[플레이스홀더 역할] 단독 학부 연구자로서 데이터셋 검증, 전처리 파이프라인, 통계 검토 및 시각화 보고를 담당할 예정입니다.'
    },
    results: {
      en: '[Pending M3] No metrics or statistical outcomes are claimed yet. Verified findings will be published here once M3 analysis is completed.',
      ko: '[M3 진행 예정] 아직 확정된 통계 수치나 분석 결과를 표기하지 않습니다. M3 분석 완료 후 검증된 수치만 반영됩니다.'
    },
    lessonsLearned: {
      en: '[Placeholder Note] Designing the metadata CSV template and deliverable index before analysis helps prevent undocumented preprocessing steps.',
      ko: '[플레이스홀더 메모] 분석 착수 전 메타데이터 CSV 템플릿과 산출물 구조를 먼저 정의해 두면 전처리 과정의 누락을 줄일 수 있습니다.'
    },
    deliverables: {
      en: ['Cleaned dataset metadata (.csv)', 'Methodology & limitation notes', 'Publication-ready figures'],
      ko: ['정제된 데이터셋 메타데이터 (.csv)', '방법론 및 한계점 노트', '보고서용 시각화 도판']
    },
    references: [
      { label: { en: 'Research Framework (#research)', ko: '연구 프레임워크 (#research)' }, href: '#research', isInternal: true },
      { label: { en: 'Archive Templates (#archive)', ko: '아카이브 템플릿 (#archive)' }, href: '#archive', isInternal: true }
    ]
  },
  {
    id: 'proj-academic-brief',
    category: 'academic',
    milestone: 'M3 Slot',
    year: 'M1 Template',
    artVariant: 'editorial',
    galleryPlateIds: ['gal-2'],
    title: {
      en: '[Placeholder] Academic Research Seminar Monograph',
      ko: '[플레이스홀더] 학술 세미나 연구 모노그래프'
    },
    summary: {
      en: 'Editorial case-study layout for presenting coursework, literature synthesis, and verifiable academic methodology.',
      ko: '교과 연구, 문헌 고찰, 검증 가능한 학술 방법론을 에디토리얼 형식으로 정리하기 위한 템플릿입니다.'
    },
    overview: {
      en: 'Designed for faculty and peer review. Emphasizes clear problem framing, transparent citations, and downloadable companion briefs in the Archive section.',
      ko: '교수님과 동료의 검토를 고려하여 문제 정의, 투명한 출처 표기, 아카이브 연계 다운로드 구조를 중심으로 설계했습니다.'
    },
    backgroundObjectives: {
      en: '[Placeholder] Objective: Synthesize core course readings and empirical evidence into a concise monograph suitable for seminar presentation and peer feedback.',
      ko: '[플레이스홀더] 목표: 전공 세미나 문헌과 실증 근거를 한눈에 검토 가능한 구조화된 학술 브리프로 정리합니다.'
    },
    pipeline: {
      en: 'Literature Review → Hypothesis Framing → Empirical Evaluation → Archive Release',
      ko: '문헌 조사 → 연구 질문 도출 → 실증 평가 → 아카이브 공개'
    },
    tools: ['Markdown Briefs', 'Citation Index', 'LaTeX / PDF Export (Planned)', 'Slide Deck'],
    roleContribution: {
      en: '[Placeholder Role] Lead author responsible for literature synthesis, research framing, and companion briefing documents.',
      ko: '[플레이스홀더 역할] 주 저자로서 문헌 정리, 연구 질문 구조화 및 발표용 요약 자료 작성을 담당합니다.'
    },
    results: {
      en: '[Pending M3] Final seminar paper, slides, and peer-review notes are reserved and not yet populated.',
      ko: '[M3 진행 예정] 최종 세미나 보고서와 발표 슬라이드, 검토 결과는 아직 작성 전 슬롯 상태입니다.'
    },
    lessonsLearned: {
      en: '[Placeholder Note] Separating raw notes from public-ready briefs keeps citations and review artifacts easy to audit.',
      ko: '[플레이스홀더 메모] 내부 작업 메모와 공개용 브리프를 분리해 관리하면 참고문헌 검증이 훨씬 수월합니다.'
    },
    deliverables: {
      en: ['Structured research brief (.md / .pdf)', 'Citation & appendix index', 'Slide summary placeholder'],
      ko: ['구조화된 연구 브리프 (.md / .pdf)', '참고문헌 및 부록 색인', '발표 요약 슬라이드 슬롯']
    },
    references: [
      { label: { en: 'M1 Overview & Research Briefs (#archive)', ko: '기반 요약 및 연구 브리프 (#archive)' }, href: '#archive', isInternal: true }
    ]
  },
  {
    id: 'proj-visual-system',
    category: 'visual',
    milestone: 'M4 Slot',
    year: 'M1 Template',
    artVariant: 'prism',
    galleryPlateIds: ['gal-1', 'gal-2', 'gal-4'],
    title: {
      en: '[Placeholder] Generative Visual Identity & Plate Series',
      ko: '[플레이스홀더] 생성형 비주얼 아이덴티티 & 도판 시리즈'
    },
    summary: {
      en: 'Modular gallery-linked project reserved for M4 generated visual assets, typography pairing, and art direction.',
      ko: 'M4 생성형 시각 자산, 타이포그래피 조합, 아트 디렉션 결과를 연결할 갤러리 연계 프로젝트입니다.'
    },
    overview: {
      en: 'Provides a consistent editorial presentation frame for prompt iterations, color palette calibration (deep navy, crisp white, cyan accents), and high-resolution visual plates.',
      ko: '프롬프트 반복 과정, 컬러 팔레트 보정(딥 네이비, 화이트, 시안 포인트), 고해상도 비주얼 플레이트를 일관된 프레임으로 제시합니다.'
    },
    backgroundObjectives: {
      en: '[Placeholder] Objective: Establish a unified visual language across the portfolio hero, research figures, and M6 ebook spreads.',
      ko: '[플레이스홀더] 목표: 포트폴리오 메인 비주얼, 연구 도판, M6 전자책 페이지 전반에 통일된 시각 언어를 구축합니다.'
    },
    pipeline: {
      en: 'Concept Brief → Prompt & Seed Log → Color Grading → Gallery Integration',
      ko: '콘셉트 브리프 → 프롬프트/시드 기록 → 색보정 → 갤러리 통합'
    },
    tools: ['SVG Vector System', 'CSS Design Tokens', 'Generative Imaging (M4)', 'WebP Optimization'],
    roleContribution: {
      en: '[Placeholder Role] Visual director & frontend designer defining typography tokens, color calibration, and plate layout.',
      ko: '[플레이스홀더 역할] 비주얼 디렉터 및 프론트엔드 디자이너로서 타이포그래피·컬러 토큰과 도판 구성을 설계합니다.'
    },
    results: {
      en: '[Pending M4] Vector placeholder plates are active now; curated generated images will replace placeholders in M4.',
      ko: '[M4 진행 예정] 현재는 벡터 플레이스홀더 도판이 배치되어 있으며, M4 단계에서 실제 생성 자산으로 교체됩니다.'
    },
    lessonsLearned: {
      en: '[Placeholder Note] Constraining accent colors to navy, gray, white, and cyan keeps mixed media plates visually cohesive.',
      ko: '[플레이스홀더 메모] 포인트 컬러를 네이비·그레이·화이트·시안 계열로 절제하면 다양한 도판이 한 화면에서 조화롭게 어우러집니다.'
    },
    deliverables: {
      en: ['Curated 4-plate visual series', 'Prompt & model provenance log', 'Web-optimized WebP/PNG assets'],
      ko: ['엄선된 4종 비주얼 플레이트', '프롬프트 및 모델 출처 로그', '웹 최적화 이미지 자산']
    },
    references: [
      { label: { en: 'Editorial Gallery (#gallery)', ko: '에디토리얼 갤러리 (#gallery)' }, href: '#gallery', isInternal: true }
    ]
  },
  {
    id: 'proj-interactive-ebook',
    category: 'ebook',
    milestone: 'M6 Slot',
    year: 'M1 Template',
    artVariant: 'book',
    galleryPlateIds: ['gal-4'],
    title: {
      en: '[Placeholder] Interactive Research Ebook Edition',
      ko: '[플레이스홀더] 인터랙티브 연구 전자책 에디션'
    },
    summary: {
      en: 'Dedicated integration anchor for the M6 interactive ebook combining narrative spreads, charts, and ambient audio.',
      ko: '서사형 펼침 페이지, 분석 차트, 배경 오디오를 결합한 M6 인터랙티브 전자책 연동을 위한 전용 앵커입니다.'
    },
    overview: {
      en: 'Prepared so the future M6 interactive ebook can be embedded or launched cleanly from the portfolio without breaking navigation, theme state, or audio controls.',
      ko: '향후 M6 인터랙티브 전자책이 전체 내비게이션, 테마, 사운드 제어와 충돌 없이 자연스럽게 연결되도록 사전 설계되었습니다.'
    },
    backgroundObjectives: {
      en: '[Placeholder] Objective: Bring M3 analytical findings, M4 visual plates, and M5 motion into a cohesive spread-based digital reader.',
      ko: '[플레이스홀더] 목표: M3 분석 결과, M4 시각 도판, M5 모션 요소를 하나의 펼침형 디지털 북 경험으로 통합합니다.'
    },
    pipeline: {
      en: 'M3 Findings + M4 Plates + M5 Motion → M6 Interactive Reader → M7 Public URL',
      ko: 'M3 분석 결과 + M4 도판 + M5 모션 → M6 인터랙티브 리더 → M7 공개 URL'
    },
    tools: ['React + Vite', 'Web Audio API', 'Structured Chapter JSON', 'Responsive Spread UI'],
    roleContribution: {
      en: '[Placeholder Role] Interactive systems designer integrating chapter navigation, audio synchronization, and bilingual metadata.',
      ko: '[플레이스홀더 역할] 인터랙티브 시스템 설계자로서 챕터 탐색, 사운드 동기화, 한/영 메타데이터 구조를 담당합니다.'
    },
    results: {
      en: '[Pending M6] Ebook integration slot is prepared in Archive and Projects; reader chapters will be mounted in M6.',
      ko: '[M6 진행 예정] 아카이브와 프로젝트 내 연동 슬롯이 마련되어 있으며, M6 단계에서 실제 전자책 뷰어가 연결됩니다.'
    },
    lessonsLearned: {
      en: '[Placeholder Note] Designing shared theme and audio hooks upfront avoids jarring transitions when launching an embedded publication.',
      ko: '[플레이스홀더 메모] 테마 및 오디오 제어 훅을 M1에서 미리 분리해 두면 전자책 모듈 연결 시 상태 충돌을 막을 수 있습니다.'
    },
    deliverables: {
      en: ['Interactive spread reader link', 'Structured chapter JSON schema', 'Companion audio & figure bundle'],
      ko: ['인터랙티브 리더 실행 링크', '챕터별 구조화 JSON 스키마', '연계 오디오 및 도판 번들']
    },
    references: [
      { label: { en: 'Archive Ebook Hub (#archive)', ko: '아카이브 전자책 허브 (#archive)' }, href: '#archive', isInternal: true },
      { label: { en: 'Motion Stage (#motion)', ko: '모션 스테이지 (#motion)' }, href: '#motion', isInternal: true }
    ]
  }
];

export const researchItems = [
  {
    id: 'res-m2-topic',
    milestone: 'M2 Target',
    title: {
      en: '[Placeholder] Primary Dataset & Topic Definition',
      ko: '[플레이스홀더] 핵심 데이터셋 및 연구 주제 정의'
    },
    question: {
      en: 'To be finalized in M2: Clear empirical question grounded in a verified open dataset.',
      ko: 'M2 단계에서 확정 예정: 검증된 공개 데이터셋에 기반한 실증 연구 질문.'
    },
    dataset: {
      en: 'Candidate public / academic repository (schema & license verified in M2)',
      ko: '공공·학술 데이터 저장소 후보군 (M2에서 스키마 및 라이선스 검증)'
    },
    methodology: {
      en: 'Descriptive profiling, segmentation, and transparent validation checks.',
      ko: '기술통계 프로파일링, 집단별 비교 분석, 투명한 데이터 검증 절차.'
    },
    status: {
      en: 'Awaiting M2 Selection',
      ko: 'M2 주제 선정 대기'
    }
  },
  {
    id: 'res-m3-report',
    milestone: 'M3 Target',
    title: {
      en: '[Placeholder] Analytical Report & Policy/Design Implications',
      ko: '[플레이스홀더] 심층 분석 보고서 및 시사점'
    },
    question: {
      en: 'To be answered in M3: What measurable patterns and practical implications emerge from validated evidence?',
      ko: 'M3 단계에서 도출 예정: 검증된 근거로부터 확인되는 유의미한 패턴과 실질적 시사점은 무엇인가?'
    },
    dataset: {
      en: 'Processed analytical dataset linked to reproducible notebook / script.',
      ko: '재현 가능한 분석 스크립트와 연결된 전처리 완료 데이터셋.'
    },
    methodology: {
      en: 'Statistical modeling, sensitivity checks, and high-clarity visual communication.',
      ko: '통계적 모델링, 민감도 점검, 명료한 시각화 커뮤니케이션.'
    },
    status: {
      en: 'Awaiting M3 Execution',
      ko: 'M3 분석 수행 대기'
    }
  }
];

export const activityItems = [
  {
    id: 'act-course-lab',
    type: { en: 'Academic Coursework Slot', ko: '전공 교과·실습 슬롯' },
    period: '[Semester / Year Placeholder]',
    organization: {
      en: '[Department / Lab Name Placeholder]',
      ko: '[소속 학과 / 연구실명 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Data Literacy & Digital Media Studio',
      ko: '[플레이스홀더] 데이터 리터러시 및 디지털 미디어 스튜디오'
    },
    summary: {
      en: 'Editable template entry for recording university seminar participation, weekly data labs, or faculty-guided coursework.',
      ko: '대학 전공 세미나 참여, 주간 데이터 실습, 교수 지도 교과 프로젝트 이력을 기록하기 위한 편집 가능 슬롯입니다.'
    },
    contribution: {
      en: 'Role: Undergraduate participant (replace with verified responsibilities)',
      ko: '역할: 학부 참여자 (실제 수행 역할로 교체하세요)'
    }
  },
  {
    id: 'act-study-group',
    type: { en: 'Student Study / Club Slot', ko: '학회·스터디 활동 슬롯' },
    period: '[Semester / Year Placeholder]',
    organization: {
      en: '[University Society / Study Group Placeholder]',
      ko: '[교내 학회 / 스터디 모임 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Reproducible Analysis & Web Portfolio Circle',
      ko: '[플레이스홀더] 재현 가능한 데이터 분석 & 웹 아카이브 스터디'
    },
    summary: {
      en: 'Placeholder for peer code reviews, dataset reading sessions, and collaborative documentation habits.',
      ko: '동료 코드 리뷰, 데이터셋 강독, 협업 문서화 경험을 정리할 수 있는 플레이스홀더 항목입니다.'
    },
    contribution: {
      en: 'Role: Member / Presenter (editable placeholder)',
      ko: '역할: 스터디원 / 발표자 (편집 가능한 플레이스홀더)'
    }
  },
  {
    id: 'act-community',
    type: { en: 'Campus / Community Slot', ko: '교내외·봉사 활동 슬롯' },
    period: '[Semester / Year Placeholder]',
    organization: {
      en: '[Program / Initiative Placeholder]',
      ko: '[프로그램 / 기관명 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Academic Mentoring or Campus Archive Support',
      ko: '[플레이스홀더] 학습 멘토링 또는 캠퍼스 아카이브 지원'
    },
    summary: {
      en: 'Reserved for verified volunteering, campus exhibition support, or tutoring activities without unverified claims.',
      ko: '검증된 봉사, 교내 전시 지원, 튜터링 활동을 사실에 근거해 추가하기 위한 예약 슬롯입니다.'
    },
    contribution: {
      en: 'Role: Editable placeholder',
      ko: '역할: 편집 가능한 플레이스홀더'
    }
  }
];

export const skillGroups = [
  {
    id: 'skill-data',
    category: { en: 'Data & Research Workflow', ko: '데이터 및 연구 워크플로' },
    levelNote: { en: 'Editable M1–M3 Stack', ko: '편집 가능한 M1–M3 스택' },
    description: {
      en: 'Tools and practices structured for dataset auditing, reproducible analysis, and academic writing.',
      ko: '데이터셋 점검, 재현 가능한 분석, 학술 보고서 작성을 위한 도구 및 방법론입니다.'
    },
    items: [
      { name: 'CSV / Structured Schemas', note: { en: 'Template Ready', ko: '템플릿 적용' } },
      { name: 'Exploratory Data Analysis', note: { en: 'M2–M3 Focus', ko: 'M2–M3 핵심' } },
      { name: 'Markdown & Research Briefs', note: { en: 'Active', ko: '활용 중' } },
      { name: 'Python / Jupyter (Planned)', note: { en: 'M3 Pipeline', ko: 'M3 파이프라인' } }
    ]
  },
  {
    id: 'skill-web',
    category: { en: 'Frontend & Web Publishing', ko: '프론트엔드 및 웹 퍼블리싱' },
    levelNote: { en: 'Active M1 Baseline', ko: 'M1 기반 적용 완료' },
    description: {
      en: 'Static-first web architecture engineered for fast loading, accessibility, and GitHub-to-Netlify publishing.',
      ko: '빠른 로딩, 웹 접근성, GitHub–Netlify 정적 배포를 목표로 구성한 프론트엔드 기술 스택입니다.'
    },
    items: [
      { name: 'React 18 + Vite 5', note: { en: 'Active', ko: '적용 완료' } },
      { name: 'Semantic HTML & ARIA', note: { en: 'Active', ko: '적용 완료' } },
      { name: 'CSS Design Tokens & Responsive Grid', note: { en: 'Active', ko: '적용 완료' } },
      { name: 'Netlify Static Deployment', note: { en: 'Configured', ko: '배포 구성' } }
    ]
  },
  {
    id: 'skill-creative',
    category: { en: 'Visual, Motion & Audio', ko: '시각 · 모션 · 오디오' },
    levelNote: { en: 'M4–M6 Modules', ko: 'M4–M6 연동 모듈' },
    description: {
      en: 'Editorial visual systems, SVG diagrams, kinetic motion specs, and browser-safe ambient Web Audio.',
      ko: '에디토리얼 비주얼 시스템, SVG 다이어그램, 모션 스펙, 브라우저 친화적 Web Audio 구현.'
    },
    items: [
      { name: 'Editorial Layout & Typography', note: { en: 'Active', ko: '적용 중' } },
      { name: 'SVG Vector Composition', note: { en: 'Active', ko: '적용 중' } },
      { name: 'Web Audio API Synthesizer', note: { en: 'Active', ko: '적용 완료' } },
      { name: 'Motion Reel Integration', note: { en: 'M5 Ready', ko: 'M5 연동 대기' } }
    ]
  },
  {
    id: 'skill-comm',
    category: { en: 'Languages & Collaboration', ko: '언어 및 학술 커뮤니케이션' },
    levelNote: { en: 'Editable Profile', ko: '편집 가능한 프로필' },
    description: {
      en: 'Bilingual presentation structure and transparent documentation habits for academic and team review.',
      ko: '한/영 이중언어 구성과 교수·동료 검토를 위한 투명한 문서화 역량입니다.'
    },
    items: [
      { name: 'Korean / English Bilingual UI', note: { en: 'Active', ko: '지원 중' } },
      { name: 'Technical Documentation', note: { en: 'Active', ko: '작성 중' } },
      { name: 'Git / GitHub Workflow', note: { en: 'Publishing Target', ko: '배포 워크플로' } },
      { name: '[Language Cert Placeholder]', note: { en: 'Optional Slot', ko: '선택 입력 슬롯' } }
    ]
  }
];

export const achievementItems = [
  {
    id: 'ach-academic',
    status: { en: 'Placeholder Slot', ko: '플레이스홀더 슬롯' },
    date: '[YYYY-MM Placeholder]',
    issuer: {
      en: '[University / Scholarship Committee Placeholder]',
      ko: '[대학교 / 장학위원회 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Academic Honor or Scholarship Entry',
      ko: '[플레이스홀더] 학업 우수상 또는 장학금 수혜 슬롯'
    },
    description: {
      en: 'No awards are fabricated in M1. Replace this slot only with verified honors, Dean’s List records, or scholarships.',
      ko: 'M1 단계에서는 수상 내역을 임의로 생성하지 않습니다. 실제 확인된 교내외 수상·장학 기록만 입력하세요.'
    }
  },
  {
    id: 'ach-cert',
    status: { en: 'Placeholder Slot', ko: '플레이스홀더 슬롯' },
    date: '[YYYY-MM Placeholder]',
    issuer: {
      en: '[Certifying Organization Placeholder]',
      ko: '[인증 기관명 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Verified Certificate or Qualification',
      ko: '[플레이스홀더] 공인 자격증 또는 수료증 슬롯'
    },
    description: {
      en: 'Reserved for verified data analysis, language, or technical certifications with verifiable credential IDs or PDFs.',
      ko: '검증 번호 또는 증빙 PDF 연결이 가능한 데이터 분석·어학·기술 자격 내역을 배치하기 위한 슬롯입니다.'
    }
  },
  {
    id: 'ach-competition',
    status: { en: 'Placeholder Slot', ko: '플레이스홀더 슬롯' },
    date: '[YYYY-MM Placeholder]',
    issuer: {
      en: '[Academic Symposium / Competition Placeholder]',
      ko: '[학술대회 / 공모전 주최 기관 플레이스홀더]'
    },
    title: {
      en: '[Placeholder] Seminar Presentation or Project Recognition',
      ko: '[플레이스홀더] 학술 발표 또는 프로젝트 우수작 슬롯'
    },
    description: {
      en: 'Editable placeholder for student symposium presentations, poster sessions, or verified team awards.',
      ko: '교내외 학술 발표, 포스터 세션 참여, 검증된 공모전 입상 기록을 남기기 위한 편집 가능 슬롯입니다.'
    }
  }
];

export const journalEntries = [
  {
    id: 'jrn-m1-architecture',
    date: '2026-11-30',
    readTime: { en: '2 min note', ko: '2분 읽기' },
    tag: { en: 'Architecture Note', ko: '아키텍처 노트' },
    title: {
      en: '[Template Note] Structuring a Static-First Student Portfolio for M1–M7',
      ko: '[템플릿 노트] M1–M7 확장을 고려한 정적 대학생 포트폴리오 설계'
    },
    excerpt: {
      en: 'Why separating public portfolio rendering, placeholder boundaries, and future storage contracts keeps M1 reliable and deployable.',
      ko: '공개 포트폴리오 화면, 플레이스홀더 경계, 향후 스토리지 연동 계약을 분리해 M1 단계의 안정성과 배포 가능성을 높이는 방법.'
    },
    body: {
      en: [
        'This journal entry serves as an editable template showing how study logs, methodology reflections, and milestone notes appear in the Blog / Journal section.',
        'In M1, every student profile field, research slot, and achievement card is intentionally marked as a placeholder rather than filled with invented claims.',
        'As M2–M6 deliverables are completed, replace these template notes with dated reflections on dataset selection, analytical challenges, design iterations, and lessons learned.'
      ],
      ko: [
        '이 저널 글은 블로그/저널 섹션에 학습 기록, 방법론 회고, 마일스톤 진행 노트를 어떻게 정리할지 보여주는 편집 가능한 템플릿입니다.',
        'M1 단계에서는 모든 인적 사항, 연구 슬롯, 수상 항목을 임의의 허위 정보 없이 명확한 플레이스홀더로 유지했습니다.',
        '향후 M2–M6 작업이 진행되면 데이터셋 선정 과정, 분석 중 겪은 시행착오, 디자인 수정 과정을 날짜별 실제 회고 글로 교체할 수 있습니다.'
      ]
    }
  },
  {
    id: 'jrn-resource-system',
    date: '2026-12-03',
    readTime: { en: '2 min note', ko: '2분 읽기' },
    tag: { en: 'Workflow & Resources', ko: '리소스 설계' },
    title: {
      en: '[Template Note] Making Academic Files Previewable & Public-Safe',
      ko: '[템플릿 노트] 학술 자료의 미리보기 지원과 공개/비공개 분리 원칙'
    },
    excerpt: {
      en: 'How public-only filtering and format-aware previews (CSV tables, Markdown, PDF, notebooks, and download fallbacks) improve clarity.',
      ko: '공개 전용 필터링과 파일 형식별 미리보기(CSV 표, 마크다운, PDF, 노트북, 다운로드 안내)를 통해 방문자 경험을 개선하는 구조.'
    },
    body: {
      en: [
        'Visitors reviewing a student portfolio—especially professors and recruiters—often want to inspect methodology templates, spreadsheets, or research briefs quickly without blind downloads.',
        'By routing all public lists through `getPublicResources()`, internal or private working drafts stay excluded from public pages even when cataloged for local preparation.',
        'Formats that browsers cannot render natively (such as PPTX, DOCX, XLSX, or ZIP archives) state clearly that downloading is required instead of showing broken or inert preview buttons.'
      ],
      ko: [
        '교수님이나 채용 담당자가 포트폴리오를 검토할 때는 파일을 무조건 내려받기 전에 요약 문서나 CSV 구조를 먼저 확인하고 싶은 경우가 많습니다.',
        '모든 공개 섹션이 `getPublicResources()` 필터를 거치도록 구성하여, 내부 초안이나 비공개 메모가 공개 페이지에 노출되지 않도록 분리했습니다.',
        'PPTX, DOCX, XLSX, ZIP처럼 브라우저가 직접 렌더링하기 어려운 형식은 무작동 미리보기 버튼 대신 다운로드가 필요함을 명확히 안내합니다.'
      ]
    }
  },
  {
    id: 'jrn-m2-prep',
    date: '[Upcoming M2]',
    readTime: { en: 'Reserved Slot', ko: '예약 슬롯' },
    tag: { en: 'M2 Log Slot', ko: 'M2 기록 슬롯' },
    title: {
      en: '[Reserved] Dataset Selection & Preprocessing Reflection',
      ko: '[작성 예정] 데이터셋 선정 기준 및 전처리 회고'
    },
    excerpt: {
      en: 'Reserved entry to document dataset provenance, cleaning decisions, and exploratory observations during M2.',
      ko: 'M2 진행 시 데이터 출처 검증, 결측치 처리 기준, 탐색적 관찰 내용을 기록할 예약 저널 슬롯입니다.'
    },
    body: {
      en: [
        'Reserved slot for M2. Replace this text once a verified open dataset has been selected and audited.'
      ],
      ko: [
        'M2 단계에서 검증된 공개 데이터셋을 선정하고 점검한 뒤 실제 기록으로 채울 예약 슬롯입니다.'
      ]
    }
  }
];

export const motionItems = [
  {
    id: 'motion-1',
    milestone: 'M5 Slot 01',
    videoSrc: null,
    posterSrc: null,
    title: {
      en: '[Placeholder] Kinetic Title & Thesis Opener',
      ko: '[플레이스홀더] 키네틱 타이틀 및 연구 오프닝'
    },
    description: {
      en: 'Minimalist typographic rhythm introducing the core research theme in clean high-contrast frames.',
      ko: '절제된 타이포그래피 리듬으로 핵심 연구 주제를 고대비 프레임 속에 소개하는 인트로 시퀀스.'
    },
    duration: '00:15 (Target)',
    ratio: '16:9',
    pipeline: 'M5 Motion Study'
  },
  {
    id: 'motion-2',
    milestone: 'M5 Slot 02',
    videoSrc: null,
    posterSrc: null,
    title: {
      en: '[Placeholder] Data Storytelling Motion Reel',
      ko: '[플레이스홀더] 데이터 스토리텔링 모션 릴'
    },
    description: {
      en: 'Animated progression translating static M3 charts into paced visual explanations.',
      ko: '정적인 M3 분석 차트를 호흡감 있는 시각적 해설로 전환하는 데이터 모션 시퀀스.'
    },
    duration: '00:30 (Target)',
    ratio: '16:9',
    pipeline: 'M5 Motion Study'
  },
  {
    id: 'motion-3',
    milestone: 'M5 Slot 03',
    videoSrc: null,
    posterSrc: null,
    title: {
      en: '[Placeholder] Interactive UI Micro-Motion Spec',
      ko: '[플레이스홀더] 인터랙티브 UI 마이크로 모션 스펙'
    },
    description: {
      en: 'Easing curves, page-turn timing, and calm state transitions supporting the M6 interactive ebook.',
      ko: 'M6 인터랙티브 전자책을 뒷받침하는 이징 커브, 페이지 전환 타이밍, 상태 전이 설계.'
    },
    duration: 'Loop / Spec',
    ratio: '4:3',
    pipeline: 'M5 → M6 System'
  }
];

export const galleryItems = [
  {
    id: 'gal-1',
    variant: 'horizon',
    category: 'editorial',
    imageSrc: null,
    aspect: '16:10',
    milestone: 'M4 Plate 01',
    title: {
      en: '[Placeholder] Architectural Light & Data Horizon',
      ko: '[플레이스홀더] 건축적 빛과 데이터의 지평선'
    },
    direction: {
      en: 'Minimalist navy & ice-cyan atmospheric plate reserved for M4 hero visual.',
      ko: 'M4 대표 비주얼용 미니멀 네이비 & 아이스 시안 분위기의 에디토리얼 플레이트.'
    }
  },
  {
    id: 'gal-2',
    variant: 'prism',
    category: 'geometry',
    imageSrc: null,
    aspect: '16:10',
    milestone: 'M4 Plate 02',
    title: {
      en: '[Placeholder] Editorial Geometry & Refraction Study',
      ko: '[플레이스홀더] 에디토리얼 기하학과 굴절 스터디'
    },
    direction: {
      en: 'Clean glassmorphic refraction composition for conceptual research chapters.',
      ko: '연구 챕터 도입부에 활용할 유리 질감과 기하학적 굴절 구도 스터디.'
    }
  },
  {
    id: 'gal-3',
    variant: 'chart',
    category: 'data-art',
    imageSrc: null,
    aspect: '16:10',
    milestone: 'M4 Plate 03',
    title: {
      en: '[Placeholder] Quantitative Rhythm Abstraction',
      ko: '[플레이스홀더] 정량적 리듬의 추상 시각화'
    },
    direction: {
      en: 'Visual metaphor bridging empirical data distributions and editorial print aesthetics.',
      ko: '실증 데이터 분포와 인쇄 에디토리얼 미학을 연결하는 추상적 시각 메타포.'
    }
  },
  {
    id: 'gal-4',
    variant: 'orbit',
    category: 'editorial',
    imageSrc: null,
    aspect: '16:10',
    milestone: 'M4 Plate 04',
    title: {
      en: '[Placeholder] Systems & Signal Orbit',
      ko: '[플레이스홀더] 시스템과 시그널 궤도'
    },
    direction: {
      en: 'Vector & generative asset pairing reserved for cover art of the M6 ebook.',
      ko: 'M6 전자책 표지 및 챕터 구분에 활용할 벡터·생성 자산 페어링 슬롯.'
    }
  }
];

export { resourceCatalog as archiveFiles } from './resourceCatalog';
