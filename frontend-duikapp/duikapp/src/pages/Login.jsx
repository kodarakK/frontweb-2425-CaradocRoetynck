import { FormProvider, useForm } from 'react-hook-form';
import LabelInput from '../components/LabelInput';
import { useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/auth';
import Error from '../components/Error';
import { Link }from 'react-router-dom';

const validationRules = {
  email: {
    required: 'Email is required',
  },
  password: {
    required: 'Password is required',
  },
};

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
      <FormProvider {...methods}>
        <div className="container">
          <form
            className="d-flex flex-column"
            onSubmit={handleSubmit(handleLogin)}
          >
            <h1>Sign in</h1>
            <Error error={error} />
            <LabelInput
              label="email"
              type="text"
              name="email"
              placeholder="your@email.com"
              data-cy="loginEmail"
              validationRules={validationRules.email}
            />

            <LabelInput
              label="password"
              type="password"
              name="password"
              data-cy="loginPassword"
              validationRules={validationRules.password}
            />

            <div className="clearfix">
              <div className="btn-group float-end">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-cy="loginSubmit"
                  disabled={loading}
                >
                  Sign in
                </button>

                <button
                  type="button"
                  className="btn btn-light"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </FormProvider>
      <center>
        <Link to="/register">Nog geen account?</Link>
      </center>
    </>
  );
}
