import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

const EMPTY_INSCHRIJVING = {
  userId: 0,
  activiteitId: 0,
  datum: new Date(),
};

const validationRules = {
  userId: {
    required: 'User ID is required',
    min: { value: 1, message: 'User ID mag niet 0 zijn' },
  },
};

export default function InschrijvingsForm({
  activiteiten = [],
  saveInschrijving,
  updateActiviteit,
  id,
}) {
  const navigate = useNavigate();

  const inschrijving = EMPTY_INSCHRIJVING;

  console.log(activiteiten);

  const activiteit = activiteiten.find((act) => act.id === Number(id));

  const newActiviteit = {
    ...activiteit,
    aantalPlaatsen: activiteit.aantalPlaatsen - 1,
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onBlur',
    values: {
      userId: inschrijving?.userId,
      activiteitId: inschrijving?.activiteitId,
      datum: inschrijving?.datum,
    },
  });

  const onSubmit = async (data) => {
    // console.log('submitted');
    if (!isValid) return;
    // console.log(JSON.stringify(data));
    await saveInschrijving(data, {
      throwOnError: true,
      onSuccess: () => navigate('/inschrijvingen'),
    });
    await updateActiviteit(
      {
        id: Number(id),
        ...newActiviteit,
      },
      {
        throwOnError: false,
        onSuccess: () => navigate('/inschrijvingen'),
      },
    );
  };
  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="w-50 mb-3">
        {/* user */}
        <div className="mb-3">
          <label htmlFor="userId" className="form-label">
            User ID
          </label>
          <input
            {...register('userId', validationRules.userId)}
            id="userId"
            name="userId"
            type="number"
            className="form-control"
            placeholder="User ID"
            required
          />
          {errors.userId && (
            <div className="form-text text-danger">{errors.userId.message}</div>
          )}
        </div>
        {/* activiteit */}
        <div className="mb-3">
          <label htmlFor="activitieten" className="form-label">
            Activiteit
          </label>
          <select
            {...register('activiteitId')}
            className="form-select"
            id="activitieten"
            name="activiteitId"
            required
          >
            {/* <option value="">Selecteer een activiteit</option> */}
            {/* activiteiten.find(act => act.id === Number(id)) */}
            {activiteiten
              .filter((act) => act.id === Number(id))
              .map((activiteit) => (
                <option key={activiteit.id} value={activiteit.id}>
                  {activiteit.naam}: {activiteit.beschrijving} |{' '}
                  {new Date(activiteit.datum).toLocaleString()}
                </option>
              ))}
          </select>
        </div>
        <div className="clearfix">
          <div className="btn-group float-end">
            <button type="submit" className="btn btn-primary">
              Voeg Toe
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
