//todo-questions(1)
let num ='123';
console.log(Number(num)+7);
//todo-questions(2)
let falsyValue = 0;
let result = (falsyValue) ? "Valid": "Invalid";
console.log(result);
//todo-questions(3)
for (let i = 0; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}
//todo-questions(4)
let arrNumber = [1, 2, 3, 4, 5];
let evenNumbers = arrNumber.filter(num => num % 2 === 0);
console.log(evenNumbers);
//todo-questions(5)
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let allArray = [...arr1, ...arr2];
console.log(allArray);
//todo-questions(6)
let dayNumber = 2;
switch (dayNumber) {
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid Day Number");
}
//todo-question(7)
let arrLength = ["a", "ab", "abc"];
let lengthString = arrLength.map(str => str.length);
console.log(lengthString);
//todo-question(8)
let divisibleFun = (a) => {
    if (a % 5 === 0 && a % 3 === 0) {
        return "Divisible by both";
    }else{
        return "Not divisible by both";
    }
};
console.log(divisibleFun(15));
//todo-question(9)
let squareFun = (a) => {
    return a * a;
};
console.log(squareFun(5));
//todo-question(10)
const person = {name: 'John', age: 25}
let formatPerson = ({name, age}) => {
    return `${name} is ${age} years old`;
};
console.log(formatPerson(person));
//todo-question(11)
let sumFunc = (...b) => {
    let sum = 0;
    for (let num of b) {
        sum += num;
    }
    return sum;
};
console.log(sumFunc(1,2,3,4,5));
//todo-question(12)
function successPromise() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}
successPromise().then(message => console.log(message));
//todo-question(13)
let bigElement = (arr) =>{
    let bigNumber = 0;
    for (let num of arr) {
        if (num > bigNumber) {
            bigNumber = num;
        }
    }
    return bigNumber;
    };
console.log(bigElement([1, 3, 7, 2, 4]));
//todo-question(14)
let getKeys = (obj) => Object.keys(obj);
console.log(getKeys({name: "John", age: 30}));
//todo-question(15)
let splitWord = (str) => str.split(" ");
console.log(splitWord("The quick brown fox"));


//todo Part 2: Essay Questions

//! 1) What is the difference between forEach and for...of? When would you use each?
//*forEach is used when you want to perform a task on each element of an array only and  can't be used with break , continue , return and await.
// [1,2,3,4].forEach(num => {
//   if (num === 3) return; // 1 2 4
//   console.log(num);
// });
//**  while for...of is used when you want to loop through the elements of an iterable object such as Arrays,Strings,Maps,Sets,NodeLists etc can be used with break , continue , return and await.
// for (const num of [1,2,3,4]) {
//   if (num === 3) break; // 1 2
//   console.log(num);
// }



//! 2) What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples.
//*Hoisting is a JavaScript mechanism where variables and functions are moved to the top of their scope before code execution  and initialized with undefined such as (var variable and regular function).
//example:
// console.log(variable);
// var variable = 'hello';
// function myFunction() {
//  console.log(variable);
//  var variable = 'hello';
// }
// myFunction();
//** TDZ (Temporal Dead Zone) refers to the period between entering scope and being declared where the variable cannot be accessed it used with (let and const).
//example:
// console.log(word);
// let word = 'hello';
// console.log(myName);
// const myName = 'Ali';


//! 3)  What are the main differences between == and ===?
//* == checks for value equality while === checks for value and datatype equality.
//example:
// console.log(1 == '1') // true
// console.log(1 === '1') // false


 //! 4) Explain how try-catch works and why it is important in async operations.
//* try-catch is used to handle errors in JavaScript code. It allows you to catch and handle exceptions or errors that may occur during the execution of a program.
//example:
// try {
//    code executed if no error
// } catch (error) {
//    code to handle the error
// }
//* try-catch is important in async operations because it allows you to handle rejected promises and prevent unhandled errors from crashing the application

//! 5).  What’s the difference between type conversion and coercion? 
//* Both mean changing a value from one type to another —
//* but the difference is that type conversion is when you explicitly change a value to a certain type, while coercion is when JavaScript automatically changes a value to a certain type.
//example type conversion manually convert the type.:
console.log( parseInt('3') ); // 3
console.log( String(123) ); // '123'
//example coercion automatically convert the type.:
console.log(3 + '3'); // '33'
console.log( "5" - 2 );// 3


