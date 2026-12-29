const location = { country: "Nepal", city: "Kathmandu" };

const copy = { ...location }; // it only copy the location object not take it reference.
location.city = "Nepalgunj"; // change location city value to "Nepalgunj"
copy.city = "Pokhara"; // change copy city value to "Pokhara"
console.log(location);
console.log(copy);

// { ...location } uses the spread operator to create a new object with the same properties and values as the original object, instead of assigning the original object reference.
