const snacks = ["chips", "nuts", "juice"];
snacks.push("biscuits");
snacks[1] = "noodles";
console.log(snacks.length); // 4 -> it give how many items are there in an array. Give the numbers of items in an array.
console.log(snacks[1]); // noodles -> line 3 replace "nuts" with "noodles"
console.log(snacks[snacks.length - 1]); // biscuits ->  the length of an array is 4 and 4 - 1 is 3. So, biscuits is at 3rd index.
console.log(snacks[4]); // undefined -> snacks[4] returns undefined because index 4 doesn't exist
