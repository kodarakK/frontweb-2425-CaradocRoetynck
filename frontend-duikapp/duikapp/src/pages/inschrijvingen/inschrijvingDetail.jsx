import { Link } from 'react-router-dom';

export default function InschrijvingDetail({ inschrijving, onDelete, updateActiviteit }) {
  const {
    id,
    firstName: voornaam,
    lastName: achternaam,
    email,
    activiteit,
  } = inschrijving;

  const dateInschrijving = new Date(inschrijving.datum);
  const date = new Date(inschrijving.Activiteit.datum);

  const handleDelete = async () => {
    await updateActiviteit({
      id: inschrijving.Activiteit.id,
      ...inschrijving.Activiteit,
      aantalPlaatsen: inschrijving.Activiteit.aantalPlaatsen + 1,
    });
    onDelete(id);
  };

  return (
    <div className='card' data-cy="inschrijving">
      <div className='card-body'>
        <h5 className='card-title'>
          {inschrijving.User.firstName} {inschrijving.User.lastName} | datum ingeschreven: {new Date(inschrijving.datum).toLocaleString()}
        </h5>
        <h6 className='card-subtitle mb-2 text-muted'>{inschrijving.User.email}</h6>
        <p className='card-text'>{inschrijving.Activiteit.naam}: {inschrijving.Activiteit.beschrijving}</p>
        <p className='card-text'>datum: {date.toLocaleString()}</p>
        <p className='card-text'>aantal plaatsen: {inschrijving.Activiteit.aantalPlaatsen}</p>
        <button className='btn btn-danger' onClick={handleDelete} data-cy="schrijf_uit">
          Schrijf Uit 
        </button>
      </div>
    </div>
  );
}
