import { useEffect, useState } from "react";
import CircularProgress from "../utils/CircularProgress";
import { FiChevronRight, FiChevronLeft } from "react-icons/fi";
import SortieCard from "./SortieCard";
import { useSorties } from "./useSorties";

export default function VisionneuseEvenements() {
  const { sorties, loading, error } = useSorties();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setIndex(index >= sorties.length - 1 ? 0 : index + 1);
    }, 100000);
    return () => clearInterval(slider);
  }, [index, sorties.length]);

  const setArticleClass = (indexArticle: number) => {
    if (indexArticle === index)
      return "my-2 col-6 visionneuseCard activeSlide";
    else if (index === 0 && indexArticle === sorties.length - 1)
      return "my-2 col-6 visionneuseCard lastSlide";
    else if (index === sorties.length - 1 && indexArticle === 0)
      return " my-2 col-6 visionneuseCard nextSlide";
    else if (indexArticle === index - 1)
      return "my-2 col-6 visionneuseCard lastSlide";
    else return "my-2 col-6 visionneuseCard nextSlide";
  };

  if (loading) {
    return (
      <div
        className="bg-light d-flex  justify-content-center align-items-center"
        style={{ minHeight: "80vh" }}
      >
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

  if (sorties.length === 0) {
    return <p className="mt-5">Aucun évènement pour le moment.</p>;
  }

  return (
    <div className="mx-auto d-flex flex-column align-items-center  pt-1">
      <div className=" fs-1 fw-light ">Visionneuse d'évènements</div>

      <div className="section-center ">
        <button
          className="prev fs-1"
          aria-label="Évènement précédent"
          onClick={() => {
            setIndex(index <= 0 ? sorties.length - 1 : index - 1);
          }}
        >
          <FiChevronLeft />
        </button>
        {sorties.map((sortie, sortieIndex) => (
          <div
            key={sortie._id}
            className={setArticleClass(sortieIndex)}
            style={{ maxWidth: "80%" }}
          >
            <SortieCard sortie={sortie}></SortieCard>
          </div>
        ))}
        <button
          className="next fs-1 ms-5"
          aria-label="Évènement suivant"
          onClick={() => {
            setIndex(index >= sorties.length - 1 ? 0 : index + 1);
          }}
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}
