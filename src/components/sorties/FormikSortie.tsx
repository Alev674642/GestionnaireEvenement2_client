import { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { sortieContext } from "./SortieProvider";
import "react-datepicker/dist/react-datepicker.css";
import SimpleMap from "../map/SimpleMap";
import { AuthContext } from "../login/AuthProvider";
import { Tooltip, OverlayTrigger } from "react-bootstrap";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { fr } from "date-fns/locale";
import FormikDatePicker from "./FormikDatePicker";
import CategorieOptions from "./CategorieOptions";
import CircularProgress from "../utils/CircularProgress";
import { api, errorMessage } from "../utils/api";
import { fetchSorties, useSortie } from "./useSorties";

interface IformValues {
  name: string;
  description: string;
  imageUrl: string;
  date: number | string;
  categorie: string;
  lieu: string;
  lieu2: string;
  price: number | string;
}

const isHttpUrl = (value?: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value ?? "").protocol);
  } catch {
    return false;
  }
};

const validationSchema = Yup.object({
  name: Yup.string()
    .min(3, "3 caractères minimum")
    .max(30, "30 caractères maximum")
    .required("Information indispensable"),
  description: Yup.string()
    .min(3, "3 caractères minimum")
    .required("Information indispensable"),
  imageUrl: Yup.string()
    .required("Information indispensable")
    .test("http-url", "Adresse http(s) invalide", isHttpUrl),
  price: Yup.number()
    .typeError("Saisissez un nombre")
    .min(0, "Le tarif ne peut pas être négatif")
    .required("Information indispensable"),
  categorie: Yup.number()
    .moreThan(0, "Choisissez une catégorie.")
    .required("Information indispensable"),
  lieu: Yup.string()
    .min(3, "3 caractères minimum")
    .max(30, "30 caractères maximum")
    .required("Information indispensable"),
  lieu2: Yup.string()
    .min(3, "3 caractères minimum")
    .max(30, "30 caractères maximum")
    .required("Information indispensable"),
  date: Yup.string().nullable().required("Information indispensable"),
});

