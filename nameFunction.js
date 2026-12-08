
// 1. Write a function called greet(name)
function greet(name) {
    return "Hello, " + name + "! Welcome.";
}

// 2. Write a function called isEven(n)
function isEven(n) {
    return n % 2 === 0;
}

// 3. Write a function called calculateTotal(price, quantity)
function calculateTotal(price, quantity) {
    return price * quantity;
}

// 4. Write isEven as an arrow function
const isEvenArrow = (n) => {
    return n % 2 === 0;
};

// 5. Use a loop to call greet with three different names
const names = ["John", "Mary", "David"];

for (let i = 0; i < names.length; i++) {
    console.log(greet(names[i]));
}
// 6. Test every function using console.log
console.log("Greeting:", greet("Sarah"));

console.log("Is 8 even?", isEven(8));
console.log("Is 7 even?", isEven(7));

console.log("Total:", calculateTotal(500, 3));

console.log("Is 10 even using arrow function?", isEvenArrow(10));
console.log("Is 9 even using arrow function?", isEvenArrow(9));
