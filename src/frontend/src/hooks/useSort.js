import { useMemo } from "react";
import { useSearchParams } from "react-router";

// The sort is kept in the URL (?sort=date&order=asc), next to the filters.
// Unknown values in the URL are ignored and defaultSort is used instead
export const useSort = (columns, defaultSort) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlKey = searchParams.get("sort");
  const isValid = columns.some(({ key, sortable }) => sortable && key === urlKey);
  const key = isValid ? urlKey : defaultSort.key;
  const urlOrder = searchParams.get("order") === "desc" ? "desc" : "asc";
  const order = isValid ? urlOrder : defaultSort.order;

  // Same object until the sort changes, so the records are not loaded on each render
  const sort = useMemo(() => ({ key, order }), [key, order]);

  // A new column starts ascending, the current one is reversed
  const changeSort = (newKey) => {
    const newOrder = newKey === key && order === "asc" ? "desc" : "asc";
    const newParams = new URLSearchParams(searchParams);
    newParams.set("sort", newKey);
    newParams.set("order", newOrder);
    setSearchParams(newParams, { replace: true });
  };

  return { sort, changeSort };
};
