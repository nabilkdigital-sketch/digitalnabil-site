import { clients } from './clients';

export const CAREER_START_DATE = '2019-10-01';

export const CLIENT_COUNT = clients.length;
export const CLIENT_COUNT_LABEL = `${CLIENT_COUNT}+`;

export function getYearsOfExperience(startDate = CAREER_START_DATE): number {
  const start = new Date(startDate);
  const now = new Date();
  let years = now.getFullYear() - start.getFullYear();
  const monthDiff = now.getMonth() - start.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
    years--;
  }
  return Math.max(1, years);
}

export const EXPERIENCE_YEARS = getYearsOfExperience();
export const EXPERIENCE_LABEL = `${EXPERIENCE_YEARS}+`;