import { useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormProvider, useForm } from 'react-hook-form';
import LabelInput from '../components/LabelInput';
import { useAuth } from '../contexts/auth';
import Error from '../components/Error';

export default function Register() {
  const { error, loading, register } = useAuth();

  const navigate = useNavigate();

  const methods = useForm();

  const { getValues, handleSubmit, reset } = methods;

  const handleCancel = useCallback(() => reset(), [reset]);

  const handeRegister = useCallback(
    async ({ firstName, lastName, email, password }) => {
      console.log('Registering', { firstName, lastName, email, password });

      const loggedIn = await register({firstName, lastName, email, password});

      if (loggedIn) {
        navigate({
          pathname: '/',
          replace: true,
        });
      }
    },
  );

  const validationRules = useMemo(
    () => ({
      firstName: {
        required: 'firstname is required',
      },
      lastName: {
        required: 'lastname is required',
      },
      email: {
        required: 'Email is required',
        pattern: {
          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
          message: 'Invalid email address',
        },
      },
      password: {
        required: 'Password is required',
        minLength: {
          value: 6,
          message: 'Password must be at least 6 characters',
        },
      },
      confirmPassword: {
        required: 'Confirm password is required',
        validate: (value) =>
          value === getValues('password') || 'Passwords do not match',
      },
    }),
    [getValues],
  );

  return (
    <>
      <FormProvider {...methods}>
        <div className="container">
          <form
            className="d-flex flex-column"
            onSubmit={handleSubmit(handeRegister)}
          >
            <h1>Register</h1>

            <Error error={error} />

            <LabelInput
              label="First Name"
              type="text" 
              name="firstName"
              placeholder="First Name"
              validationRules={validationRules.firstName}
            />

            <LabelInput
              label="Last Name"
              type="text"
              name="lastName"
              placeholder="Last Name"
              validationRules={validationRules.lastName}
            />

            <LabelInput
              label="Email"
              type="text"
              name="email"
              placeholder="email"
              validationRules={validationRules.email}
            />

            <LabelInput
              label="Password"
              type="password"
              name="password"
              placeholder="password"
              validationRules={validationRules.password}
            />

            <LabelInput
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              validationRules={validationRules.confirmPassword}
            />

            <div className="clearfix">
              <div className="btn-group float-end">
                <button className="btn btn-primary"
                  type="submit"
                  disabled={loading}
                >
                  Register
                </button>

                <button className="btn"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </FormProvider>
    </>
  );
}
