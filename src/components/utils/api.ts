import { URL_SERVER } from "./Utils";

let unauthorizedHandler = () => {};

export const onUnauthorized = (handler: () => void) => {
  unauthorizedHandler = handler;
};

interface Options {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  token?: string;
}

export async function api<T>(
  path: string,
  { method = "GET", body, token }: Options = {}
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) headers.Authorization = `Token ${token}`;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  let res: Response;
  try {
    res = await fetch(URL_SERVER + path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new Error(
      "Impossible de joindre le serveur. Vérifiez votre connexion."
    );
  }

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) unauthorizedHandler();
    throw new Error(
      typeof data?.error === "string"
        ? data.error
        : `Erreur du serveur (${res.status}).`
    );
  }
  return data as T;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : "Une erreur est survenue.";
