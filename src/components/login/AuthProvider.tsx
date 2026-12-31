import React, { useCallback, useEffect, useState } from "react";
import { onUnauthorized } from "../utils/api";

interface ISession {
  user: string;
  token: string;
  pseudo: string;
}

interface IAuthContext extends ISession {
  signin: (user: string, token: string, pseudo: string) => void;
  signout: () => void;
}

const STORAGE_KEY = "session";
const SIGNED_OUT: ISession = { user: "", token: "", pseudo: "" };

export const AuthContext = React.createContext<IAuthContext>(
  {} as IAuthContext
);

function restoreSession(): ISession {
  try {
    const { user, token, pseudo } = JSON.parse(
      sessionStorage.getItem(STORAGE_KEY) ?? "null"
    );
    if ([user, token, pseudo].every((v) => typeof v === "string" && v)) {
      return { user, token, pseudo };
    }
  } catch {
    // missing or corrupt data: start signed out
  }
  return SIGNED_OUT;
}

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [session, setSession] = useState(restoreSession);

  const signin = useCallback((user: string, token: string, pseudo: string) => {
    const next = { user, token, pseudo };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSession(next);
  }, []);

  const signout = useCallback(() => {
    sessionStorage.removeItem(STORAGE_KEY);
    setSession(SIGNED_OUT);
  }, []);

  useEffect(() => onUnauthorized(signout), [signout]);

  return (
    <AuthContext.Provider value={{ ...session, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}
