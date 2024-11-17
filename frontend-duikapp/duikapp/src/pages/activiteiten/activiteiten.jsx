import ActiviteitDetails from './ActiviteitDetails.jsx';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, deleteById } from '../../api/index.js';
import AsyncData from '../../components/AsyncData.jsx';

export default function ActiviteitenWrapper() {
  const {
    data: activiteiten = [],
    isLoading,
    error,
  } = useSWR('activiteiten', getAll);
  const { trigger: deleteItem, error: deleteError } = useSWRMutation(
    'activiteiten',
    deleteById,
  );

  return (
    <>
      <h1>Activiteiten / Agenda</h1>
      {/* {console.log(actIviteiten)} */}
      {activiteiten
        .sort((a, b) => a.id - b.id)
        .map((activiteit) => (
          <div className='mt-4'>
            <AsyncData loading={isLoading} error={error || deleteError}>
              {error ? null : <ActiviteitDetails {...activiteit} />}
            </AsyncData>
          </div>
        ))}
    </>
  );
}
