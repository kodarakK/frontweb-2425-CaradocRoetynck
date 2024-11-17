import Activiteit from '../../components/activiteiten/Activiteit.jsx';
import Duik from '../../components/activiteiten/Duik';
import Training from '../../components/activiteiten/Training';
import { Link } from 'react-router-dom';
import { IoPencilOutline } from 'react-icons/io5';

export default function ActiviteitDetails({
  id,
  type,
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
}) {
  // console.log(id);
  switch (type.toLowerCase()) {
    case 'duik': {
      return (
        <>
        <div>
          <Duik {...{ naam, beschrijving, datum, aantalPlaatsen, plaats, isJeugd }} />
          <Link to={`/inschrijvingen/edit/${id}`} className='btn btn-primary'>
            Schrijf in
          </Link>
          {/* <div>duik</div> */}
        </div>
        </>
      );
    }

    case 'training': {
      return (
        <>
          <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
          <Link to={`/inschrijvingen/edit/${id}`} className='btn btn-primary'>
            Schrijf in
          </Link>
          {/* <div>triaingng</div> */}
        </>
      );
    }

    default:
      return (
        <>
        <div>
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
          <Link to={`/inschrijvingen/edit/${id}`} className='btn btn-primary'>
            {/* <IoPencilOutline /> */}
            Schrijf in
          </Link>
        </div>
        </>
      );
  }
}
