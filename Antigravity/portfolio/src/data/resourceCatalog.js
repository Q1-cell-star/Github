/**
 * Structured file resource catalog & format capability registry (M1).
 *
 * Public views MUST read through `getPublicResources()` so only resources with
 * `visibility === 'public'` appear on the public portfolio.
 */

export const FILE_FORMAT_CAPABILITIES = {
  md: {
    iconType: 'document',
    previewMode: 'markdown',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser text preview supported',
      ko: '브라우저 내 텍스트 미리보기 지원'
    }
  },
  txt: {
    iconType: 'document',
    previewMode: 'text',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser text preview supported',
      ko: '브라우저 내 텍스트 미리보기 지원'
    }
  },
  csv: {
    iconType: 'spreadsheet',
    previewMode: 'csv',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser table preview supported',
      ko: '브라우저 내 표 미리보기 지원'
    }
  },
  json: {
    iconType: 'code',
    previewMode: 'text',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser JSON preview supported',
      ko: '브라우저 내 JSON 미리보기 지원'
    }
  },
  js: {
    iconType: 'code',
    previewMode: 'text',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser source preview supported',
      ko: '브라우저 내 소스 미리보기 지원'
    }
  },
  py: {
    iconType: 'code',
    previewMode: 'text',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser script preview supported',
      ko: '브라우저 내 스크립트 미리보기 지원'
    }
  },
  ipynb: {
    iconType: 'code',
    previewMode: 'notebook',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser Jupyter cell preview supported',
      ko: '브라우저 내 Jupyter 셀 미리보기 지원'
    }
  },
  pdf: {
    iconType: 'document',
    previewMode: 'pdf',
    supportsBrowserPreview: true,
    note: {
      en: 'Browser PDF preview supported (depends on browser PDF viewer)',
      ko: '브라우저 PDF 미리보기 지원 (브라우저 뷰어 환경에 따라 다름)'
    }
  },
  png: {
    iconType: 'image',
    previewMode: 'image',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser image preview supported',
      ko: '브라우저 내 이미지 미리보기 지원'
    }
  },
  jpg: {
    iconType: 'image',
    previewMode: 'image',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser image preview supported',
      ko: '브라우저 내 이미지 미리보기 지원'
    }
  },
  jpeg: {
    iconType: 'image',
    previewMode: 'image',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser image preview supported',
      ko: '브라우저 내 이미지 미리보기 지원'
    }
  },
  webp: {
    iconType: 'image',
    previewMode: 'image',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser image preview supported',
      ko: '브라우저 내 이미지 미리보기 지원'
    }
  },
  svg: {
    iconType: 'image',
    previewMode: 'image',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser vector preview supported',
      ko: '브라우저 내 벡터 미리보기 지원'
    }
  },
  mp4: {
    iconType: 'video',
    previewMode: 'video',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser video playback supported',
      ko: '브라우저 내 영상 재생 지원'
    }
  },
  webm: {
    iconType: 'video',
    previewMode: 'video',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser video playback supported',
      ko: '브라우저 내 영상 재생 지원'
    }
  },
  mp3: {
    iconType: 'audio',
    previewMode: 'audio',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser audio playback supported',
      ko: '브라우저 내 오디오 재생 지원'
    }
  },
  wav: {
    iconType: 'audio',
    previewMode: 'audio',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser audio playback supported',
      ko: '브라우저 내 오디오 재생 지원'
    }
  },
  ogg: {
    iconType: 'audio',
    previewMode: 'audio',
    supportsBrowserPreview: true,
    note: {
      en: 'In-browser audio playback supported',
      ko: '브라우저 내 오디오 재생 지원'
    }
  },
  ppt: {
    iconType: 'slides',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Presentation file — download required for PowerPoint/Keynote',
      ko: '프레젠테이션 파일 — 열람을 위해 다운로드가 필요합니다'
    }
  },
  pptx: {
    iconType: 'slides',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Presentation file — download required for PowerPoint/Keynote',
      ko: '프레젠테이션 파일 — 열람을 위해 다운로드가 필요합니다'
    }
  },
  doc: {
    iconType: 'document',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Word document — download required to open locally',
      ko: '문서 파일 — 로컬 열람을 위해 다운로드가 필요합니다'
    }
  },
  docx: {
    iconType: 'document',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Word document — download required to open locally',
      ko: '문서 파일 — 로컬 열람을 위해 다운로드가 필요합니다'
    }
  },
  xls: {
    iconType: 'spreadsheet',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Spreadsheet workbook — download required to open in Excel',
      ko: '스프레드시트 파일 — Excel 열람을 위해 다운로드가 필요합니다'
    }
  },
  xlsx: {
    iconType: 'spreadsheet',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Spreadsheet workbook — download required to open in Excel',
      ko: '스프레드시트 파일 — Excel 열람을 위해 다운로드가 필요합니다'
    }
  },
  zip: {
    iconType: 'archive',
    previewMode: 'download-only',
    supportsBrowserPreview: false,
    note: {
      en: 'Compressed archive — download required to extract files',
      ko: '압축 아카이브 — 압축 해제를 위해 다운로드가 필요합니다'
    }
  }
};

