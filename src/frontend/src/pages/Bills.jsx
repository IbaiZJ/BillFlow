import { useSearchParams } from "react-router";
import { ActiveFilter } from "../components/ActiveFilter";
import { Avatar } from "../components/Avatar";
import { DataTable } from "../components/DataTable";
import { LoadStatus } from "../components/LoadStatus";
import { useRecords } from "../hooks/useRecords";
import { useSearch } from "../hooks/useSearch";
import { useSort } from "../hooks/useSort";
import { addBillRelations } from "../utils/bills";
import { PAGE_SIZE } from "../utils/constants";
import { escapeRegExp } from "../utils/escapeRegExp";
import { formatDate, formatMoney, fullName, initials } from "../utils/format";

const columns = [
  {
    key: "date",
    label: "Date",
    sortable: true,
    width: "13%",
    className: "cell-detail text-sm text-[#56565c] tabular-nums max-lg:order-1",
    render: ({ date }) => formatDate(date),
  },
  {
    key: "customer",
    label: "Customer",
    className: "cell-strong",
    render: ({ customer }) => {
      const name = customer ? fullName(customer) : "—";

      return (
        <span className="flex items-center gap-[13px]">
          <Avatar text={initials(name)} />
          {name}
        </span>
      );
    },
  },
  {
    key: "billNumber",
    label: "Bill number",
    sortable: true,
    width: "14%",
    className: "cell-detail text-[#49494c] tabular-nums",
  },
  {
    key: "seller",
    label: "Seller",
    width: "17%",
    showLabelOnMobile: true,
    className: "cell-detail text-[#49494c]",
    render: ({ seller }) => (seller ? fullName(seller) : "—"),
  },
  {
    key: "creditCard",
    label: "Credit card",
    width: "14%",
    showLabelOnMobile: true,
    className: "cell-detail text-sm text-[#56565c]",
    render: ({ creditCard }) => <span className="capitalize">{creditCard?.type.replaceAll("_", " ") ?? "—"}</span>,
  },
  {
    key: "total",
    label: "Total",
    sortable: true,
    width: "12%",
    className: "cell-detail tabular-nums",
    render: ({ total }) => formatMoney(total),
  },
];

// Newest first, until another order is chosen
const defaultSort = { key: "date", order: "desc" };

const loadBills = async (api, { filterId: customerId, sort, search }) => {
  const bills = await api.list("Bill", {
    _sort: sort.key,
    _order: sort.order,
    ...(search && { billNumber_like: escapeRegExp(search) }),
    // A customer has few bills, so all of them are shown
    ...(customerId ? { customerId } : { _limit: PAGE_SIZE }),
  });

  const [customers, sellers, creditCards] = await Promise.all([
    api.listByIds("Customer", customerId ? [customerId] : bills.map((bill) => bill.customerId)),
    api.list("Seller"),
    api.listByIds(
      "CreditCard",
      bills.map((bill) => bill.creditCardId),
    ),
  ]);

  return {
    bills: addBillRelations(bills, customers, sellers, creditCards),
    filteredCustomer: customerId ? customers[0] : null,
  };
};

export const Bills = () => {
  const [searchParams] = useSearchParams();
  const customerId = searchParams.get("customerId");
  const { sort, changeSort } = useSort(columns, defaultSort);
  const { search } = useSearch();
  const { status, data } = useRecords(loadBills, { filterId: customerId, sort, search: search.trim() });

  if (status !== "ready") return <LoadStatus status={status} name="bills" />;

  const { bills, filteredCustomer } = data;

  return (
    <>
      {customerId && (
        <ActiveFilter
          label="Bills of"
          value={filteredCustomer ? fullName(filteredCustomer) : "unknown customer"}
          clearTo="/bills"
        />
      )}
      <DataTable
        columns={columns}
        rows={bills}
        sort={sort}
        onSort={changeSort}
        getRowLink={({ id }) => `/billsitems?billId=${id}`}
        emptyText="No bills found"
      />
    </>
  );
};
