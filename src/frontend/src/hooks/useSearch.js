import { useSearchParams } from "react-router";

// The search text is kept in the URL (?q=ana), next to the sort and the filters
export const useSearch = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramName = "s"; 

  const changeSearch = (text) => {
    const newParams = new URLSearchParams(searchParams);
    if (text) newParams.set(paramName, text);
    else newParams.delete(paramName);
    setSearchParams(newParams, { replace: true });
  };

  return { search: searchParams.get(paramName) ?? "", changeSearch };
};
