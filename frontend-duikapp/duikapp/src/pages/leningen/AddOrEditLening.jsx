export default function AddOrEditLening() {
  const { id } = useParams();

  return (
    <>
      <h1>{id ? `Edit` : `Add`} Lening</h1>
      <AsyncData
        error={saveError || leningError || leningenError || updateError}
        isLoading={leningLoading || leningenLoading || updateLoading}
      >
        <LeningForm
          lening={lening}
          saveLening={id ? saveLening : postLening}
        />
      </AsyncData>
    </>
  )
}