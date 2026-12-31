import { useState } from "react";
import { Link } from "react-router-dom";
import TableSorties from "./TableSorties";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import FiltreSorties from "./FiltreSorties";
import CircularProgress from "../utils/CircularProgress";
import MapEvents from "../map/MapEvents";
import { useSorties } from "./useSorties";

export default function ListeEvenements() {
  const { sorties, loading, error } = useSorties();
  const [filtres, setFiltres] = useState({
    ville: "",
    prixMax: -1,
    categorie: "0",
  });

  const filtrerSortieDynamique = () =>
    sorties.filter(
      (item) =>
        (filtres.ville === "" || item.lieu2.toLowerCase().includes(filtres.ville.toLowerCase())) &&
        (!(filtres.prixMax > -1) || item.price <= filtres.prixMax) &&
        (filtres.categorie === "0" || item.categorie === filtres.categorie)
    );

  if (loading) {
    return (
      <div className="bg-light ">
        <CircularProgress className="my-5" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container pt-3">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-light  pt-1">
      <div className="container">
        <div className="mb-3 fs-1 fw-light ">Evènements</div>
        <MapEvents evenements={sorties}></MapEvents>
        <div className="filter-div">
          <FiltreSorties
            filtres={filtres}
            setFiltres={setFiltres}
          ></FiltreSorties>
        </div>
        <div className="table-border-mystyle mb-5">
          <TableSorties data={filtrerSortieDynamique()} />
        </div>
        <br />
        <div className="container">
          <OverlayTrigger
            placement="top"
            delay={{ show: 250, hide: 400 }}
            overlay={
              <Tooltip id={`tooltip-right`}>
                Cliquer pour créer un nouvel évènement.
              </Tooltip>
            }
          >
            <Link
              type="button"
              className="btn btn-primary mb-5 btn-creation-sortie"
              to="/formulairesortieFormik"
            >
              Créer un nouvel évènement
            </Link>
          </OverlayTrigger>
        </div>
      </div>
    </div>
  );
}
