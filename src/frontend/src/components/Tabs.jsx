import { NavLink } from "react-router";

export const Tabs = ({ tabs, label }) => {
  const tabClass = ({ isActive }) =>
    `-mb-px flex items-center gap-2 border-b-2 pt-[17px] pb-5 font-[520] ${
      isActive ? "border-ink text-ink" : "border-transparent text-muted hover:border-ink hover:text-ink"
    }`;

  return (
    <nav aria-label={label} className="flex gap-7">
      {tabs.map(({ to, label, count }) => (
        <NavLink key={to} to={to} className={tabClass}>
          {label}
          {count != null && (
            <span className="rounded-md bg-[#f3f3f3] px-1.5 py-px text-xs font-medium text-muted">{count}</span>
          )}
        </NavLink>
      ))}
    </nav>
  );
};
