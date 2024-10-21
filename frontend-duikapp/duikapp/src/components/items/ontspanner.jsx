export default function Ontspanner({ id, druk, isNitrox, isJeugd, isOctopus }) {
  return (
    <>
      <div>
        <div>
          <h3>Ontspanner</h3>
          <p>druk: {druk} bar</p>
          <p>{isJeugd ? 'jeugd' : 'volwassen'} ontspanner</p>
          <p>{isNitrox ? 'nitrox' : 'lucht'} ontspanner</p>
          <p>{isOctopus ? 'octopus' : ''}</p>
        </div>
      </div>
    </>
  );
}