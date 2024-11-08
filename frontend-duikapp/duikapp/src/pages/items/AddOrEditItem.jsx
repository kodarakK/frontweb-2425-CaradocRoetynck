
import useSWR from 'swr';
import { getAll } from '../../api'; // 👈 1
import AsyncData from '../../components/AsyncData'; 
import ItemForm from '../../components/items/ItemForm.jsx';

export default function AddOrEditItem() {
  const {
    data: items = [],
    error: itemsError,
    isLoading: itemsLoading,
  } = useSWR('items', getAll);

  return (
    <>
      <h1>Voeg item toe</h1>

      <AsyncData error={itemsError} loading={itemsLoading}>
        <ItemForm items={items} />
      </AsyncData>
    </>
  );
}
  