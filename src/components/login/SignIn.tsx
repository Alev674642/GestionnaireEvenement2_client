import { FormEvent, useState } from "react";
import { Navigate } from "react-router-dom";
import useAuthForm from "./useAuthForm";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pseudo, setPseudo] = useState("");
  const { send, error, setError, isLoading, from, signedIn } =
    useAuthForm("/api/auth/signup");

  if (signedIn) return <Navigate to={from} replace />;

  const handleSubmit = (e: FormEvent) => {
    // bcrypt ignores everything after 72 bytes
    if (new TextEncoder().encode(password).length > 72) {
      e.preventDefault();
      setError("Mot de passe trop long (72 octets maximum).");
      return;
    }
    send(e, { email, password, pseudo });
  };

  return (
    <div className="container border rounded mt-5 py-3">
      <h1 className="fw-light mb-4">Créer un compte</h1>
      <form onSubmit={handleSubmit}>
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        <div className="mb-3">
          <label htmlFor="signin-pseudo" className="form-label">
            Pseudonyme :
          </label>
          <input
            type="text"
            className="form-control"
            id="signin-pseudo"
            autoComplete="nickname"
            required
            onChange={(e) => setPseudo(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="signin-email" className="form-label">
            Adresse mail :
          </label>
          <input
            type="email"
            className="form-control"
            id="signin-email"
            aria-describedby="signin-email-help"
            autoComplete="email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <div id="signin-email-help" className="form-text">
            Votre adresse mail ne sera jamais partagée avec des entités tierces.
          </div>
        </div>
        <div className="mb-3">
          <label htmlFor="signin-password" className="form-label">
            Mot de passe
          </label>
          <input
            type="password"
            className="form-control"
            id="signin-password"
            aria-describedby="signin-password-help"
            autoComplete="new-password"
            required
            minLength={8}
            onChange={(e) => setPassword(e.target.value)}
          />
          <div id="signin-password-help" className="form-text">
            8 caractères minimum.
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          Créer mon compte
        </button>
      </form>
    </div>
  );
}
