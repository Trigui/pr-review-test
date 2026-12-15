export function validatePassword(password: string): string | null {
  if (password.length < 8) {
    return "Mot de passe invalide";
  }
  if (!/\d/.test(password)) {
    return "Mot de passe invalide";
  }
  return null;
}