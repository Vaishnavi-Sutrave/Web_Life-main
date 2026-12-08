const cart = [
    { id: 1, name: "Laptop", price: 50000, quantity: 1 },
    { id: 2, name: "Mouse", price: 500, quantity: 2 },
    { id: 3, name: "Keyboard", price: 1500, quantity: 1 }
];

//2. Find products whose price is greater than 1000
let result = cart.filter(product => product.price > 1000);

console.log(result);

//3.Create a new array containing only product names
let names = cart.map(product => product.name);

console.log(names);

//4. Find the product with ID 2
let product = cart.find(p => p.id === 2);

console.log(product);


///////---------------------------

const students = [
    { name: "Adit", marks: 85 },
    { name: "Rahul", marks: 35 },
    { name: "Sneha", marks: 92 },
    { name: "Priya", marks: 78 },
    { name: "Kiran", marks: 65 }
];

//1. Filter students who passed (marks greater than or equal to 35)
let passed = students.filter(student => student.marks >= 35);

console.log(passed);

//2

//3. Calculate the average marks

let total = students.reduce((sum, student) => {
    return sum + student.marks;
}, 0);

let average = total / students.length;

console.log("Average Marks:", average);

//4. Create a new array containing only student names
// let names = students.map(student => student.name);

// console.log(names);


