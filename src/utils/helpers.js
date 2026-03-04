/**
 * Format an ISO date string to readable text.
 * e.g. "2026-03-10" → "Mar 10, 2026"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

/**
 * Check if a date is in the past (overdue).
 */
export const isOverdue = (dateStr) => {
  if (!dateStr) return false;
  return new Date(dateStr) < new Date(new Date().toDateString());
};

/**
 * Extract initials from a full name.
 */
export const getInitials = (name = '') =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

/**
 * Extract error message from an Axios error / API response.
 */
export const getErrorMsg = (err) =>
  err?.response?.data?.message || err?.message || 'Something went wrong';
