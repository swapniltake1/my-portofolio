const EXPERIENCE_START_DATE = new Date(2024, 3, 1);

/**
 * Returns the completed professional experience duration from April 2024.
 * Uses calendar years and months so the value updates automatically over time.
 */
export const getExperienceDuration = (referenceDate = new Date()) => {
  const startDate = EXPERIENCE_START_DATE;
  if (referenceDate < startDate) return '0 months';

  let years = referenceDate.getFullYear() - startDate.getFullYear();
  let months = referenceDate.getMonth() - startDate.getMonth();

  if (referenceDate.getDate() < startDate.getDate()) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  return parts.join(' ') || 'Less than a month';
};
