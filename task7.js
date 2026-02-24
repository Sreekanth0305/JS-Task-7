//LEVEL 1 – DATE TASKS

//Task 1 – Digital Clock - Create a real-time digital clock.

let CI = setInterval(() => {
    let DC = new Date();

    let hrs = DC.getHours();
    let mins = DC.getMinutes();
    let secs = DC.getSeconds();
    let ampm = hrs >= 12 ? "PM" : "AM";
    hrs = hrs % 12 || 12;
    let  LTS = (DC.toLocaleTimeString());
    console.log(LTS);
}, 1000);

setTimeout(()=>{
    clearInterval(CI)
    console.log(("stop the clock"));
    
},10000)

//Task 2 – Age Calculator

let bYear = prompt("Enter Birth Year:");
let bMonth = prompt("Enter Birth Month (1-12):") - 1;
let bDate = prompt("Enter Birth Date:");

let birth = new Date(bYear, bMonth, bDate);
let today = new Date();

let years = today.getFullYear() - birth.getFullYear();
let months = today.getMonth() - birth.getMonth();
let days = today.getDate() - birth.getDate();

if (days < 0) {
    months--;
    days = days + 30;
}

if (months < 0) {
    years--;
    months = months + 12;
}

console.log("You are " + years + " years, " + months + " months and " + days + " days old.");

//LEVEL 2 – ASYNCHRONOUS TASKS

//Task 3 – Execution Order

console.log("Start");

setTimeout(() => {
    console.log("Middle");
}, 0);

console.log("End");

//Explain why 'Middle' comes last and what is Event Loop?

// setTimeout() is set to 0 milliseconds, it does not run immediately because JavaScript first finishes all the normal (synchronous) code in the call stack. 
// When it sees setTimeout(), it sends the callback function to the Web API, and after the timer completes the callback moves to the queue.
// The Event Loop keeps checking whether the call stack is empty and only when it becomes empty does it move the callback into the stack for execution.
// So the Start and End are printed first and Middle runs last.

//Task 4 – Countdown Timer

let number = 10;

let CDT = setInterval(() => {
    console.log(number);
    number--;

},1000);
   setTimeout(()=>{
    clearInterval(CDT)
    console.log("Time Up!")
   },11000)

//LEVEL 3 – PROMISE TASKS

//Task 5 – Custom Promise

function checkResult(marks) {
    return new Promise((resolve, reject) => {
        if (marks >= 35) {
            resolve("Pass");
        } else {
            reject("Fail");
        }
    });
}

checkResult(35)
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Checked The Marks"));

//Task 6 – Promise Chain

function step1() {
  return Promise.resolve("Step 1 Completed");
}

function step2() {
  return Promise.resolve("Step 2 Completed");
}

function step3() {
  return Promise.resolve("Step 3 Completed");
}

step1()
  .then(res => {
    console.log(res);
    return step2();
  })
  .then(res => {
    console.log(res);
    return step3();
  })
  .then(res => {
    console.log(res);
    console.log("All Steps Done");
  });

//LEVEL 4 – FETCH API TASKS

//Task 7 – Product Title List

let API  = "https://fakestoreapi.com/products"
    fetch(API).then((data)=>{
        return data.json()
    })
    .then((xyz)=>{
        xyz.forEach((c,i,t) => {
            console.log("Prouct Title :" +c.title);
           
        })
         console.log("First Product Price :", xyz[0].price);
         console.log("Total Product count :", xyz.length);
    })
//Task 8 – Filter Expensive Products

let APILINK = "https://fakestoreapi.com/products"
    fetch(APILINK).then((data)=>{
        return data.json()
    })
    .then((abc)=>{

        let xyz2 = abc.filter((c,i,t) => {
            return c.price > 500
        })
        console.log(xyz2)
        xyz2.map((c,i,t)=>{
            console.log(c.title,c.price);
            
        })
    })
//Task 9 – Error Handling

let API1  = "https://fakestoreapi.com/wrongurl"
    fetch(API1).then((data)=>{
        return data.json()
    })
    .then((xyz1)=>{
            console.log(xyz1);
           })
           .catch(()=>{
            console.log("Failed to load products. Please try again.");
            
           })

//LEVEL 5 – MINI PROJECT – PRODUCT DASHBOARD           

console.log("Loading products...");

let APILINK1 = "https://fakestoreapi.com/products"
    fetch(APILINK1).then(res => {
    if (!res.ok) {
      throw new Error("Error fetching data");
    }
    return res.json();
  })
  .then(abc1 => {

    console.log("Total Products:", abc1.length);

    abc1.sort((a, b) => a.price - b.price);

    abc1.forEach(product => {
      console.log("Title:", product.title);
      console.log("Image:", product.image);
      console.log("Price:", product.price);
      //console.log("---------------------");
    });

  })
  .catch(() => {
    console.log("Error loading products");
  });
