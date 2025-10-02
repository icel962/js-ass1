//q1
// var num = window.prompt("Enter a number");
// var num = Number(num);

// if (num) {

//     console.log(num);

// } else {
//     console.log("invalid input");
// }

// q2

// var num1 = window.prompt("Enter first number");
// var num1 = Number(num1);
// if (num1) {
//     if (num1 % 3 === 0 && num1 % 4 === 0) {
//         console.log("yes");
//     } else {
//         console.log("no");
//     }
// } else {
//     console.log("invalid input");
// }

// q3
// var num1 = window.prompt("Enter first number");
// var num1 = Number(num1);

// var num2 = window.prompt("Enter second number");
// var num2 = Number(num2);

// if (num1 && num2) {

//     if (num1 > num2) {
//         console.log(num1 + " is greater than " + num2);
//     } else if (num1 < num2) {
//         console.log(num1 + " is less than " + num2);
//     } else {
//         console.log(num1 + " is equal to " + num2);
//     }

// } else {
//     console.log("invalid input");
// }

//q4

// var num = window.prompt("Enter a number");
// var num = Number(num);

// if(num){
//     if(num>=0){
//         console.log("positive");
//     }else{
//         console.log("negative");
//     }
// } else{
//     console.log("invalid input");
// }

//q5
// var num1 = window.prompt("Enter first number");
// var num1 = Number(num1);

// var num2 = window.prompt("Enter second number");
// var num2 = Number(num2);

// var num3 = window.prompt("Enter third number");
// var num3 = Number(num3);

// console.log("you enter " + num1 + " , " + num2 + " , " + num3 + " and ");
// if(typeof num1=== "number" && typeof num2=== "number" && typeof num3=== "number" && !Number.isNaN(num1) && !Number.isNaN(num2) && !Number.isNaN(num3) )
// {
//     if(num1>=num2 && num1>=num3){
//         if(num2>num3){
//             console.log(num1 + " is max number and " + num3 +" is min number");
//         }else if(num3>num2){
//             console.log(num1 + " is max number and " + num2 +" is min number");
//         }else if(num1=== num2 &&  num1=== num3 ) {

//     console.log(" all are equal");
//     } else {
//             console.log(num1 + " is max number and " + num2 + " and " + num3 +" are equal");
//         }
//     } else if (num2>=num1 && num2>=num3){
//          if(num1>num3){
//             console.log(num2 + " is max number and " + num3 +" is min number");
//         }else if(num3>num1){
//             console.log(num2 + " is max number and " + num1 +" is min number");
//         } else if(num1=== num2 &&  num1=== num3 ) {

//     console.log(" all are equal");
//     }
//     else {
//             console.log(num2 + " is max number and " + num1 + " and " + num3 +" are equal");
//         }
//     } else if (num3>=num1 && num3>=num2){
//          if(num1>num2){
//             console.log(num3 + " is max number and " + num2 +" is min number");
//         }else if(num2>num1){
//             console.log(num3 + " is max number and " + num1 +" is min number");
//         }else if(num1=== num2 &&  num1=== num3 ) {

//     console.log(" all are equal");
//     } else {
//             console.log(num3 + " is max number and " + num1 + " and " + num2 +" are equal");
//         }
//     }
// }
// else{
//     console.log(" they are invalid input");
// }

//q6 & q7
// var num = window.prompt("Enter a number");
// var num = Number(num);

// if(typeof num ==="number" && !Number.isNaN(num)){
//   if(num%2===0)
//       {
//         console.log(num + " is even");
//       }
//     else {
//       console.log(num + " is odd");
//     }

// }else {
//   console.log("invalid input");

// }

//q8
// var char = window.prompt("Enter a character ");
// if (typeof char === "string") {
//   switch (char) {
//     case "a":
//     case "e":
//     case "i":
//     case "o":
//     case "u":
//       console.log("vowel");
//       break;
//     default:
//       console.log("Consonant");
//   }
// } else{
//   console.log("Invalid input");
// }

//q9
// var num = window.prompt("Enter a number ");
// num = Number(num);

// for(var i = 0; i<=num ; i++){
//   console.log(i + '');
// }

//q10
// var num = window.prompt("Enter a number ");
// num = Number(num);

// if (typeof num === "number") {
//   if (num) {
//     for (var i = 1; i <= 12; i++) {
//       console.log(i + " x " + num + " = " + i * num);
//     }
//   } else {
//     console.log('how to multiplay any number by zero!!!');
    
//   }
// } else{
//   console.log("Invalid input");
// }




//q11
// var num = window.prompt("Enter a number ");
// num = Number(num);

// for(var i = 2; i<=num ; i+=2){
//   console.log(i + '');
// }



//q12
// var num1 = window.prompt("Enter base number ");
// num1 = Number(num1);

// var num2 = window.prompt("Enter base number ");
// num2 = Number(num2);

// if(typeof num1 ==='number' && typeof num2 ==='number')
// {
//   console.log(num1 + ' power ' + num2 + ' is equal ' + num1**num2);
// }





//q12(2)
// var num1 = window.prompt("Enter number 1");
// num1 = Number(num1);

// var num2 = window.prompt("Enter number 2");
// num2 = Number(num2);

// var num3 = window.prompt("Enter number 3");
// num3 = Number(num3);

