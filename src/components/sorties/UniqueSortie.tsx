import { useParams } from "react-router-dom";
import CircularProgress from "../utils/CircularProgress";
import SortieCard from "./SortieCard";
import { useSortie } from "./useSorties";

export default function UniqueSortie() {
  const { idsortie } = useParams();
  const { sortie, error } = useSortie(idsortie);

  return (
    <div className="bg-light pt-5 ">
      <div className="container ">
        {error ? (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        ) : sortie ? (
          <div className="row">
            <SortieCard key={sortie._id} sortie={sortie}></SortieCard>
          </div>
        ) : (
          <CircularProgress className="my-5" />
        )}
      </div>
    </div>
  );
}
