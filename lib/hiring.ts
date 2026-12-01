export const activeCandidateStatuses = ['NEW', 'IN_PROCESS', 'OFFERED'] as const;

export function missingFeedback<T extends { id: string }>(interviewers: T[], feedbacks: { interviewerId: string }[]) {
  const submitted = new Set(feedbacks.map(item => item.interviewerId));
  return interviewers.filter(person => !submitted.has(person.id));
}

export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

export function readableStatus(status: string) {
  return status.toLowerCase().replaceAll('_', ' ').replace(/^./, letter => letter.toUpperCase());
}
