import { Outlet, useLocation } from "react-router";
import { useAuth } from "../context/AuthContext";
import { TABS } from "../data/tabs";
import { useSearch } from "../hooks/useSearch";
import { SearchField } from "./SearchField";
import { Tabs } from "./Tabs";

export const RecordsLayout = () => {
  const { token } = useAuth();
  const { pathname } = useLocation();
  const { search, changeSearch } = useSearch();
  const visibleTabs = TABS.filter((tab) => token || !tab.isPrivate);
  const searchPlaceholder = visibleTabs.find((tab) => tab.to === pathname)?.searchPlaceholder;

  return (
    <main className="mx-auto max-w-page px-6 pb-14">
      <div className="flex justify-between gap-x-5 border-b border-line max-md:flex-col-reverse">
        <Tabs tabs={visibleTabs} label="Records" />
        {searchPlaceholder && (
          <div className="self-center pb-[5px] max-md:self-stretch">
            <SearchField value={search} onChange={changeSearch} placeholder={searchPlaceholder} />
          </div>
        )}
      </div>
      <Outlet />
    </main>
  );
};
