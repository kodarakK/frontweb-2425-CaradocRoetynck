import { memo } from 'react';
const Duik = memo(function Duik({
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
}) {
  return (
    <>
      <div className="card-body">
        <h3 className="card-title" data-cy="duikNaam">{naam}</h3>
        <div className="card-subtitle mb-2">{beschrijving}</div>
        <div className="card-text">{new Date(datum).toLocaleString()}</div>
        <div className="card-text">Aantal plaatsen: {aantalPlaatsen}</div>
        <div className="card-text">{plaats}</div>
        <div>{isJeugd ? 'Jeugd duik' : 'Volwassen duik'}</div>
      </div>
    </>
  );
});

export default Duik;
