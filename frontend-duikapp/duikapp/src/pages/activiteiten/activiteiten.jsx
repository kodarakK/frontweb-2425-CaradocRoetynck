import ActiviteitDetails from './ActiviteitDetails.jsx';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, deleteById } from '../../api/index.js';
import AsyncData from '../../components/AsyncData.jsx';
import { Link } from 'react-router-dom';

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
      <div className="clearfix">
        <Link to='/activiteiten/add' className="btn btn-primary">
          Voeg Activiteit toe
        </Link>
      </div>
      {/* {console.log(actIviteiten)} */}
      {activiteiten
        .sort((a, b) => new Date(a.datum) - new Date(b.datum))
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
