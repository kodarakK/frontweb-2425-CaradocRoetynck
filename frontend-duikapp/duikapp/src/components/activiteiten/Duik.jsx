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
        <div>{datum}</div>
        <div>aantal plaatsen: {aantalPlaatsen}</div>
        <div>{plaats}</div>
        <div>{isJeugd ? "jeugd duik" : "volwassen duik"}</div>
      </div>
    </>
  );
}
