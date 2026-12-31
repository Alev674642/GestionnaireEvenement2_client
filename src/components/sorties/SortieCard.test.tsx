import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test, vi } from "vitest";
import { AuthContext } from "../login/AuthProvider";
import SortieCard from "./SortieCard";
import SortieProvider from "./SortieProvider";

const sortie = {
  _id: "s1",
  name: "Concert",
  description: "Desc",
  imageUrl: "",
  userId: "owner",
  userPseudo: "Ana",
  price: 0,
  date: "2026-01-01T10:00:00.000Z",
  categorie: "4",
  lieu: "Rue A",
  lieu2: "Paris",
  signalee: false,
};

const renderAs = (user: string) =>
  render(
    <MemoryRouter>
      <AuthContext.Provider
        value={{
          user,
          token: "t",
          pseudo: "p",
          signin: vi.fn(),
          signout: vi.fn(),
        }}
      >
        <SortieProvider>
          <SortieCard sortie={sortie} />
        </SortieProvider>
      </AuthContext.Provider>
    </MemoryRouter>
  );

afterEach(cleanup);

test("the owner can edit and delete but not report", () => {
  renderAs("owner");
  screen.getByRole("link", { name: "Modifier" });
  screen.getByRole("button", { name: "Supprimer" });
  expect(screen.queryByRole("button", { name: /Signaler/ })).toBeNull();
});

test("another user can only report", () => {
  renderAs("other");
  screen.getByRole("button", { name: /Signaler/ });
  expect(screen.queryByRole("link", { name: "Modifier" })).toBeNull();
  expect(screen.queryByRole("button", { name: "Supprimer" })).toBeNull();
});
