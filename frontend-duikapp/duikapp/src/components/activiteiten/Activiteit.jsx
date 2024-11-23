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
      <div>

        <h3 data-cy="activiteitNaamDetail">{naam}</h3>
        <div data-cy="activiteitBeschrijvingDetail">{beschrijving}</div>
        <div data-cy="activiteitDatumDetail">{datum}</div>
        <div data-cy="activiteitAantalPlaatsenDetail">Aantal plaatsen: {aantalPlaatsen}</div>
        <div data-cy="activiteitPlaatsDetail">{plaats}</div>
        <div data-cy="activiteitIsJeugdDetail">{isJeugd ? 'jeugd' : 'volwassen'}</div>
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
