// find the index of first even number

const numbers = [7, 5, 12, 9, 4];

let firstEvenIndex = null;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    firstEvenIndex = i;
    break;
  }
}

// let firstEvenIndex = 0;

// for (const num of numbers) {
//   if (num % 2 === 0) {
//     break;
//   }
//   firstEvenIndex++;
// }

// let firstEvenIndex = null;

// for (const num of numbers) {
//   if (num % 2 === 0) {
//     firstEvenIndex = numbers.indexOf(num);
//     break;
//   }
// }

console.log(firstEvenIndex); // 2
