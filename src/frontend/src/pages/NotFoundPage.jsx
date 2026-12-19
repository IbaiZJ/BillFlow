import { Link } from "react-router";

export const NotFoundPage = () => {
  return (
    <div>
      <h2>Page Not Found</h2>
      <Link to="/">Return to Home</Link>
    </div>
  );
};
