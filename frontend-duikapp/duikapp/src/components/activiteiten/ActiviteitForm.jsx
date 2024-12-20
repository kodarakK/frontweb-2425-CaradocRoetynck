import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { Button, Select, Input } from '@mui/base';

const EMPTY_ACTIVITEIT = {
  id: 0,
  type: '',
  naam: '',
  beschrijving: '',
  datum: new Date(),
  isJeugd: false,
  plaats: '',
  aantalPlaatsen: undefined,
};

const validationRules = {
  type: {
    required: 'type activiteit is vereist',
    message: 'type activiteit is vereist',
  },
  naam: {
    required: 'naam activiteit is vereist',
    message: 'naam activiteit is vereist',
  },
  beschrijving: {
    required: 'beschrijving activiteit is vereist',
    message: 'beschrijving activiteit is vereist',
  },
  datum: {
    required: 'datum activiteit is vereist',
    message: 'datum activiteit is vereist',
    valueAsDate: true,
  },
  plaats: {
    required: 'plaats actviteit is vereist',
    message: 'plaats actviteit is vereist',
  },
  aantalPlaatsen: {
    required: 'aantal plaatsen is vereist',
    message: 'aantal plaatsen is vereist',
  },
};

const types = [
  'Duik',
  'Training',
  'Uitstap',
  'Opleiding',
  'Bar',
  'Droge Training',
  'Vergadering',
];

export default function ActiviteitsForm({
  activiteit = EMPTY_ACTIVITEIT,
  saveActiviteit,
  // updateActiviteit,
  // activiteiten = [],
}) {
  // const [type, setType] = useState("");

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    // reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onBlur',
    values: {
      type: activiteit?.type,
      naam: activiteit?.naam,
      beschrijving: activiteit?.beschrijving,
      datum: new Date(activiteit?.datum).toISOString().substring(0, 10),
      isJeugd: activiteit?.isJeugd,
      plaats: activiteit?.plaats,
      aantalPlaatsen: activiteit?.aantalPlaatsen,
    },
  });

  const onSubmit = async (data) => {
    if (!isValid) return;

    await saveActiviteit(
      {
        id: activiteit?.id,
        ...data,
      },
      {
        throwOnError: true,
        onSuccess: () => navigate('/activiteiten'),
      },
    );
  };

  const returnValue = (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="w-50 mb-3">
        {/* type */}
        <div className="mb-3">
          <label htmlFor="type" className="form-label">
            Type Activiteit
          </label>
          <select
            {...register('type', validationRules.type)}
            name="type"
            id="type"
            className="form-select"
            required
            data-cy="activiteitType"
          >
            <option value="" disabled>
              Selecteer een type
            </option>
            {types.map((type) => (
              <option value={type}>{type}</option>
            ))}
          </select>
          {errors.type && (
            <p className="form-text text-danger" data-cy='activiteit_add_select_type_error'>{errors.type.message}</p>
          )}
        </div>
        {/* naam */}
        <div className="mb-3">
          <label htmlFor="naam" className="form-label">
            Naam
          </label>
          <Input
            {...register('naam', validationRules.naam)}
            id="naam"
            placeholder="naam"
            type="text"
            className="form-control"
            required
            data-cy="activiteitNaam"
          />
          {errors.naam && (
            <p className="form-text text-danger"data-cy='activiteit_add_string_input_naam_error'>{errors.naam.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="beschrijving" className="form-label">
            Beschrijving
          </label>
          <Input
            {...register('beschrijving', validationRules.beschrijving)}
            id="beschrijving"
            placeholder="beschrijving"
            type="text"
            className="form-control"
            required
            data-cy="activiteitBeschrijving"
          />
          {errors.beschrijving && (
            <p className="form-text text-danger"data-cy='activiteit_add_string_beschrijving_error'>
              {errors.beschrijving.message}
            </p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="datum" className="form-label">
            Datum
          </label>
          <Input
            {...register('datum', validationRules.datum)}
            type="datetime-local"
            className="form-control"
            id="datum"
            placeholder="datum"
            data-cy="activiteitDatum"
          />
          {errors.datum && (
            <p className="form-text text-danger"data-cy='activiteit_add_datum_input_datum_error'>{errors.datum.message}</p>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="plaats" className="form-label">
            Plaats
          </label>
          <Input
            {...register('plaats', validationRules.plaats)}
            id="plaats"
            placeholder="plaats"
            type="text"
            className="form-control"
            required
            data-cy="activiteitPlaats"
          />
          {errors.plaats && (
            <p className="form-text text-danger"data-cy='activiteit_add_string_input_plaats_error'>{errors.plaats.message}</p>
          )}
        </div>
        {/* {type !== "Training" ? ( */}
        <div className="mb-3">
          <label htmlFor="aantalPlaatsen" className="form-label">
            Aantal plaatsen
          </label>
          <Input
            {...register('aantalPlaatsen', validationRules.aantalPlaatsen)}
            id="aantalPlaatsen"
            placeholder="aantalPlaatsen"
            type="number"
            className="form-control"
            required
            data-cy="activiteitAantalPlaatsen"
          />
          {errors.aantalPlaatsen && (
            <p className="form-text text-danger"data-cy='activiteit_add_number_input_aantalPlaatsen_error'>
              {errors.aantalPlaatsen.message}
            </p>
          )}
        </div>
        {/* ) : null} */}
        <div className="mb-3 form-check">
          <label htmlFor="isJeugd" className="form-label">
            Jeugd
          </label>
          <input
            {...register('isJeugd')}
            id="isJeugd"
            type="checkbox"
            className="form-check-input"
            data-cy="activiteitIsJeugd"
          />
          {errors.isJeugd && (
            <p className="form-text text-danger"data-cy='activiteit_add_check_isJeugd_error'>{errors.isJeugd.message}</p>
          )}
        </div>
        <Button
          type="submit"
          className="btn btn-primary"
          data-cy="activiteitSubmit"
        >
          {activiteit?.id ? 'Sla Acvtitviteit op' : 'Voeg Activiteit toe'}
        </Button>
      </form>
    </>
  );

  return returnValue;
}
