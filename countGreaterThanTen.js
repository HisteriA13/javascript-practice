// count how many numbers are greater than 10

const numbers = [12, 3, 7, 18, 4, 21];

let counter = 0;

for (const num of numbers) {
  if (num > 10) {
    counter++;
  }
}

// const newArray = numbers.filter((num) => num > 10);

console.log(counter); // 3
