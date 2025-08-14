import ItemsList from "../items/itemslist";
import { useAuth } from "../../contexts/auth";
import AsyncData from "../../components/AsyncData";
import Loader from "../../components/Loader";

export default function Inventaris() {
  const { user } = useAuth();
  if (!user) return <Loader />;
  return (
    <>
      <h1>Inventaris</h1>

      <AsyncData>
        <ItemsList user={user.data} />
      </AsyncData>
    </>
  );
}
