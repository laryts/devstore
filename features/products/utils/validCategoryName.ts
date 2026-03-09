/**
 * Rejects API/error payloads (e.g. saxon:parse, injection-like strings)
 * so they are never shown as category names in the UI.
 */
export function isValidCategoryName(
  name: string | null | undefined,
): name is string {
  if (name == null || typeof name !== "string") return false;
  const trimmed = name.trim();
  if (trimmed.length === 0) return false;
  if (/saxon:parse|' or |' and |select |union |<script |<style |test |https?:\/\//i.test(trimmed))
    return false;
  if (/[<>'"\\]/.test(trimmed)) return false;
  return true;
}
