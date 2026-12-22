import { Avatar } from "../components/Avatar";
import { DataTable } from "../components/DataTable";
import { LoadStatus } from "../components/LoadStatus";
import { useAuth } from "../context/AuthContext";
import { useRecords } from "../hooks/useRecords";
import { useSearch } from "../hooks/useSearch";
import { useSort } from "../hooks/useSort";
import { PAGE_SIZE } from "../utils/constants";
import { addCityNames, filterCustomers } from "../utils/customers";
import { sortRecords } from "../utils/sortRecords";

const columns = [
  {
    key: "name",
    label: "Name",
    sortable: true,
    width: "21%",
    className: "cell-strong",
    render: ({ name, surname }) => (
      <span className="flex items-center gap-[13px]">
        <Avatar text={`${name[0]}${surname[0]}`} />
        {name}
      </span>
    ),
  },
  { key: "surname", label: "Surname", sortable: true, width: "19%", className: "cell-strong" },
  {
    key: "email",
    label: "Email",
    sortable: true,
    className: "cell-detail text-[#49494c] wrap-anywhere",
  },
  {
    key: "telephone",
    label: "Telephone",
    sortable: true,
    width: "17%",
    className: "cell-detail text-sm text-[#56565c] tabular-nums",
  },
  {
    key: "city",
    label: "City",
    sortable: true,
    width: "14%",
    className: "cell-detail text-sm",
    render: ({ city }) => city || "—",
  },
];

const defaultSort = { key: "name", order: "asc" };

const loadCustomers = async (api) => {
  const [customers, cities] = await Promise.all([api.list("Customer"), api.list("City")]);
  return addCityNames(customers, cities);
};

export const Customers = () => {
  const { token } = useAuth();
  const { sort, changeSort } = useSort(columns, defaultSort);
  const { search } = useSearch();
  const { status, data: customers } = useRecords(loadCustomers);

  if (status !== "ready") return <LoadStatus status={status} name="customers" />;

  const foundCustomers = filterCustomers(customers, search);

  return (
    <DataTable
      columns={columns}
      rows={sortRecords(foundCustomers, sort.key, sort.order).slice(0, PAGE_SIZE)}
      sort={sort}
      onSort={changeSort}
      emptyText="No customers found"
      getRowLink={token ? ({ id }) => `/bills?customerId=${id}` : undefined}
    />
  );
};
