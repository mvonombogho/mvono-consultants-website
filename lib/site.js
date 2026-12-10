export const SITE_URL = 'https://www.mvonoconsultants.com';

export function formatReviewDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
