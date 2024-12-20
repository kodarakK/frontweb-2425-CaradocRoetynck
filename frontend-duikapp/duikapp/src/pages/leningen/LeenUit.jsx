import { useForm} from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getById } from '../../api';
import { useState } from 'react';
import DateTimePicker from 'react-datetime-picker';

const validationRules = {
  startDate: {
    required: 'start datum is vereist',
    message: 'start datum is vereist',
  },
  endDate: {
    required: 'eind datum is vereist',
    message: 'eind datum is vereist',
  },
}

export default function LeenUit({
  // item,
  lening,
  saveLening,
}) {
  const navigate = useNavigate();
  const { id: itemId } = useParams();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onBlur',
  });

  const {
    data: item,
    error: itemError,
    isLoading: itemIsLoading,
  } = useSWR(`/items/${itemId}`, getById);

  const onSubmit = async (data) => {
    console.log(data);
    await saveLening(
      {
        ...data,
        itemId,
      },
      {
        throwOnError: true,
        onSucces: () => navigate('/leningen'),
      },
    );
  };

  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className='w-50 mb-3'>
        <div className="mb-3">
          <label htmlFor="startDate" className="form-label">
            Start Datum
          </label>
          <input
            {...register("startDate", validationRules.datum)}
            type="datetime-local"
            className="form-control"
            id="startDate"
            placeholder="startDate"
            data-cy="startDate"
          />
          {errors.startDatum && (
            <p className="form-text text-danger">{errors.startDatum.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="endDate" className="form-label">
            End Datum
          </label>
          <input
            {...register("endDate", validationRules.datum)}
            type="datetime-local"
            className="form-control"
            id="endDate"
            placeholder="endDate"
            data-cy="endDate"
          />
          {errors.endDatum && (
            <p className="form-text text-danger">{errors.endDatum.message}</p>
          )}
        </div>       <div className='clearfix'>
          <div className='btn-group float-end'>
            <button className='btn btn-primary'>Leen Uit</button>
          </div>
        </div>
      </form>
    </>
  );
}