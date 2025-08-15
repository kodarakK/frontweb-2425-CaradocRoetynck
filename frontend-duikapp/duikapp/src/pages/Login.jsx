import { FormProvider, useForm } from 'react-hook-form';
import LabelInput from '../components/LabelInput';
import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/auth';
import Error from '../components/Error';
import { Link } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

const validationScheme = Yup.object().shape({
  email: Yup.string()
    .email('Invalid email address')
    .required('Email is required'),
  password: Yup.string()
    .required('Password is required')
    .matches(/^\w/, 'Invalid password'),
});

export default function Login() {
  const { search } = useLocation();
  const { error, loading, login } = useAuth();
  const navigate = useNavigate();

  const methods = useForm({
    defaultValues: {
      email: 'mock@data.be',
      password: '12345678',
    },
  });

  const { handleSubmit, reset } = methods;

  const handleCancel = useCallback(() => {
    reset();
  }, [reset]);

  const handleLogin = useCallback(
    async ({ email, password }) => {
      const loggedIn = await login(email, password);

      if (loggedIn) {
        const params = new URLSearchParams(search);
        navigate({
          pathname: params.get('redirect') || '/',
          replace: true,
        });
      }
    },
    [login, navigate, search],
  );

  return (
    <>
      <Formik
        initialValues={{ email: '', wachtwoord: '' }}
        validationSchema={validationScheme}
        onSubmit={(values) => {
          handleLogin(values);
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => (
          <div className="container">
            <Form className="d-flex flex-column" onSubmit={handleSubmit}>
              <Field
                type="email"
                name="email"
                placeholder="your@email.com"
                data-cy="loginEmail"
              />
              {errors.email && touched.email && errors.email}
              <Field type="password" name="password" data-cy="loginPassword" />
              {errors.password && touched.password && errors.password}
              <div className="clearfix d-flex justify-content-center">
                <div className="btn-group">
                  <button
                    type="submit"
                    data-cy="loginSubmit"
                    disabled={isSubmitting}
                  >
                    Log In
                  </button>
                </div>
              </div>
              <center>
                <Link to="/register">Nog geen account?</Link>
              </center>
            </Form>
          </div>
        )}
      </Formik>
    </>
  );
}
