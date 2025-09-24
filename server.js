console.log("Hello NIE")

//declare variables
let i = 10
console.log(i)

//example of if else
function check_even(a) {
    if (a % 2 == 0) {
        console.log("The number is even")
    } else {
        console.log("The number is odd")
    }
}
check_even(i)

//factorial
let n = 4;
function fact(n) {
    if (n <= 1) {
        return 1;
    } else {
        return n * fact(n - 1);
    }
}
console.log("Factorial of " + n + " is " + fact(n));

//loops
let sum = 0;
for (let j = 1; j <= n; j++) {
    sum += j;
}
console.log("Sum of first " + n + " natural numbers is " + sum);

//addition of two numbers
function add(a, b) {
    return a + b;
}
let num1 = 5;
let num2 = 7;
console.log("Addition of " + num1 + " and " + num2 + " is " + add(num1, num2));

//addition of two number without function
let a = 15;
let b = 25;
let addition = a + b;
console.log("Addition of " + a + " and " + b + " is " + addition);

//switch case for addition, subtraction, multiplication, division
let operation = 'add';
switch (operation) {
    case 'add':
        console.log("Addition: " + (a + b));
        break;
    case 'subtract':
        console.log("Subtraction: " + (a - b));
        break;
    case 'multiply':
        console.log("Multiplication: " + (a * b));
        break;
    case 'divide':
        console.log("Division: " + (a / b));
        break;
    default:
        console.log("Invalid operation");
        break;
}

//arrays and loops
let fruits = ['apple', 'banana', 'cherry'];
for (let fruit of fruits) {
    console.log("Fruit :",fruit);
}

//object key value pairs
let person = {
    name: 'Rishabh',
    age: 20,
    isStudent: true
};
console.log("Person Name: " + person.name);
console.log("Person Age: " + person.age);
console.log("Is Student: " + person.isStudent);

//user input for addition basics
const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});
readline.question('Enter first number: ', num1 => {
    readline.question('Enter second number: ', num2 => {
        let sum = parseInt(num1) + parseInt(num2);
        console.log(`The sum of ${num1} and ${num2} is ${sum}`);
        readline.close();
    });
});

//http server
const http = require('http');
const server = http.createServer((req, res) => {
    res.end('Hello from NIE server!');
});
server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
