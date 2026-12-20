// find the index of the smallest number

const numbers = [11, 4, 7, 14, 3, 10, 5];

let smallest = null;
let smallestIndex = null;

for (let i = 0; i < numbers.length; i++) {
  if (smallest === null || numbers[i] < smallest) {
    smallest = numbers[i];
    smallestIndex = i;
  }
}

console.log(smallestIndex); // 4