export default function FormikSortie() {
  const [message, setMessage] = useState("");

  //indique s'il s'agit d'une modification ou création
  const { idsortie } = useParams();
  const { sortiesContext, setSortiesContext } = useContext(sortieContext);
  const { sortie, error } = useSortie(
    idsortie,
    sortiesContext.find((s) => s._id === idsortie)
  );
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (values: IformValues) => {
    setMessage("");
    try {
      const res = await api<{ newId?: string; _id?: string }>(
        idsortie ? `/api/sortie/${idsortie}` : "/api/sortie",
        {
          method: idsortie ? "PUT" : "POST",
          token: auth.token,
          body: { ...values, price: Number(values.price) },
        }
      );
      // the event is saved: a failed refresh must not be reported as an error
      await fetchSorties(auth.token)
        .then(setSortiesContext)
        .catch(() => {});
      navigate(`/sortie/${idsortie ? res._id : res.newId}`, { replace: true });
    } catch (err) {
      setMessage(errorMessage(err));
    }
  };

  if (idsortie && !sortie) {
    return error ? (
      <div className="container pt-3">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    ) : (
      <CircularProgress className="my-5" />
    );
  }

  if (sortie && sortie.userId !== auth.user) {
    return (
      <div className="container pt-3">
        <div className="alert alert-danger" role="alert">
          Seul l'auteur peut modifier cet évènement.
        </div>
      </div>
    );
  }

  const initialValues: IformValues = {
    name: sortie?.name ?? "",
    description: sortie?.description ?? "",
    imageUrl: sortie?.imageUrl ?? "",
    date: sortie ? Date.parse(sortie.date) : "",
    categorie: sortie?.categorie ?? "0",
    lieu: sortie?.lieu ?? "",
    lieu2: sortie?.lieu2 ?? "",
    price: sortie?.price ?? 0,
  };

  return (
    <div className="bg-light pt-2">
      <h1 className="mb-2 fw-light">
        {idsortie
          ? "Formulaire modification sortie"
          : "Formulaire création sortie"}
      </h1>
      <Formik
        initialValues={initialValues}
        enableReinitialize={true}
        validationSchema={validationSchema}
        onSubmit={(values, { setSubmitting }) =>
          handleSubmit(values).finally(() => setSubmitting(false))
        }
      >
        {(props) => (
          <Form
            className="my-3 border p-5 text-start container form-style"
          >
            <div className="form-group mb-1">
              <label htmlFor="name">Nom de l'évènement</label>
              <Field
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Nom de la sortie"
              ></Field>
              <span className="text-danger">
                <ErrorMessage name="name" />
              </span>
            </div>
            <div className="row">
              <div className="col">
                <div className="form-group mb-1">
                  <label htmlFor="date">Date de l'évènement</label>
                  <FormikDatePicker
                    dateFormat="dd/MM/yyyy HH:mm"
                    locale={fr}
                    showTimeSelect
                    timeFormat="HH:mm"
                    timeIntervals={15}
                    timeCaption="⌚"
                    id="date"
                    name="date"
                  />
                  <span className="text-danger">
                    <ErrorMessage name="date" />
                  </span>
                </div>
              </div>
              <div className="col  ">
                <label htmlFor="categorie">Catégorie</label>
                <Field
                  as="select"
                  className="form-select "
                  id="categorie"
                  name="categorie"
                >
                  <CategorieOptions />
                </Field>{" "}
                <span className="text-danger">
                  <ErrorMessage name="categorie" />
                </span>
              </div>
              <div className="form-group mb-1">
                <label htmlFor="description">Description</label>
                <Field
                  type="text"
                  className="form-control"
                  id="description"
                  name="description"
                  placeholder="Description"
                ></Field>{" "}
                <span className="text-danger">
                  <ErrorMessage name="description" />
                </span>
              </div>
              <div className="form-group mb-1">
                <label htmlFor="lieu2">Ville</label>
                <div className="row mb-1">
                  <div className="col">
                    <Field
                      type="text"
                      className="form-control"
                      id="lieu2"
                      name="lieu2"
                      placeholder="Ville"
                    ></Field>
                    <span className="text-danger">
                      <ErrorMessage name="lieu2" />
                    </span>
                  </div>
                </div>
                <label htmlFor="lieu">Adresse</label>
                <div className="row">
                  <div className="col">
                    <Field
                      type="text"
                      className="form-control"
                      id="lieu"
                      name="lieu"
                      placeholder="Adresse"
                    ></Field>{" "}
                    <span className="text-danger">
                      <ErrorMessage name="lieu" />
                    </span>
                  </div>
                </div>

                <div className="row">
                  <div className="col text-center">
                    <SimpleMap
                      lieu={props.values.lieu + " " + props.values.lieu2}
                    ></SimpleMap>
                  </div>
                </div>
              </div>
              <div className="form-group mb-3">
                <label htmlFor="imageUrl">Image de l'évènement (URL)</label>
                <Field
                  type="text"
                  className="form-control"
                  id="imageUrl"
                  name="imageUrl"
                  placeholder="Image URL"
                ></Field>{" "}
                <span className="text-danger">
                  <ErrorMessage name="imageUrl" />{" "}
                </span>
              </div>
              <div className="text-center">
                <img
                  src={
                    props.values.imageUrl
                      ? props.values.imageUrl
                      : "/Calendar-unsplash.jpg"
                  }
                  alt="Evènement"
                  style={{ maxWidth: "100%", maxHeight: "450px" }}
                ></img>
              </div>

              <div className="form-group mb-3">
                <label htmlFor="userPseudo">Créateur de l'évenement</label>
                <input
                  type="text"
                  className="form-control"
                  id="userPseudo"
                  value={sortie?.userPseudo ?? auth.pseudo}
                  disabled
                />
              </div>
            </div>
            <div className="form-group mb-3">
              <label htmlFor="price">Tarif de l'évènement (€)</label>
              <Field
                type="text"
                className="form-control"
                id="price"
                name="price"
                placeholder="Prix en €"
              ></Field>{" "}
              <span className="text-danger">
                <ErrorMessage name="price" />
              </span>
            </div>
            <div
              className="w-100 text-center"
              style={{ overflowWrap: "break-word" }}
            >
              <OverlayTrigger
                placement="top"
                delay={{ show: 250, hide: 400 }}
                overlay={
                  <Tooltip id={`tooltip-right`}>
                    Cliquez pour enregistrer le nouvel évènement.
                  </Tooltip>
                }
              >
                <button
                  type="submit"
                  className="btn btn-primary mx-auto mt-5"
                  disabled={props.isSubmitting}
                >
                  Enregistrer l'évènement
                </button>
              </OverlayTrigger>

              {message && (
                <div className="alert alert-danger mt-3" role="alert">
                  {message}
                </div>
              )}
            </div>
          </Form>
        )}
      </Formik>
      <br />
    </div>
  );
}
