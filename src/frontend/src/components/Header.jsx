import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export const Header = () => {
  const { name, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="mx-auto flex max-w-page items-center justify-between px-6 py-6">
      <Link
        to="/"
        className="font-serif text-3xl font-[450] tracking-[-0.03em]"
      >
        BillFlow
      </Link>
      {name ? (
        <div className="flex items-center gap-5 text-[15px] font-medium">
          <span>Hello, {name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="cursor-pointer border-b border-ink pb-0.5 hover:border-red hover:text-red"
          >
            Log out
          </button>
        </div>
      ) : (
        <Link
          to="/login"
          className="border-b border-ink pb-0.5 text-[15px] font-medium hover:border-red hover:text-red"
        >
          Log in
        </Link>
      )}
    </header>
  );
};
