export const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);

export const calcItemPrice = (
  price: number,
  qty: number,
  discountPercent = 0,
) => {
  const subtotal = price * qty;
  const discount = subtotal * (discountPercent / 100);
  return subtotal - discount;
};
