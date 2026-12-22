import { indexById } from "./indexById";
import { normalize } from "./normalize";

// Bills and items only carry ids, so the records they point 
// to are added to each one (undefined when there is none).
export function addBillRelations(bills, customers, sellers, creditCards) {
  var customersById = indexById(customers);
  var sellersById = indexById(sellers);
  var creditCardsById = indexById(creditCards);

  return bills.map(function (bill) {
    return Object.assign({}, bill, {
      customer: customersById[bill.customerId],
      seller: sellersById[bill.sellerId],
      creditCard: creditCardsById[bill.creditCardId],
    });
  });
}

export function addItemRelations(items, products, bills) {
  var productsById = indexById(products);
  var billsById = indexById(bills);

  return items.map(function (item) {
    return Object.assign({}, item, {
      product: productsById[item.productId],
      bill: billsById[item.billId],
    });
  });
}

// Keeps the items whose product name or bill number contains the text
export function filterItems(items, search) {
  var text = normalize(search.trim());

  return items.filter(function (item) {
    var productName = item.product ? item.product.name : "";
    var billNumber = item.bill ? item.bill.billNumber : "";
    return normalize(productName + " " + billNumber).includes(text);
  });
}
