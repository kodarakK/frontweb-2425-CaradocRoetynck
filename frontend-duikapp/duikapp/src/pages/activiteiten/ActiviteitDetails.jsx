import Activiteit from "../../components/activiteiten/Activiteit.jsx";
import Duik from "../../components/activiteiten/Duik";
import Training from "../../components/activiteiten/Training";
import { Link } from "react-router-dom";
import { memo } from "react";
import AddOrEditInschrijving from "../inschrijvingen/AddOrEditInschrijving.jsx";
import SchrijfIn from "../inschrijvingen/SchrijfIn.jsx";
import { IoPencilOutline, IoTrashOutline } from "react-icons/io5";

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
  1;
  const handleDelete = () => {
    onDelete(id);
  };
  return (
    <>
      <div /*className="card"*/>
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
          <table style={{ width: "100%" }}>
            <tbody>
              <tr>
                <td style={{ textAlign: "left" }}>
                  <span>
                    <Link
                      to={`/activiteiten/edit/${id}`}
                      className="btn btn-primary"
                    >
                      <IoPencilOutline />
                    </Link>
                  </span>
                </td>
                <td style={{ textAlign: "center" }}>
                  <span>
                    <SchrijfIn
                      activeit={activeit}
                      saveActiviteit={saveActiviteit}
                      saveInschrijving={saveInschrijving}
                    />
                  </span>
                </td>
                <td style={{ textAlign: "right"}}>
                  <span>
                    <button
                      data-cy="activiteitVerwijderKnop"
                      className="btn btn-danger clearfix"
                      onClick={handleDelete}
                    >
                      <IoTrashOutline />
                    </button>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
});

export default ActiviteitDetailsMemoized;
