import LeningItemsdetail from "../../pages/leningen/leningItemsdetail";
import { useNavigate } from "react-router-dom";

const Lening = ({ lening, onDelete }) => {
  const navigate = useNavigate();
  const handleDelete = async () => {
    await onDelete(lening.id, {
      onSuccess: () => {
        navigate("/leningen");
      },
    });
  };

  return (
    <div>
      <h2>
        {lening.User.firstName} {lening.User.lastName}
      </h2>
      {/* <Item {...lening.lening.Item} /> */}
      <LeningItemsdetail {...lening.Item} />
      <p>{lening.startDate}</p>
      <button className="btn btn-primary" onClick={handleDelete}>
        verwijder
      </button>
    </div>
  );
};

export default Lening;
