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