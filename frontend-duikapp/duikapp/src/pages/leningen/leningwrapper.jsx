import Lening from "../../components/leningen/lening"
import { getAll, deleteById, getById } from "../../api"
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import AsyncData from "../../components/AsyncData";

export default function LeningWrapper() {
  const {
    data: leningen = [],
    isLoading,
    error,
  } = useSWR('leningen', getAll);

  const {
    trigger: deleteItem,
    error: deleteError,
  } = useSWRMutation('items', deleteById);

  return (
    <div>
      <h2>Leningen</h2>
      {
        leningen.sort((a, b) => a.id - b.id)
          .map((item) => (
       <div className='mt-4'>
        <AsyncData loading={isLoading} error={error || deleteError}>
          {
            error?null:<Lening
              {...item}
              onDelete={deleteItem}
            />
          }
        </AsyncData>
      </div>     
          ))
      }
      
    </div>
  )
}
