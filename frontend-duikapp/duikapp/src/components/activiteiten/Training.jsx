export default function Training({
  naam,
  beschrijving,
  datum,
  plaats,
  isJeugd,
}) {
  return (
    <>
      <h3>{naam}</h3>
      <div>{beschrijving}</div>
      <div>{datum}</div>
      <div>{plaats}</div>
      <div>{isJeugd}</div>
    </>
  );
}
