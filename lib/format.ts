export const daysLeft = (iso: string) => {
  const ms = new Date(iso + 'T23:59:59').getTime() - Date.now();
  return Math.ceil(ms / 86400000);
};

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const formatFee = (fee: number) => (fee === 0 ? 'Free' : `₹${fee.toLocaleString('en-IN')}`);

export const deadlineLabel = (iso: string) => {
  const d = daysLeft(iso);
  if (d < 0) return 'Closed';
  if (d === 0) return 'Closes today';
  if (d === 1) return '1 day left';
  return `${d} days left`;
};

export const typeLabel: Record<string, string> = {
  audition: 'Audition',
  festival: 'Festival',
  competition: 'Competition',
  workshop: 'Workshop',
  job: 'Job',
};
