import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, getById, save } from '../../api'; // 👈 1
import AsyncData from '../../components/AsyncData'; 
import ItemForm from '../../components/items/ItemForm.jsx';
import { useParams } from 'react-router-dom';

export default function AddOrEditItem() {
  const {id } = useParams();

  const {
    data: item,
    error: itemsError,
    isLoading: itemsLoading,
  } = useSWR(`items/${id}`, getById);

  const {
    trigger: saveItem,
    error: saveError,
    isLoading: saveLoading,
  } = useSWRMutation('items', save);

  return (
    <>
      <h1>Voeg item toe</h1>

      <AsyncData error={itemsError} loading={itemsLoading}>
        <ItemForm saveItem={saveItem} items={item} />
      </AsyncData>
    </>
  );
}
  