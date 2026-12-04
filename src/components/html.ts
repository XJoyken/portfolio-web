const entities: Record<string, string> = {
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
};

export function escape(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const diagonal = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M7 6h11v11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const mark = '<svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="m14 2 12 12-12 12L2 14 14 2Z" stroke="currentColor"/><path d="m7 14 7-7 7 7-7 7-7-7Z" stroke="currentColor"/><circle cx="14" cy="14" r="1.5" fill="currentColor"/></svg>';

export function techList(values: readonly string[], className = 'tags') {
  return `<ul class="${className}" role="list">${values.map((value) => `<li>${escape(value)}</li>`).join('')}</ul>`;
}
