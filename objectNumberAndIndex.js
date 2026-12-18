// return an object containing the first number that reaches a count of 4 and the index where that happens

const numbers = [3, 8, 3, 5, 8, 3, 8, 8];

let counter = {};
let numAndIdx = {};

for (let i = 0; i < numbers.length; i++) {
  let num = numbers[i];
  if (counter[num]) {
    counter[num]++;
    if (counter[num] === 4) {
      numAndIdx = {
        number: num,
        index: i,
      };
    }
  } else {
    counter[num] = 1;
  }
}

console.log(numAndIdx); // {number: 8, index: 7}
