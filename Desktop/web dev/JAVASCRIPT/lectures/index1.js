let num = Number(prompt("Enter a number"));

if (num > 0) {
    console.log("Positive Number");
}
else if (num < 0) {
    console.log("Negative Number");
}
else {
    console.log("Zero");
}

if (num % 2 == 0) { 
    console.log("Even Number");
}
else {
    console.log("Odd Number");
}

if (num % 3 == 0 && num % 5 == 0) {
    console.log("Divisible by both 3 and 5");
}

if (num % 7 == 0 && num % 3 != 0 && num % 5 != 0) {
    console.log("Divisible by 7 only");
}

if (num > 1) {
    let count = 0;

    for (let i = 1; i <= num; i++) {
        if (num % i == 0) {
            count++;
        }
    }

    if (count == 2) {
        console.log("Prime Number");
    }
    else {
        console.log("Composite Number");
    }
}