alert("do you want to see the student details?");

// TACK 1

const studentName = "Rahul Sharma";
let studentAge = 20;
var course = "JavaScript";
let marks = 85;

console.log("studentName:" + studentName);
console.log("Age:" + studentAge);
console.log("Course:" + course);
console.log("Marks:" + marks); 

// TACK 2

let name = prompt("Enter your name:");
let age = prompt("Enter your age:");

console.log("name: " + name);
alert("your age is: " + age);
alert("your name is: " + name);

// TACK 3
let string1 = "bharth";
let number1 = 10;
let boolean = false;
let undefined1;
let null1 = null;

console.log("string1: " + string1);
console.log("number1: " + number1);
console.log("boolean: " + boolean);
console.log("undefined1: " + undefined1);
console.log("null1: " + null1);

// TACK 4


const product = ["Shirt", "Pant", "Shoes", "Watch", "Bag", "Cap"];

console.log("firstproduct: " + product[0]);
console.log("thirdproduct: " + product[2]);
console.log("sixthproduct: " + product[product.length - 1]);
console.log("Complete array: " + product);


// TACK 5


const employee = {
    name: "hari",
    age: 20,
    role: "Software Developer",
    salary: 50000,
}


console.log("employee name: " + employee.name);
console.log("employee age: " + employee.age);
console.log("employee role: " + employee.role);
console.log("employee salary: " + employee.salary);


// TACK 6
  
const productPrice = 500;
const quantity = 3;
const discount = 100;

let totalPrice = productPrice * quantity;
let finalAmount = totalPrice - discount;
let AfterDiscount = finalAmount / quantity;

console.log("Total Price:", totalPrice);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);
console.log("After Discount:",AfterDiscount);


//TACK 7
console.log(25 > 20);
console.log(15 < 10);
console.log(50 == "50");
console.log(50 === "50");
console.log(100 != "100");
console.log(100 !== "100");



// TACK 8


//TRUE
//TRUE
//FALSE
//TRUE
//TRUE


console.log(10 > 5 && 20 > 15 || 5 > 10);

console.log(10 < 5 || 20 >= 20 && 5 == "5");

console.log(15 === "15" || 10 > 5 && 8 < 3);

console.log(20 >= 20 && 5 !== "5" || 10 < 5);

console.log(25 < 20 || 30 == "30" && 10 >= 10);


//TACK 9


let passwordCorrect = true;

console.log(passwordCorrect ? "Login successful" : "Invalid password");



//TACK 10


let mark1= 80;
let mark2= 70;

let totalmark = Number(mark1)+Number(mark2);

console.log(totalmark);


//TACK 11

let age = 20;

if(age>18)
    {
    console.log("You can vote");

}
else
{
    console.log("You cannot vote");
}



//TACK 12


let mark=85;

if
(mark > 100 ||mark < 0){

    console.log("invalid mark");
    
}

else if (mark>=95){
console.log("A Grade");


}
else if (mark>=75){
console.log("B Grade");


}
else if (mark>=50){
console.log("C Grade");


}
else {
    console.log("fail");
    
}




//TACK 13


let time = 15;

if (time >= 1 && time <= 6) {
  console.log("Early Morning");
} 
else if (time >= 7 && time <= 12)
     {
  console.log("Good Morning");
}
 else if (time >= 13 && time <= 15) 
    {
  console.log("Good Afternoon");
} 
else if (time >= 16 && time <= 19) 
    {
  console.log("Good Evening");
}
 else if (time >= 20 && time <= 24) 
    {
  console.log("Good Night");
} 
else {
  console.log("Invalid Time");
}


//TACK 14


let candidateAge = 22;
let height = 175;
let weight = 72;

if (candidateAge >= 21) {
  if (height >= 170) {
    if (weight >= 70) {
      console.log("Eligible for the job");
    } else {
      console.log("Not eligible: weight is below 70 kg");
    }
  } else {
    console.log("Not eligible: height is below 170 cm");
  }
} else {
  console.log("Not eligible: age is below 21");
}


//TACK 15



let trafficLight = "green";

switch (trafficLight) {
  case "red":
    console.log("Stop the vehicle");
    break;
  case "yellow":
    console.log("Get ready");
    break;
  case "green":
    console.log("Go");
    break;
  default:
    console.log("Invalid traffic light");
}


