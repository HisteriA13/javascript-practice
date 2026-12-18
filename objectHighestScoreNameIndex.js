// return an object containing the name and index of the person with the highest score

const persons = [
  {
    id: 1,
    name: "Allie",
    score: 100,
  },
  {
    id: 2,
    name: "Dominique",
    score: 39,
  },
  {
    id: 3,
    name: "Sarah",
    score: 75,
  },
  {
    id: 4,
    name: "Peter",
    score: 84,
  },
];

let score = null;
let obj = {};

for (let i = 0; i < persons.length; i++) {
  if (score === null || persons[i].score > score) {
    score = persons[i].score;
    obj = {
      name: persons[i].name,
      index: i,
    };
  }
}

console.log(obj); // {name: "Allie", index: 0}
