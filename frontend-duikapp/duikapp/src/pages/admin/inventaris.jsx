import ItemsList from "../items/itemslist";
import { useAuth } from "../../contexts/auth";

export default function Inventaris() {
  const { user, ready } = useAuth();
  return (
    <>
      <h1>Inventaris</h1>
      <ItemsList user={user.data} />
    </>
  );
}
