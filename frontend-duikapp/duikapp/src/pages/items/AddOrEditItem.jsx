import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getAll, getById, save } from '../../api';
import AsyncData from '../../components/AsyncData';
import ItemForm from '../../components/items/ItemForm.jsx';
import { useParams } from 'react-router-dom';

export default function AddOrEditItem() {
  const { id } = useParams();

  const {
    data,
    error: itemError,
    isLoading: itemLoading,
  } = useSWR(id ? `items/${id}` : null, getById);

  // Veilig uitlezen van item
  const item = data && data.data && data.data.items ? data.data.items : {};

  const {
    trigger: saveItem,
    error: saveError,
    isLoading: saveLoading,
  } = useSWRMutation('items', save);

  return (
    <>
      <h1>{id ? 'Edit Item' : 'Voeg item toe'}</h1>
      <AsyncData
        error={itemError || saveError}
        loading={itemLoading || saveLoading}
      >
        <ItemForm saveItem={saveItem} item={item} />
      </AsyncData>
    </>
  );
}