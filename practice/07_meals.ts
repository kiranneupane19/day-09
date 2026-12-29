const meals = [
  { item: "Noodles", amount: 600, paidBy: "Sita" },
  { item: "Rice and curry", amount: 900, paidBy: "Hari" },
  { item: "Juice", amount: 150, paidBy: "Gita" },
];

const filteredMeals = meals.filter((meal) => meal.amount >= 500);
console.log(filteredMeals);

const allItems = filteredMeals.map((meal) => meal.item);
console.log(allItems);

let total = 0;
for (const { amount } of meals) {
  total += amount;
}

console.log("Total amount:", total);
