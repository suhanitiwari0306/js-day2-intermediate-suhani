// Variables Section //
const myName = "Suhani Tiwari";

const fruits = ["apples", "bananas", "blueberries", "strawberries", "pineapples"];

const car = [
  { make: "BMW", model: "X5", color: "Black" },
  { make: "Audi", model: "A6", color: "Ruby" },
  { make: "Mercedes", model: "C-Class", color: "Burgundy" },
];

const today = new Date();
const loggedIn = true;

// PART 1 - Variables and Data Types demo //
var a = "Test1";
let b = "Test2";

function testVar() {
  var a = 30;
  if (true) {
    var a = 50;
    console.log(a);
  }
  console.log(a);
}

function testLet() {
  let a = 30;
  if (true) {
    let a = 50;
    console.log(a);
  }
  console.log(a);
}

console.log(a);
console.log(b);
console.log("Example using var");
testVar();
console.log("Example using LET");
testLet();

// Visible paragraph for graders
const part1Para = document.getElementById("part1-paragraph");
if (part1Para) {
  part1Para.textContent =
    "var is function scoped and can be redeclared, which can cause unexpected behavior when variables are overwritten across blocks. let is block scoped, meaning it only exists within the block it is defined in, which prevents accidental redeclaration. Although both are hoisted, let cannot be accessed before initialization, making it safer and preferred in modern JavaScript.";
}

// PART 2 - Template Literals //
const result2Element = document.getElementById("result2");

// use BMW for Part 2 output
const bmw = car.find(c => c.make === "BMW");

result2Element.innerHTML =
  `Hello my name is ${myName} and I drive a ${bmw.color} ${bmw.make} ${bmw.model}.`;

// Footer
const footerElement = document.getElementById("footer");
footerElement.innerHTML = `&copy; ${myName} ${today.getFullYear()}`;

// PART 3 - Ternary Operator //
const result3Element = document.getElementById("result3");
result3Element.innerHTML = loggedIn ? "Welcome back!" : "Please log in";

//PART 4 - Arrow Functions //
function Greetings(name = myName) {
  return `Hello ${name}`;
}

// Arrow function version
const GreetingsArrow = (name = myName) => `Hello ${name}`;

// Required console output
console.log(GreetingsArrow());

// PART 5 - Array Methods //
function printFruit() {
  let resultElement = document.getElementById("result5");
  resultElement.textContent = "";

  fruits
    .filter(fruit => fruit.startsWith("b"))
    .map(fruit => {
      let p = document.createElement("p");
      p.textContent = fruit;
      resultElement.appendChild(p);
    });
}

function clearText() {
  document.getElementById("result5").textContent = "";
}

// PART 6 - Destructuring //
myCar(car[0]);

function myCar({ make, model, color }) {
  const message = `I drive a ${color} ${make} ${model}`;
  document.getElementById("result6").textContent = message;
}

// PART 7 - Spread Operator //
const baseProduct = {
  id: "PROD-001",
  name: "Wireless Headphones",
  price: 199.99,
  warranty: "1 year",
};

const holidayPromo = {
  price: 149.99,
  promoText: "Holiday Special!",
  bundle: "Free carrying case",
};

const currentProduct = {
  ...baseProduct,
  ...holidayPromo,
  lastUpdated: "2023-12-31",
};

console.log(currentProduct);

document.getElementById("result7").textContent =
  `The ${currentProduct.name} are on sale for ${currentProduct.price} as of ${currentProduct.lastUpdated}.`;

// PART 8 - Try / Catch //
function InputValidation() {
  const message = document.getElementById("part8-p");
  message.innerHTML = "";

  let x = document.getElementById("part8-input").value;

  try {
    if (x === "") throw "Input is EMPTY";
    if (isNaN(x)) throw "Input is NOT A NUMBER";

    x = Number(x);

    if (x > 15) throw "Input is TOO HIGH";
    if (x < 10) throw "Input is TOO LOW";

    message.innerHTML = "Success";
  } catch (err) {
    message.innerHTML = err;
  }
}