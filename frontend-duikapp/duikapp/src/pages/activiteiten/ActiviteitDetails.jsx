import Activiteit from '../../components/activiteiten/Activiteit.jsx';
import Duik from '../../components/activiteiten/Duik';
import Training from '../../components/activiteiten/Training';

export default function ActiviteitDetails({
  type,
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
}) {
  console.log(type);
  switch (type.toLowerCase()) {
    case 'duik': {
      return (
        <>
          <Duik {...{ naam, beschrijving, datum, aantalPlaatsen, plaats, isJeugd }} />
          {/* <div>duik</div> */}
        </>
      );
    }

    case 'training': {
      return (
        <>
          <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
          {/* <div>triaingng</div> */}
        </>
      );
    }

    default:
      return (
        <>
          <Activiteit
            {...{
              type,
              naam,
              beschrijving,
              datum,
              aantalPlaatsen,
              plaats,
              isJeugd,
            }}
          />
        </>
      );
  }
}