// var num4 = window.prompt("Enter number 4");
// num4 = Number(num4);

// var num5 = window.prompt("Enter number 5");
// num5 = Number(num5);

// var sum = num1 +num2 +num3 +num4 +num5;
// var avg = sum/5;
// var pre = (sum/500)*100;


// console.log("Total marks = " + sum);
// console.log("Average Marks = " + avg);
// console.log("Percentage = " + pre +'%');



//q13
// var month = window.prompt('Enter month number ');
// month = Number(month);

// switch (month) {
//   case 1:
//   case 3:
//   case 5:
//   case 7:
//   case 8:
//   case 10:
//   case 12:
//     console.log("Days in Month: 31");
//     break;
//   case 4:
//   case 6:
//   case 9:
//   case 11:
//     console.log("Days in Month: 30");
//     break;
//   case 2:
//     console.log("Days in Month: 28");
//     break;
  
//   default:
//         console.log("it's not a month number");

// }


//q14
// var physics = window.prompt("Enter physics grade ");
// physics = Number(physics);

// var chemistry = window.prompt("Enter chemistry grade ");
// chemistry = Number(chemistry);

// var biology = window.prompt("Enter biology grade ");
// biology = Number(biology);

// var math = window.prompt("Enter math grade ");
// math = Number(math);

// var computer = window.prompt("Enter computer grade ");
// computer = Number(computer);



// var sum = physics + chemistry + biology + math + computer;
// var avg = sum/5;
// var pre = (sum/500)*100;

// if (pre >= 90 && pre <= 100) {
//   console.log("your Percentage is " + pre + " so your grad is A ");
// } else if (pre >= 80 && pre < 90) {
//   console.log("your Percentage is " + pre + " so your grad is B ");
// } else if (pre >= 70 && pre < 80) {
//   console.log("your Percentage is " + pre + " so your grad is C ");
// } else if (pre >= 60 && pre < 70) {
//   console.log("your Percentage is " + pre + " so your grad is D ");
// } else if (pre >= 40 && pre < 60) {
//   console.log("your Percentage is " + pre + " so your grad is E ");
// } else if (pre < 40) {
//   console.log("your Percentage is " + pre + " so your grad is F ");
// }


//q15 like q13


//q16
// var char = window.prompt('Enter your char ');

// switch (char) {
//   case "I":
//   case "O":
//   case "A":
//   case "U":
//   case "E":
//   case "i":
//   case "o":
//   case "a":
//   case "u":
//   case "e":
//     console.log("vowel");
//     break;
//   case "B":
//   case "C":
//   case "D":
//   case "F":
//   case "G":
//   case "H":
//   case "J":
//   case "K":
//   case "L":
//   case "M":
//   case "N":
//   case "P":
//   case "Q":
//   case "R":
//   case "S":
//   case "T":
//   case "V":
//   case "W":
//   case "X":
//   case "Y":
//   case "Z":
//   case "b":
//   case "c":
//   case "d":
//   case "f":
//   case "g":
//   case "h":
//   case "j":
//   case "k":
//   case "l":
//   case "m":
//   case "n":
//   case "p":
//   case "q":
//   case "r":
//   case "s":
//   case "t":
//   case "v":
//   case "w":
//   case "x":
//   case "y":
//   case "z":
//     console.log("consonant");
//     break;
//   default:
//     console.log("it is not a char");
// }

//q17
// var num1 = window.prompt('Enter  number 1');
// num1 = Number(num1);
// var num2 = window.prompt('Enter  number 2');
// num2 = Number(num2);

// switch (true) {
//   case num1 > num2:
//     console.log("number 1 is greater than number 2");
//     break;
//   case num1 < num2:
//     console.log("number 2 is greater than number 1");
//     break;
//   case num1 === num2:
//     console.log("number 1 is equal to number 2");
//     break;
//     default:
//           console.log("some input or all are field ");

// }

//q18
// var num = window.prompt('Enter number');
// num = Number(num);


// switch (true) {
//   case num % 2 === 0:
//     console.log("Even number ");
//     break;
//   case num % 2 !== 0:
//     console.log("Odd number ");
//     break;
//     default:
//       console.log("some input or all are field ");
// }



//q19
// var num = window.prompt('Enter number');
// num = Number(num);


// switch (true) {
//   case num > 0:
//     console.log("positive");
//     break;
//   case num < 0:
//     console.log("Negative");
//     break;
//     case num === 0:
//     console.log("zero");
//     break;
//   default:
//     console.log("some input or all are field ");
// }


//q20
var num1 = window.prompt("Enter First number ");
num1 = Number(num1);
var ope = window.prompt("Enter your operator +,-,*,/ ");

var num2 = window.prompt("Enter second number ");
num2 = Number(num2);

var value;


switch (ope) {
  case "+":
    value = num1+num2;
    console.log(num1 + " + " + num2 + " = " + value);
    break;
  case "-":
    value = num1 - num2;
    console.log(num1 + " - " + num2 + " = " + value);
    break;
  case "*":
    value = num1 * num2;
    console.log(num1 + " * " + num2 + " = " + value);
    break;
  case "/":
    value = num1 / num2;
    console.log(num1 + " / " + num2 + " = " + value);
    break;
    default:
      console.log("not correct input");

}



