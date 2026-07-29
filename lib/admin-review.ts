import type { ReviewInput } from "./reviews";

export function validateReviewInput(body: Partial<ReviewInput>): string | null {
  if (!body.src?.trim()) return "Review screenshot is required";
  if (!body.alt?.trim()) return "Alt text / description is required";
  return null;
}
