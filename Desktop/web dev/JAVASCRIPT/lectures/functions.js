// function TotalMarks(name,math,sci,sans) { // here parameter are declared
//     console.log(`${name} TotalMarks :`, math+sci+sans);
// }
// //! function calling
// TotalMarks("alok",12,23,125); // here arguments are passed
// TotalMarks("abeed",12,23,125); // here arguments are passed


// function greeting(name="guest",greetings="hello") // guest and hello are default
// {
//     console.log(`${greetings} , ${name}`);    
// }
// greeting("abeed","hii");


// function calculator(num1,operator,num2)
// {
//     switch(operator)
//     {
//         case "+":
//             console.log(`${num1} ${operator} ${num2} = `,num1+num2);
//             break;
//         case "-":
//             console.log(`${num1} ${operator} ${num2} = `,num1-num2);
//             break;
//         case "*":
//             console.log(`${num1} ${operator} ${num2} = `,num1*num2);
//             break;
//         case "/":
//             console.log(`${num1} ${operator} ${num2} = `,num1/num2);
//             break;
//         default:
//             console.log("enter valid operator");
//             break;
//     }
// }
// calculator(10,"/",5);

// function totalMarks(math,sci,eng){
//     return math+sci+eng;
// }
// function calpercentage(name,math,sci,eng)
// {
//     let total = totalMarks(math,sci,eng); // function calling another function
//     let percentage = (total/300)*100;
//     console.log(`${name} percentage : `,percentage);
// }
// calpercentage("abeed",99,99,99);

//! arrow function

// let add = num1 => num1 + 4;

// let add = (num1, num2) => num1+num2;

// let add = (num1,num2) =>
// {
//     return num1+num2;
// };

// console.log(add(4,5));

// function negtopos(num)
// {
//     return num*-1;
// }
// let postive = negtopos(-10);
// console.log(postive);
// let pos = Math.abs(-10); 
// console.log(pos);
// console.log(Math.round(5.5));
// console.log(Math.ceil(4.1)); //5
// console.log(Math.floor(5.6)); //5
// console.log(Math.random()); // 0 to 1 (1 is excluded) => [0,1)

// let min = 1;
// let max = 6;
// let result = Math.floor(Math.random() * (max-min+1))+min;
// console.log(result);

// console.log("39");
// console.log(Number.parseInt("39"));
console.log(Date.now());
console.log(new Date().getDay());
console.log(new Date().getMonth());

