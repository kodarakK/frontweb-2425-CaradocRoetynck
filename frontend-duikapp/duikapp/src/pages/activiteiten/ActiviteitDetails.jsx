import Activiteit from "../../components/activiteiten/Activiteit.jsx";
import Duik from "../../components/activiteiten/Duik";
import Training from "../../components/activiteiten/Training";
import { Link } from "react-router-dom";
import { memo } from "react";
import AddOrEditInschrijving from "../inschrijvingen/AddOrEditInschrijving.jsx";
import SchrijfIn from "../inschrijvingen/SchrijfIn.jsx";
import { IoPencilOutline, IoTrashOutline } from 'react-icons/io5';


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
  };
  1
  const handleDelete = () => {
    onDelete(id);
  }
  // console.log(id);
  switch (type.toLowerCase()) {
    // case "duik": {
    //   return (
    //     <>
    //       <div className="card">
    //         <Duik
    //           {...{
    //             naam,
    //             beschrijving,
    //             datum,
    //             aantalPlaatsen,
    //             plaats,
    //             isJeugd,
    //           }}
    //         />
    //         <div>

    //           <div style={{
    //             display: 'flex',
    //             alignItems: 'center',
    //             justifyContent: 'center',
    //           }}>

    //             <Link
    //               to={`/activiteiten/edit/${id}`}
    //               className="btn btn-primary "
    //             >
    //               <IoPencilOutline />
    //             </Link>
    //             <SchrijfIn
    //               activeit={activeit}
    //               saveActiviteit={saveActiviteit}
    //               saveInschrijving={saveInschrijving}
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </>
    //   );
    // }

    // case "training": {
    //   return (
    //     <>
    //       <div className="card">
    //         <Training {...{ naam, beschrijving, datum, plaats, isJeugd }} />
    //         <Link to={`/activiteiten/edit/${id}`} className="btn btn-primary">
    //           <IoPencilOutline />
    //         </Link>

    //         <SchrijfIn
    //           activeit={activeit}
    //           saveActiviteit={saveActiviteit}
    //           saveInschrijving={saveInschrijving}
    //         />
    //       </div>
    //     </>
    //   );
    // }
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
            <div>
              <table style={{width: '100%'}}>
                <tr>
                  <td style={{textAlign: 'left'}}>
                    <span>
                      <Link to={`/activiteiten/edit/${id}`} className='btn btn-primary'>
                        <IoPencilOutline />
                      </Link>
                    </span>
                  </td>
                  <td style={{textAlign: 'center'}}>
                    <span>
                      <SchrijfIn
                        activeit={activeit}
                        saveActiviteit={saveActiviteit}
                        saveInschrijving={saveInschrijving}
                      />
                    </span>
                  </td>
                  <td style={{textAlign: 'right', marginRight: '1.5em'}}>
                    <span>
                      <button className='btn btn-danger clearfix' onClick={handleDelete}>
                        <IoTrashOutline />
                      </button>
                    </span>
                  </td>
                </tr>
              </table>
            </div>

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