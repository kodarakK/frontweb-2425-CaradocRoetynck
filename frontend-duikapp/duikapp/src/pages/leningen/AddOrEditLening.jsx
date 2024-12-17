import { useParams } from 'react-router-dom';
import AsyncData from '../../components/AsyncData';
import LeenUit from '../../components/leningen/LeenUit';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { getById, save, post } from '../../api';

export default function AddOrEditLening() {
  const { id } = useParams();

  const {
    data: item,
    error: itemError,
    isLoading: itemLoading,
  } = useSWR(id ? `items/${id}` : null, getById);

  const {
    trigger: postLening,
    error: postError,
    isLoading: postLoading,
  } = useSWRMutation('leningen', post);

  const {
    trigger: saveLening,
    error: saveError,
    isLoading: saveLoading,
  } = useSWRMutation('leningen', save);


  return (
    <>
      <h1>{id ? `Edit` : `Add`} Lening</h1>
      <AsyncData error={itemError || postError || saveError} isLoading={itemLoading || postLoading || saveLoading}
      >
        <LeenUit
          item={item}
          saveLening={id ? saveLening : postLening}
        />
      </AsyncData>
    </>
  )
}