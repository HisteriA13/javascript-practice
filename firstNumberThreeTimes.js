// find the first number that appears 3 times

const numbers = [4, 7, 4, 9, 7, 4, 2];

let count = {};
let first = null;

for (const num of numbers) {
  if (count[num]) {
    count[num]++;
    if (count[num] === 3) {
      first = num;
    }
  } else {
    count[num] = 1;
  }
}

console.log(first); // 4
