import ActiviteitDetails from './ActiviteitDetails.jsx';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, deleteById, save, getByUserID } from '../../api/index.js';
import AsyncData from '../../components/AsyncData.jsx';
import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import ActiviteitenLijst from './ActiviteitenLijst.jsx';
import Loader from '../../components/Loader.jsx';

export default function ActiviteitenWrapper() {
  const {
    data: inschrijvingen = [],
    isLoadingInschrijving,
    errorInschrijving,
  } = useSWR('users/me/inschrijvingen', getAll);
  const {
    data: activiteiten = [],
    isLoading,
    error,
  } = useSWR('activiteiten', getAll);

  const { trigger: deleteActiviteit, error: deleteError } = useSWRMutation(
    'activiteiten',
    deleteById,
  );

  const { trigger: saveActiviteit, error: saveError } = useSWRMutation(
    'activiteiten',
    save,
  );

  const { trigger: saveInschrijving, error: saveInsError } = useSWRMutation(
    'activiteiten/inschrijvingen',
    save,
  );

  const ingeschrevenActiviteiten = inschrijvingen.map((i) => i.Activiteit);
  // inschrijvingen.foreach((i) => console.log(i));

  // if (isLoadingInschrijving) return <Loader />;

  return (
    <>
      <h1>Activiteiten / Agenda</h1>

      <div className="clearfix">
        <Link to="/activiteiten/add" className="btn btn-primary">
          Voeg Activiteit toe
        </Link>
      </div>
      <AsyncData
        loading={isLoading || isLoadingInschrijving}
        error={
          error || deleteError || saveError || saveInsError || errorInschrijving
        }
      >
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
