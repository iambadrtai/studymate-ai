export function isValidPassword(password: string): boolean {
  const hasMinimumLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  return hasMinimumLength && hasUppercase && hasNumber;
}