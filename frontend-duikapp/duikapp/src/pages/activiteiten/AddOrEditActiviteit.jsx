import useSWR from "swr";
import UseSWRMutation from "swr/mutation";
import { save, getById, getAll, post } from "../../api";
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

  const {
    data: activiteiten,
    error: activiteitenError,
    isLoading: activiteitenLoading,
  } = useSWR("activiteiten", getAll);

  const {
    trigger: updateActiviteit,
    error: updateError,
    isLoading: updateLoading,
  } = UseSWRMutation("activiteiten", save);

  const {
    trigger: postActiviteit,
    error: postActError,
    isLoading: postActLoading,
  } = UseSWRMutation("activiteiten", post);

  return (
    <>
      <h1>{id ? `Edit` : `Add`} Activiteit</h1>
      <AsyncData
        error={saveError || activiteitError || activiteitenError || updateError || postActError}
        isLoading={activiteitLoading || activiteitenLoading || updateLoading || postActLoading}
      >
        <ActiviteitsForm
          activiteit={activiteit}
          activiteiten={activiteiten}
          updateActiviteit={updateActiviteit}
          saveActiviteit={id ? saveActiviteit : postActiviteit}
        />
      </AsyncData>
    </>
  );
}
