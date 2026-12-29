const a = { item: "Taxi", amount: 800 };
const b = a;
const c = { ...a };

b.amount = 900;
c.amount = 1000;

console.log(a.amount, b.amount, c.amount); // 900 900 1000

const group = ["Sita"];
const same = group;
same.push("Hari");

console.log(group.length); // 2
