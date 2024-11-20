import useSWR from "swr";
import UseSWRMutation from "swr/mutation";
import { save, getById } from "../../api";
import ActiviteitsForm from "../../components/activiteiten/ActiviteitForm";
import AsyncData from "../../components/AsyncData";
import { useParams } from "react-router-dom";

export default function AddOrEditActiviteit() {
  const { id } = useParams();
  const { trigger: saveActiviteit, error: saveError } = UseSWRMutation(
    "activiteiten",
    save,
  );

  const {
    data: activiteit,
    error: activiteitError,
    isLoading: activiteitLoading,
  } = useSWR(id ? `activiteiten/${id}` : null, getById);

  console.log(activiteit);

  return (
    <>
      <h1>Add Or Edit Activiteit</h1>
      <AsyncData
        error={saveError || activiteitError}
        isLoading={activiteitLoading}
      >
        <ActiviteitsForm
          activiteit={activiteit}
          saveActiviteit={saveActiviteit}
        />
      </AsyncData>
    </>
  );
}
