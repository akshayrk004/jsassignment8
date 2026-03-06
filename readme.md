## 1. Using map()

const numbers = [2, 4, 6, 8];
Create a new array where each number is squared.
Expected Output:
[4, 16, 36, 64]

```
let numbers = [2, 4, 6, 8];
let squared = numbers.map(function(num) {
return num * num;
});
console.log(squared);
```

## 2. Using filter()

const words = ["apple", "banana", "kiwi", "mango", "grape"];
Return words that have more than 5 letters.

```
let words = ["apple", "banana", "kiwi", "mango", "grape"];
let result = words.filter(function(word) {
return word.length > 5;
});
console.log(result);
```

## 3. Using reduce()

const numbers = [5, 10, 15];
Find the product (multiplication) of all numbers.
Expected Output:
750

```
let numbers = [5, 10, 15];
let product = numbers.reduce(function(total, num) {
  return total * num;
}, 1);
console.log(product);
```

## 4. Using find()

const employees = [
{ id: 101, name: "Alice", salary: 4000 },
{ id: 102, name: "Bob", salary: 6000 },
{ id: 103, name: "Charlie", salary: 5000 }
];
Find the employee whose salary is 6000.

```
let employees = [
  { id: 101, name: "Alice", salary: 4000 },
  { id: 102, name: "Bob", salary: 6000 },
  { id: 103, name: "Charlie", salary: 5000 }
];
let employee = employees.find(function(emp) {
  return emp.salary === 6000;
});
console.log(employee);
```

## 5. Using some()

const temperatures = [22, 25, 19, 30, 28];
Check if any temperature is above 29.

```
let temperatures = [22, 25, 19, 30, 28];
let check = temperatures.some(function(temp) {
  return temp > 29;
});
console.log(check);
```

## 6. Using every()

const ages = [18, 21, 25, 30];
Check if all people are adults (age >= 18).

```
let ages = [18, 21, 25, 30];
let adults = ages.every(function(age) {
  return age >= 18;
});
console.log(adults);
```

## 7. Using sort()

const names = ["Shon", "Alice", "Bob", "David"];
Sort the names alphabetically.

```
let names = ["Shon", "Alice", "Bob", "David"];
names.sort();
console.log(names);
```

## 8. Using includes()

const roles = ["admin", "editor", "user"];
Check if "moderator" exists in the array.

```
let roles = ["admin", "editor", "user"];
let exists = roles.includes("moderator");
console.log(exists);
```

## 9. Filter + Map

const students = [
{ name: "John", marks: 80 },
{ name: "Jane", marks: 45 },
{ name: "Jack", marks: 90 },
{ name: "Jill", marks: 35 }
];
Get names of students who scored more than 50.
Expected Output:
["John", "Jack"]

```
let students = [
  { name: "John", marks: 80 },
  { name: "Jane", marks: 45 },
  { name: "Jack", marks: 90 },
  { name: "Jill", marks: 35 }
];
let passedStudents = students
  .filter(function(student) {
    return student.marks > 50;
  })
  .map(function(student) {
    return student.name;
  });
console.log(passedStudents);
```

## 10. Reduce (Real-World Example)

const cart = [
{ item: "Shirt", price: 500, quantity: 2 },
{ item: "Shoes", price: 2000, quantity: 1 },
{ item: "Hat", price: 300, quantity: 3 }
];
Calculate the total cost of the cart.

```
let cart = [
  { item: "Shirt", price: 500, quantity: 2 },
  { item: "Shoes", price: 2000, quantity: 1 },
  { item: "Hat", price: 300, quantity: 3 },
];
let totalCost = 0;
let i = 0;
let arr = [0];
while (i < cart.length) {
  let itemPrice = cart[i].price * cart[i].quantity;
  arr[i + 1] = itemPrice;
  i++;
}
let totalPrice = arr.reduce((accumulator, amount) => {
  return accumulator + amount;
});
console.log(totalPrice);
```

## 11. Find + Condition

const users = [
{ username: "john123", active: false },
{ username: "jane456", active: true },
{ username: "jack789", active: false }
];
Find the first active user.

```
let users = [
  { username: "john123", active: false },
  { username: "jane456", active: true },
  { username: "jack789", active: false }
];
let activeUser = users.find(function(user) {
  return user.active === true;
});
console.log(activeUser);
```

## 12. Challenge Problem (Advanced Thinking)

const numbers = [1, 2, 3, 4, 5, 6];Return a new array containing only even numbers multiplied by 3. Expected Output:[6, 12, 18]

```
let numbers = [1, 2, 3, 4, 5, 6];
let result = numbers
  .filter(function(num) {
    return num % 2 === 0;
  })
  .map(function(num) {
    return num * 3;
  });
console.log(result);
```
