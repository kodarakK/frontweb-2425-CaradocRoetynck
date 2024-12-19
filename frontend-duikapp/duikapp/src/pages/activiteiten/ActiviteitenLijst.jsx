import ActiviteitDetailsMemoized, {
  // ActiviteitDetails,
} from "./ActiviteitDetails";

export default function ActiviteitenLijst({
  activiteiten = [],
  ingeschrevenActiviteiten = [],
  handleDeleteActiviteit,
  saveActiviteit,
  saveInschrijving,
}) {

  let ingeschrevenActiviteitenIds = ingeschrevenActiviteiten.map(a => a.id);
  let activiteitenIds = activiteiten.map(a => a.id);

  return (
    <>
      <div>
        {activiteiten
          // .filter( a => !ingeschrevenActiviteitenIds.includes(a.id)) 
          .filter((d) => new Date(d.datum) > new Date())
          .sort((a, b) => new Date(a.datum) - new Date(b.datum))
          .map((activiteit) => (
            <div className="mt-4" key={activiteit.id} data-cy='activiteiten'>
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
