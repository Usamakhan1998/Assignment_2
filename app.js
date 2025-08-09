/ 1. Unique Words Counter      

// const string = "JavaScript is great and JavaScript is powerful";

// function countUniqueWords(str) {
//   const words = str.split(' '); // split by space and convert to lowercase
//   console.log(words) // Print the array of sting
//   const wordCount = {};

//   for (const key of words) {
//     if (wordCount[key]) {
//       wordCount[key]++;
//     } else {
//       wordCount[key] = 1;
//     }
//   }

//   return wordCount;
// }

// console.log(countUniqueWords(string));


// 2. Group Students by Class

// const students = [
//   { name: "Ali", class: "10th" },
//   { name: "Sara", class: "9th" },
//   { name: "Ahmed", class: "10th" },
//   { name: "Zara", class: "9th" }
// ];


// function groupBy(students){
//   const group = {};

//   for(const student of students){
//       const className = student.class;
//     if(!group[className]){
//       group[className] = [];
//      }
//       group[className].push(student);
//     }
//   return group
// }

// console.log(groupBy(students))


// 3. Filter Products by Price Range

// const products = [
//   { name: "Laptop", price: 800 },
//   { name: "Mouse", price: 20 },
//   { name: "Phone", price: 500 },
// ];

// function filterByPriceRange(min, max) {
//   return products.filter(product => product.price >= min && product.price <= max);
// }

// console.log(filterByPriceRange(25,900))


// 4. Check Palindrome Using Function

// const string = 'madam';

// function palindromeChecker(string){
//   let reverseWord = '';
//   for( let i = string.length-1 ; i >= 0 ; i--){
//     reverseWord = reverseWord + string[i];
//   }
//   console.log(reverseWord);
// }

// palindromeChecker(string)


// 5. Flatten Array

// const nestedArray = [1, [2, [3, 4]], 5];
// const flatArray = nestedArray.flat(Infinity);
// console.log(flatArray);


// 6. Total Salary Calculation (Using Reduce)

// const employees = [
//   { name: "Ali", salary: 1000 },
//   { name: "Zara", salary: 1500 },
//   { name: "Ahmed", salary: 1200 },
// ];

// const totalSalary = employees.reduce((sum, employee) => {
//   return sum + employee.salary;
// }, 0);

// console.log(totalSalary); // 


// 10. Sum of All Even Numbers in Nested Array

// const data = [1, 2, [4, 5, [6, 8]], 10];

// // Step 1: Flatten the array
// const flatArray = data.flat(Infinity);

// // Step 2: Filter even numbers and sum them
// const sumOfEven = flatArray
//   .filter(num => num % 2 === 0)
//   .reduce((acc, curr) => acc + curr, 0);

// console.log(sumOfEven); //


// 11. Rest Operator in Function

// function getAverage(...nums) {
//   const total = nums.reduce((sum, n) => sum + n, 0);
//   return total / nums.length;
// }

// console.log(getAverage(10, 20, 30));


// 12. Frequency Count with Spread

// const arr = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// const frequency = [...arr].reduce((acc, fruit) => {
//   acc[fruit] = (acc[fruit] || 0) + 1;
//   return acc;
// }, {});

// console.log(frequency);
// Output: { apple: 3, banana: 2, orange: 1 }


// 13. Toggle Status

// const tasks = [
//   { id: 1, name: "Code", done: false },
//   { id: 2, name: "Eat", done: true },
// ];

// function toggleDone(id) {
//   return tasks.map(task =>
//     task.id === id ? { ...task, done: !task.done } : task
//   );
// }

// console.log(toggleDone(2));


// 14. Sort by Name Length

// const names = ["Ali", "Zara", "Ahmed", "Usman"];

// names.sort((a, b) => a.length - b.length);

// console.log(names); 








// function groupByClass(students) {
//   const grouped = {};

//   for (const student of students) {
//     const className = student.class;

//     if (!grouped[className]) {
//       grouped[className] = []; // agar wo class pehli dafa mil rahi ho to empty array banao
//     }

//     grouped[className].push(student); // us class ke array mein student daal do
//   }

//   return grouped;
// }

// console.log(groupByClass(students));