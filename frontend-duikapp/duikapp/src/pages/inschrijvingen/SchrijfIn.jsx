import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { mutate } from 'swr';

export default function SchrijfIn({
  activeit,
  saveActiviteit: saveActiviteit,
  saveInschrijving,
}) {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm({
    mode: 'onBlur',
  });

  const onSubmit = async (data) => {
    await saveInschrijving(
      {
        activiteitId: activeit.id,
        datum: new Date(),
      },
      {
        throwOnError: false,
        onSuccess: () => {
          mutate('users/me/inschrijvingen');
          navigate('/activiteiten');
        },
      },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-50 mb-3">
      <div className="clearfix">
        <div className="btn-group float-end">
          <button className="btn btn-primary" data-cy="schrijf_in">Schrijf In</button>
        </div>
      </div>
    </form>
  );
}
