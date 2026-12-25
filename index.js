const greetUser = require("./utils");
const greet = require("./utils");

greeting = greetUser(".Eat Bread");
console.log(greeting);
console.log("Bread");

let number = 16;
console.log(`${++number} is a number?`);

if(number++ >= 17){
    console.log("true");
}
else{
    console.log("false");
}

console.log(`${++number} is a number?`);

let count = 0;

// while(count < 10){
//     console.log(`${count++}`);
// }

for(let i = 1; i <= 10; i++){
    for(let j = 1; j <= i; j++){
        console.log('*\n');
    }
    // console.log('\n');
}

let courses = ["CSC203", "COS201", "PHY201"];

console.log(courses)
// console.log(courses[0])

for(let i = 0; i < courses.length; i++){
    console.log(courses[i] + '\n');
}

courses.push("MTH201");

courses[courses.length - 1];

// let user = {
//     username,
//     age,
//     country
// };

let name = "semire" ?? courses[0];
console.log(name);

console.log(typeof(34))

let total = '$' + Math.round(20.95 + 7.99)

console.log(`Your total is ${total}`)
