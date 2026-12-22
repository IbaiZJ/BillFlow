import { Link } from "react-router";

export const ActiveFilter = ({ label, value, clearTo }) => (
  <div className="flex items-center justify-between gap-4 border-b border-line py-4 lg:px-2">
    <p className="text-muted">
      {label} <span className="font-[580] text-ink">{value}</span>
    </p>
    <Link
      to={clearTo}
      className="shrink-0 border-b border-ink pb-0.5 text-sm font-medium hover:border-red hover:text-red"
    >
      Show all
    </Link>
  </div>
);
