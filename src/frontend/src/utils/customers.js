import { normalize } from "./normalize";

// Customers only carry a cityId, so the city name is added to each one.
export function addCityNames(customers, cities) {
  var namesById = cities.reduce(function (names, city) {
    names[city.id] = city.name;
    return names;
  }, {});

  return customers.map(function (customer) {
    return Object.assign({}, customer, {
      city: namesById[customer.cityId] || "",
    });
  });
}

// Keeps the customers that contain the text in any of the displayed properties
export function filterCustomers(customers, search) {
  var text = normalize(search.trim());

  return customers.filter(function (customer) {
    var values = [customer.name, customer.surname, customer.email, customer.telephone, customer.city];
    return normalize(values.join(" ")).includes(text);
  });
}
