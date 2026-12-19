export function formatPrice(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Ask for price'
  return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP', maximumFractionDigits: 0 }).format(value)
}
