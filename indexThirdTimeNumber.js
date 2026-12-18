// return the index of the first number that is encounterd for the third time

const numbers = [4, 7, 4, 9, 2, 7, 4];

let counter = {};
let index;

for (let i = 0; i < numbers.length; i++) {
  let num = numbers[i];

  if (counter[num]) {
    counter[num]++;
    if (counter[num] === 3) {
      index = i;
    }
  } else {
    counter[num] = 1;
  }
}

console.log(index); // 6
