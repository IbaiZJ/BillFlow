// JSON Server treats _like as a regular expression, so symbols like "(" would fail
export const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
