import { useNavigate } from 'react-router-dom';
import { Formik, Field, Form } from 'formik';
import * as Yup from 'yup';

const EMPTY_INSCHRIJVING = {
  userId: '',
  activiteitId: '',
  datum: new Date().toISOString().slice(0, 10),
};

const validationSchema = Yup.object().shape({
  userId: Yup.number()
    .typeError('User ID moet een getal zijn')
    .min(1, 'User ID mag niet 0 zijn')
    .required('User ID is verplicht'),
  activiteitId: Yup.number()
    .typeError('Activiteit is verplicht')
    .required('Activiteit is verplicht'),
  datum: Yup.date().required('Datum is verplicht'),
});

export default function InschrijvingsForm({
  activiteiten = [],
  saveInschrijving,
  updateActiviteit,
  id,
}) {
  const navigate = useNavigate();

  const activiteit = activiteiten.find((act) => act.id === Number(id));
  const newActiviteit = {
    ...activiteit,
    aantalPlaatsen: activiteit.aantalPlaatsen - 1,
  };

  const initialValues = {
    userId: EMPTY_INSCHRIJVING.userId,
    activiteitId: activiteit ? activiteit.id : '',
    datum: EMPTY_INSCHRIJVING.datum,
  };

  const onSubmit = async (values, { setSubmitting }) => {
    await saveInschrijving(values, {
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
    setSubmitting(false);
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form className="w-50 mb-3">
          {/* user */}
          <div className="mb-3">
            <label htmlFor="userId" className="form-label">
              User ID
            </label>
            <Field
              name="userId"
              id="userId"
              type="number"
              className="form-control"
              placeholder="User ID"
              required
            />
            {touched.userId && errors.userId && (
              <div className="form-text text-danger">{errors.userId}</div>
            )}
          </div>
          {/* activiteit */}
          <div className="mb-3">
            <label htmlFor="activiteitId" className="form-label">
              Activiteit
            </label>
            <Field
              as="select"
              name="activiteitId"
              id="activiteitId"
              className="form-select"
              required
            >
              <option value="" disabled>
                Selecteer een activiteit
              </option>
              {activiteiten
                .filter((act) => act.id === Number(id))
                .map((activiteit) => (
                  <option key={activiteit.id} value={activiteit.id}>
                    {activiteit.naam}: {activiteit.beschrijving} |{' '}
                    {new Date(activiteit.datum).toLocaleString()}
                  </option>
                ))}
            </Field>
            {touched.activiteitId && errors.activiteitId && (
              <div className="form-text text-danger">{errors.activiteitId}</div>
            )}
          </div>
          {/* datum */}
          <div className="mb-3">
            <label htmlFor="datum" className="form-label">
              Datum
            </label>
            <Field
              name="datum"
              id="datum"
              type="date"
              className="form-control"
              required
            />
            {touched.datum && errors.datum && (
              <div className="form-text text-danger">{errors.datum}</div>
            )}
          </div>
          <div className="clearfix">
            <div className="btn-group float-end">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                Voeg Toe
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
