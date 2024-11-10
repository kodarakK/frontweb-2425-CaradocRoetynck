export default function Activiteit({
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
      <h3>{naam}</h3>
      <div>{beschrijving}</div>
      <div>{datum}</div>
      <div>{aantalPlaatsen}</div>
      <div>{plaats}</div>
      <div>{isJeugd}</div>
    </>
  );
}
