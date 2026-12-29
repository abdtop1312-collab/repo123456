let products = ["iphone",3333]; //array

//! object

let products1 = 
{
    proname : "tshirt", // key : value 
    price : 500,
    color : "red",
    size : "M",
    488 : "number",
    printproductname : function() {
    console.log("iphone");
},
}
console.log(products1);
console.log(products1.size);
console.log(products1['488']);
products1.printproductname();


let math = {
    abs(){
        console.log(Math.abs(-333));
    },
    ceil(){
        console.log(Math.ceil(3.7));
        return Math.ceil(3.7);
    },
    floor(){
        console.log(Math.floor(3.7));
    }
}

math.abs();
let result = math.ceil();
console.log(result);
math.floor();


let product = {
    proname : "tshirt",
    price : 500,
    printproductname : function() {
        console.log(this.proname);
    },
}
product.printproductname();
console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.entries(product));

for(value of Object.values(product)){
    console.log(value);
}

Object.values(product).forEach(function(value,index){
    console.log(value,index);
});


function be(fun)
{
    console.log(fun);
    console.log("b");
}
be(function a()
{
    console.log("a");
});

let product1 = [23,"hi","string"];
for(value in product1){
    console.log(value); // indexes
    console.log(product1[value]); // values
}
product1.forEach(function(value,index){
    console.log(value,index);
});

let product2 = {
    proname : "tshirt",
    prices : 500,
    color : "red",
    size : "M",
    printProductname : function() {
        console.log(this.proname);
    }
}
let { prices, printProductname ,proname } = product2;
console.log(prices,printProductname(),proname);
printProductname();


for(value of Object.values(product2)){
    console.log(value);
}
for( [c,d] of Object.entries(product2)){
    console.log(c,"-",d);
}


let arr = [34,23,55,22,1,5,6,7,8,9,10];
console.log(arr);
console.log(...arr); // unboxing operator


let a = [1,2,3];
let b = [4,5,6];
let c = [...a,...b];
console.log(c);

const [n,p,...hello] = [1,2,3,4,5,6,7,8,9];
console.log(n,p);
console.log(...hello);

function add(num1,num2){
    return num1+num2;
}
console.log(add(3,4,5,6,7,8));

function num(num1,...numbers)
{
    console.log(num1,numbers);
}
num(1,2,3);

function sum(...number)
{
    let total = 0;
    for(value of number)
    {
        total +=value;
    }
    return total;
}
let res = sum(1,3,4,56,2,3);
console.log(res);

let {price ,productName , ... remaining} = product2;
console.log(price,productName,remaining);