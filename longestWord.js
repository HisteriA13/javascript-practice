// find the longest word in the array

const words = ["cat", "elephant", "dog", "giraffe"];

let longest = null;

for (const word of words) {
  if (longest === null || word.length > longest.length) {
    longest = word;
  }
}

console.log(longest); // elephant
