import Activiteit from "../../components/activiteiten/Activiteit.jsx";
import Duik from "../../components/activiteiten/Duik";
import Training from "../../components/activiteiten/Training";
import { Link } from "react-router-dom";
import { IoPencilOutline } from "react-icons/io5";
import { memo } from "react";
import AddOrEditInschrijving from "../inschrijvingen/AddOrEditInschrijving.jsx";
import SchrijfIn from "../inschrijvingen/SchrijfIn.jsx";

const ActiviteitDetailsMemoized = memo(function ActiviteitDetails({
  id,
  type,
  naam,
  beschrijving,
  datum,
  aantalPlaatsen,
  plaats,
  isJeugd,
  onDelete,
  saveActiviteit,
  saveInschrijving,
}) {
  const activeit = {
    id,
    type,
    naam,
    beschrijving,
    datum,
    aantalPlaatsen,
    plaats,
    isJeugd,
    onDelete,
    saveActiviteit,
  };
  // console.log(id);
  switch (type.toLowerCase()) {
    case "duik": {
      return (
        <>
          <div className="card">
            <Duik
              {...{
                naam,
                beschrijving,
                datum,
                aantalPlaatsen,
                plaats,
                isJeugd,
              }}
            />
            <div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>

                <Link
                  to={`/activiteiten/edit/${id}`}
                  className="btn btn-primary "
                >
                  <IoPencilOutline />
                </Link>
               <SchrijfIn
                  activeit={activeit}
                  saveActiviteit={saveActiviteit}
                  saveInschrijving={saveInschrijving}
                />
              </div>
            </div>
          </div>
        </>
      );
    }

    case "training": {
      return (
        <>
          <div className="card">
            <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
            <Link to={`/activiteiten/edit/${id}`} className="btn btn-primary">
              <IoPencilOutline />
            </Link>

            <SchrijfIn
              activeit={activeit}
              saveActiviteit={saveActiviteit}
              saveInschrijving={saveInschrijving}
            />
          </div>
        </>
      );
    }
    default:
      return (
        <>
          <div className="card">
            <Activiteit
              {...{
                id,
                type,
                naam,
                beschrijving,
                datum,
                aantalPlaatsen,
                plaats,
                isJeugd,
                onDelete,
              }}
            />
            <Link to={`/activiteiten/edit/${id}`} className="btn btn-primary">
              <IoPencilOutline />
            </Link>

            <SchrijfIn
              activeit={activeit}
              saveActiviteit={saveActiviteit}
              saveInschrijving={saveInschrijving}
            />
          </div>
        </>
      );
  }
});

export default ActiviteitDetailsMemoized;
// export const ActiviteitDetails = ({
//   id,
//   type,
//   naam,
//   beschrijving,
//   datum,
//   aantalPlaatsen,
//   plaats,
//   isJeugd,
// }) => {
//   // console.log(id);
//   switch (type.toLowerCase()) {
//     case "duik": {
//       return (
//         <>
//           <div className="card">
//             <Duik
//               {...{
//                 naam,
//                 beschrijving,
//                 datum,
//                 aantalPlaatsen,
//                 plaats,
//                 isJeugd,
//               }}
//             />
//             <Link
//               to={`/activiteiten/edit/${id}`}
//               className="btn btn-primary clear-fix"
//             >
//               <IoPencilOutline />
//             </Link>
//           </div>
//         </>
//       );
//     }

//     case "training": {
//       return (
//         <>
//           <div className="card">
//             <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
//             <Link to={`/activiteiten/edit/${id}`} className="btn btn-primary">
//               <IoPencilOutline />
//             </Link>
//           </div>
//         </>
//       );
//     }

//     default:
//       return (
//         <>
//           <div className="card">
//             <Activiteit
//               {...{
//                 type,
//                 naam,
//                 beschrijving,
//                 datum,
//                 aantalPlaatsen,
//                 plaats,
//                 isJeugd,
//               }}
//             />
//             {/* <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
//               <IoPencilOutline />
//             </Link> */}
//             <AddOrEditInschrijving />
//           </div>
//         </>
//       );
//   }
// }