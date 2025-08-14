import Loader from "./Loader";
import Error from "./Error";

export default function AsyncData({ user, loading, error, children }) {
  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Error error={error} />
      {children}
    </>
  );
}
