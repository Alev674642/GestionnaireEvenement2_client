import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, expect, test } from "vitest";
import AuthProvider from "../login/AuthProvider";
import FormikSortie from "./FormikSortie";
import SortieProvider from "./SortieProvider";

afterEach(cleanup);

test("affiche le formulaire de création avec le sélecteur de date", () => {
  render(
    <MemoryRouter>
      <AuthProvider>
        <SortieProvider>
          <FormikSortie />
        </SortieProvider>
      </AuthProvider>
    </MemoryRouter>
  );
  expect(screen.getByLabelText("Date de l'évènement")).toBeInTheDocument();
});
