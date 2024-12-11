import ActiviteitDetailsMemoized, {
  ActiviteitDetails,
} from "./ActiviteitDetails";

export default function ActiviteitenLijst({
  activiteiten = [],
  handleDeleteActiviteit,
  saveActiviteit,
  saveInschrijving,
}) {
  return (
    <>
      <div>
        {activiteiten
          .filter((d) => new Date(d.datum) > new Date())
          .sort((a, b) => new Date(a.datum) - new Date(b.datum))
          .map((activiteit) => (
            <div className="mt-4" key={activiteit.id}>
              <ActiviteitDetailsMemoized
                saveActiviteit={saveActiviteit}
                {...activiteit}
                onDelete={handleDeleteActiviteit}
                saveInschrijving={saveInschrijving}
              />
            </div>
          ))}
      </div>
    </>
  );
}
