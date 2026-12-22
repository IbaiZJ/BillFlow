// Turns a list into an object, to find a record by its id without searching
export function indexById(records) {
  return records.reduce(function (byId, record) {
    byId[record.id] = record;
    return byId;
  }, {});
}
