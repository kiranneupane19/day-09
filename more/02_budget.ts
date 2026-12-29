const budget = { trip: "Pokhara", limit: 15000 };
console.log(budget.trip); // it return the trip value inside buget object.
// console.log(budget.limt - 13900); // JS doesn't find limt inside limit and return undefined. So, it tried to subtract 13900 from undefined. Then, return NAN
console.log(budget.limit - 13900)

// error TS2688: Cannot find type definition file for 'node'.
