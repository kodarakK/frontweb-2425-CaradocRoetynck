import useSWR from 'swr';
import {
  getAll,
  deleteById,
  save,
  post,
  getByUserID,
  getById,
} from '../../api';
import useSWRMutation from 'swr/mutation';
import AsyncData from '../../components/AsyncData';
import InschrijvingDetail from './inschrijvingDetail';

export default function InschrijvingsLijst() {
  const {
    data: inschrijvingen = [],
    isLoading,
    error,
  } = useSWR('users/me/inschrijvingen', getAll);

  console.log(inschrijvingen);

  const { trigger: deleteItem, error: deleteError } = useSWRMutation(
    'inschrijvingen',
    deleteById,
  );

  const {
    trigger: updateActiviteit,
    error: updateError,
    isLoading: updateLoading,
  } = useSWRMutation('activiteiten', save);

  if (inschrijvingen.length === 0)
    return (
      <>
        <h1>Inschrijvingen</h1>
        <p>Nog geen inschrijvingen.</p>
      </>
    );

  return (
    <>
      <h1>Inschrijvingen</h1>
      {inschrijvingen
        .filter((d) => new Date(d.Activiteit.datum) > new Date())
        .sort((a, b) => a.id - b.id)
        .map((inschrijving) => (
          <div className="mt-4" key={inschrijving.id}>
            <AsyncData
              loading={isLoading || updateLoading}
              error={error || deleteError || updateError}
            >
              {error ? null : (
                <InschrijvingDetail
                  updateActiviteit={updateActiviteit}
                  inschrijving={inschrijving}
                  onDelete={deleteItem}
                />
              )}
            </AsyncData>
          </div>
        ))}
    </>
  );
}
