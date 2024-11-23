import ActiviteitDetailsMemoized, { ActiviteitDetails } from "./ActiviteitDetails";

export default function ActiviteitenLijst({
  activiteiten = [],
  handleDeleteActiviteit,
}) {
  return (
    <>
      <div>
        {activiteiten
          .sort((a, b) => new Date(a.datum) - new Date(b.datum))
          .map((activiteit) => (
            <div className="mt-4">
              <ActiviteitDetailsMemoized {...activiteit} onDelete={handleDeleteActiviteit} />
            </div>
          ))}
      </div>
    </>
  );
}
