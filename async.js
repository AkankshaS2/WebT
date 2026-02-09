console.log(1)
setTimeout(() =>
{
    console.log("2");
    // myCallback();
},8000);
console.log(3)
// promise to make async code more readable
// promise(resolve,reject)
function bakeacake(myCallback)
{
    console.log("Cake in the oven")
    setTimeout(()=>{
        console.log("2. cake is baked")
        myCallback()
    },2000)
}
bakeacake(()=>{
    console.log("now we can eat cat")
})

bakeacake(()=>{
    console.log(1234)
})

// '
// function bakethecake(){
//     return new 
// }


// function()={'

//     }