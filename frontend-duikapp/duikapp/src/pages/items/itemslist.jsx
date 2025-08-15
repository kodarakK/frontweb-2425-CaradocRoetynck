// import { useState } from 'react';
// import { ITEMS } from '../../data/mockdata';
import { getAll, deleteById } from '../../api';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import ItemsDetail from './itemsdetail';
import AsyncData from '../../components/AsyncData';
import './items.css';
import { Link } from 'react-router-dom';

const ItemsList = ({ user }) => {
  const { data: items = [], isLoading, error } = useSWR('items', getAll);

  const { trigger: deleteItem, error: deleteError } = useSWRMutation(
    'items',
    deleteById,
  );

  return (
    <>
      {user && user.roles[0] === 'admin' && (
        <Link to="/admin/inventaris/add" className="btn btn-primary">
          Add Item
        </Link>
      )}
      <div className="container">
        {items
          .sort((a, b) => a.type.localeCompare(b.type) || a.id - b.id)
          .map((item) => (
            <AsyncData
              loading={isLoading}
              error={error || deleteError}
              key={item.id}
            >
              {error ? null : (
                <>
                  <div key={item.id}>
                    <ItemsDetail
                      {...item}
                      onDelete={deleteItem}
                      key={item.id}
                    />
                  </div>
                </>
              )}
            </AsyncData>
          ))}
      </div>
    </>
  );
};

export default ItemsList;
