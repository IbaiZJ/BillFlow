import { Link } from "react-router";
import arrow from "../assets/svg/arrow.svg";
import { SortButton } from "./SortButton";

// Columns with sortable: true get an arrow that calls onSort(key)
export const DataTable = ({ columns, rows, sort, onSort, getRowLink, emptyText = "No results" }) => {
  const ariaSort = { asc: "ascending", desc: "descending" };

  return (
    <table className="w-full text-left max-lg:block lg:table-fixed">
      <thead className="max-lg:block">
        {/* On mobile the header becomes a "Sort by" line with the sortable columns */}
        <tr className="border-b border-line text-[13px] text-muted max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-5 max-lg:py-1.5 max-lg:before:content-['Sort_by']">
          {columns.map(({ key, label, width, sortable }) => (
            <th
              key={key}
              scope="col"
              style={{ width }}
              aria-sort={sortable && sort.key === key ? ariaSort[sort.order] : undefined}
              className={`font-[480] lg:h-[51px] lg:px-2 ${sortable ? "max-lg:w-auto!" : "max-lg:sr-only"}`}
            >
              {sortable ? (
                <SortButton label={label} isActive={sort.key === key} order={sort.order} onClick={() => onSort(key)} />
              ) : (
                label
              )}
            </th>
          ))}
          {getRowLink && (
            <th scope="col" className="w-10 max-lg:sr-only">
              <span className="sr-only">Open</span>
            </th>
          )}
        </tr>
      </thead>

      <tbody className="max-lg:block">
        {rows.map((row) => (
          <tr
            key={row.id}
            className="group relative border-b border-line text-[15px] leading-[1.4] transition-colors hover:bg-[#fafafa] max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-1.5 max-lg:gap-y-1 max-lg:py-[18px] max-lg:pr-8"
          >
            {columns.map(({ key, label, render, showLabelOnMobile, className = "" }) => (
              <td key={key} className={`lg:h-[74px] lg:px-2 lg:py-3.5 ${className}`}>
                {showLabelOnMobile && <span className="text-muted lg:hidden">{label}: </span>}
                {render ? render(row) : row[key]}
              </td>
            ))}

            {getRowLink && (
              <td className="lg:px-2">
                {/* The ::after covers the row, so all of it can be clicked */}
                <Link to={getRowLink(row)} aria-label="Open" className="block after:absolute after:inset-0">
                  {/* The SVG is used as a mask so its color can change on hover */}
                  <span
                    aria-hidden="true"
                    style={{ maskImage: `url("${arrow}")` }}
                    className="ml-auto block size-4 bg-[#87878a] group-hover:bg-red max-lg:absolute max-lg:top-1/2 max-lg:right-0 max-lg:-translate-y-1/2"
                  />
                </Link>
              </td>
            )}
          </tr>
        ))}

        {rows.length === 0 && (
          <tr>
            <td colSpan={columns.length + (getRowLink ? 1 : 0)} className="px-2 py-10 text-center text-muted">
              {emptyText}
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};
