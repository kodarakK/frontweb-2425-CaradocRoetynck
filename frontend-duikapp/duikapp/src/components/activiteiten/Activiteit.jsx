import { memo } from 'react';

const ActiviteitMemoized = memo(function Activiteit({
  id,
  type,
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
}) {
  return (
    <>
      <div>
        <h2>{type}</h2>
        <h3 data-cy="activiteitNaamDetail">{naam}</h3>
        <div data-cy="activiteitBeschrijvingDetail">{beschrijving}</div>
        <div data-cy="activiteitDatumDetail">
          {new Date().toDateString()}
          {new Date(datum).toTimeString().substring(0, 5)}
        </div>
        <div data-cy="activiteitAantalPlaatsenDetail">
          Aantal plaatsen: {aantalPlaatsen}
        </div>
        <div data-cy="activiteitPlaatsDetail">{plaats}</div>
        <div data-cy="activiteitIsJeugdDetail">
          {isJeugd ? 'jeugd' : 'volwassen'}
        </div>
      </div>
    </>
  );
});

export default ActiviteitMemoized;
