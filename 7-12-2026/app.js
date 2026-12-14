// let a=5;
// let b=5;

// console.log(a===b);
// const num1=document.getElementById("num1");
// const num2=document.getElementById("num2");
// const button=document.getElementById("addButton");

// button.addEventListener("click",function(){

//     document.querySelector(".ok").innerHTML=num1.value+num2.value;
// });


// let user={
//     profile: {
//         name:"John",
//     },
// };
// console.log(user?.profile?.name);


let fruits=["apple","banana","mango"];
fruits.pop();
fruits.push("orange");
console.log(fruits);


let person={
    name:"John",
    age:30,
    isStudent:true,
    
};
person.age=31;
person.gender="male";
console.log(person);


const number1=[1,2,3,4,5];
for (let num of number1){
    console.log(num);
}

const person1={
    name:"John",
    age:30,
    isStudent:true,
};
for (let key in person1){
    console.log(`${key}: ${person1[key]}`);
}