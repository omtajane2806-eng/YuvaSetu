/**
 * Strict Google Meet URL validation utility (server-side).
 *
 * Official Google Meet conference URLs returned by the Google Calendar API
 * (conferenceData.entryPoints[].uri / hangoutLink) follow:
 *   https://meet.google.com/xxx-yyyy-zzz
 * where the meeting code consists of 3 lowercase letters, hyphen, 4 lowercase
 * letters, hyphen, 3 lowercase letters.
 *
 * This validator explicitly rejects fabricated codes (such as yvs-live-room or
 * vds-*), instant room shortcuts (/new), non-HTTPS schemes, and non-Google domains.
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

export interface MeetUrlValidationResult {
  valid: boolean;
  normalizedUrl?: string;
  reason?: string;
}

export function validateGenuineGoogleMeetUrl(rawUrl?: string | null): MeetUrlValidationResult {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { valid: false, reason: 'Meeting URL is missing.' };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Meeting URL is empty.' };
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

  const hostname = parsed.hostname.toLowerCase();
  if (hostname !== 'meet.google.com') {
    return {
      valid: false,
      reason: 'Meeting URL must belong to the official meet.google.com domain.',
    };
  }

  const normalizedPath = parsed.pathname.replace(/\/+$/, '').toLowerCase();

  if (BLOCKED_MEET_SLUGS.has(normalizedPath)) {
    return {
      valid: false,
      reason: `Meeting URL "${trimmed}" uses a placeholder or fabricated room code that Google Meet does not recognize.`,
    };
  }

  if (normalizedPath.startsWith('/yvs-') || normalizedPath.startsWith('/vds-')) {
    return {
      valid: false,
      reason: 'Fabricated custom room codes (yvs-*/vds-*) are not valid Google Meet conferences.',
    };
  }

  if (!GOOGLE_MEET_CODE_REGEX.test(normalizedPath)) {
    return {
      valid: false,
      reason:
        'Meeting URL does not match Google Meet conference format (https://meet.google.com/xxx-yyyy-zzz). Create a genuine conference via Google Calendar API.',
    };
  }

  return {
    valid: true,
    normalizedUrl: `https://meet.google.com${normalizedPath}`,
  };
}

export function isSessionConferenceHealthy(session: {
  meeting_url?: string | null;
  conference_status?: string | null;
}): boolean {
  const status = (session.conference_status || '').toUpperCase();
  if (status === 'FAILED' || status === 'NEEDS_REPAIR' || status === 'PENDING') {
    return false;
  }
  return validateGenuineGoogleMeetUrl(session.meeting_url).valid;
}
