// console to display hello woirld
console.log("Hello, World!");

// to display hello world on the webpage
document.getElementById("output").innerHTML = "<h2>Hello, World!<h2>";

let studentName = "Oluwole";         // String variable
const age = 36;                    // Number variable (const)
let isStudent = true;             // Boolean variable
let emptyValue = null;            // Null value
let notAssigned;                  // Undefined value


// Console Output
console.log("My Name:", studentName);
console.log("My Age:", age);
console.log("Is Student:", isStudent);
console.log("Empty Value:", emptyValue);
console.log("Not Assigned:", notAssigned);

console.log("Type of studentName:", typeof studentName);
console.log("Type of age:", typeof age);
console.log("Type of isStudent:", typeof isStudent);
console.log("Type of emptyValue:", typeof emptyValue);
console.log("Type of notAssigned:", typeof notAssigned);

// reaassigning the variable
studentName = "Mayor"; // changing the value studentName
console.log("Updated Student Name:", studentName);

try {
  age = 21; // reassigning a constant age value
} catch (error) {
  console.error("a constant value cannot be reassigned 'age':", error.message);
}