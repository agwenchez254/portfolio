export type ValidationResult = { valid: true } | { valid: false; message: string };

export function validateName(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Name is required." };
  if (trimmed.length < 2) return { valid: false, message: "Name must be at least 2 characters." };
  return { valid: true };
}

export function validateEmail(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Email is required." };
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(trimmed)) return { valid: false, message: "Enter a valid email address." };
  return { valid: true };
}

export function validateMessage(value: string): ValidationResult {
  const trimmed = value.trim();
  if (trimmed.length === 0) return { valid: false, message: "Message is required." };
  if (trimmed.length < 10) return { valid: false, message: "Message must be at least 10 characters." };
  return { valid: true };
}