export function getFileCapability(extension) {
  const normalized = String(extension || '')
    .replace(/^\./, '')
    .trim()
    .toLowerCase();
  return (
    FILE_FORMAT_CAPABILITIES[normalized] || {
      iconType: 'document',
      previewMode: 'download-only',
      supportsBrowserPreview: false,
      note: {
        en: 'Download required — in-browser preview is not supported for this file type',
        ko: '다운로드 필요 — 이 파일 형식은 브라우저 미리보기를 지원하지 않습니다'
      }
    }
  );
}

export function formatFileSize(sizeBytes, fallbackLabel = 'TBD') {
  if (typeof sizeBytes !== 'number' || Number.isNaN(sizeBytes) || sizeBytes <= 0) {
    return fallbackLabel;
  }
  if (sizeBytes < 1024) {
    return `${sizeBytes} B`;
  }
  if (sizeBytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(sizeBytes / 1024))} KB`;
  }
  return `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const resourceCatalog = [
  {
    id: 'arc-overview',
    available: true,
    visibility: 'public',
    extension: 'md',
    format: 'MD',
    mimeType: 'text/markdown',
    sizeBytes: 554,
    size: '1 KB',
    date: '2026-11-30',
    folder: '01-foundation',
    subfolder: 'specs',
    category: 'overview',
    milestone: 'M1',
    projectIds: ['proj-academic-brief', 'proj-interactive-ebook'],
    researchIds: [],
    href: '/downloads/m1-portfolio-overview.md',
    filename: 'm1-portfolio-overview.md',
    title: {
      en: 'M1 Portfolio Foundation Overview',
      ko: 'M1 포트폴리오 기반 구조 요약서'
    },
    description: {
      en: 'Starter specification outlining the M1–M7 integration structure and static Netlify baseline.',
      ko: 'M1–M7 통합 구조와 정적 Netlify 배포 기반을 정리한 시작용 마크다운 요약 파일입니다.'
    },
    purpose: {
      en: 'Architecture reference & milestone integration map',
      ko: '아키텍처 참조 및 마일스톤 연동 맵'
    }
  },
  {
    id: 'arc-dataset-csv',
    available: true,
    visibility: 'public',
    extension: 'csv',
    format: 'CSV',
    mimeType: 'text/csv',
    sizeBytes: 338,
    size: '1 KB',
    date: '2026-11-30',
    folder: '02-datasets',
    subfolder: 'templates',
    category: 'dataset',
    milestone: 'M2 Template',
    projectIds: ['proj-data-foundation'],
    researchIds: ['res-m2-topic'],
    href: '/downloads/m2-dataset-proposal-template.csv',
    filename: 'm2-dataset-proposal-template.csv',
    title: {
      en: 'M2 Dataset Metadata Proposal Template',
      ko: 'M2 데이터셋 메타데이터 제안서 템플릿'
    },
    description: {
      en: 'Clean CSV schema template to record dataset source, license, and analytical scope in M2.',
      ko: 'M2 단계에서 데이터 출처, 라이선스, 분석 범위를 기록하기 위한 CSV 템플릿입니다.'
    },
    purpose: {
      en: 'Dataset vetting & metadata schema checklist',
      ko: '데이터셋 검증 및 메타데이터 스키마 체크리스트'
    }
  },
  {
    id: 'arc-research-md',
    available: true,
    visibility: 'public',
    extension: 'md',
    format: 'MD',
    mimeType: 'text/markdown',
    sizeBytes: 445,
    size: '1 KB',
    date: '2026-11-30',
    folder: '03-research',
    subfolder: 'briefs',
    category: 'research',
    milestone: 'M3 Template',
    projectIds: ['proj-data-foundation', 'proj-academic-brief'],
    researchIds: ['res-m2-topic', 'res-m3-report'],
    href: '/downloads/m3-research-brief-template.md',
    filename: 'm3-research-brief-template.md',
    title: {
      en: 'M3 Research Brief Template',
      ko: 'M3 연구 브리프 작성 템플릿'
    },
    description: {
      en: 'Structured template ready to populate with verified M3 methodology and analysis results.',
      ko: 'M3 단계의 검증된 방법론과 분석 결과를 채워 넣기 위한 연구 브리프 템플릿입니다.'
    },
    purpose: {
      en: 'Reproducible academic summary & findings template',
      ko: '재현 가능한 학술 요약 및 결과 작성 템플릿'
    }
  },
  {
    id: 'arc-final-pdf',
    available: false,
    visibility: 'public',
    extension: 'pdf',
    format: 'PDF',
    mimeType: 'application/pdf',
    sizeBytes: null,
    size: 'TBD',
    date: null,
    folder: '03-research',
    subfolder: 'reports',
    category: 'research',
    milestone: 'M3 / M7 Reserved',
    projectIds: ['proj-data-foundation', 'proj-academic-brief'],
    researchIds: ['res-m3-report'],
    href: null,
    filename: 'm3-academic-research-report.pdf',
    title: {
      en: '[Reserved] Full Academic Research Report (PDF)',
      ko: '[연동 예정] 최종 학술 연구 보고서 (PDF)'
    },
    description: {
      en: 'Slot reserved for the compiled M3 analytical report PDF upon completion.',
      ko: 'M3 데이터 분석 완료 후 컴파일된 PDF 보고서가 배치될 전용 슬롯입니다.'
    },
    purpose: {
      en: 'Final peer-reviewable publication PDF',
      ko: '최종 학술 검토용 PDF 보고서'
    }
  },
  {
    id: 'arc-presentation-pptx',
    available: false,
    visibility: 'public',
    extension: 'pptx',
    format: 'PPTX',
    mimeType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    sizeBytes: null,
    size: 'TBD',
    date: null,
    folder: '03-research',
    subfolder: 'slides',
    category: 'research',
    milestone: 'M3 / M7 Reserved',
    projectIds: ['proj-academic-brief'],
    researchIds: ['res-m3-report'],
    href: null,
    filename: 'seminar-presentation-deck.pptx',
    title: {
      en: '[Reserved] Seminar Presentation Deck (PPTX)',
      ko: '[연동 예정] 세미나 발표 슬라이드 (PPTX)'
    },
    description: {
      en: 'Reserved slide deck slot; PPTX files require download for local viewing when uploaded.',
      ko: '발표 슬라이드용 예약 슬롯입니다. PPTX 파일 업로드 시 다운로드 후 로컬에서 열람합니다.'
    },
    purpose: {
      en: 'Coursework & faculty seminar slide deck',
      ko: '교과 및 세미나 발표용 슬라이드'
    }
  },
  {
    id: 'arc-visual-bundle-zip',
    available: false,
    visibility: 'public',
    extension: 'zip',
    format: 'ZIP',
    mimeType: 'application/zip',
    sizeBytes: null,
    size: 'TBD',
    date: null,
    folder: '04-visual-motion',
    subfolder: 'plates',
    category: 'visual',
    milestone: 'M4 / M5 Reserved',
    projectIds: ['proj-visual-system'],
    researchIds: [],
    href: null,
    filename: 'm4-editorial-plates-bundle.zip',
    title: {
      en: '[Reserved] Editorial Visual Plates Pack (ZIP)',
      ko: '[연동 예정] 에디토리얼 비주얼 플레이트 번들 (ZIP)'
    },
    description: {
      en: 'Reserved archive slot for high-resolution M4 plates and provenance notes.',
      ko: 'M4 고해상도 플레이트와 출처 노트가 묶여 제공될 압축 아카이브 슬롯입니다.'
    },
    purpose: {
      en: 'Curated visual asset package for M4',
      ko: 'M4 큐레이션 시각 자산 패키지'
    }
  },
  {
    id: 'arc-private-working-notes',
    available: false,
    visibility: 'private',
    extension: 'docx',
    format: 'DOCX',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    sizeBytes: null,
    size: 'TBD',
    date: '2026-11-30',
    folder: '99-internal',
    subfolder: 'drafts',
    category: 'research',
    milestone: 'Internal Draft',
    projectIds: [],
    researchIds: [],
    href: null,
    filename: 'advisor-feedback-working-notes.docx',
    title: {
      en: '[Private] Advisor Feedback & Internal Working Notes',
      ko: '[비공개] 지도교수 피드백 및 내부 작업 메모'
    },
    description: {
      en: 'Private-only metadata example excluded from all public portfolio sections.',
      ko: '모든 공개 포트폴리오 영역에서 제외되는 비공개 메타데이터 예시 항목입니다.'
    },
    purpose: {
      en: 'Private working draft (admin-only)',
      ko: '비공개 작업 초안 (관리자 전용)'
    }
  }
];

export function getPublicResources(resources = resourceCatalog) {
  return resources.filter((item) => item.visibility === 'public');
}

export function getResourcesForProject(projectId, resources = resourceCatalog) {
  return getPublicResources(resources).filter(
    (item) => Array.isArray(item.projectIds) && item.projectIds.includes(projectId)
  );
}

export function getResourcesForResearch(researchId, resources = resourceCatalog) {
  return getPublicResources(resources).filter(
    (item) => Array.isArray(item.researchIds) && item.researchIds.includes(researchId)
  );
}
