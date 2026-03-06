// let numbers = [2, 4, 6, 8];
// let squared = numbers.map(function (num) {
//   return num * num;
// });
// console.log(squared);

// let words = ["apple", "banana", "kiwi", "mango", "grape"];
// let result = words.filter(function (word) {
//   return word.length > 5;
// });
// console.log(result);

// let numbers = [5, 10, 15];
// let product = numbers.reduce(function (total, num) {
//   return total * num;
// }, 1);
// console.log(product);

// let employees = [
//   { id: 101, name: "Alice", salary: 4000 },
//   { id: 102, name: "Bob", salary: 6000 },
//   { id: 103, name: "Charlie", salary: 5000 }
// ];
// let employee = employees.find(function(emp) {
//   return emp.salary === 6000;
// });
// console.log(employee);

// let temperatures = [22, 25, 19, 30, 28];
// let check = temperatures.some(function(temp) {
//   return temp > 29;
// });
// console.log(check);

// let ages = [18, 21, 25, 30];
// let adults = ages.every(function(age) {
//   return age >= 18;
// });
// console.log(adults);

// let names = ["Shon", "Alice", "Bob", "David"];
// names.sort();
// console.log(names);

// let roles = ["admin", "editor", "user"];
// let exists = roles.includes("moderator");
// console.log(exists);

// let students = [
//   { name: "John", marks: 80 },
//   { name: "Jane", marks: 45 },
//   { name: "Jack", marks: 90 },
//   { name: "Jill", marks: 35 }
// ];
// let passedStudents = students
//   .filter(function(student) {
//     return student.marks > 50;
//   })
//   .map(function(student) {
//     return student.name;
//   });
// console.log(passedStudents);

// let cart = [
//   { item: "Shirt", price: 500, quantity: 2 },
//   { item: "Shoes", price: 2000, quantity: 1 },
//   { item: "Hat", price: 300, quantity: 3 },
// ];
// let totalCost = 0;
// let i = 0;
// let arr = [0];
// while (i < cart.length) {
//   let itemPrice = cart[i].price * cart[i].quantity;
//   arr[i + 1] = itemPrice;
//   i++;
// }
// let totalPrice = arr.reduce((accumulator, amount) => {
//   return accumulator + amount;
// });
// console.log(totalPrice);

// let users = [
//   { username: "john123", active: false },
//   { username: "jane456", active: true },
//   { username: "jack789", active: false }
// ];
// let activeUser = users.find(function(user) {
//   return user.active === true;
// });
// console.log(activeUser);

// let numbers = [1, 2, 3, 4, 5, 6];
// let result = numbers
//   .filter(function(num) {
//     return num % 2 === 0;
//   })
//   .map(function(num) {
//     return num * 3;
//   });
// console.log(result);
//!--------------------------------------------------------------------\\!
