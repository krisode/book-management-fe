/**
 * Formats a number into Vietnamese Dong currency string.
 * Example: 50000 -> "50.000 ₫"
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount || 0);
};