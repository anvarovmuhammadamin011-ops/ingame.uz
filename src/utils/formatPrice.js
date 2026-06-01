export function formatPrice(price) {
  return `${new Intl.NumberFormat('uz-UZ').format(price)} so'm`;
}
