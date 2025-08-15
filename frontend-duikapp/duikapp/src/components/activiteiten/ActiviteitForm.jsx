import { useNavigate } from 'react-router-dom';
import { Formik, Field, Form } from 'formik';
import * as Yup from 'yup';

const EMPTY_ACTIVITEIT = {
  id: 0,
  type: '',
  naam: '',
  beschrijving: '',
  datum: '',
  isJeugd: false,
  plaats: '',
  aantalPlaatsen: '',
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

const validationRules = Yup.object().shape({
  type: Yup.string()
    .oneOf(types, 'type is ongeldig')
    .required('type is vereist'),
  naam: Yup.string().required('naam is vereist'),
  beschrijving: Yup.string().required('beschrijving is vereist'),
  datum: Yup.date().required('datum is vereist'),
  plaats: Yup.string().required('plaats is vereist'),
  aantalPlaatsen: Yup.number()
    .integer()
    .positive()
    .required('aantal plaatsen is vereist'),
});

export default function ActiviteitsForm({
  activiteit = EMPTY_ACTIVITEIT,
  saveActiviteit,
}) {
  const navigate = useNavigate();

  const onSubmit = async (data, { setSubmitting }) => {
    try {
      if (activiteit.id === 0) {
        await saveActiviteit(
          { ...data },
          {
            throwOnError: true,
            onSuccess: () => navigate('/activiteiten'),
          },
        );
      } else {
        await saveActiviteit(
          { id: activiteit?.id, ...data },
          {
            throwOnError: true,
            onSuccess: () => navigate('/activiteiten'),
          },
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <Formik
        initialValues={{
          type: activiteit.type || '',
          naam: activiteit.naam || '',
          beschrijving: activiteit.beschrijving || '',
          datum: activiteit.datum
            ? new Date(activiteit.datum).toISOString().substring(0, 16)
            : '',
          plaats: activiteit.plaats || '',
          aantalPlaatsen: activiteit.aantalPlaatsen || '',
          isJeugd: activiteit.isJeugd || false,
        }}
        validationSchema={validationRules}
        onSubmit={onSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form className="w-50 mb-3">
            {/* type */}
            <div className="mb-3">
              <label htmlFor="type" className="form-label">
                Type Activiteit
              </label>
              <Field
                as="select"
                name="type"
                id="type"
                className="form-select"
                data-cy="activiteitType"
              >
                <option value="" disabled>
                  Selecteer een type
                </option>
                {types.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Field>
              {touched.type && errors.type && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_select_type_error"
                >
                  {errors.type}
                </p>
              )}
            </div>
            {/* naam */}
            <div className="mb-3">
              <label htmlFor="naam" className="form-label">
                Naam
              </label>
              <Field
                id="naam"
                name="naam"
                placeholder="naam"
                type="text"
                className="form-control"
                data-cy="activiteitNaam"
              />
              {touched.naam && errors.naam && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_string_input_naam_error"
                >
                  {errors.naam}
                </p>
              )}
            </div>
            {/* beschrijving */}
            <div className="mb-3">
              <label htmlFor="beschrijving" className="form-label">
                Beschrijving
              </label>
              <Field
                id="beschrijving"
                name="beschrijving"
                placeholder="beschrijving"
                type="text"
                className="form-control"
                data-cy="activiteitBeschrijving"
              />
              {touched.beschrijving && errors.beschrijving && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_string_beschrijving_error"
                >
                  {errors.beschrijving}
                </p>
              )}
            </div>
            {/* datum */}
            <div className="mb-3">
              <label htmlFor="datum" className="form-label">
                Datum
              </label>
              <Field
                id="datum"
                name="datum"
                type="datetime-local"
                className="form-control"
                data-cy="activiteitDatum"
              />
              {touched.datum && errors.datum && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_datum_input_datum_error"
                >
                  {errors.datum}
                </p>
              )}
            </div>
            {/* plaats */}
            <div className="mb-3">
              <label htmlFor="plaats" className="form-label">
                Plaats
              </label>
              <Field
                id="plaats"
                name="plaats"
                placeholder="plaats"
                type="text"
                className="form-control"
                data-cy="activiteitPlaats"
              />
              {touched.plaats && errors.plaats && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_string_input_plaats_error"
                >
                  {errors.plaats}
                </p>
              )}
            </div>
            {/* aantalPlaatsen */}
            <div className="mb-3">
              <label htmlFor="aantalPlaatsen" className="form-label">
                Aantal plaatsen
              </label>
              <Field
                id="aantalPlaatsen"
                name="aantalPlaatsen"
                placeholder="aantalPlaatsen"
                type="number"
                className="form-control"
                data-cy="activiteitAantalPlaatsen"
              />
              {touched.aantalPlaatsen && errors.aantalPlaatsen && (
                <p
                  className="form-text text-danger"
                  data-cy="activiteit_add_number_input_aantalPlaatsen_error"
                >
                  {errors.aantalPlaatsen}
                </p>
              )}
            </div>
            {/* isJeugd */}
            <div className="mb-3 form-check">
              <label htmlFor="isJeugd" className="form-label">
                Jeugd
              </label>
              <Field
                id="isJeugd"
                name="isJeugd"
                type="checkbox"
                className="form-check-input"
                data-cy="activiteitIsJeugd"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              data-cy="activiteitSubmit"
              disabled={isSubmitting}
            >
              {activiteit?.id ? 'Sla Activiteit op' : 'Voeg Activiteit toe'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
