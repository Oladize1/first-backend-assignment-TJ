// 1. Declare a variable using let and assign your name to it.

let name = "Marcus Pamilerin Oladunjoye"

// 2. Write JavaScript code to add two numbers and log the result.

let a = 2
let b = 2
let add = a + b
console.log(add);

// 3. Create an object called student with properties: name, age, and department

const student = {
    name: "Marcus Pamilerin Oladunjoye",
    age: 23,
    department: "Physics"
}

// 4. Write a JavaScript function called greet() that prints "Hello World".

function greet() {
    console.log("Hello World")
}
greet()

// 5. Write a program that checks if a number is even or odd.

function oddOREven(num) {
    const even = num % 2
    if (even === 0) {
        console.log("even");
    } else {
        console.log("odd");
    }
}
oddOREven(3)
oddOREven(2)

// 6. Create an array of 5 colors and print the first color.
let colors = ["green", "blue", "cyan", "red", "brown"]
console.log(colors[0]);

// 7. Write a function that returns the square of a number passed into it.
function square(num) {
   let  squareNumber = Math.pow(num, 2)
   console.log(squareNumber);
   return squareNumber
}
square(4)

// 10. Write a small code snippet that converts a string to a number:

let value = "42";
let convert = Number(value)
console.log(convert);
