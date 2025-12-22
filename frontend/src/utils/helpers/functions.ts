export function getChatTitle(response: string, maxLength = 50): string {
  if (!response) return 'Nuova conversazione';

  const clean = response
    // rimuove heading markdown ### ## #
    .replace(/^#{1,6}\s*/gm, '')
    // comprime spazi e newline
    .replace(/\s+/g, ' ')
    .trim();

  if (!clean) return 'Nuova conversazione';

  if (clean.length <= maxLength) return clean;

  return `${clean.slice(0, maxLength)}…`;
}
