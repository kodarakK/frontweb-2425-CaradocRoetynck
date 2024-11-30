import useSWR from 'swr';
import { getAll, deleteById, save, post, getByUserID, getById } from '../../api';
import useSWRMutation from 'swr/mutation';
import AsyncData from '../../components/AsyncData';
import InschrijvingDetail from './inschrijvingDetail';
import { useState } from 'react';
import { JWT_TOKEN_KEY } from '../../contexts/Auth.context';

export default function InschrijvingsLijst() {
  const [token, setToken] = useState(localStorage.getItem(JWT_TOKEN_KEY)); 
  const {
    data: user,
    isLoading: userLoading,
    error: userError,
  } = useSWR(token ? 'users/me' : null, getById);

  console.log(user);
  const { 
    data: inschrijvingen = [], 
    isLoading, 
    error,
  } = useSWR(`inschrijvingen/user/${user.id}`, getByUserID);


  const { 
    trigger: deleteItem, 
    error: deleteError,
  } = useSWRMutation('inschrijvingen', deleteById);

  const {
    trigger: updateActiviteit,
    error: updateError,
    isLoading: updateLoading,
  } = useSWRMutation('activiteiten', save);
  return (
    <>
      <h1>Inschrijvingslijst</h1>
      {inschrijvingen
        .filter((d) => new Date(d.Activiteit.datum) > new Date())
        .sort((a, b) => a.id - b.id)
        .map((inschrijving) => (
          <div className='mt-4'>
            <AsyncData loading={
              isLoading || 
              updateLoading ||
              userLoading
              } 
              error={
                error || 
                deleteError || 
                updateError ||
                userError
              }>
              {error ? null : <InschrijvingDetail updateActiviteit={updateActiviteit} inschrijving={inschrijving} onDelete={deleteItem} />}
            </AsyncData>
          </div>
        )) || 'Nog geen inschrijvingen.'}
    </>
  );
}