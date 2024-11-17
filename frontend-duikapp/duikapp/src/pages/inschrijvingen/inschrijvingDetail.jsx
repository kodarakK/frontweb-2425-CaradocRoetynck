import { IoTrashOutline, IoPencilOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
export default function InschrijvingDetail({ inschrijving, onDelete }) {
  const {
    id,
    firstName: voornaam,
    lastName: achternaam,
    email,
    activiteit,
  } = inschrijving;

  const dateInschrijving = new Date(inschrijving.datum);
  const date = new Date(inschrijving.Activiteit.datum);

  return (
    <div className='card'>
      <div className='card-body'>
      <h5 className='card-title'>
        {inschrijving.User.firstName} {inschrijving.User.lastName}
      </h5>
      <h6 className='card-subtitle mb-2 text-muted'>{email}</h6>
      <p className='card-text'>{inschrijving.Activiteit.naam}: {inschrijving.Activiteit.beschrijving}{/* | {dateInschrijving.toLocaleString()}*/}</p>
      <p className='card-text'>datum: {date.toLocaleString()}</p>
      <p className='card-text'>aantal plaatsen: {inschrijving.Activiteit.aantalPlaatsen}</p>
      <button
        className='btn btn-danger'
        onClick={() => onDelete(id)}
      >
        Delete
      </button>
      {/* <Link to={`/inschrijvingen/edit/${id}`} className='btn btn-light'>
        <IoPencilOutline />
      </Link> */}
    </div>
    </div>
  );
}