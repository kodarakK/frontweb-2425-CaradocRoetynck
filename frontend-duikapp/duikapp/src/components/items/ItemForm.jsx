import { useForm } from 'react-hook-form';

export default function ItemForm({ items }) {
  const { register, handleSubmit, reset } = useForm();

  // const itemTypes = [...new Set(items.map(({ type }) => type))];
  const itemTypes = ['Fles', 'Jacket', 'Ontspanner'];
  const maten = ['S', 'M', 'L', 'XL'];

  const onSubmit = (data) => {
    console.log(JSON.stringify(data));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='w-50 mb-3'>
      <div className='mb-3'>
        <label htmlFor='type' className='form-label'>
          Type
        </label>
        <select
          {...register('type')}
          id='type'
          className='form-select'
          required
        >
          <option value='' disabled>
            -- Selecteer een type --
          </option>
          {itemTypes.map((type) => (
            <option value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className='mb-3'>
        <label htmlFor='maat' className='form-label'>
          Maat
        </label>
        {/* <input type='text' id='maat' {...register("maat")} /> */}
        <select
          {...register('maat')}
          id='maat'
          className='form-select'
          required
        >
          <option value='' disabled>
            -- Selecteer een maat --
          </option>
          {maten.map((type) => (
            <option value={type}>{type}</option>
          ))}
        </select>
      </div>
      <div className='mb-3'>
        <label htmlFor='liter' className='form-label'>
          Liter
        </label>
        <input
          type='number'
          id='liter'
          className='form-control'
          {...register('liter')}
        />
      </div>
      <div className='mb-3'>
        <label htmlFor='druk' className='form-label'>
          Druk
        </label>
        <input
          type='number'
          id='druk'
          className='form-control'
          {...register('druk')}
        />
      </div>
      <div className='mb-3 form-check'>
        <label htmlFor='isNitrox' className='form-label'>
          Is Nitrox
        </label>
        <input
          type='checkbox'
          id='isNitrox'
          className='form-check-input'
          {...register('isNitrox')}
        />
      </div>
      <div className='mb-3 form-check'>
        <label htmlFor='isJeugd' className='form-label'>
          Is Jeugd
        </label>
        <input
          type='checkbox'
          id='isJeugd'
          className='form-check-input'
          {...register('isJeugd')}
        />
      </div>
      <div className='mb-3 form-check'>
        <label htmlFor='isOctopus' className='form-label'>
          Is Octopus
        </label>
        <input
          type='checkbox'
          id='isOctopus'
          className='form-check-input'
          {...register('isOctopus')}
        />
      </div>
      <button type='submit'>Submit</button>
    </form>
  );
}
