const student = { name: "Salauddin", age: 20, course: "CST" };

// Object destructuring
const { name: studentName, course } = student;
console.log(studentName, course);

// Array destructuring
const numbers = [10, 20, 30, 40];
const [first, second, ...rest] = numbers;
console.log(first, second, rest);