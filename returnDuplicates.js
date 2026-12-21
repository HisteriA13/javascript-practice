// return the array containing only the values
// that appear more than once

const numbers = [4, 7, 2, 7, 9, 4, 1];

const count = {};

for (const num of numbers) {
  if (count[num]) {
    count[num]++;
  } else {
    count[num] = 1;
  }
}

const duplicates = [];

for (const [key, value] of Object.entries(count)) {
  if (value > 1) {
    duplicates.push(Number(key));
  }
}

console.log(duplicates); // [ 4, 7 ]
