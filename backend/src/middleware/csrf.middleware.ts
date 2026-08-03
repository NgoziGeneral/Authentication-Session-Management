import csrf from "csrf";

const tokens = new csrf();

const secret = tokens.secretSync();

export function generateCsrfToken() {
  return tokens.create(secret);
}

export function verifyCsrfToken(
  token: string
) {
  return tokens.verify(secret, token);
}