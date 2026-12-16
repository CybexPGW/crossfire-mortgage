export const BLOG_CATEGORIES = [
  'All Articles',
  'North Central FL',
  'Home Buying',
  'Loan Programs',
  'Refinancing',
] as const;

export function estimateReadingTime(markdownBody: string | undefined): number {
  if (!markdownBody) return 3;
  const words = markdownBody
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/[#>*_`[\]()\-|]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function formatBlogDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
