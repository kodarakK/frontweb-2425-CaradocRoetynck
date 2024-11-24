import { memo } from "react";
import { IoTrashOutline } from 'react-icons/io5';
import { Link } from 'react-router-dom';
import { IoPencilOutline } from 'react-icons/io5';


const ActiviteitMemoized = memo(function Activiteit({
  id,
  type,
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
  onDelete,
}) {
  const handleDelete = () => {
    onDelete(id);
  }

  return (
    <>
      <div className="card-body">

        <h3 className="card-title" data-cy="activiteitNaamDetail">{naam}</h3>
        <div className="card-subtitle mb-2" data-cy="activiteitBeschrijvingDetail">{beschrijving}</div>
        <div className="card-text" data-cy="activiteitDatumDetail">{new Date(datum).toDateString()} {new Date(datum).toTimeString().substring(0, 5)}</div>
        <div className="card-text" data-cy="activiteitAantalPlaatsenDetail">Aantal plaatsen: {aantalPlaatsen}</div>
        <div className="card-text" data-cy="activiteitPlaatsDetail">{plaats}</div>
        <div className="card-text" data-cy="activiteitIsJeugdDetail">{isJeugd ? 'jeugd' : 'volwassen'}</div>
        <div>
          <span>
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
              <IoPencilOutline />
            </Link>
          </span>
          <span>
            <Link to={`/inschrijvingen/edit/${id}`} className='btn btn-primary'>
              Inschrijven
            </Link>
          </span>
          <span>
            <button className='btn btn-danger clearfix' onClick={handleDelete}>
              <IoTrashOutline />
            </button>
          </span>
        </div>
      </div>
    </>
  );
});

export default ActiviteitMemoized;
