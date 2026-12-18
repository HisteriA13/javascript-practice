// loops

// for

for (let i = 0; i < 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4
}

for (let i = 0; i <= 5; i++) {
  console.log(i); // 0, 1, 2, 3, 4, 5
}

for (let i = 5; i > 0; i--) {
  console.log(i); // 5, 4, 3, 2, 1
}

for (let i = 5; i >= 0; i--) {
  console.log(i); // 5, 4, 3, 2, 1, 0
}

// while

let i = 0;

while (i < 5) {
  console.log(i); // 0, 1, 2, 3, 4
  i++;
}

let j = 5;

while (j >= 0) {
  console.log(j); // 5, 4, 3, 2, 1, 0
  j--;
}

// do...while

let k = 0;

do {
  console.log(k); // 0, 1, 2, 3, 4
  k++;
} while (k < 5);

let q = 5;

do {
  console.log(q); // 5, 4, 3, 2, 1, 0
  q--;
} while (q >= 0);

// break

for (let i = 0; i <= 5; i++) {
  if (i === 3) {
    break;
  }
  console.log(i); // 0, 1, 2
}

// continue

for (let i = 0; i <= 5; i++) {
  if (i === 3) {
    continue;
  }
  console.log(i); // 0, 1, 2, 4, 5
}

// for...of (strings and arrays)

const numbers = [1, 2, 3, 4, 5];

for (const num of numbers) {
  console.log(num); // 1, 2, 3, 4, 5
}

// for...in (objects)

const obj = {
  one: 1,
  two: 2,
  three: 3,
};

for (const key in obj) {
  console.log(key); // one, two, three
}
