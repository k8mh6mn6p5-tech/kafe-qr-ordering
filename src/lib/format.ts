export function formatRupiah(n: number): string {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

export function calcTotals(subtotal: number) {
  const service = Math.round(subtotal * 0.05);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + service + tax;
  return { subtotal, service, tax, total };
}
