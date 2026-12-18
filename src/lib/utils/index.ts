import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Verifies that a source_phrase actually exists in the original text.
 * Returns true if found (case-insensitive), false otherwise.
 */
export function verifySourcePhrase(originalText: string, sourcePhrase: string): boolean {
  if (!sourcePhrase || sourcePhrase.trim() === '') return false;
  return originalText.toLowerCase().includes(sourcePhrase.toLowerCase());
}

export function getExactSourcePhrase(
  originalText: string | null | undefined,
  sourcePhrase: string | null | undefined
): string | null {
  if (!originalText || !sourcePhrase || sourcePhrase.trim() === '') return null;

  const isWordCharacter = (character: string | undefined) =>
    character !== undefined && /[\p{L}\p{N}\p{M}_]/u.test(character);
  const firstCharacter = sourcePhrase.match(/^[\s\S]/u)?.[0];
  const lastCharacter = sourcePhrase.match(/[\s\S]$/u)?.[0];
  const loweredOriginal = originalText.toLowerCase();
  const loweredPhrase = sourcePhrase.toLowerCase();
  // Lowercasing can expand a code point, so map folded offsets to original spans.
  const originalOffsets: Array<{ start: number; end: number }> = [];
  let originalOffset = 0;

  for (const character of originalText) {
    const originalEnd = originalOffset + character.length;
    for (let index = 0; index < character.toLowerCase().length; index += 1) {
      originalOffsets.push({ start: originalOffset, end: originalEnd });
    }
    originalOffset = originalEnd;
  }

  let index = loweredOriginal.indexOf(loweredPhrase);

  while (index !== -1) {
    const originalStart = originalOffsets[index]?.start;
    const originalEnd = originalOffsets[index + loweredPhrase.length - 1]?.end;
    if (originalStart === undefined || originalEnd === undefined) return null;

    const previousCharacter = originalText.slice(0, originalStart).match(/[\s\S]$/u)?.[0];
    const nextCharacter = originalText.slice(originalEnd).match(/^[\s\S]/u)?.[0];
    const startsMidWord = isWordCharacter(previousCharacter) && isWordCharacter(firstCharacter);
    const endsMidWord = isWordCharacter(lastCharacter) && isWordCharacter(nextCharacter);

    if (!startsMidWord && !endsMidWord) {
      return originalText.slice(originalStart, originalEnd);
    }

    index = loweredOriginal.indexOf(loweredPhrase, index + 1);
  }

  return null;
}

/**
 * Find the character offset of a source phrase in the original text.
 */
export function findPhraseOffset(
  originalText: string,
  sourcePhrase: string
): { start: number; end: number } | null {
  const lower = originalText.toLowerCase();
  const phraseLower = sourcePhrase.toLowerCase();
  const index = lower.indexOf(phraseLower);
  if (index === -1) return null;
  return { start: index, end: index + sourcePhrase.length };
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength) + 'â€¦';
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function generateId(prefix = 'id'): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
