/**
 * Integration boundary for future online Storage & Authentication (M2-M7).
 *
 * IMPORTANT SECURITY & ARCHITECTURE BOUNDARY:
 * - Static frontend builds (GitHub + Netlify) CANNOT permanently store uploaded
 *   files or enforce authentication by themselves.
 * - Never embed service-role keys, admin passwords, or secret tokens in client code.
 * - When ready to add persistence, implement this contract with Supabase Client
 *   (VITE_SUPABASE_URL + public anon key only) backed by Supabase Auth + RLS policies
 *   and a Storage bucket (e.g., `portfolio-resources`).
 */

import { getFileCapability, formatFileSize } from '../data/resourceCatalog';

export const RESOURCE_SCHEMA_VERSION = '1.0.0';

export const STORAGE_BOUNDARY_SPEC = {
  provider: 'Supabase Storage + Auth (Planned — Not Yet Connected)',
  isPersistentOnlineStorageActive: false,
  requiresAuthenticationForMutations: true,
  publicVisibilityFilterRule: "visibility === 'public'",
  plannedBucket: 'portfolio-resources',
  requiredEnvVars: ['VITE_SUPABASE_URL', 'VITE_SUPABASE_ANON_KEY'],
  forbiddenClientKeys: ['SUPABASE_SERVICE_ROLE_KEY', 'ADMIN_SECRET']
};

export function createResourceDraftFromFile(file, overrides = {}) {
  const filename = file?.name || 'untitled-file';
  const dotIndex = filename.lastIndexOf('.');
  const extension = dotIndex > 0 ? filename.slice(dotIndex + 1).toLowerCase() : '';
  const capability = getFileCapability(extension);
  const objectUrl =
    typeof URL !== 'undefined' && file instanceof Blob ? URL.createObjectURL(file) : null;

  return {
    id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    available: Boolean(objectUrl),
    isLocalSessionDraft: true,
    visibility: 'private', // Secure default: private until explicitly marked public
    extension,
    format: extension ? extension.toUpperCase() : 'FILE',
    mimeType: file?.type || 'application/octet-stream',
    sizeBytes: typeof file?.size === 'number' ? file.size : null,
    size: formatFileSize(file?.size, 'Unknown'),
    date: new Date().toISOString().slice(0, 10),
    folder: overrides.folder || '01-foundation',
    subfolder: overrides.subfolder || 'uploads',
    category: overrides.category || 'overview',
    milestone: overrides.milestone || 'Local Draft',
    projectIds: overrides.projectIds || [],
    researchIds: overrides.researchIds || [],
    href: objectUrl,
    filename,
    previewMode: capability.previewMode,
    title: {
      en: overrides.titleEn || filename.replace(/\.[^.]+$/, ''),
      ko: overrides.titleKo || filename.replace(/\.[^.]+$/, '')
    },
    description: {
      en: overrides.descriptionEn || 'Local session file draft (not stored online).',
      ko: overrides.descriptionKo || '로컬 세션 임시 파일 초안 (온라인에 저장되지 않음).'
    },
    purpose: {
      en: overrides.purposeEn || 'Draft resource metadata',
      ko: overrides.purposeKo || '임시 리소스 메타데이터'
    }
  };
}

export function validateResourceMetadata(resource) {
  const errors = [];
  if (!resource.filename || !resource.filename.trim()) {
    errors.push('Filename is required.');
  }
  if (!resource.title?.en?.trim() && !resource.title?.ko?.trim()) {
    errors.push('At least one title (EN or KO) is required.');
  }
  if (resource.visibility !== 'public' && resource.visibility !== 'private') {
    errors.push("Visibility must be 'public' or 'private'.");
  }
  if (!resource.folder || !resource.folder.trim()) {
    errors.push('Folder path is required.');
  }
  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Placeholder adapter documenting the async methods a future Supabase backend
 * must provide without changing UI components.
 */
export const localOnlyStorageBoundary = {
  isConnected: false,
  async listResources() {
    throw new Error('Remote storage is not configured in static M1 mode.');
  },
  async uploadResource() {
    throw new Error('Remote upload requires authenticated Supabase Storage integration.');
  },
  async updateMetadata() {
    throw new Error('Remote metadata persistence requires Supabase integration.');
  },
  async deleteResource() {
    throw new Error('Remote deletion requires authenticated Supabase integration.');
  }
};
