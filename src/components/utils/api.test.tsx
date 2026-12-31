import { act, cleanup, render, screen } from "@testing-library/react";
import { useContext } from "react";
import { afterEach, expect, test, vi } from "vitest";
import AuthProvider, { AuthContext } from "../login/AuthProvider";
import { api } from "./api";

const reply = (status: number, body: unknown) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(JSON.stringify(body), { status }))
  );

function Who() {
  return <p>{useContext(AuthContext).pseudo || "anonyme"}</p>;
}

const renderAuth = () =>
  render(
    <AuthProvider>
      <Who />
    </AuthProvider>
  );

const session = JSON.stringify({ user: "u1", token: "t", pseudo: "Ana" });

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

test("throws the server error message, or a French network message", async () => {
  reply(400, { error: "Pseudo déjà pris" });
  await expect(api("/x")).rejects.toThrow("Pseudo déjà pris");

  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")));
  await expect(api("/x")).rejects.toThrow("Impossible de joindre le serveur");
});

test("restores the session and signs out on an authenticated 401 only", async () => {
  sessionStorage.setItem("session", session);
  renderAuth();
  screen.getByText("Ana");

  reply(401, { error: "Expiré" });
  await act(() => api("/x").catch(() => {}));
  screen.getByText("Ana");

  await act(() => api("/x", { token: "t" }).catch(() => {}));
  screen.getByText("anonyme");
  expect(sessionStorage.getItem("session")).toBeNull();
});

test.each(["{oops", "null", '{"user":"u1","token":5}'])(
  "ignores a corrupt session: %s",
  (stored) => {
    sessionStorage.setItem("session", stored);
    renderAuth();
    screen.getByText("anonyme");
  }
);
