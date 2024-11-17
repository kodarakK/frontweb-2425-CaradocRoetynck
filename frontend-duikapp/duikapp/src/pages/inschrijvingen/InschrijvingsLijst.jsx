import useSWR from 'swr';
import { getAll, deleteById } from '../../api';
import useSWRMutation from 'swr/mutation';
import AsyncData from '../../components/AsyncData';
import InschrijvingDetail from './inschrijvingDetail';
import { Link } from 'react-router-dom';

export default function InschrijvingsLijst() {
  const { data: inschrijvingen = [], isLoading, error } = useSWR('inschrijvingen', getAll);
  const { trigger: deleteItem, error: deleteError } = useSWRMutation('inschrijvingen', deleteById);

  console.log(inschrijvingen)

  return (
    <>
      <h1>Inschrijvingslijst</h1>
      {inschrijvingen
        .sort((a, b) => a.id - b.id)
        .map((inschrijving) => (
          <div className='mt-4'>
            <AsyncData loading={isLoading} error={error || deleteError}>
              {error ? null : <InschrijvingDetail inschrijving={inschrijving} onDelete={deleteItem} />}
            </AsyncData>
          </div>
        ))}
      <button className="btn btn-primaty">
        <Link to='/inschrijvingen/add' className='btn btn-primary '>
          Inschrijving toevoegen
        </Link>
      </button>
    </>
  )
}