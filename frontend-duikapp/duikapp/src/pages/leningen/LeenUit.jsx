import { useForm} from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import useSWR from 'swr';
import { getById } from '../../api';

const validationRules = {
  startDatum: {
    required: 'start datum is vereist',
    message: 'start datum is vereist',
  },
  endDatum: {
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
    await saveLening(
      {
        item: itemId,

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
          <label htmlFor="startDatum" className="form-label">
            Start Datum
          </label>
          <input
            {...register("datum", validationRules.datum)}
            type="datetime-local"
            className="form-control"
            id="datum"
            placeholder="datum"
            data-cy="startDatum"
          />
          {errors.startDatum && (
            <p className="form-text text-danger">{errors.startDatum.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="endDatum" className="form-label">
            Start Datum
          </label>
          <input
            {...register("endDatum", validationRules.datum)}
            type="datetime-local"
            className="form-control"
            id="datum"
            placeholder="datum"
            data-cy="endDatum"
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