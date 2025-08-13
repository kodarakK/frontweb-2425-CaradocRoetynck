import Lening from "../../components/leningen/lening";
import { getAll, deleteById, getById } from "../../api";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import AsyncData from "../../components/AsyncData";

export default function LeningWrapper() {
  const {
    data: leningen = [],
    isLoading,
    error,
  } = useSWR("users/me/leningen", getAll);
  const { trigger: deleteItem, error: deleteError } = useSWRMutation(
    `items/leningen`,
    deleteById
  );

  return (
    <div>
      <h2>Leningen</h2>
      {leningen
        .sort((a, b) => a.id - b.id)
        .map((lening) => (
          <div className="mt-4" key={lening.id}>
            <AsyncData loading={isLoading} error={error || deleteError}>
              {error ? null : <Lening lening={lening} onDelete={deleteItem} />}
            </AsyncData>
          </div>
        ))}
    </div>
  );
}
