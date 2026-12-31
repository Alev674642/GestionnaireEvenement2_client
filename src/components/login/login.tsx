import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import "../../App.css";
import { Backdrop } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import useAuthForm from "./useAuthForm";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { send, error, isLoading, from, state, signedIn } =
    useAuthForm("/api/auth/login");

  // covers both a visit while signed in and the end of a successful login;
  // replace so that the back button does not come back here
  if (signedIn) return <Navigate to={from} replace />;

  return (
    <>
      <Backdrop
        sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={isLoading}
      >
        <CircularProgress color="inherit" />
      </Backdrop>

      <div className="container border rounded mt-5 py-3">
        <h1 className="fw-light mb-4 ">
          Identifiez-vous pour accéder à l'application
        </h1>
        <form onSubmit={(e) => send(e, { email, password })}>
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}
          <div className="mb-3">
            <label
              htmlFor="login-email"
              className="form-label p-font-mystyle"
            >
              Adresse mail
            </label>
            <input
              type="email"
              className="form-control"
              id="login-email"
              aria-describedby="login-email-help"
              autoComplete="email"
              required
              onChange={(e) => setEmail(e.target.value)}
            />
            <div id="login-email-help" className="form-text p-font-mystyle">
              Votre adresse mail ne sera jamais communiquée à une autre entité.
            </div>
          </div>

          <div className="mb-3">
            <label
              htmlFor="login-password"
              className="form-label p-font-mystyle"
            >
              Mot de passe
            </label>
            <input
              type="password"
              className="form-control"
              id="login-password"
              autoComplete="current-password"
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="d-flex w-100 flex-column">
            <button
              type="submit"
              className="btn btn-primary mx-auto mb-3"
              disabled={isLoading}
            >
              Valider
            </button>
            <Link
              to="/signin"
              state={state}
              className="btn btn-outline-primary mx-auto ">
              Créer un nouveau compte
            </Link>
          </div>
        </form>
      </div>
    </>
  );
}
