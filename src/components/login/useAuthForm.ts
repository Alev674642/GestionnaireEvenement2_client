import { FormEvent, useContext, useState } from "react";
import { useLocation } from "react-router-dom";
import { api, errorMessage } from "../utils/api";
import { AuthContext } from "./AuthProvider";

interface IAuthResponse {
  userId: string;
  token: string;
  pseudo: string;
}

export default function useAuthForm(path: string) {
  const auth = useContext(AuthContext);
  const location = useLocation();
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // page requested before the redirection to login
  const from: string = location.state?.from?.pathname || "/";

  const send = async (e: FormEvent, body: Record<string, string>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const res = await api<IAuthResponse>(path, { method: "POST", body });
      auth.signin(res.userId, res.token, res.pseudo);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    send,
    error,
    setError,
    isLoading,
    from,
    state: location.state,
    signedIn: Boolean(auth.user),
  };
}
