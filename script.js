let input = Number(prompt("Enter Number"));
let factorial = 1;

// for loop
if(isNaN(input)){
    throw "Input is not a number"
} 

for (let i = 1; i <= input; i++) {
  factorial = factorial * i;
}
console.log(`factorial : ${factorial}`);

//while loop

// let i=1
// if(isNaN(input)){
//     throw "Input is not a number"
// }
// while(i<=input){
//     factorial = factorial * i;
//     i++
// }
// console.log(`factorial : ${factorial}`)