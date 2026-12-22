export const LoadStatus = ({ status, name }) =>
  status === "error" ? (
    <p role="alert" className="py-10 text-center text-red">
      Could not load the {name}. Try again later.
    </p>
  ) : (
    <p className="py-10 text-center text-muted">Loading {name}…</p>
  );
