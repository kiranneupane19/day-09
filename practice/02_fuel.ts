const fills = [1200, 800, 0, 1500];
const real = fills.filter((amount) => amount > 0);
const each = real.map((amount) => amount / 4);
const total = fills.reduce((sum, amount) => sum + amount, 0);
console.log(real); // [ 1200, 800, 1500 ]
console.log(each); // [ 300, 200, 375 ]
console.log(fills.length, real.length, total); // 4 3 3500
console.log(fills.find((amount) => amount < 1000)); // 800
