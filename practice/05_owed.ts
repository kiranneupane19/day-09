const owed = { Sita: 1200, Ram: 2100 };
const payer = "Ram";
owed[payer] -= 500;

for (const friend of Object.keys(owed) as (keyof typeof owed)[]) {
  console.log(`${friend}: Rs ${owed[friend]}`);
}
