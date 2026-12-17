const CURRENCY = 'USD';
const LOCALE = 'en-US';

const salaryFormat = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: CURRENCY,
  maximumFractionDigits: 0,
});
const dateFormat = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium' });

export function formatSalary(amount: number): string {
  return `${salaryFormat.format(amount)} / year`;
}

export function formatDate(isoDate: string): string {
  return dateFormat.format(new Date(isoDate));
}
