const lodges = [
  { name: "Lake view", beds: 2 },
  { name: "Garden", beds: 3 },
];
const [first, second] = lodges; // it create two variables and assign the value of lodges according to index of it.
console.log(first.name, second.beds); // now first have the values of lodge[0], so it return it's value.
const { name } = second; // It extracts the name property from second and stores it in a new variable called name.
console.log(name);
console.log(lodges.length, lodges[1].name); // it return number of element in lodges array. And exectue lodge[1].name
