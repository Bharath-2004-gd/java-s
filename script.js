
alert ("Hello, World!");

// printing statement 



// 1. console.log

//let c1 = 60
//console.log(c1);
// console.log(333)
//2. alert
 

//let c2 = 700
//alert(700)

//3. confirm
//confirm("Are you sure you want to delete this file?")

// 4. prompt 

//prompt("What is your age?")
//prompt("What is your name?")
//prompt("What is your email?")


// 5. document.write
//document.write("6557578678")

//let  userName = prompt("What is your name?")
//console.log(userName);

//let age = prompt("how old are you :-")
// alert(userName + " is " + age + " years old");

 //document.write("Batch 38");


  //variable 
//TASK 1

 const collegeName = "AM JANI COLLEGE";
let studentName = "Rahul Sharma";
var studentAge = 20;

console.log(collegeName);
console.log(studentName);
console.log(studentAge);

//TASK 2

let price = 25000;

price = 27000;

console.log(price);

// TASK 3
 const company = "theStackly";
 console.log(company);
 

 // TASK 4
 
 console.log("login successful");
 console.warn(" password is weak");
 console.error("network error");

 // TASK 5
  let yourName = "bharath";
  let yourAge = "23";
  let areYouDeveloper = "true";
  let notInitialized;

  console.log(yourName, typeof yourName);
  console.log(yourAge, typeof yourAge);
  console.log(areYouDeveloper, typeof areYouDeveloper);
  console.log(notInitialized, typeof notInitialized);

  // TASK 6
  let namecart = ["Laptop", "Mouse", "Keyboard", "Headset", "Monitor"];

  console.log(namecart);
  console.log(namecart[0]);
  console.log(namecart[2]);
  console.log(namecart[namecart.length - 1]);

  // TASK 7

  let movies =["Nayakan (1987)", "Thalapathi (1991)", "Anbe Sivam (2003)", "Jai Bhim (2021)", " leo (2024)" ,"SooraraiPottru (2020)"];
  console.log(movies);  
  console.log(movies[1]);  
  console.log(movies[movies.length - 2]);
  console.log(movies[movies.length - 1]);


  // TASK 8

  let employee = {
    name: "John Doe",
    department: "IT",
    skill: ["css", "java", "javaScript"],
    salary: 50000   
  } 

  console.log(employee.name);
  console.log(employee.department );
  console.log(employee.skill[0]);
  console.log(employee.salary);

  // TASK 9

  let companyDetails = {
    productName : "theStackly",
    brand : "theStackly",
    price : 25000,
    colors : ["black", "white", "blue"],
    
  }
  
  console.log(companyDetails.brand);
  console.log(companyDetails.price);
  console.log(companyDetails.colors[1]);

  // TASK 10

  let number1 = 10;
  let number2 = 20;
  

  console.log("Addition: " + (number1 + number2));
  console.log("Subtraction: " + (number1 - number2));
  console.log("Multiplication: " + (number1 * number2));
  console.log("Division: " + (number1 / number2));
  console.log("Modulus: " + (number1 % number2));
  console.log("Exponentiation: " + (number1 ** number2));



  // TASK 11


 let a = 5;


 a++;
 console.log(a);

 ++a;
 console.log(a);

 a--;
 console.log(a);

 --a;
 console.log(a);


 //TASK 12

 // Prediction:
 // 11
 // 11
 // 11

 let a1= 10;

 let b = a1++;

 let c = ++b;

 console.log(a1);
 console.log(b);
 console.log(c);

 // TASK 13
  // Prediction:
 // 06
 // 07
 // 06

 let x = 7;

let y = --x;

let z = y++;

console.log(x);
console.log(y);
console.log(z);

// TASK 14

let school={
    schoolName: "AM JANI COLLEGE",
    principal: "Mr. John Doe",
    totalStudents: 500,
    classes: ["Math", "Science", "History", "English"]

}

console.log(school.schoolName);
console.log(school.principal);
console.log(school.classes[school.classes.length - 1]);


// TASK 15

let grocery =[
    "Rice",
    "Wheat",
    "Suger",
    "Oil",
    "Tea",
    "Coffe",
    "Eggs",
    "Salt"];

 console.log(grocery);
 console.log(grocery[0]);
 console.log(grocery[3]);
 console.log(grocery[grocery.length-1]);


 // TASK 16

 let username = "bharathg";
 let email = "bharathgd@stackly.com";
 let age = 24;
 let isPremium = true;

 console.log(username, typeof username);
 console.log(email, typeof email);
 console.log(age, typeof age);
 console.log(isPremium, typeof isPremium);



//TACK 18

let tamil = 85;
let english = 90;
let maths = 95;

let total = tamil + english + maths;
let average = total / 3;

console.log("Total:", total);
console.log("Average:", average);

//TACK 19


let CompanyDb= {

   company:"stackly",
   employee:["stackly","hari","vinoth"],
   location:"chennai",
   foundedYear:2025,
   ceo:"Mr.bharath"

};


console.log(CompanyDb.ceo);
console.log(CompanyDb.location);
console.log(CompanyDb.employee[0]);

// TACK 20
let profile={
    name:"bharath",
    city:"vandavasi",
    hobbies:["Citcket","Coiding","Tevrling"],
    age:24
}
console.log(profile.name);
console.log(profile.hobbies[1]);
console.log(profile.age);
