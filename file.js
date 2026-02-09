var x=10
console.log("Test",x)
console.log("JHGFD wtw sqweas")

function abc(){
    console.log("abc")
}

let show1=function(){
    console.log("fuoo")
}

let sqre=x=>x*x
// void abc(){
// }
console.log(sqre(x))
show1()
let sum=(a,b=67)=>a+b
console.log(sum(9,20))
let oddeve=a=>{
    if(a%2==1){console.log("odd")}
    else{console.log("even")}};
oddeve(9)

class Student{
    constructor(name,marks){
        this.name=name
        this.marks=marks
    }
}
const s1=new Student("a",19)
const s2=new Student("b",9)
const s3=new Student("c",17)
const s4=new Student("d",29)
const s5=new Student("e",11)
const a=[s1,s2,s3,s4,s5]
a.sort((x,y)=>{
    return x.marks-y.marks
});
a.sort()
const n=a.length
console.log(a[n-4])
function oddeven(b){
    if(b%2==1)
        console.log("odd");
    else 
        console.log("even");

}

oddeven(7)
// let greater =(x,y,z)=>
//     {
//         if(x>y && y>z){return x}
//         else if(x<y && y>z){return y}
//         else if(x<y && y<z){return z}
//         else{ return -1}}
let greater=(a,b,c)=>{return (a>b)?((a>c)?a:c):((b>c)?b:c)}
console.log(greater(2,9,6))
