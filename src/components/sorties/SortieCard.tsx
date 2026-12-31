import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import dateFormat from "dateformat";
import SimpleMap from "../map/SimpleMap";
import { AuthContext } from "../login/AuthProvider";
import { Button, Modal, Tooltip, OverlayTrigger } from "react-bootstrap";
import Isortie from "../types/Isortie";
import { Avatar, Divider } from "@mui/material";
import { api, errorMessage } from "../utils/api";
import { sortieContext } from "./SortieProvider";

export default function SortieCard({ sortie }: { sortie: Isortie }) {
  const [message, setMessage] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [sending, setSending] = useState(false);
  const [reported, setReported] = useState(false);

  const auth = useContext(AuthContext);
  const { setSortiesContext } = useContext(sortieContext);
  const navigate = useNavigate();
  const isOwner = auth.user === sortie.userId;

  const handleDelete = async () => {
    setConfirming(false);
    setSending(true);
    try {
      await api(`/api/sortie/${sortie._id}`, {
        method: "DELETE",
        token: auth.token,
      });
      setSortiesContext((list) => list.filter((s) => s._id !== sortie._id));
      navigate("/listeSorties");
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  const handleSignalee = async () => {
    setSending(true);
    try {
      await api(`/api/sortie/signaler/${sortie._id}`, {
        method: "PUT",
        token: auth.token,
      });
      setReported(true);
      setSortiesContext((list) =>
        list.map((s) => (s._id === sortie._id ? { ...s, signalee: true } : s))
      );
      setMessage("Évènement signalé.");
    } catch (err) {
      setMessage(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className=" col align-self-center mb-5 ">
      <div className="card mx-auto my-1 w-80 border-secondary sortie-card-style">
        <div className="card-body py-3">
          <h5 className="card-title pb-1 fs-4">{sortie.name}</h5>
          <h6 className="card-subtitle mb-2 pb-2 text-muted fs-6 fw-light">
            {dateFormat(sortie.date, "dd/mm/yyyy HH:MM")}
          </h6>
          <Divider>
            <h5 className="card-title fs-6 fw-light">
              {sortie.lieu} {sortie.lieu2}
            </h5>
          </Divider>

          <p className="card-text fs-6 mt-2">{sortie.description}</p>

          <div className="card-text fs-5 fw-light sortie-card-price ">
            <Avatar
              variant="rounded"
              sx={{ bgcolor: "orange", width: "auto", height: 40, px: 1 }}
            >
              {sortie.price > 0 ? `${sortie.price} €` : "Gratuit"}
            </Avatar>
          </div>
          <p className="card-text fs-6 fw-light text-primary fst-italic">
            Evènement créé par {sortie.userPseudo}
          </p>

          {isOwner && (
            <>
              <OverlayTrigger
                placement="top"
                delay={{ show: 250, hide: 400 }}
                overlay={
                  <Tooltip id={`tooltip-right`}>
                    Cliquez pour modifier cet évènement.
                  </Tooltip>
                }
              >
                <span className="d-inline-block">
                  <Link
                    className="btn btn-outline-primary btn-sm mx-1"
                    to={`/formulairesortie/${sortie._id}`}
                  >
                    Modifier
                  </Link>
                </span>
              </OverlayTrigger>

              <OverlayTrigger
                placement="top"
                delay={{ show: 250, hide: 400 }}
                overlay={
                  <Tooltip id={`tooltip-right`}>
                    Cliquez pour supprimer cet évènement.
                  </Tooltip>
                }
              >
                <span className="d-inline-block">
                  <button
                    className="btn btn-outline-primary btn-sm mx-1"
                    disabled={sending}
                    onClick={() => setConfirming(true)}
                  >
                    Supprimer
                  </button>
                </span>
              </OverlayTrigger>
            </>
          )}

          {!isOwner && (
            <OverlayTrigger
              placement="top"
              delay={{ show: 250, hide: 400 }}
              overlay={
                <Tooltip id={`tooltip-right`}>
                  Cliquez pour signaler cet évènement.
                </Tooltip>
              }
            >
              <button
                className="btn btn-outline-primary btn-sm mx-1"
                disabled={sortie.signalee || reported || sending}
                onClick={handleSignalee}
              >
                Signaler ❌
              </button>
            </OverlayTrigger>
          )}
          <div className="sortie-card-container">
            <img
              src={sortie.imageUrl || undefined}
              alt="Evènement"
              className="sortie-card-img"
            ></img>
          </div>
          <div>
            <SimpleMap lieu={`${sortie.lieu}, ${sortie.lieu2}`}></SimpleMap>
          </div>
          <h4 className="mt-3" role="status">
            {message}
          </h4>
        </div>
      </div>
      <Modal show={confirming} onHide={() => setConfirming(false)} centered>
        <Modal.Header closeButton closeLabel="Fermer">
          <Modal.Title>Supprimer l'évènement</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Supprimer définitivement « {sortie.name} » ?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-primary" onClick={() => setConfirming(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Confirmer la suppression
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
