const prompt = require("prompt-sync")();
let choice=Number(prompt("Choose\n1.Add\n2.Subtract\n4.Multiply\n5.Divide"))
let a=Number(prompt("num1 : "))
let b=Number(prompt("num2 : "))

switch(choice){
    case 1:{
//         let a=Number(prompt("num1 : "))
// let b=Number(prompt("num2 : "))
        console.log(a+b)
        break;}
    case 2:{
//         let a=Number(prompt("num1 : "))
// let b=Number(prompt("num2 : "))
        console.log(a-b)
        break;}
    case 3:{
//         let a=Number(prompt("num1 : "))
// let b=Number(prompt("num2 : "))
        console.log(a*b)
        break;}
    case 4:{
//         let a=Number(prompt("num1 : "))
// let b=Number(prompt("num2 : "))
        console.log(a/b)
        break;}  
}
