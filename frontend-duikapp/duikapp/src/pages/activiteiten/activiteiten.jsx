import ActiviteitDetails from "./ActiviteitDetails.jsx";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getAll, deleteById, save, getByUserID } from "../../api/index.js";
import AsyncData from "../../components/AsyncData.jsx";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import ActiviteitenLijst from "./ActiviteitenLijst.jsx";

export default function ActiviteitenWrapper() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const {
    data: inschrijvingen = [],
    isLoadingInschrijving,
    errorInschrijving,
  } = useSWR(`users/me/inschrijvingen`, getByUserID);
  const {
    data: activiteiten = [],
    isLoading,
    error,
  } = useSWR("activiteiten", getAll);

  const { trigger: deleteActiviteit, error: deleteError } = useSWRMutation(
    "activiteiten",
    deleteById,
  );

  const { trigger: saveActiviteit, error: saveError } = useSWRMutation(
    "activiteiten",
    save,
  );

  const { trigger: saveInschrijving, error: saveInsError } = useSWRMutation(
    "inschrijvingen",
    save,
  );

  const ingeschrevenActiviteiten = inschrijvingen.map(i => i.Activiteit);

  console.log(ingeschrevenActiviteiten);

  return (
    <>
      <h1>Activiteiten / Agenda</h1>

      <div className="clearfix">
        <Link to="/activiteiten/add" className="btn btn-primary">
          Voeg Activiteit toe
        </Link>
      </div>
      <AsyncData loading={isLoading} error={error || deleteError}>
        <ActiviteitenLijst
          activiteiten={activiteiten}
          handleDeleteActiviteit={deleteActiviteit}
          saveInschrijving={saveInschrijving}
          saveActiviteit={saveActiviteit}
          ingeschrevenActiviteiten={ingeschrevenActiviteiten}
        />
      </AsyncData>
    </>
  );
}
