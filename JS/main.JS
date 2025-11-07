//Assignment 1

//1
// console.log(+window.prompt("enter your number :"));

//============================================================

//2

// var number = +window.prompt("enter the number :");
// if((number % 3 == 0) &&(number % 4 == 0)){
//     console.log("Output Yes");
// }
// else{
//     console.log("Output No");
// }

//============================================================

//3

// var firstNumber = +window.prompt("enter your first number");
// var secondNumber = +window.prompt("enter your second number");
// if(firstNumber > secondNumber){
//     console.log("the biggest number :" ,firstNumber);
// }
// else{
//     console.log("the biggest number :", secondNumber);
// }

//============================================================

// 4

// var number = +window.prompt("enter the number : ");

// if(number > 0 ){
//     console.log("positive");
// }
// else if(number == 0){
//     console.log("zero");
// }
// else{
//     console.log("negative")
// }

//============================================================

//5

// var number = +window.prompt("enter your first number:");
// var number2 = +window.prompt("enter your second number:");
// var number3 = +window.prompt("enter your third number:");

// if (number > number2 && number > number3){
//     console.log("the number2 number = " ,number);
//     if( number2 < number3 ){
//     console.log("the number3 number = " ,number2);
//     }
//     else{
//     console.log("the number3 number = " ,number3);
//     }
// }

// else if (number2 > number && number2 > number3){
//     console.log("the number2 number = " ,number2);
//     if( number < number3 ){
//     console.log("the number3 number = " ,number);
//     }
//     else{
//     console.log("the number3 number = " ,number3);
//     }
// }

// else if (number3 > number && number3 > number2){
//     console.log("the number2 number = " ,number3);
//     if( number2 < number ){
//     console.log("the number3 number = " ,number2);
//     }
//     else{
//     console.log("the number3 number = " ,number);
//     }
// }

//============================================================

//6

// var number = +window.prompt("enter your number :");
// if(number % 2 == 0){
//     console.log(number,"even");

// }
// else{
//     console.log(number,"odd");

// }

//============================================================

//7

// var letter=window.prompt("enter your letter :"); // i dont know how i can write in to uppercase or lowercase 
// if(letter ==="a" || letter ==="a"
//      || letter ==="a" || letter ==="A" 
//      || letter ==="o" || letter ==="O"
//      || letter ==="u" || letter ==="U"
//      || letter ==="i" || letter ==="I"
//      || letter ==="e"  || letter === "E"){
// console.log( letter,"vowel");

//      }

//      else{
//      console.log(letter ,"Consonant");
//      }

// OR

// var letter = window.prompt("enter your letter : ");

// switch(letter){
//     case "a":console.log("vowel");break;
//     case "A":console.log("vowel");break;
//     case "e":console.log("vowel");break;
//     case "E":console.log("vowel");break;
//     case "O":console.log("vowel");break;
//     case "o":console.log("vowel");break;
//     case "u":console.log("vowel");break;
//     case "U":console.log("vowel");break;
//     case "i":console.log("vowel");break;
//     case "I":console.log("vowel");break;
// default:console.log("Consonant");


// } 

//============================================================

//8

// var number = +window.prompt("enter your number : ");
// for(var i = 1; i <= number; i++){
//     console.log(i);

// }

//============================================================

// 9

// var number = +window.prompt("enter your number : ");
// for(var i= 1; i <= 12; i++){
//     console.log( i * number);

// }

//============================================================


//10

// var number = +window.prompt("enter your number : ");
// for(var i = 2 ; i <= number ; i+=2){
//     console.log(i);
// } 

//============================================================

//11

// var firstNumber = +window.prompt("enter your first number : ");
// var lastNumber = +window.prompt("enter your last number : ");
// console.log(firstNumber ** lastNumber);

//============================================================

//12 

// var mark1 = +window.prompt("enter your first mark : ");
// var mark2 = +window.prompt("enter your second mark : ");
// var mark3 = +window.prompt("enter your third mark : ");
// var mark4 = +window.prompt("enter your fourth mark : ");
// var mark5 = +window.prompt("enter your fifth mark : ");

// var sum = mark1 + mark2 + mark3 + mark4 + mark5;
// var avg = (mark1 + mark2 + mark3 + mark4 + mark5) / 5;
// var percentage = ((mark1 + mark2 + mark3 + mark4 + mark5) / 5);

// console.log("Total marks =" , sum);
// console.log("Average Marks =" , avg);
// console.log("Percentage =" , percentage,"%");

//============================================================

//13

// var number=+prompt("enter the month : ");
// if(   number === 1 ||
//       number === 3 ||
//       number === 5 || 
//       number === 7 ||
//       number === 8 ||
//       number === 10 ||
//       number === 12){

// console.log("Days in Month : " , 31);
// }

// else if( number === 2){
// console.log("Days in Month : " , 29);
// }

// else if(number === 4 || number === 6 ||number === 9 ||number === 11)
// {
//     console.log("Days in Month : " , 30);
// }
// else{
//     console.log("Try again");
// }
//OR

