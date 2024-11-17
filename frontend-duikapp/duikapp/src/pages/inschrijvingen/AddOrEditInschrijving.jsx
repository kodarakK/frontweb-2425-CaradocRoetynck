import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, save, updateById, getById } from '../../api';
import InschrijvingsForm from '../../components/inschrijvingen/InschrijvingsForm';
import AsyncData from '../../components/AsyncData';
import { useParams } from 'react-router-dom';

export default function AddOrEditInschrijving() {
  const { id } = useParams();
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

  const {
    trigger: updateInschrijving,
    error: updateError,
    isLoading: updateLoading
  } = useSWRMutation(`activiteiten`, save);

  const {
    data: activiteit,
    error: activiteitError,
    isLoading: activiteitLoading,
  } = useSWR(id ? `activiteiten/${id}` : null, getById);

  return (
    <>
      <div>
        <h1>Inschrijving toevoegen of bewerken</h1>
        <AsyncData loading={activiteitenLoading || saveLoading || activiteitLoading || updateLoading} error={activiteitenError || saveError || updateError || activiteitError}>
          <InschrijvingsForm activiteiten={activiteiten} activiteit={activiteit} id={id} saveInschrijving={saveInschrijving} updateActiviteit={updateInschrijving} />
        </AsyncData>
      </div>
    </>
  );
}