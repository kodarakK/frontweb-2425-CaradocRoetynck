import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, save } from '../../api';
import InschrijvingsForm from '../../components/inschrijvingen/InschrijvingsForm';
import AsyncData from '../../components/AsyncData';

export default function AddOrEditInschrijving() {
  const {
    data: activiteiten = [],
    error: activiteitenError,
    isLoading: activiteitenLoading,
  } = useSWR('activiteiten', getAll);

  const {
    trigger: saveInschrijving,
    error: saveError,
    isLoading: saveLoading
  } = useSWRMutation('inschrijvingen', save);

  return (
    <div>
      <h1>Inschrijving toevoegen of bewerken</h1>
      <AsyncData loading={activiteitenLoading || saveLoading} error={activiteitenError || saveError}>
        <InschrijvingsForm activiteiten={activiteiten} saveInschrijving={saveInschrijving} />
      </AsyncData>
    </div>
  );
}