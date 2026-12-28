// let product = ["iphone",3333]; //array

// //! object

// let product1 = 
// {
//     proname : "tshirt", // key : value 
//     price : 500,
//     color : "red",
//     size : "M",
//     488 : "number",
//     printproductname : function() {
//     console.log("iphone");
// },
// }
// console.log(product1);
// console.log(product1.size);
// console.log(product1['488']);
// product1.printproductname();


// let math = {
//     abs(){
//         console.log(Math.abs(-333));
//     },
//     ceil(){
        // console.log(Math.ceil(3.7));
//         return Math.ceil(3.7);
//     },
//     floor(){
//         console.log(Math.floor(3.7));
//     }
// }

// math.abs();
// let res = math.ceil();
// console.log(res);
// math.floor();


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