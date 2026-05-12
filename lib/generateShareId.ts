export function generateShareId(person1: string, person2?: string): string {
  const year = new Date().getFullYear();
  const p1 = person1.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  const p2 = person2
    ? `-${person2.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`
    : '';
  return `${p1}${p2}-${year}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
