//1
// let age = parseInt(prompt("Enter your age: "))
// if ( age => 0 && age <= 12){
//     alert("Kid")
// }
// else if(age > 12 && age <= 18){
//     alert("Teen")
// }
// else if(age > 18 && age <= 60){
//     alert("Adult")
// }
// else if(age > 60){
//     alert("Old")
// }
// else{
//     alert("Error")
// }

//2
// let number = (prompt("Enter a number: "));
// switch(number){
//     case"0":
//     alert(")")
//     break;
//     case"1":
//     alert("!")
//     break;
//     case"2":
//     alert("@")
//     break;
//     case"3":
//     alert("#")
//     break;
//     case"4":
//     alert("$")
//     break;
//     case"5":
//     alert("%")
//     break;
//     case"6":
//     alert("^")
//     break;
//     case"7":
//     alert("&")
//     break;
//     case"8":
//     alert("*")
//     break;
//     case"9":
//     alert("(")
//     break;
//     default:
//     alert("Error")
// }

//3
// let number = prompt("Enter a three number: ");

// if(number => 100 || number <= 999){
//     if(number[0] === number[1] || number[0] === number[2] || number[1] === number[2]){
//         alert("There are identical digits")
//     }
//     else{
//     alert("Error")
// }
// }
// else{
//     alert("Error")
// }

//4
// let year = parseInt(prompt("Enter a year: "))
// if((year % 4 === 0 && year % 100 !== 0)){
//     alert("Leap year")
// }
// else{
//     alert("Not a leap year")
// }

//5
// let number = prompt("Please enter a five-digit number:");

// if (number < 10000 || number > 99999) {
//     alert("Error! You must enter a five-digit number.");
// } else {
//     if (number[0] === number[4] && number[1] === number[3]) {
//         alert("Palindrom");
//     } else {
//         alert("No Palindrom");
//     }
// }

//6
// let USD = parseInt(prompt("USD: "));
// let choise = String(prompt("Choise a EUR, UAH, AZN"));
// let answer;
// const UAH = 41.13;
// const EUR = 0.85;
// const AZN = 1.70;
// if (choise === "UAH" || choise === "uah"){
//     answer = USD * UAH
//     alert("Result:" + answer)
// }
// else if(choise === "EUR" || choise === "eur"){
//     answer = USD * EUR
//     alert("Result:" + answer)
// }
// else if(choise === "AZN" || choise === "azn"){
//     answer = USD * AZN
//     alert("Result:" + answer)
// }
// else{
//     alert("Error")
// }

//7
// let sum = parseInt(prompt("Enter total of purchases: "));
// let result;

// if(sum >= 0 && sum <= 199){
//     alert("Without discount:" + sum)
// }
// else if(sum >= 200 && sum <= 300 ){
//     result = sum - sum * 0.03
//     alert("With 3% discount: " + result)
// }
// else if(sum > 300 && sum <= 500 ){
//     result = sum - sum * 0.05
//     alert("With 5% discount: " + result)
// }
// else if(sum > 500){
//     result = sum - sum * 0.07
//     alert("With 7% discount: " + result)
// }
// else{
//     alert("Error")
// }

//8
// let L = parseInt(prompt("Enter the circumference of the circle:"));
// let P = parseInt(prompt("Enter the perimeter of the square:"));

// if (L <= 0 || P <= 0) {
//     alert("Error");
// } else {
//     let diametr = L / 3.14;
//     let side = P / 4;

//     if (diametr <= side) 
//         alert("The circle fits inside the square.");
//     else 
//         alert("The circle does not fit inside the square.");
// }

//9
// let points = 0;
// let qustion1;
// let qustion2;
// let qustion3;

// qustion1 = parseInt(prompt("2 + 2 ?"))
// if (qustion1 == 4){
//     points += 2;
//     alert("Correct!");
// }
// else{
//     alert("Uncorrect");
// }

// qustion2 = String(prompt("Capital of Ukraine?"))
// if (qustion2 === "Kyiv" || qustion2 === "kyiv"){
//     points += 2;
//     alert("Correct!")
// }
// else{
//     alert("Uncorrect")
// }

// qustion2 = parseInt(prompt("4 * 2 + 2?"))
// if (qustion2 == 4){
//     points += 10;
//     alert("Correct!");
// }
// else{
//     alert("Uncorrect");
// }

// alert("Your points: " + points);

//10
let day = parseInt(prompt("Enter your day: "));
let month = parseInt(prompt("Enter your month: "));
let year = parseInt(prompt("Enter your year: "));

if ((day >= 1 && day <= 31) && (month >= 1 && month <= 12) && year > 0) {

    let isLeapYear = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);

    let daysInMonth = [31, (isLeapYear ? 29 : 28), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    if (day < daysInMonth[month - 1]) {
        day++;
    } else {
        day = 1;
        if (month === 12) {
            month = 1;
            year++;
        } else {
            month++;
        }
    }

    alert("Next date:\n" + "Day" + " " + day + "\nMonth" + " " + month + "\nYear" + " " + year);

} else {
    alert("Incorrect data!");
}