function withVat(itemName: string, price: number, vatRate: number = 13) {
  if (price < 0) {
    throw new Error("Invalid price.");
  }

  const totalAmount = (price * vatRate) / 100 + price;
  return `Item: ${itemName} Totalprice: ${totalAmount}`;
}

console.log(withVat("tea", 500));
console.log(withVat("rice", 800, 0));
