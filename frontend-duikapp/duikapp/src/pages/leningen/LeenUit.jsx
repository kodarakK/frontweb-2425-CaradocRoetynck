import { useNavigate, useParams } from 'react-router-dom';
import { Formik, Field, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object().shape({
  startDate: Yup.date().required('Start datum is vereist'),
  endDate: Yup.date()
    .min(Yup.ref('startDate'), 'Eind datum moet na start datum zijn')
    .required('Eind datum is vereist'),
});

export default function LeenUit({ lening, saveLening }) {
  const navigate = useNavigate();
  const { id: itemId } = useParams();

  const initialValues = {
    startDate: lening?.startDate || '',
    endDate: lening?.endDate || '',
  };

  const onSubmit = async (values, { setSubmitting }) => {
    await saveLening(
      {
        ...values,
        itemId,
      },
      {
        throwOnError: true,
        onSucces: () => navigate('/leningen'),
      },
    );
    setSubmitting(false);
    navigate('/leningen');
  };

  return (

    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ errors, touched, isSubmitting }) => (
        <Form className="w-50 mb-3">
          <div className="mb-3">
            <label htmlFor="startDate" className="form-label">
              Start Datum
            </label>
            <Field
              name="startDate"
              type="datetime-local"
              className="form-control"
              id="startDate"
              placeholder="startDate"
              data-cy="startDate"
            />
            {touched.startDate && errors.startDate && (
              <div className="form-text text-danger" data-cy="start_date_error">{errors.startDate}</div>
            )}
          </div>
          <div className="mb-3">
            <label htmlFor="endDate" className="form-label">
              Eind Datum
            </label>
            <Field
              name="endDate"
              type="datetime-local"
              className="form-control"
              id="endDate"
              placeholder="endDate"
              data-cy="endDate"
            />
            {touched.endDate && errors.endDate && (
              <div className="form-text text-danger" data-cy="end_date_error">{errors.endDate}</div>
            )}
          </div>
          <div className="clearfix">
            <div className="btn-group float-end">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                data-cy="leen_uit"
              >
                Leen Uit
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
