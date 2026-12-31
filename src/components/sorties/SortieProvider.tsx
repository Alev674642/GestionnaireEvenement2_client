import React, { useState, createContext } from "react";
import ISortie from "../types/Isortie";

interface ISortieContext {
  sortiesContext: ISortie[];
  setSortiesContext: React.Dispatch<React.SetStateAction<ISortie[]>>;
}

export const sortieContext = createContext<ISortieContext>(
  {} as ISortieContext
);

export default function SortieProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sortiesContext, setSortiesContext] = useState<ISortie[]>([]);

  return (
    <sortieContext.Provider value={{ sortiesContext, setSortiesContext }}>
      {children}
    </sortieContext.Provider>
  );
}
