import Activiteit from '../../components/activiteiten/Activiteit.jsx';
import Duik from '../../components/activiteiten/Duik';
import Training from '../../components/activiteiten/Training';
import { Link } from 'react-router-dom';
import { IoPencilOutline } from 'react-icons/io5';
import { memo } from 'react';

const ActiviteitDetailsMemoized = memo(function ActiviteitDetails({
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
          <div className='card'>
            <Duik {...{ naam, beschrijving, datum, aantalPlaatsen, plaats, isJeugd }} />
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary clear-fix'>
              <IoPencilOutline />
            </Link>
          </div >
        </>
      );
    }

    case 'training': {
      return (
        <>
          <div className='card'>
            <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
              <IoPencilOutline />
            </Link>
          </div>
        </>
      );
    }

    default:
      return (
        <>
          <div className='card'>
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
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
              <IoPencilOutline />
            </Link>
          </div>
        </>
      );
  }
});

export default ActiviteitDetailsMemoized;
export function ActiviteitDetails({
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
          <div className='card'>
            <Duik {...{ naam, beschrijving, datum, aantalPlaatsen, plaats, isJeugd }} />
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary clear-fix'>
              <IoPencilOutline />
            </Link>
          </div >
        </>
      );
    }

    case 'training': {
      return (
        <>
          <div className='card'>
            <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
              <IoPencilOutline />
            </Link>
          </div>
        </>
      );
    }

    default:
      return (
        <>
          <div className='card'>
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
            <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
              <IoPencilOutline />
            </Link>
          </div>
        </>
      );
  }
};
