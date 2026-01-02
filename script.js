// console.log("hello world")
// alert("good morning")
// document.write("welcome to javascript")


const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName
myName="aswathi"
console.log(myName)

let proffession ="Student"
proffession = "cs student"
console.log(proffession)

console.log(100/2)
console.log(2**2)

let a =10
a*=5
console.log(a)
//console.log()
let flag1=true
let flag2=false
console.log(flag1 || flag2)
console.log(flag1 && flag2)
console.log(!flag2)

console.log(flag1==flag2)
console.log(flag1!=flag2)
let c = 10
let d ="10"

//comparison operator
console.log(typeof(c) == typeof(d))
console.log(c === d) // value and type
console.log(c == d) // value comparison

console.log(c >= d)
console.log(flag1 != flag2) || (2 == 3)

//conditional statements

let x = 10
let y = 20

if(x > y){
    console.log(`${x} greater than ${y}`)
}
else{
     console.log(`${y} greater than ${x}`)
}

let  time = new Date().getHours()
 console.log(time)
 if (time < 12){
     console.log("good mornning")
 }
else if(time >= 12 && time <=16){
    console.log(" good afternoon")
}
else if(time >= 16 && time <= 18){
console.log(" good evening")
}
else{
    console.log(" good night")
}

let sum = 0

for(let i=0;i<=10;i++){
   
       sum+=i   
}
console.log(sum)


for(let i=0;i<=10;i++){
    if(i%2==0){
       sum+=i  
    }
}
console.log(sum)

//objects
let student = {
    name:"aswathi",
    age:20,
    hobby:"dancing",
    place:"kozhikodde"
}
for(let i=0;i<=10;i++){
    if(i%2==0){
       sum+=i  
    }
}
console.log(student)
console.log(student.place)

// array

let season = ['winter','summer','rainy','autum']
console.log(season)
console.log(season[1])
console.log(season.length)

for(i=0;i< season.length;i++){
    console.log(season[i])
}
//functions

// function sumofeven(n){  // cannot put an actual number but a variable
//     let sum = 0
//     for(let i=0;i<=n;i++){
//     if(i%2==0){
//        sum+=i  
//     }
// }
// //console.log(sum)
// return sum

// }
// let n = 40
// const output = sumofeven(n)
// console.log(output)



function vote(age){
    if(age < 18 ){
        return "no"
    }
    else{
        return "yes"
    }
}
let result = vote(15)
console.log(result)


//an array of objects 
let employees=[
    {name:"Abhinand",age:"21"},
    {name:"Aswathi",age:"21"},
    {name:"Brad Pitt",age:"51"}
]
employees.forEach(display)

function display(val){
    console.log(val.name)
}

let numbers=[10,20,30,40,50]
numbers.forEach(display)
function display(val){
    console.log(val+5)
}




//arrow functions
//const add=(a,b)=>{
  //  return a+b
//}

//const add=(a,b)=> a+b
//console.log(add(5,10))

const sumofeven1=(n)=>{  // cannot put an actual number but a variable
    let sum = 0
    for(let i=0;i<=n;i++){
    if(i%2==0){
       sum+=i  
    }
}
//console.log(sum)
return sum

}
let n = 30
const output = sumofeven1(n)
console.log(output)


document.getElementById("demo").innerText="Hello world";
const xyz=document.getElementsByClassName("abc")
console.log(xyz[0].innerText)
document.getElementById("demo").innerText=xyz[0].innerText
console.log(xyz[1].innerText)
document.getElementById("demo").innerText=xyz[1].innerText


const o = document.querySelector("#output")
o.textContent="Hello RIT "

function displayDate(){
    document.getElementById("demo").innerHTML=Date()
}