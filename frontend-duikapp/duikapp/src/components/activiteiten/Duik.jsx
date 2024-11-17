export default function Duik({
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
        <h3>{naam}</h3>
        <div>{beschrijving}</div>
        <div>{new Date(datum).toLocaleString()}</div>
        <div>Aantal plaatsen: {aantalPlaatsen}</div>
        <div>{plaats}</div>
        <div>{isJeugd ? 'Jeugd duik' : 'Volwassen duik'}</div>
      </div>
    </>
  );
}
