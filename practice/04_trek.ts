const trek = {
  place: "Poon Hill",
  days: 3,
  walkers: ["Sita", "Gita"],
};
console.log(trek.place);
console.log(trek.walkers[2].toUpperCase());

// line 7 broke because trel.walkers[2] doesn't exit. And toUpperCase() doesn't work on undefined elements.
