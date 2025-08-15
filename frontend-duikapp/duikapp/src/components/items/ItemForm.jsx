import { useNavigate } from 'react-router-dom';
import { Formik, Field, Form } from 'formik';
import * as Yup from 'yup';
import { useEffect } from 'react';

const itemTypes = ['Fles', 'Jacket', 'Ontspanner'];
const maten = ['S', 'M', 'L', 'XL'];

const validationSchema = Yup.object().shape({
  type: Yup.string()
    .oneOf(itemTypes, 'Type is ongeldig')
    .required('Type is verplicht'),
  maat: Yup.string(),
  liter: Yup.number(),
  druk: Yup.number(),
  isNitrox: Yup.boolean(),
  isJeugd: Yup.boolean(),
  isOctopus: Yup.boolean(),
});

export default function ItemForm({ item = {}, saveItem }) {
  const navigate = useNavigate();
  console.log(item);

  const initialValues = {
    type: item.type || '',
    maat: item.maat || '',
    liter: item.liter || 0,
    druk: item.druk || 0,
    isNitrox: item.isNitrox || false,
    isJeugd: item.isJeugd || false,
    isOctopus: item.isOctopus || false,
  };

  const onSubmit = async (values, { setSubmitting }) => {
    await saveItem(
      {
        id: item?.id,
        ...values,
      },
      {
        throwOnError: true,
        onSuccess: () => navigate('/admin/inventaris'),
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
      {({ values, errors, touched, isSubmitting, isValid, setFieldValue }) => {
        console.log({ values, errors, touched, isSubmitting, isValid });

        // Reset maat als type Fles of Ontspanner is
        useEffect(() => {
          if (
            (values.type === 'Fles' || values.type === 'Ontspanner') &&
                            values.maat !== ''
          ) {
            setFieldValue('maat', '');
          }
          if (
            values.type === 'Jacket' &&
                            (values.liter !== '' || values.druk !== '' || values.isNitrox)
          ) {
            setFieldValue('liter', '');
            setFieldValue('druk', '');
            setFieldValue('isNitrox', false);
          }
          if (
            values.type === 'Ontspanner' &&
                            (values.liter !== '' || values.druk !== '' || values.isNitrox)
          ) {
            setFieldValue('liter', '');
            setFieldValue('druk', '');
            setFieldValue('isNitrox', false);
          }
          if (
            (values.type === 'Jacket' || values.type === 'Fles') &&
                            values.isOctopus
          ) {
            setFieldValue('isOctopus', false);
          }
        }, [
          values.type,
          values.maat,
          values.liter,
          values.druk,
          values.isNitrox,
          values.isOctopus,
          setFieldValue,
        ]);

        return (
          <Form className="w-50 mb-3">
            <div className="mb-3">
              <label htmlFor="type" className="form-label">
                Type
              </label>
              <Field
                as="select"
                name="type"
                id="type"
                className="form-select"
                data-cy="itemType"
              >
                <option value="" disabled>
                  -- Selecteer een type --
                </option>
                {itemTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </Field>
              {touched.type && errors.type && (
                <div className="text-danger" data-cy="itemTypeError">
                  {errors.type}
                </div>
              )}
            </div>
            {values.type !== 'Fles' && values.type !== 'Ontspanner' && (
              <div className="mb-3">
                <label htmlFor="maat" className="form-label">
                  Maat
                </label>
                <Field
                  as="select"
                  name="maat"
                  id="maat"
                  className="form-select"
                  data-cy="itemMaat"
                >
                  <option value="" disabled>
                    -- Selecteer een maat --
                  </option>
                  {maten.map((maat) => (
                    <option key={maat} value={maat}>
                      {maat}
                    </option>
                  ))}
                </Field>
                {touched.maat && errors.maat && (
                  <div className="text-danger" data-cy="itemMaatError">
                    {errors.maat}
                  </div>
                )}
              </div>
            )}
            {values.type !== 'Jacket' && values.type !== 'Ontspanner' && (
              <div className="mb-3">
                <label htmlFor="liter" className="form-label">
                  Liter
                </label>
                <Field
                  name="liter"
                  id="liter"
                  type="number"
                  className="form-control"
                  data-cy="itemLiter"
                />
                {touched.liter && errors.liter && (
                  <div className="text-danger" data-cy="itemLiterError">
                    {errors.liter}
                  </div>
                )}
              </div>
            )}
            {values.type !== 'Jacket' && values !== 'Ontspanner' && (
              <div className="mb-3">
                <label htmlFor="druk" className="form-label">
                  Druk
                </label>
                <Field
                  name="druk"
                  id="druk"
                  type="number"
                  className="form-control"
                  data-cy="itemDruk"
                />
                {touched.druk && errors.druk && (
                  <div className="text-danger" data-cy="itemDrukError">
                    {errors.druk}
                  </div>
                )}
              </div>
            )}
            {values.type !== 'Jacket' && values.type !== 'Ontspanner' && (
              <div className="mb-3 form-check">
                <label htmlFor="isNitrox" className="form-label">
                  Is Nitrox
                </label>
                <Field
                  name="isNitrox"
                  id="isNitrox"
                  type="checkbox"
                  className="form-check-input"
                  data-cy="itemIsNitrox"
                />
              </div>
            )}
            <div className="mb-3 form-check">
              <label htmlFor="isJeugd" className="form-label">
                Is Jeugd
              </label>
              <Field
                name="isJeugd"
                id="isJeugd"
                type="checkbox"
                className="form-check-input"
                data-cy="itemIsJeugd"
              />
            </div>
            {values.type !== 'Jacket' && values.type !== 'Fles' && (
              <div className="mb-3 form-check">
                <label htmlFor="isOctopus" className="form-label">
                  Is Octopus
                </label>
                <Field
                  name="isOctopus"
                  id="isOctopus"
                  type="checkbox"
                  className="form-check-input"
                  data-cy="itemIsOctopus"
                />
              </div>
            )}
            <button type="submit" disabled={isSubmitting} data-cy="itemSubmit">
              Submit
            </button>
          </Form>
        );
      }}
    </Formik>
  );
}
