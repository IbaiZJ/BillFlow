// The search field is only shown in the tabs that have a searchPlaceholder
export const TABS = [
  { to: "/customers", label: "Customers", searchPlaceholder: "Search customers" },
  { to: "/bills", label: "Bills", isPrivate: true, searchPlaceholder: "Search bill number" },
  { to: "/billsitems", label: "Bill items", isPrivate: true, searchPlaceholder: "Search product or bill" },
];
