//TACK 1

let name = prompt("Enter employee name:");
let age = Number(prompt("Enter age:"));
let experience = Number(prompt("Enter years of experience:"));
let salary = Number(prompt("Enter salary:"));

if (age >= 21 && experience >= 1 && salary >= 20000) {
    console.log("Employee is eligible");
} else if (age < 21) {
    console.log("Not eligible: Age must be 21 ");
} else if (experience < 1) {
    console.log("Not eligible: Experience must be at least 1 year");
} else if (salary < 20000) {
    console.log("Not eligible: Salary must be at least 20,000");
}

//TACK 2
let balance = 10000;

let amount = Number(prompt("Enter withdrawal amount:"));

if (amount <= 0) {
    console.log("Invalid amount: Withdrawal amount must be greater than 0");
} 

else if (amount > balance) {
    console.log("Invalid amount: Insufficient balance");
} 

else if (amount % 100 !== 0) {
    console.log("Invalid amount: Withdrawal amount must be a multiple of 100");
} 
else {
    balance = balance - amount;
    console.log("Withdrawal successful");
    console.log("Remaining balance: " + balance);
}



//TACK 3


let correctUsername = "bharath";
let correctPassword = "bharath@2004";

let attempts = 0;
let loggedIn = false;

while (attempts < 2) {
    let username = prompt("Enter username:");
    let password = prompt("Enter password:");

    attempts++;

    if (username === correctUsername && password === correctPassword) {
        console.log("Login successful");
        loggedIn = true;
        break;
    } else {
        console.log("Wrong username or password. Attempt " + attempts + " of 2");
    }
}

if (!loggedIn) {
    console.log("Account locked");
}


// TACK 4



let math = Number(prompt("Enter math marks:"));
let english = Number(prompt("Enter English marks:"));
let science = Number(prompt("Enter Science marks:"));
let social = Number(prompt("Enter Social marks:"));
let computer = Number(prompt("Enter Computer marks:"));


 let total = " math"+ "english"+ "science"+ "social"+ "computer";
 let average = total /5;



 let grade;
  if (average >=90){
    grade ="A";
  } 

  else if (average >=80){
    grade = "B";

  }
 else if (average >=70){
    grade = "C";

  }
   else if (average >=60){
    grade = "D";

  }
  else {
    grade = "E";
  }

  console.log("total="+total);
  console.log("average="+average);
  console.log("grade="+grade);



  //TASK 5

  // 1) Counting 1 to 5 using a "for" loop
console.log("Using for loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// 2) Counting 5 to 1 using a "while" loop
console.log("Using while loop:");
let j = 5;
while (j >= 1) {
    console.log(j);
    j--;
}

// 3) Printing 1 2 3 4 5 on one line using a "do-while" loop
console.log("Using do-while loop:");
let k = 1;
let result = "";
do {
    result += k + " ";
    k++;
} while (k <= 5);
console.log(result.trim());


// TACK 6
let productss = ["Laptop", "Mouse", "Keyboard", "Monitor"];
let pricess= [50000, 1000, 2000, 15000];

let total1 = 0;

for (let i =0; i < productss.length;i++){
    console.log(productss[i]+"-"+ pricess[i]);
    total1+=pricess[i];

    
}
console.log("total1="+ total1);



// TACK 7



let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Software Engineer",
    salary: 45000
};
for (let key in employee) {
    console.log(key + " : " + employee[key]);
}

function calculateBonus(salary) {
    if (salary >= 40000) {
        return 5000;
    } else {
        return 3000;
    }
}

let bonus = calculateBonus(employee.salary);
console.log("Bonus = " + bonus);

  
// TACK 9

function add(a,b){
   return + b;
}
function sub(a,b){
   return - b;
}
function mul(a,b){
   return a* b;
}
function div(a,b){
   return a/b;
}


function calculate(callback,a,b){
    let result =callback(a,b);
    console.log(result);
  return result;  
    
}

calculate(add,20,10);
calculate(sub,20,10);
calculate(mul,20,10);
calculate(div,20,10);








