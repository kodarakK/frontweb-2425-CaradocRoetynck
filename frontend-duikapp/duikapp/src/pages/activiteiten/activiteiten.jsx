import ActiviteitDetails from "./ActiviteitDetails.jsx";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { getAll, deleteById } from "../../api/index.js";
import AsyncData from "../../components/AsyncData.jsx";
import { Link } from "react-router-dom";
import { useMemo, useState } from "react";
import ActiviteitenLijst from "./ActiviteitenLijst.jsx";

export default function ActiviteitenWrapper() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  const {
    data: activiteiten = [],
    isLoading,
    error,
  } = useSWR("activiteiten", getAll);

  const { trigger: deleteActiviteit, error: deleteError } = useSWRMutation(
    "activiteiten",
    deleteById,
  );

  return (
    <>
      <h1>Activiteiten / Agenda</h1>
      <div className="input-group mb-3 w-50">
        <input
          type="search"
          id="search"
          className="form-control rounded"
          placeholder="Search"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="button"
          className="btn btn-outline-primary"
          onClick={() => setSearch(text)}
        >
          Search
        </button>
      </div>
      <div className="clearfix">
        <Link to="/activiteiten/add" className="btn btn-primary">
          Voeg Activiteit toe
        </Link>
      </div>
      <AsyncData loading={isLoading} error={error || deleteError}>
        <ActiviteitenLijst
          activiteiten={activiteiten}
          handleDeleteActiviteit={deleteActiviteit}
        />
      </AsyncData>
    </>
  );
}
