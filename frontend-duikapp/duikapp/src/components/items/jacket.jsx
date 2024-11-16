import './itemcss.css';

export default function Jacket({ maat, isJeugd }) {
  return (
    <>
      <div>
        <h3>Jacket</h3>
        <p>maat: {maat}</p>
        <p>{isJeugd ? 'jeugd' : 'volwassen'} jacket</p>
      </div>
    </>
  );
}