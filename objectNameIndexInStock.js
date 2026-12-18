// return an object containing the name and index of the cheapest product that is in stock

const products = [
  { id: 101, name: "Keyboard", price: 89, inStock: true },
  { id: 102, name: "Mouse", price: 45, inStock: false },
  { id: 103, name: "Monitor", price: 199, inStock: true },
  { id: 104, name: "Webcam", price: 79, inStock: true },
];

let cheapest = null;
let result = {};

for (let i = 0; i < products.length; i++) {
  if (products[i].inStock === true) {
    if (cheapest === null || products[i].price < cheapest) {
      cheapest = products[i].price;
      result = {
        name: products[i].name,
        index: i,
      };
    }
  }
}

console.log(result); // { name: 'Webcam', index: 3 }
