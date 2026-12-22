const apiBase = "http://localhost:3001";

export type AuthUser = {
  id: string;
  email: string;
};

async function errorMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { error?: unknown };
    if (typeof data.error === "string" && data.error.length > 0) {
      return data.error;
    }
  } catch {
    // The body was not JSON.
  }
  return `Request failed (${response.status})`;
}

async function postAuth(path: string, email: string, password: string): Promise<AuthUser> {
  const response = await fetch(`${apiBase}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }
  return response.json() as Promise<AuthUser>;
}

export function signup(email: string, password: string): Promise<AuthUser> {
  return postAuth("/api/auth/signup", email, password);
}

export function login(email: string, password: string): Promise<AuthUser> {
  return postAuth("/api/auth/login", email, password);
}

export async function logout(): Promise<void> {
  const response = await fetch(`${apiBase}/api/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }
}

export async function currentUser(): Promise<AuthUser | null> {
  const response = await fetch(`${apiBase}/api/auth/me`, {
    credentials: "include",
  });
  if (response.status === 401) {
    return null;
  }
  if (!response.ok) {
    throw new Error(await errorMessage(response));
  }
  return response.json() as Promise<AuthUser>;
}
