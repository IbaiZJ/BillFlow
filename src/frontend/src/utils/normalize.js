// Lower case and without accents, so "duro" also finds "Đuro"
export function normalize(text) {
  return text
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}
