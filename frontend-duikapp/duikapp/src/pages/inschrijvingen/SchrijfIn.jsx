import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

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
    const saveInsch = await saveInschrijving({
      activiteitId: activeit.id,
      datum: new Date(),
    },
    {
      throwOnError: false,
      onSucces: () => navigate('/activiteiten'),
    },
    );
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-50 mb-3">
      <div className="clearfix">
        <div className="btn-group float-end">
          <button className="btn btn-primary">Schrijf In</button>
        </div>
      </div>
    </form>
  );
}
