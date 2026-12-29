const rides = [
  { place: "Lake", price: 1500 },
  { place: "Hill", price: 700 },
  { place: "Cave", price: 900 },
];
const sorted = [...rides].sort((a, b) => a.price - b.price);
console.log(sorted); // it short the rides array in ascending order or a - z.
console.log(sorted[0].place); // Hill ->  display the first element of sorted array.
console.log(rides[0].place); // Lake -> display the first element of rides array which is non sorted array or original array.
console.log(sorted.map((ride) => ride.place)); // [ 'Hill', 'Cave', 'Lake' ] -> display the value of place in all objects.

// New sorted array from enpensive to cheapest.

const cheapestArray = [...rides].sort((a, b) => b.price - a.price);
console.log(cheapestArray);
