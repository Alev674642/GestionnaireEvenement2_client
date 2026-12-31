import { useContext } from "react";
import { Link } from "react-router-dom";
import { BsCalendarCheck } from "react-icons/bs";
import { HiOutlineLogout } from "react-icons/hi";
import { AuthContext } from "./login/AuthProvider";
import {
  Tooltip,
  OverlayTrigger,
  Navbar,
  Container,
  Nav,
} from "react-bootstrap";
import { sortieContext } from "./sorties/SortieProvider";
import "../App.css";
import { Badge, Chip } from "@mui/material";

export default function NavBar() {
  const auth = useContext(AuthContext);
  const { sortiesContext } = useContext(sortieContext);

  return (
    <Navbar
      expand="lg"
      className="navbar-light bg-primary bg-gradient bg-opacity-25  nav-mystyle"
    >
      <Container>
        <Navbar.Brand
          as={Link}
          to="/"
          className="fs-3 ms-3 "
          aria-label="Accueil"
        >
          <BsCalendarCheck className="fs-1 align-top" />
        </Navbar.Brand>
        <Link className="navbar-brand fs-4 ms-3 " to="/">
          <p className="nav-logo-font-mystyle" style={{ lineHeight: "0.5" }}>
            Mon gestionnaire
          </p>
          <p
            className="nav-logo-font-mystyle"
            style={{ lineHeight: "0.5", marginBottom: "0" }}
          >
            d'évènements
          </p>
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto mb-lg-0 mt-3 mt-lg-0 ">
            <li className="nav-item mx-1 ">
              <Badge
                badgeContent={sortiesContext.length}
                invisible={!auth.user || sortiesContext.length === 0}
                color="secondary"
              >
                <OverlayTrigger
                  placement="bottom"
                  delay={{ show: 250, hide: 400 }}
                  overlay={
                    <Tooltip id={`tooltip-right`}>
                      Affiche la liste des évènements créés.
                    </Tooltip>
                  }
                >
                  <Chip
                    component={Link}
                    to="/listeSorties"
                    clickable
                    className="nav-link active nav-font-mystyle"
                    label="Liste des évènements"
                    sx={{ fontSize: "18px" }}
                  />
                </OverlayTrigger>
              </Badge>
            </li>

            <li className="nav-item active  mx-1">
              <OverlayTrigger
                placement="bottom"
                delay={{ show: 250, hide: 400 }}
                overlay={
                  <Tooltip id={`tooltip-right`}>
                    Créez un nouvel évènement.
                  </Tooltip>
                }
              >
                <Chip
                  component={Link}
                  to="/formulairesortieFormik"
                  clickable
                  className="nav-link nav-font-mystyle"
                  label="Création d'un évènement"
                  sx={{ fontSize: "18px" }}
                />
              </OverlayTrigger>
            </li>
            <li className="nav-item active  mx-1">
              <OverlayTrigger
                placement="bottom"
                delay={{ show: 250, hide: 400 }}
                overlay={
                  <Tooltip id={`tooltip-right`}>
                    Visionnez tous les évènements.
                  </Tooltip>
                }
              >
                <Chip
                  component={Link}
                  to="/visionneuse"
                  clickable
                  className="nav-link nav-font-mystyle"
                  label="Visionneuse d'évènements"
                  sx={{ fontSize: "18px" }}
                />
              </OverlayTrigger>
            </li>
          </Nav>
          <div className="d-flex flex-column justify-content-center ">
            <p className="my-auto user-navbar-mystyle ">
              {auth.pseudo ? auth.pseudo : "non identifié"}
            </p>
            {auth.pseudo && (
              <button
                className="btn  btn-sm btn-navbar-mystyle rounded-pill"
                onClick={auth.signout}
              >
                Se déconnecter <HiOutlineLogout />
              </button>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
