import './itemcss.css';

export default function Fles({ liter, druk, isNitrox, isJeugd }) {
  return (
    <>
      <div>
        <div>
          <h3>Fles</h3>
          <p>aantal liter: {liter} l</p>
          <p>druk: {druk} bar</p>
          <p>{isJeugd ? 'jeugd' : 'volwassen'} fles</p>
          <p>{isNitrox ? 'nitrox' : 'lucht'} fles</p>
        </div>
      </div>
    </>
  );
};