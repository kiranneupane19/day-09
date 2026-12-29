function share(amount: number, parts: number) {
  if (amount < 0) {
    throw new Error(`Bad amount: ${amount}`);
  }
  return Math.round(amount / parts);
}

function status(name: string, balance: number) {
  if (balance < 0) {
    return `${name} owes ${rs(-balance)}`;
  } else if (balance > 0) {
    return `${name} gets back ${rs(balance)}`;
  } else {
    return `${name} is settled`;
  }
}

function plan(name: string, owed: number, perWeek = 1000) {
  let left = owed;
  let week = 0;
  while (left > 0) {
    const pay = left < perWeek ? left : perWeek;
    left = left - pay;
    week++;
    console.log(`Week ${week}: ${name} pays ${rs(pay)}`);
  }
}

const rs = (amount: number) => `Rs ${amount}`;

const trip = "Pokhara trip";
const people = 4;

const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;

let total = 0;
total = total + sitaPaid;
total = total + hariPaid;
total = total + gitaPaid;
total = total + ramPaid;

let each = 0;
each = each + share(sitaPaid, people);
each = each + share(hariPaid, people);
each = each + share(gitaPaid, people);
each = each + share(ramPaid, people);

const sitaBalance = sitaPaid - each;
const hariBalance = hariPaid - each;
const gitaBalance = gitaPaid - each;
const ramBalance = ramPaid - each;

console.log(`${trip}: ${people} people, ${rs(total)} in all`);
console.log(`Each share: ${rs(each)}`);

const check = sitaBalance + hariBalance + gitaBalance + ramBalance;
const message = check === 0 ? "Balances add up to 0" : "Balances are wrong";
console.log(message);

console.log(status("Sita", sitaBalance));
console.log(status("Hari", hariBalance));
console.log(status("Gita", gitaBalance));
console.log(status("Ram", ramBalance));

plan("Ram", -ramBalance);
