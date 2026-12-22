import sortArrow from "../assets/svg/sort-arrow.svg";

export const SortButton = ({ label, isActive, order, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group/sort flex cursor-pointer items-center gap-[5px] hover:text-ink max-lg:py-2 ${isActive ? "text-ink" : ""}`}
  >
    {label}
    <span
      aria-hidden="true"
      style={{ maskImage: `url("${sortArrow}")`, maskSize: "100%" }}
      className={`size-3.5 bg-current transition group-hover/sort:opacity-100 ${
        isActive ? "" : "opacity-40"
      } ${isActive && order === "desc" ? "rotate-180" : ""}`}
    />
  </button>
);