// var numberMonth=+window.prompt("enter the month : ");
// switch(numberMonth){
//     case 1:console.log("Days in Month : " , 31); break;
//     case 2:console.log("Days in Month : " , 29); break;
//     case 3:console.log("Days in Month : " , 31); break;
//     case 4:console.log("Days in Month : " , 30); break;
//     case 5:console.log("Days in Month : " , 31); break;
//     case 6:console.log("Days in Month : " , 30); break;
//     case 7:console.log("Days in Month : " , 31); break;
//     case 8:console.log("Days in Month : " , 31); break;
//     case 9:console.log("Days in Month : " , 30); break;
//     case 10:console.log("Days in Month : " , 31); break;
//     case 11:console.log("Days in Month : " , 30); break;
//     case 12:console.log("Days in Month : " , 31); break;
// default:console.log("Try again");
// }


//============================================================

//14

// var Physics = +window.prompt("enter the degree of Physics");
// var Chemistry = +window.prompt("enter the degree of Chemistry");
// var Biology = +window.prompt("enter the degree of Biology");
// var Mathematics = +window.prompt("enter the degree of Mathematics");
// var Computer = +window.prompt("enter the degree of Computer");
// var avg = ((Physics + Chemistry + Biology + Mathematics + Computer) / 5);
// if (avg > 100) {
//     console.log("you enter wrong marks");
// }
// else if (avg <= 100 && avg >= 90) {
//     console.log("Grad A", avg, "%");
// }

// else if (avg <= 90 && avg >= 80) {
//     console.log("Grad B", avg, "%");

// }
// else if (avg <= 80 && avg >= 70) {
//     console.log("Grad C", avg, "%");

// }
// else if (avg <= 70 && avg >= 60) {
//     console.log("Grad D", avg, "%");

// }
// else if (avg <= 60 && avg >= 40) {
//     console.log("Grad E", avg, "%");

// }

// else{
//     console.log("Grad F" ,avg ,"%");

// }

//============================================================

//15
// var numberMonth=+window.prompt("enter the month : ");
// switch(numberMonth){
//     case 1:console.log("Days in Month : " , 31); break;
//     case 2:console.log("Days in Month : " , 29); break;
//     case 3:console.log("Days in Month : " , 31); break;
//     case 4:console.log("Days in Month : " , 30); break;
//     case 5:console.log("Days in Month : " , 31); break;
//     case 6:console.log("Days in Month : " , 30); break;
//     case 7:console.log("Days in Month : " , 31); break;
//     case 8:console.log("Days in Month : " , 31); break;
//     case 9:console.log("Days in Month : " , 30); break;
//     case 10:console.log("Days in Month : " , 31); break;
//     case 11:console.log("Days in Month : " , 30); break;
//     case 12:console.log("Days in Month : " , 31); break;
// default:console.log("Try again");
// }

//============================================================

//16
// var letter = window.prompt("enter your letter : ");

// switch(letter){
//     case "a":console.log("vowel");break;
//     case "A":console.log("vowel");break;
//     case "e":console.log("vowel");break;
//     case "E":console.log("vowel");break;
//     case "O":console.log("vowel");break;
//     case "o":console.log("vowel");break;
//     case "u":console.log("vowel");break;
//     case "U":console.log("vowel");break;
//     case "i":console.log("vowel");break;
//     case "I":console.log("vowel");break;
// default:console.log("Consonant");

//============================================================

//17
// var firstNumber = +window.prompt("enter first number : ");
// var lastNumber = +window.prompt("enter last number : ");

// switch(true){
// case firstNumber > lastNumber:
//     console.log("the max is : " , firstNumber);
//     console.log("the min is : " , lastNumber);
//     break;

// default:console.log("the max is : " , lastNumber);
//     console.log("the min is : " , firstNumber);

// }

//============================================================

//18
// var number = +window.prompt("enter your number : ");

// switch (true) {
//     case number % 2 === 0:
//         console.log("the number is even : ", number);
//         break;

//     default:
//         console.log("the number is odd : ", number);
// }

//============================================================

//19
// var number = +window.prompt("enter your number : ");

// switch(true){
//     case number > 0:
//         console.log("Positive" , number );
//         break;

//           case number === 0:
//         console.log("zero" , number );
//         break;

//         default:
//         console.log("Negative" , number );
//         break;
// }

//============================================================
//20

// var firstNumber = +window.prompt("enter your first number : ");
// var operator = window.prompt("enter the operation you want : ");
// var secondNumber = +window.prompt("enter your second number : ");

// switch (operator) {
//     case "+":
//         console.log("The summation : ", firstNumber + secondNumber);
//         break;

//     case "-":
//         console.log("The subtraction : ", firstNumber - secondNumber);
//         break;

//     case "*":
//         console.log("The multiplication : ", firstNumber * secondNumber);
//         break;

//     case "x":
//         console.log("The multiplication : ", firstNumber * secondNumber);
//         break;

//     case "X":
//         console.log("The multiplication : ", firstNumber * secondNumber);
//         break;

//     case "/":
//         console.log("The division : ", firstNumber / secondNumber);
//         break;

//     case "^":
//         console.log("The power result : ", firstNumber ** secondNumber);
//         break;

//     case "**":
//         console.log("The power result : ", firstNumber ** secondNumber);
//         break;

//         default:
//             console.log("Try again");
            
// }


