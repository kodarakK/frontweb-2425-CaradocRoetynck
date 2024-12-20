import { memo } from 'react';
const Training = memo(function Training({
  naam,
  beschrijving,
  datum,
  plaats,
  isJeugd,
}) {
  return (
    <>
      <div className="card-body">
        <h3 className="card-title">{naam}</h3>
        <div className="card-subtitle mb-2">{beschrijving}</div>
        <div className="card-text">{datum}</div>
        <div className="card-text">{plaats}</div>
        <div className="card-text">{isJeugd}</div>
      </div>
    </>
  );
});

export default Training;
