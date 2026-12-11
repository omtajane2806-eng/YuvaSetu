/**
 * Strict client-side Google Meet URL validation utility.
 * Mirrors server/googleMeetUtils.ts so UI components accurately detect
 * fabricated/placeholder URLs (like yvs-live-room or /new) and never open them.
 */

const GOOGLE_MEET_CODE_REGEX = /^\/[a-z]{3}-[a-z]{4}-[a-z]{3}$/;

const BLOCKED_MEET_SLUGS = new Set([
  '/new',
  '/yvs-live-room',
  '/vds-dsa-live',
  '/vds-dbms-live',
  '/vds-dbms-room',
  '/vds-os-live',
  '/vds-os-sync',
  '/xxx-yyyy-zzz',
  '/xyz-abcd-efg',
  '/aaa-bbbb-ccc',
  '/test-meet-link',
]);

export interface ClientMeetUrlValidation {
  valid: boolean;
  normalizedUrl?: string;
  reason?: string;
}

export function validateGenuineGoogleMeetUrl(rawUrl?: string | null): ClientMeetUrlValidation {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { valid: false, reason: 'No Google Meet URL is configured for this session.' };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Google Meet URL is empty.' };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: 'Meeting URL is not a valid URL.' };
  }

  if (parsed.protocol !== 'https:') {
    return { valid: false, reason: 'Google Meet URL must use HTTPS.' };
  }

  if (parsed.hostname.toLowerCase() !== 'meet.google.com') {
    return { valid: false, reason: 'Meeting URL must be on the official meet.google.com domain.' };
  }

  const normalizedPath = parsed.pathname.replace(/\/+$/, '').toLowerCase();

  if (
    BLOCKED_MEET_SLUGS.has(normalizedPath) ||
    normalizedPath.startsWith('/yvs-') ||
    normalizedPath.startsWith('/vds-')
  ) {
    return {
      valid: false,
      reason: 'This session contains an invalid or placeholder Google Meet URL and must be repaired.',
    };
  }

  if (!GOOGLE_MEET_CODE_REGEX.test(normalizedPath)) {
    return {
      valid: false,
      reason: 'Meeting URL must be a genuine Google Meet link (https://meet.google.com/xxx-yyyy-zzz).',
    };
  }

  return {
    valid: true,
    normalizedUrl: `https://meet.google.com${normalizedPath}`,
  };
}

export function isSessionMeetReady(session?: {
  sessionUrl?: string | null;
  conferenceStatus?: string | null;
  needsRepair?: boolean;
} | null): boolean {
  if (!session) return false;
  if (session.needsRepair) return false;
  const st = (session.conferenceStatus || '').toUpperCase();
  if (st === 'FAILED' || st === 'NEEDS_REPAIR' || st === 'PENDING') return false;
  return validateGenuineGoogleMeetUrl(session.sessionUrl).valid;
}
