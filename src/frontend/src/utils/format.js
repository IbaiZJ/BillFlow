const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });
const moneyFormat = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

export const formatDate = (date) => dateFormat.format(new Date(date));

export const formatMoney = (amount) => moneyFormat.format(amount);

export const fullName = ({ name, surname }) => `${name} ${surname}`;

// "Sleek Plastic Computer" becomes "SP"
export const initials = (text) =>
  text
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
