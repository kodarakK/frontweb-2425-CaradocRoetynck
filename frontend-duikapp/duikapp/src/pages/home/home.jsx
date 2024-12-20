import infoImage from "../../data/images/ADDINFOCHART.jpg";

export default function Home() {
  return (
    <>
      <h1>Home</h1>
      <div>Welkom bij de duikapp van Addalton!</div>
      <img src={infoImage} alt="info image" width={{ width: "100%" }} />
    </>
  );
}
