"use strict";

//Part1 A

//1
// function convert(add) {

//     let StringNum="123";
//     let ConvToNum= Number(StringNum)+add;
//     console.log(ConvToNum);
// }
// convert(7)

//2
// function falsy(falsy) {

//     if(!falsy){
//     console.log("Invalid");
// }
// }
// falsy(0)

//3
// function oddNum(params) {

//     for (let i = 0; i <= 10; i++) {

//     if (i%2==0) {
//         continue
//     }
//     console.log(i);
    
// }

// }
// oddNum()

//4
// let arr=[1, 2, 3, 4, 5];

// function evenNum(x) {
//     for (let i = 0; i < x.length; i++) {

//     const num = x[i];

//     if(i%2!==0){
//         console.log(num);
//         continue 
//     }
     
// }
// }

// evenNum(arr)


//5
// let arr1= [1, 2, 3];
// let arr2=[4, 5, 6];

// function mergeArr(x1,x2) {
//     let merge=[...x1,...x2]
//     console.log(merge);
// }
// mergeArr(arr1,arr2)


//6

// function switchFun(daynum) {

// let day;

// switch (daynum) {
//   case 1:
//     day = "Sunday";
//     break;
//   case 2:
//     day = "Monday";
//     break;
//   case 3:
//     day = "Tuesday";
//     break;
//   case 4:
//     day = "Wednesday";
//     break;
//   case 5:
//     day = "Thursday";
//     break;
//   case 6:
//     day = "Friday";
//     break;
//   case 7:
//     day = "Saturday";
//     break;
//   default:
//     day = "Invalid day";
// }

// console.log(day);
// }
// switchFun(2)


//7

// let input = ["a", "ab", "abc"];

// function length(params) {
//     let result = input.map(ele => ele.length);
//     console.log(result);
// }
// length(input)

//8
// function Divisible(num) {
//     if (num % 3 === 0 && num % 5 === 0) {
//         console.log("Divisible by both");
//     } else {
//         console.log("Not divisible by both");
//     }
    
// }
// Divisible(15)

//9
// function square(num) {
//     let square = (num) => num * num;
//     console.log(square(num));
// }
// square(5)


//10
// function format() {
//     let person = { name: 'John', age: 25 };
//     console.log(`${person.name} is ${person.age} years old`);
// }
// format()

//11
// function sumMultipleNumbers(...arr) {
//   return arr.reduce((acc, current) => acc + current);
// }
//  console.log(sumMultipleNumbers(1, 2, 3, 4, 5));

//12
//  function createMessage() {
//     console.log("Success");
//   }
//    async function displayMessage() {
//      await new Promise((resolve) => {
//        setTimeout(resolve, 3000);
//     });
//     createMessage();
// }
//   displayMessage();

//13
// let arr=[1,3,7,2,4]
// function Largest(x) {

// console.log(Math.max(...x));

// }
// Largest(arr)

//14
// function getKeys() {
//     let person = { name: "John", age: 30 }
//      console.log(Object.keys(person));
// }
  
// getKeys()


//15
// const input = "The quick brown fox";
// function stringToArr(input = "") {
//    return input.split(" ");
// }
// console.log(stringToArr(input));

// ****************************************************************************************

//part2 B

//1

// forEach: Only works on arrays, It is callback function
//     Doesn't accept break, continue and return

// const numbers = [1, 2, 3];
// numbers.forEach(num => {
// console.log(num);
// });

// for...of:
//     Works with: arrays, strings.
//     Accept break, continue, and return.

// const numbers = [1, 2, 3];
// for (const num of numbers) {
// console.log(num);
// }


//2

// Hoisting: is moving declarations to the top of their scope (before code execution), give it undefined value .

// console.log(name);
// var name='Mohamed';

// TDZ: The time between hoisting of let/const and their actual initialization (see the variable but cant access it),
// give error ( Cannot access 'name' before initialization).

// console.log(name);
// const name = "Mohamed";


//3

// ==:use to compare by only value, (make type correction)
// ===:use to compare by value and type, (doesn't make type correction)


//4

// try-catch: is used to handle runtime errors , It lets you try to run a block of code and if an error occurs, you can catch and handle it without crashing the program.

// handle errors in async operations that occur due to : Network issues (fetch data), Database errors, Invalid API responses
 

//5

// Type Conversion : transform the value from one data type to another by the developer ,using built in functions 
// Ex:  Number(), String(),  Boolean().

// Type Coercion : transform the value from one data type to another automatically by JavaScript during operations.
// Ex:  arithmetic operators, ==, logical contexts.
 