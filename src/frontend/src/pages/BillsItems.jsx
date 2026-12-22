import { useSearchParams } from "react-router";
import { ActiveFilter } from "../components/ActiveFilter";
import { Avatar } from "../components/Avatar";
import { DataTable } from "../components/DataTable";
import { LoadStatus } from "../components/LoadStatus";
import { useRecords } from "../hooks/useRecords";
import { useSearch } from "../hooks/useSearch";
import { useSort } from "../hooks/useSort";
import { addItemRelations, filterItems } from "../utils/bills";
import { PAGE_SIZE } from "../utils/constants";
import { formatMoney, initials } from "../utils/format";

const columns = [
  {
    key: "product",
    label: "Product",
    className: "cell-strong",
    render: ({ product }) => {
      const name = product?.name ?? "—";

      return (
        <span className="flex items-center gap-[13px]">
          <Avatar text={initials(name)} />
          {name}
        </span>
      );
    },
  },
  {
    key: "bill",
    label: "Bill number",
    width: "17%",
    className: "cell-detail text-[#49494c] tabular-nums",
    render: ({ bill }) => bill?.billNumber ?? "—",
  },
  {
    key: "quantity",
    label: "Quantity",
    sortable: true,
    width: "13%",
    showLabelOnMobile: true,
    className: "cell-detail text-[#49494c] tabular-nums",
  },
  {
    key: "unitPrice",
    label: "Unit price",
    width: "15%",
    showLabelOnMobile: true,
    className: "cell-detail text-[#49494c] tabular-nums",
    render: ({ product }) => (product ? formatMoney(product.price) : "—"),
  },
  {
    key: "totalPrice",
    label: "Total",
    sortable: true,
    width: "15%",
    showLabelOnMobile: true,
    className: "cell-detail tabular-nums",
    render: ({ totalPrice }) => formatMoney(totalPrice),
  },
];

const defaultSort = { key: "id", order: "asc" };

// Items only carry ids, so the backend cannot search them by product or bill number.
// While searching, all of them are loaded once and the browser filters them
const loadItems = async (api, { filterId: billId, sort, search: isSearching }) => {
  const items = await api.list("Item", {
    _sort: sort.key,
    _order: sort.order,
    // A bill has few items, so all of them are shown
    ...(billId && { billId }),
    ...(!billId && !isSearching && { _limit: PAGE_SIZE }),
  });

  const loadAll = isSearching && !billId;
  const [products, bills] = await Promise.all([
    loadAll ? api.list("Product") : api.listByIds("Product", items.map((item) => item.productId)),
    loadAll ? api.list("Bill") : api.listByIds("Bill", billId ? [billId] : items.map((item) => item.billId)),
  ]);

  return {
    items: addItemRelations(items, products, bills),
    filteredBill: billId ? bills[0] : null,
    canFilter: isSearching,
  };
};

export const BillsItems = () => {
  const [searchParams] = useSearchParams();
  const billId = searchParams.get("billId");
  const { sort, changeSort } = useSort(columns, defaultSort);
  const { search } = useSearch();
  // Only true or false, so typing more letters does not load the items again
  const isSearching = search.trim() !== "";
  const { status, data } = useRecords(loadItems, { filterId: billId, sort, search: isSearching });

  if (status !== "ready") return <LoadStatus status={status} name="bill items" />;

  const { items, filteredBill, canFilter } = data;
  // Until all the items arrive, the previous rows stay on screen
  const foundItems = isSearching && canFilter ? filterItems(items, search) : items;
  const rows = billId ? foundItems : foundItems.slice(0, PAGE_SIZE);

  return (
    <>
      {billId && (
        <ActiveFilter
          label="Items of bill"
          value={filteredBill ? filteredBill.billNumber : "unknown"}
          clearTo="/billsitems"
        />
      )}
      <DataTable columns={columns} rows={rows} sort={sort} onSort={changeSort} emptyText="No bill items found" />
    </>
  );
};
