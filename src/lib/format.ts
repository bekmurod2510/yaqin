/** 150000 -> "150 000 so‘m" */
export function formatPrice(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}
