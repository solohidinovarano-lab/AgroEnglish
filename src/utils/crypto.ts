/**
 * Hashes a local profile PIN using Web Crypto SHA-256 so plain PINs are never persisted.
 */
export async function hashPin(pin: string): Promise<string> {
  const trimmed = pin.trim();
  if (!trimmed) return '';
  const data = new TextEncoder().encode(`agrolingo_pin_salt_v1:${trimmed}`);
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Deterministic fallback for restricted non-secure test environments
  let hash = 2166136261;
  for (let i = 0; i < data.length; i++) {
    hash ^= data[i] ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  return `fnv1a_${(hash >>> 0).toString(16)}`;
}
