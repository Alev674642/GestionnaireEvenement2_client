import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../login/AuthProvider";
import Isortie from "../types/Isortie";
import { api, errorMessage } from "../utils/api";
import { sortieContext } from "./SortieProvider";

export async function fetchSorties(token: string): Promise<Isortie[]> {
  const data = await api<Isortie[]>("/api/sortie/", { token });
  if (!Array.isArray(data)) throw new Error("Réponse du serveur invalide.");
  return data.sort((a, b) => a.date.localeCompare(b.date));
}

/** Loads all events into the context. */
export function useSorties() {
  const { token } = useContext(AuthContext);
  const { sortiesContext, setSortiesContext } = useContext(sortieContext);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSorties(token)
      .then(setSortiesContext)
      .catch((err) => setError(errorMessage(err)))
      .finally(() => setLoading(false));
  }, [token, setSortiesContext]);

  return { sorties: sortiesContext, loading, error };
}

/** Returns `cached` if given, otherwise loads the event by id. */
export function useSortie(id: string | undefined, cached?: Isortie) {
  const { token } = useContext(AuthContext);
  const [result, setResult] = useState<{
    id?: string;
    sortie?: Isortie;
    error?: string;
  }>({});
  const skip = !id || Boolean(cached);

  useEffect(() => {
    if (skip) return;
    api<Isortie>(`/api/sortie/${id}`, { token })
      .then((sortie) => setResult({ id, sortie }))
      .catch((err) => setResult({ id, error: errorMessage(err) }));
  }, [id, token, skip]);

  const current = result.id === id ? result : {};
  return { sortie: cached ?? current.sortie, error: current.error };
}
