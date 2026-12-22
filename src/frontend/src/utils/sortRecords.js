// Returns a sorted copy, with empty values always last
export function sortRecords(records, key, order) {
  var direction = order === "desc" ? -1 : 1;
  var collator = new Intl.Collator("hr", { numeric: true });

  return records.slice().sort(function (a, b) {
    if (!a[key] || !b[key]) return (a[key] ? 0 : 1) - (b[key] ? 0 : 1);
    return direction * collator.compare(a[key], b[key]);
  });
}
